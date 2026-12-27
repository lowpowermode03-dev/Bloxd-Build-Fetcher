# Changed — Bundle Modifications Report (Part 019 / 129)

- **Updated at**: `2026-12-27T20:02 JST`
- **Part**: `19 / 129` (**382** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/118.js` (4rici8.5a649d89 → vulf6.a745cd61 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/118.js` (2848 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b)

#### 1124. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14204-L14207` → after: `L14162-L14165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14162-L14165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14162-L14165) · [Before (L14204-L14207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14204-L14207)

```diff
-           const Ti = null === Zi ? [] : (0, lu.U)(Zi).slice(-az),
-             qi = null !== (mi = null === Xi || void 0 === Xi ? void 0 : Xi.avgSessionMs) && void 0 !== mi ? mi : null,
-             gi = null !== (li = null === Xi || void 0 === Xi ? void 0 : Xi.sessionsPerPlayer) && void 0 !== li ? li : null,
-             ri = null !== (Gi = null === Xi || void 0 === Xi ? void 0 : Xi.avgDailyPlays) && void 0 !== Gi ? Gi : null;
+           const bZ = null === vZ ? [] : (0, Gf.Y)(vZ).slice(-mz),
+             AZ = null !== (pZ = null === uZ || void 0 === uZ ? void 0 : uZ.avgSessionMs) && void 0 !== pZ ? pZ : null,
+             WZ = null !== (yZ = null === uZ || void 0 === uZ ? void 0 : uZ.sessionsPerPlayer) && void 0 !== yZ ? yZ : null,
+             SZ = null !== (rZ = null === uZ || void 0 === uZ ? void 0 : uZ.avgDailyPlays) && void 0 !== rZ ? rZ : null;
```

#### 1125. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14209-L14214` → after: `L14167-L14172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14167-L14172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14167-L14172) · [Before (L14209-L14214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14209-L14214)

```diff
-             dailyPlays: ri,
-             weeklyPlayers: null === Zi || Zi.rankingWindow.days !== xz ? null : Zi.rankingWindow.uniquePlayers,
-             sessions: null === zi || null === Yi ? null : {
-               days: zi.days,
-               percents: Yi.points.map((ii => ii.percent)),
-               typicalPercents: null !== (Ii = null === (vi = ii.baseline) || void 0 === vi ? void 0 : vi.dropoffCurve.survivalPercents.map((ii => ii.p50))) && void 0 !== Ii ? Ii : []
+             dailyPlays: SZ,
+             weeklyPlayers: null === vZ || vZ.rankingWindow.days !== Rz ? null : vZ.rankingWindow.uniquePlayers,
+             sessions: null === zZ || null === hZ ? null : {
+               days: zZ.days,
+               percents: hZ.points.map((ZZ => ZZ.percent)),
+               typicalPercents: null !== (NZ = null === (gZ = ZZ.baseline) || void 0 === gZ ? void 0 : gZ.dropoffCurve.survivalPercents.map((ZZ => ZZ.p50))) && void 0 !== NZ ? NZ : []
```

#### 1126. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14216-L14218` → after: `L14174-L14176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14174-L14176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14174-L14176) · [Before (L14216-L14218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14216-L14218)

```diff
-             averageSessionMinutes: null === qi ? null : {
-               now: qi / 6e4,
-               typical: null === Qi ? null : Qi.sessionMs.p50 / 6e4
+             averageSessionMinutes: null === AZ ? null : {
+               now: AZ / 6e4,
+               typical: null === qZ ? null : qZ.sessionMs.p50 / 6e4
```

#### 1127. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14220-L14223` → after: `L14178-L14181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14178-L14181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14178-L14181) · [Before (L14220-L14223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14220-L14223)

```diff
-             sessionsPerPlayer: null === gi || null === Zi ? null : {
-               now: gi,
-               typical: null !== (Si = null === Qi || void 0 === Qi ? void 0 : Qi.sessionsPerPlayer.p50) && void 0 !== Si ? Si : null,
-               days: Zi.sessionsPerPlayerWindowDays
+             sessionsPerPlayer: null === WZ || null === vZ ? null : {
+               now: WZ,
+               typical: null !== (IZ = null === qZ || void 0 === qZ ? void 0 : qZ.sessionsPerPlayer.p50) && void 0 !== IZ ? IZ : null,
+               days: vZ.sessionsPerPlayerWindowDays
```

#### 1128. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14225-L14227` → after: `L14183-L14185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14183-L14185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14183-L14185) · [Before (L14225-L14227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14225-L14227)

```diff
-             playsPerDay: null === ri ? null : {
-               now: ri,
-               typical: "playsFalling" === (null === di || void 0 === di ? void 0 : di.kind) ? di.previous : null !== (Pi = null === Qi || void 0 === Qi ? void 0 : Qi.dailyPlays.p50) && void 0 !== Pi ? Pi : null
+             playsPerDay: null === SZ ? null : {
+               now: SZ,
+               typical: "playsFalling" === (null === oZ || void 0 === oZ ? void 0 : oZ.kind) ? oZ.previous : null !== (CZ = null === qZ || void 0 === qZ ? void 0 : qZ.dailyPlays.p50) && void 0 !== CZ ? CZ : null
```

#### 1129. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14230-L14231` → after: `L14188-L14189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14188-L14189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14188-L14189) · [Before (L14230-L14231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14230-L14231)

```diff
-               plays: Ti.flatMap((ii => null === ii.plays ? [] : [ii.plays])),
-               sessionMinutes: Ti.flatMap((ii => null === ii.avgSessionMs ? [] : [ii.avgSessionMs / 6e4]))
+               plays: bZ.flatMap((ZZ => null === ZZ.plays ? [] : [ZZ.plays])),
+               sessionMinutes: bZ.flatMap((ZZ => null === ZZ.avgSessionMs ? [] : [ZZ.avgSessionMs / 6e4]))
```

#### 1130. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14233-L14239` → after: `L14191-L14197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14191-L14197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14191-L14197) · [Before (L14233-L14239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14233-L14239)

```diff
-             flowSteps: si,
-             progressSteps: Oi,
-             problem: ti,
-             deaths: kP(ii),
-             heatmapEvents: ii.heatmaps.map((ii => ({
-               gameCategory: ii.gameCategoryId,
-               eventTypes: [...new Set(ii.events.map((ii => ii.eventType)))]
+             flowSteps: nZ,
+             progressSteps: JZ,
+             problem: cZ,
+             deaths: EC(ZZ),
+             heatmapEvents: ZZ.heatmaps.map((ZZ => ({
+               gameCategory: ZZ.gameCategoryId,
+               eventTypes: [...new Set(ZZ.events.map((ZZ => ZZ.eventType)))]
```

#### 1131. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14241-L14242` → after: `L14199-L14200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14199-L14200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14199-L14200) · [Before (L14241-L14242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14241-L14242)

```diff
-             places: xQ(ii),
-             loggedValues: MW(ii)
+             places: Rq(ZZ),
+             loggedValues: lG(ZZ)
```

#### 1132. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14246-L14249` → after: `L14204-L14207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14204-L14207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14204-L14207) · [Before (L14246-L14249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14246-L14249)

```diff
-         function Jz(ii) {
-           return [...ii.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((ii => {
-             const ui = nU(ii[1]);
-             return null === ui ? [] : [ui.key]
+         function jz(ZZ) {
+           return [...ZZ.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((ZZ => {
+             const fZ = XQ(ZZ[1]);
+             return null === fZ ? [] : [fZ.key]
```

#### 1133. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14253-L14255` → after: `L14211-L14213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14211-L14213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14211-L14213) · [Before (L14253-L14255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14253-L14255)

```diff
-         function wz(ii) {
-           const ui = ii => ii.flatMap((ii => [ii.text, ...ui(ii.children)]));
-           return ii.blocks.flatMap((ii => "paragraph" === ii.kind ? [ii.text] : "list" === ii.kind ? ui(ii.items) : []))
+         function Bz(ZZ) {
+           const fZ = ZZ => ZZ.flatMap((ZZ => [ZZ.text, ...fZ(ZZ.children)]));
+           return ZZ.blocks.flatMap((ZZ => "paragraph" === ZZ.kind ? [ZZ.text] : "list" === ZZ.kind ? fZ(ZZ.items) : []))
```

#### 1134. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14258-L14260` → after: `L14216-L14218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14216-L14218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14216-L14218) · [Before (L14258-L14260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14258-L14260)

```diff
-         function Bz(ii, ui) {
-           const Ui = (0, xW.f)(ui.toLowerCase());
-           return (0, aW.d)(ii.toLowerCase(), new RegExp(`${Ui}(?![\\w])`), (0, aW.j)("\\w")).length > 0
+         function Zh(ZZ, fZ) {
+           const QZ = (0, TG.e)(fZ.toLowerCase());
+           return (0, RG.h)(ZZ.toLowerCase(), new RegExp(`${QZ}(?![\\w])`), (0, RG.k)("\\w")).length > 0
```

#### 1135. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14263-L14267` → after: `L14221-L14225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14221-L14225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14221-L14225) · [Before (L14263-L14267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14263-L14267)

```diff
-         function pz(ii, ui, Ui) {
-           var ei;
-           const Ri = ii.filter((ii => Bz(ui, ii.from) && Bz(ui, ii.to))).sort(((ii, ui) => ui.fromPlayers - ii.fromPlayers)),
-             Wi = null === Ui || "flowStep" !== Ui.kind && "progressStep" !== Ui.kind ? void 0 : ii.find((ii => ii.from === Ui.from && ii.to === Ui.to));
-           return void 0 === Wi || 0 !== Ri.length && !Ri.includes(Wi) ? null !== (ei = Ri[0]) && void 0 !== ei ? ei : null : Wi
+         function fh(ZZ, fZ, QZ) {
+           var aZ;
+           const sZ = ZZ.filter((ZZ => Zh(fZ, ZZ.from) && Zh(fZ, ZZ.to))).sort(((ZZ, fZ) => fZ.fromPlayers - ZZ.fromPlayers)),
+             GZ = null === QZ || "flowStep" !== QZ.kind && "progressStep" !== QZ.kind ? void 0 : ZZ.find((ZZ => ZZ.from === QZ.from && ZZ.to === QZ.to));
+           return void 0 === GZ || 0 !== sZ.length && !sZ.includes(GZ) ? null !== (aZ = sZ[0]) && void 0 !== aZ ? aZ : null : GZ
```

#### 1136. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14270-L14271` → after: `L14228-L14229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14228-L14229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14228-L14229) · [Before (L14270-L14271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14270-L14271)

```diff
-         function Lz(ii) {
-           return ii < 100 ? Math.max(10, 10 * Math.round(ii / 10)) : Number(ii.toPrecision(2))
+         function Qh(ZZ) {
+           return ZZ < 100 ? Math.max(10, 10 * Math.round(ZZ / 10)) : Number(ZZ.toPrecision(2))
```

#### 1137. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14274-L14275` → after: `L14232-L14233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14232-L14233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14232-L14233) · [Before (L14274-L14275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14274-L14275)

```diff
-         function Cz(ii) {
-           return ii < 1e3 ? Math.round(ii) : Number(ii.toPrecision(2))
+         function ah(ZZ) {
+           return ZZ < 1e3 ? Math.round(ZZ) : Number(ZZ.toPrecision(2))
```

#### 1138. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14278-L14280` → after: `L14236-L14238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14236-L14238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14236-L14238) · [Before (L14278-L14280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14278-L14280)

```diff
-         function iY(ii, ui) {
-           const Ui = Math.max(yz, null === ui ? 0 : (ui - ii) * Kz);
-           return Math.min(99, Math.round(ii + Ui))
+         function sh(ZZ, fZ) {
+           const QZ = Math.max(Dz, null === fZ ? 0 : (fZ - ZZ) * Yz);
+           return Math.min(99, Math.round(ZZ + QZ))
```

#### 1139. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14283-L14284` → after: `L14241-L14242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14241-L14242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14241-L14242) · [Before (L14283-L14284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14283-L14284)

```diff
-         function uY(ii, ui, Ui) {
-           return ii + Math.max(ii * cz, null === ui ? 0 : (ui - ii) * Kz, Ui)
+         function Gh(ZZ, fZ, QZ) {
+           return ZZ + Math.max(ZZ * Oz, null === fZ ? 0 : (fZ - ZZ) * Yz, QZ)
```

#### 1140. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14286` → after: `L14244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14244) · [Before (L14286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14286)

```diff
-         const UY = {
+         const ph = {
```

#### 1141. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14297-L14301` → after: `L14255-L14259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14255-L14259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14255-L14259) · [Before (L14297-L14301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14297-L14301)

```diff
-           eY = `(\\d{1,2}|${Object.keys(UY).join("|")})`,
-           RY = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${eY}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${eY}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|prize|gift|milestone|checkpoint)`, "i")],
-           WY = new RegExp(`\\b(?:past|beyond|until|through|last(?:ing)?|longer than)\\s+(?:the\\s+)?${eY}[\\s-]*min(?:ute)?s?\\b|\\b${eY}[\\s-]*minute mark\\b`, "i"),
-           mY = new RegExp(`\\b(?:drop[- ]?offs?|drops?|quits?|quitting|leav(?:e|es|ing)|loss|exits?)\\s+(?:at|after|around)\\s+(?:the\\s+)?${eY}[\\s-]*min(?:ute)?s?\\b`, "i"),
-           lY = [2, 5, 10, 20, 30];
+           yh = `(\\d{1,2}|${Object.keys(ph).join("|")})`,
+           rh = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${yh}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${yh}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|prize|gift|milestone|checkpoint)`, "i")],
+           Nh = new RegExp(`\\b(?:past|beyond|until|through|last(?:ing)?|longer than)\\s+(?:the\\s+)?${yh}[\\s-]*min(?:ute)?s?\\b|\\b${yh}[\\s-]*minute mark\\b`, "i"),
+           gh = new RegExp(`\\b(?:drop[- ]?offs?|drops?|quits?|quitting|leav(?:e|es|ing)|loss|exits?)\\s+(?:at|after|around)\\s+(?:the\\s+)?${yh}[\\s-]*min(?:ute)?s?\\b`, "i"),
+           Ih = [2, 5, 10, 20, 30];
```

#### 1142. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14303-L14305` → after: `L14261-L14263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14261-L14263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14261-L14263) · [Before (L14303-L14305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14303-L14305)

```diff
-         function GY(ii) {
-           var ui;
-           return null !== (ui = UY[ii.toLowerCase()]) && void 0 !== ui ? ui : Number(ii)
+         function Ch(ZZ) {
+           var fZ;
+           return null !== (fZ = ph[ZZ.toLowerCase()]) && void 0 !== fZ ? fZ : Number(ZZ)
```

#### 1143. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14308-L14309` → after: `L14266-L14267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14266-L14267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14266-L14267) · [Before (L14308-L14309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14308-L14309)

```diff
-         function IY(ii, ui) {
-           return null === ui || ui * ii < fz ? null : {
+         function Kh(ZZ, fZ) {
+           return null === fZ || fZ * ZZ < kz ? null : {
```

#### 1144. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14311-L14312` → after: `L14269-L14270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14269-L14270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14269-L14270) · [Before (L14311-L14312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14311-L14312)

```diff
-             days: ii,
-             count: Lz(ui * ii),
+             days: ZZ,
+             count: Qh(fZ * ZZ),
```

#### 1145. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14317-L14320` → after: `L14275-L14278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14275-L14278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14275-L14278) · [Before (L14317-L14320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14317-L14320)

```diff
-         function vY(ii) {
-           if (ii.length < Az) return null;
-           const ui = ii.slice(1).reduce(((ui, Ui, ei) => ui + (Ui - ii[ei]) ** 2), 0) / (2 * (ii.length - 1)),
-             Ui = ii.slice(-Fz);
+         function vh(ZZ) {
+           if (ZZ.length < lz) return null;
+           const fZ = ZZ.slice(1).reduce(((fZ, QZ, aZ) => fZ + (QZ - ZZ[aZ]) ** 2), 0) / (2 * (ZZ.length - 1)),
+             QZ = ZZ.slice(-Tz);
```

#### 1146. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14322-L14324` → after: `L14280-L14282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14280-L14282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14280-L14282) · [Before (L14322-L14324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14322-L14324)

```diff
-             low: Math.min(...Ui),
-             high: Math.max(...Ui),
-             averageMargin: Mz * Math.sqrt(ui / Fz)
+             low: Math.min(...QZ),
+             high: Math.max(...QZ),
+             averageMargin: xz * Math.sqrt(fZ / Tz)
```

#### 1147. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14328-L14329` → after: `L14286-L14287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14286-L14287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14286-L14287) · [Before (L14328-L14329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14328-L14329)

```diff
-         function SY(ii, ui) {
-           return null === ii || ii <= 0 || ii * Fz < fz ? null : null !== ui ? {
+         function uh(ZZ, fZ) {
+           return null === ZZ || ZZ <= 0 || ZZ * Tz < kz ? null : null !== fZ ? {
```

#### 1148. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14331` → after: `L14289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14289) · [Before (L14331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14331)

```diff
-             days: Fz,
+             days: Tz,
```

#### 1149. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14333-L14334` → after: `L14291-L14292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14291-L14292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14291-L14292) · [Before (L14333-L14334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14333-L14334)

```diff
-               low: ui.low,
-               high: ui.high
+               low: fZ.low,
+               high: fZ.high
```

#### 1150. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14338` → after: `L14296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14296) · [Before (L14338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14338)

```diff
-             days: Math.min(Fz, Math.max(oz, Math.ceil(fz / ii))),
+             days: Math.min(Tz, Math.max(Fz, Math.ceil(kz / ZZ))),
```

#### 1151. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14343-L14353` → after: `L14301-L14311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14301-L14311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14301-L14311) · [Before (L14343-L14353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14343-L14353)

```diff
-         function PY(ii, ui) {
-           var Ui, ei;
-           const Ri = (null !== ii && void 0 !== ii ? ii : "").split("\n").filter((ii => "" !== ii.trim())),
-             Wi = 1 === Ri.length ? (0, tI.k)(Ri[0]) : null;
-           if (null === Wi || null === ui) return null;
-           let mi = Wi.path,
-             li = null !== (Ui = ui.get(mi)) && void 0 !== Ui ? Ui : null;
-           if (null === li && !mi.includes(".")) {
-             const ii = [...ui].filter((ii => {
-               let [ui] = ii;
-               return ui.endsWith(`.${Wi.path}`)
+         function qh(ZZ, fZ) {
+           var QZ, aZ;
+           const sZ = (null !== ZZ && void 0 !== ZZ ? ZZ : "").split("\n").filter((ZZ => "" !== ZZ.trim())),
+             GZ = 1 === sZ.length ? (0, SN.l)(sZ[0]) : null;
+           if (null === GZ || null === fZ) return null;
+           let pZ = GZ.path,
+             yZ = null !== (QZ = fZ.get(pZ)) && void 0 !== QZ ? QZ : null;
+           if (null === yZ && !pZ.includes(".")) {
+             const ZZ = [...fZ].filter((ZZ => {
+               let [fZ] = ZZ;
+               return fZ.endsWith(`.${GZ.path}`)
```

#### 1152. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14355` → after: `L14313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14313) · [Before (L14355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14355)

```diff
-             mi = 1 === ii.length ? ii[0][0] : mi, li = 1 === ii.length ? ii[0][1] : null
+             pZ = 1 === ZZ.length ? ZZ[0][0] : pZ, yZ = 1 === ZZ.length ? ZZ[0][1] : null
```

#### 1153. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14357-L14360` → after: `L14315-L14318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14315-L14318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14315-L14318) · [Before (L14357-L14360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14357-L14360)

```diff
-           const Gi = null === li ? null : null === (ei = (0, tI.k)(li)) || void 0 === ei ? void 0 : ei.value,
-             Ii = ii => ii.replace(/\s+/g, "");
-           if (null === li || void 0 === Gi || null === Gi || Ii(Gi) === Ii(Wi.value)) return null;
-           const vi = mi.lastIndexOf(".");
+           const rZ = null === yZ ? null : null === (aZ = (0, SN.l)(yZ)) || void 0 === aZ ? void 0 : aZ.value,
+             NZ = ZZ => ZZ.replace(/\s+/g, "");
+           if (null === yZ || void 0 === rZ || null === rZ || NZ(rZ) === NZ(GZ.value)) return null;
+           const gZ = pZ.lastIndexOf(".");
```

#### 1154. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14362-L14363` → after: `L14320-L14321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14320-L14321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14320-L14321) · [Before (L14362-L14363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14362-L14363)

```diff
-             line: li,
-             inside: -1 === vi ? null : mi.slice(0, vi)
+             line: yZ,
+             inside: -1 === gZ ? null : pZ.slice(0, gZ)
```

#### 1155. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14367-L14372` → after: `L14325-L14330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14325-L14330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14325-L14330) · [Before (L14367-L14372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14367-L14372)

```diff
-         function DY(ii) {
-           var ui, Ui;
-           const ei = null === ii ? null : null !== (ui = null !== (Ui = (0, aW.d)(ii, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, aW.j)("\\w.,"))[0]) && void 0 !== Ui ? Ui : (0, aW.d)(ii, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%?/,  … [truncated]
-           return null === ei ? null : {
-             now: Number(ei[1].replace(/,/g, "")),
-             target: Number(ei[2].replace(/,/g, ""))
+         function zh(ZZ) {
+           var fZ, QZ;
+           const aZ = null === ZZ ? null : null !== (fZ = null !== (QZ = (0, RG.h)(ZZ, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, RG.k)("\\w.,"))[0]) && void 0 !== QZ ? QZ : (0, RG.h)(ZZ, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%?/,  … [truncated]
+           return null === aZ ? null : {
+             now: Number(aZ[1].replace(/,/g, "")),
+             target: Number(aZ[2].replace(/,/g, ""))
```

#### 1156. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14376-L14377` → after: `L14334-L14335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14334-L14335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14334-L14335) · [Before (L14376-L14377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14376-L14377)

```diff
-         function ZY(ii) {
-           return "playersStillPlaying" === ii ? "sessionDropoff" : ii
+         function hh(ZZ) {
+           return "playersStillPlaying" === ZZ ? "sessionDropoff" : ZZ
```

#### 1157. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14380-L14382` → after: `L14338-L14340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14338-L14340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14338-L14340) · [Before (L14380-L14382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14380-L14382)

```diff
-         function XY(ii, ui, Ui, ei) {
-           let Ri = null;
-           if (null !== ui) Ri = ZY(ui.statKey) === ZY(Ui) ? DY(ui.change) : null;
+         function oh(ZZ, fZ, QZ, aZ) {
+           let sZ = null;
+           if (null !== fZ) sZ = hh(fZ.statKey) === hh(QZ) ? zh(fZ.change) : null;
```

#### 1158. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14384-L14404` → after: `L14342-L14362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14342-L14362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14342-L14362) · [Before (L14384-L14404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14384-L14404)

```diff
-             var Wi;
-             const ui = wz(ii).find((ii => /\b(check|target|aim)\b/i.test(ii) && null !== DY(ii)));
-             Ri = null !== (Wi = DY(ii.target)) && void 0 !== Wi ? Wi : DY(null !== ui && void 0 !== ui ? ui : null)
-           }
-           return null === Ri || ! function(ii, ui) {
-             return Math.abs(ii - ui) <= (ui >= 10 ? Math.max(.5, .01 * ui) : .05) + 1e-9
-           }(Ri.now, ei) || Ri.target <= ei ? null : Ri.target
-         }
- 
-         function QY(ii, ui, Ui, ei) {
-           var Ri, Wi, mi;
-           const li = function(ii, ui) {
-             const Ui = null === ii.target ? void 0 : Jz(ii.target)[0];
-             if (void 0 !== Ui) return Ui;
-             if (null !== ui) return ui.statKey;
-             const ei = wz(ii).find((ii => /\b(check|target|aim)\b/i.test(ii) && Jz(ii).length > 0));
- ... (5 more removed lines; see GitHub link above)
+             var GZ;
+             const fZ = Bz(ZZ).find((ZZ => /\b(check|target|aim)\b/i.test(ZZ) && null !== zh(ZZ)));
+             sZ = null !== (GZ = zh(ZZ.target)) && void 0 !== GZ ? GZ : zh(null !== fZ && void 0 !== fZ ? fZ : null)
+           }
+           return null === sZ || ! function(ZZ, fZ) {
+             return Math.abs(ZZ - fZ) <= (fZ >= 10 ? Math.max(.5, .01 * fZ) : .05) + 1e-9
+           }(sZ.now, aZ) || sZ.target <= aZ ? null : sZ.target
+         }
+ 
+         function nh(ZZ, fZ, QZ, aZ) {
+           var sZ, GZ, pZ;
+           const yZ = function(ZZ, fZ) {
+             const QZ = null === ZZ.target ? void 0 : jz(ZZ.target)[0];
+             if (void 0 !== QZ) return QZ;
+             if (null !== fZ) return fZ.statKey;
+             const aZ = Bz(ZZ).find((ZZ => /\b(check|target|aim)\b/i.test(ZZ) && jz(ZZ).length > 0));
+ ... (5 more added lines; see GitHub link above)
```

#### 1159. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14407-L14426` → after: `L14365-L14384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14365-L14384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14365-L14384) · [Before (L14407-L14426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14407-L14426)

```diff
-                 var Ri, Wi, mi;
-                 const ii = ei.sessions;
-                 if (null === ii) return null;
-                 const Ui = function(ii) {
-                     var ui;
-                     if (null === ii) return null;
-                     if (/\bfirst minute\b/i.test(ii)) return 1;
-                     const Ui = ii.replace(/\[\[[^\]]*\]\]/g, ""),
-                       ei = null !== (ui = (0, aW.d)(Ui, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, aW.j)("\\w."))[0]) && void 0 !== ui ? ui : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(Ui);
-                     return null === ei ? null : Number(ei[1])
-                   }(ui.target),
-                   li = null === Ui ? function(ii, ui) {
-                     var Ui;
-                     if (null === ii) return null;
-                     const ei = ii => ii >= 1 && void 0 !== ui[ii],
-                       Ri = mY.exec(ii);
- ... (4 more removed lines; see GitHub link above)
+                 var sZ, GZ, pZ;
+                 const ZZ = aZ.sessions;
+                 if (null === ZZ) return null;
+                 const QZ = function(ZZ) {
+                     var fZ;
+                     if (null === ZZ) return null;
+                     if (/\bfirst minute\b/i.test(ZZ)) return 1;
+                     const QZ = ZZ.replace(/\[\[[^\]]*\]\]/g, ""),
+                       aZ = null !== (fZ = (0, RG.h)(QZ, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, RG.k)("\\w."))[0]) && void 0 !== fZ ? fZ : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(QZ);
+                     return null === aZ ? null : Number(aZ[1])
+                   }(fZ.target),
+                   yZ = null === QZ ? function(ZZ, fZ) {
+                     var QZ;
+                     if (null === ZZ) return null;
+                     const aZ = ZZ => ZZ >= 1 && void 0 !== fZ[ZZ],
+                       sZ = gh.exec(ZZ);
+ ... (4 more added lines; see GitHub link above)
```

#### 1160. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14430-L14437` → after: `L14388-L14395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14388-L14395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14388-L14395) · [Before (L14430-L14437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14430-L14437)

```diff
-                     for (const li of RY) {
-                       const ui = li.exec(ii);
-                       if (null !== ui) {
-                         const ii = GY(ui[1]),
-                           Ui = lY.find((ui => ui > ii && ei(ui)));
-                         return void 0 === Ui ? null : {
-                           minutes: Ui,
-                           after: ii
+                     for (const yZ of rh) {
+                       const fZ = yZ.exec(ZZ);
+                       if (null !== fZ) {
+                         const ZZ = Ch(fZ[1]),
+                           QZ = Ih.find((fZ => fZ > ZZ && aZ(fZ)));
+                         return void 0 === QZ ? null : {
+                           minutes: QZ,
+                           after: ZZ
```

#### 1161. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14441-L14444` → after: `L14399-L14402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14399-L14402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14399-L14402) · [Before (L14441-L14444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14441-L14444)

```diff
-                     const Wi = WY.exec(ii),
-                       mi = null === Wi ? null : GY(null !== (Ui = Wi[1]) && void 0 !== Ui ? Ui : Wi[2]);
-                     return null !== mi && ei(mi) ? {
-                       minutes: mi,
+                     const GZ = Nh.exec(ZZ),
+                       pZ = null === GZ ? null : Ch(null !== (QZ = GZ[1]) && void 0 !== QZ ? QZ : GZ[2]);
+                     return null !== pZ && aZ(pZ) ? {
+                       minutes: pZ,
```

#### 1162. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14447-L14452` → after: `L14405-L14410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14405-L14410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14405-L14410) · [Before (L14447-L14452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14447-L14452)

```diff
-                   }(ui.title, ii.percents) : null,
-                   Gi = null !== (Ri = null !== Ui && void 0 !== Ui ? Ui : null === li || void 0 === li ? void 0 : li.minutes) && void 0 !== Ri ? Ri : "dropoff" === (null === (Wi = ei.problem) || void 0 === Wi ? void 0 : Wi.kind) ? ei.problem.minute : lu.i,
-                   Ii = ii.percents[Gi],
-                   vi = IY(ii.days, ei.dailyPlays);
-                 return void 0 === Ii || Gi < 1 || null === vi ? null : {
-                   measure: null === li || null === li.after ? {
+                   }(fZ.title, ZZ.percents) : null,
+                   rZ = null !== (sZ = null !== QZ && void 0 !== QZ ? QZ : null === yZ || void 0 === yZ ? void 0 : yZ.minutes) && void 0 !== sZ ? sZ : "dropoff" === (null === (GZ = aZ.problem) || void 0 === GZ ? void 0 : GZ.kind) ? aZ.problem.minute : Gf.j,
+                   NZ = ZZ.percents[rZ],
+                   gZ = Kh(ZZ.days, aZ.dailyPlays);
+                 return void 0 === NZ || rZ < 1 || null === gZ ? null : {
+                   measure: null === yZ || null === yZ.after ? {
```

#### 1163. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14454` → after: `L14412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14412) · [Before (L14454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14454)

```diff
-                     minutes: Gi
+                     minutes: rZ
```

#### 1164. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14457-L14458` → after: `L14415-L14416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14415-L14416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14415-L14416) · [Before (L14457-L14458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14457-L14458)

```diff
-                     minutes: Gi,
-                     after: li.after
+                     minutes: rZ,
+                     after: yZ.after
```

#### 1165. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14460-L14462` → after: `L14418-L14420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14418-L14420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14418-L14420) · [Before (L14460-L14462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14460-L14462)

```diff
-                   now: Math.round(Ii),
-                   helped: iY(Ii, null !== (mi = ii.typicalPercents[Gi]) && void 0 !== mi ? mi : null),
-                   wait: vi
+                   now: Math.round(NZ),
+                   helped: sh(NZ, null !== (pZ = ZZ.typicalPercents[rZ]) && void 0 !== pZ ? pZ : null),
+                   wait: gZ
```

#### 1166. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14466-L14471` → after: `L14424-L14429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14424-L14429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14424-L14429) · [Before (L14466-L14471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14466-L14471)

```diff
-                 const ii = pz(ei.flowSteps, Ui, ei.problem);
-                 if (null === ii || ii.fromPlayers < Nz) return null;
-                 const ui = function(ii, ui, Ui) {
-                     const ei = Math.max(ui.fromPlayers, ...ii.filter((ii => ii.group === ui.group)).map((ii => ii.fromPlayers)));
-                     return null === Ui || Ui <= 0 || ei <= Ui ? {
-                       players: ui.fromPlayers,
+                 const ZZ = fh(aZ.flowSteps, QZ, aZ.problem);
+                 if (null === ZZ || ZZ.fromPlayers < Vz) return null;
+                 const fZ = function(ZZ, fZ, QZ) {
+                     const aZ = Math.max(fZ.fromPlayers, ...ZZ.filter((ZZ => ZZ.group === fZ.group)).map((ZZ => ZZ.fromPlayers)));
+                     return null === QZ || QZ <= 0 || aZ <= QZ ? {
+                       players: fZ.fromPlayers,
```

#### 1167. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14474` → after: `L14432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14432) · [Before (L14474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14474)

```diff
-                       players: ui.fromPlayers * Ui / ei,
+                       players: fZ.fromPlayers * QZ / aZ,
```

#### 1168. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14477-L14479` → after: `L14435-L14437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14435-L14437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14435-L14437) · [Before (L14477-L14479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14477-L14479)

```diff
-                   }(ei.flowSteps, ii, ei.weeklyPlayers),
-                   Ri = ui.isScaled && ui.players < 100 ? Math.round(ui.players) : Lz(ui.players),
-                   Wi = {
+                   }(aZ.flowSteps, ZZ, aZ.weeklyPlayers),
+                   sZ = fZ.isScaled && fZ.players < 100 ? Math.round(fZ.players) : Qh(fZ.players),
+                   GZ = {
```

#### 1169. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14481-L14482` → after: `L14439-L14440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14439-L14440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14439-L14440) · [Before (L14481-L14482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14481-L14482)

```diff
-                     days: xz,
-                     count: Ri,
+                     days: Rz,
+                     count: sZ,
```

#### 1170. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14488-L14490` → after: `L14446-L14448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14446-L14448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14446-L14448) · [Before (L14488-L14490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14488-L14490)

```diff
-                     from: ii.from,
-                     to: ii.to,
-                     isOrLater: ii.isOrLater
+                     from: ZZ.from,
+                     to: ZZ.to,
+                     isOrLater: ZZ.isOrLater
```

#### 1171. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14492-L14494` → after: `L14450-L14452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14450-L14452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14450-L14452) · [Before (L14492-L14494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14492-L14494)

```diff
-                   now: Math.round(ii.share),
-                   helped: iY(ii.share, YY(ei.flowSteps, ii)),
-                   wait: Wi
+                   now: Math.round(ZZ.share),
+                   helped: sh(ZZ.share, ch(aZ.flowSteps, ZZ)),
+                   wait: GZ
```

#### 1172. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14498-L14502` → after: `L14456-L14460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14456-L14460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14456-L14460) · [Before (L14498-L14502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14498-L14502)

```diff
-                 const ii = pz(ei.progressSteps, Ui, ei.problem);
-                 if (null === ii || ii.fromPlayers < Nz) return null;
-                 const ui = iY(ii.share, YY(ei.progressSteps, ii)),
-                   Ri = null !== ei.weeklyPlayers ? 2 * ei.weeklyPlayers / xz : null === ei.dailyPlays ? 1 / 0 : 2 * ei.dailyPlays,
-                   Wi = Lz(Math.max(fz, Math.min(.1 * ii.fromPlayers, Ri)));
+                 const ZZ = fh(aZ.progressSteps, QZ, aZ.problem);
+                 if (null === ZZ || ZZ.fromPlayers < Vz) return null;
+                 const fZ = sh(ZZ.share, ch(aZ.progressSteps, ZZ)),
+                   sZ = null !== aZ.weeklyPlayers ? 2 * aZ.weeklyPlayers / Rz : null === aZ.dailyPlays ? 1 / 0 : 2 * aZ.dailyPlays,
+                   GZ = Qh(Math.max(kz, Math.min(.1 * ZZ.fromPlayers, sZ)));
```

#### 1173. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14506-L14509` → after: `L14464-L14467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14464-L14467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14464-L14467) · [Before (L14506-L14509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14506-L14509)

```diff
-                     from: ii.from,
-                     to: ii.to,
-                     fromPlayers: ii.fromPlayers,
-                     toPlayers: ii.toPlayers
+                     from: ZZ.from,
+                     to: ZZ.to,
+                     fromPlayers: ZZ.fromPlayers,
+                     toPlayers: ZZ.toPlayers
```

#### 1174. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14511-L14513` → after: `L14469-L14471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14469-L14471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14469-L14471) · [Before (L14511-L14513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14511-L14513)

```diff
-                   selection: ii.selection,
-                   now: Math.round(ii.share),
-                   helped: ui,
+                   selection: ZZ.selection,
+                   now: Math.round(ZZ.share),
+                   helped: fZ,
```

#### 1175. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14516-L14520` → after: `L14474-L14478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14474-L14478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14474-L14478) · [Before (L14516-L14520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14516-L14520)

```diff
-                     at: ii.from,
-                     players: ii.fromPlayers + Wi,
-                     more: Wi,
-                     helpedAt: ii.to,
-                     helpedPlayers: zY(ii.toPlayers, ui, Wi)
+                     at: ZZ.from,
+                     players: ZZ.fromPlayers + GZ,
+                     more: GZ,
+                     helpedAt: ZZ.to,
+                     helpedPlayers: Jh(ZZ.toPlayers, fZ, GZ)
```

#### 1176. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14525-L14530` → after: `L14483-L14488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14483-L14488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14483-L14488) · [Before (L14525-L14530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14525-L14530)

```diff
-                 var li;
-                 const ii = ei.playsPerDay,
-                   ui = vY(ei.dailySeries.plays),
-                   Ui = SY(ei.dailyPlays, ui);
-                 if (null === ii || null === Ui) return null;
-                 const Ri = Math.max(uY(ii.now, ii.typical, 1), ii.now + (null !== (li = null === ui || void 0 === ui ? void 0 : ui.averageMargin) && void 0 !== li ? li : 0));
+                 var yZ;
+                 const ZZ = aZ.playsPerDay,
+                   fZ = vh(aZ.dailySeries.plays),
+                   QZ = uh(aZ.dailyPlays, fZ);
+                 if (null === ZZ || null === QZ) return null;
+                 const sZ = Math.max(Gh(ZZ.now, ZZ.typical, 1), ZZ.now + (null !== (yZ = null === fZ || void 0 === fZ ? void 0 : fZ.averageMargin) && void 0 !== yZ ? yZ : 0));
```

#### 1177. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14535-L14538` → after: `L14493-L14496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14493-L14496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14493-L14496) · [Before (L14535-L14538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14535-L14538)

```diff
-                   now: Math.round(ii.now),
-                   helped: Ri < 1e3 ? Math.round(Ri) : Number(Ri.toPrecision(3)),
-                   wait: "days" === Ui.kind && null !== Ui.swing ? {
-                     ...Ui,
+                   now: Math.round(ZZ.now),
+                   helped: sZ < 1e3 ? Math.round(sZ) : Number(sZ.toPrecision(3)),
+                   wait: "days" === QZ.kind && null !== QZ.swing ? {
+                     ...QZ,
```

#### 1178. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14540-L14541` → after: `L14498-L14499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14498-L14499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14498-L14499) · [Before (L14540-L14541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14540-L14541)

```diff
-                       low: Cz(Ui.swing.low),
-                       high: Cz(Ui.swing.high)
+                       low: ah(QZ.swing.low),
+                       high: ah(QZ.swing.high)
```

#### 1179. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14543` → after: `L14501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14501) · [Before (L14543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14543)

```diff
-                   } : Ui
+                   } : QZ
```

#### 1180. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14547-L14552` → after: `L14505-L14510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14505-L14510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14505-L14510) · [Before (L14547-L14552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14547-L14552)

```diff
-                 var Gi;
-                 const ii = ei.averageSessionMinutes,
-                   ui = vY(ei.dailySeries.sessionMinutes),
-                   Ui = SY(ei.dailyPlays, ui);
-                 if (null === ii || null === Ui) return null;
-                 const Ri = ii => Math.round(10 * ii) / 10;
+                 var rZ;
+                 const ZZ = aZ.averageSessionMinutes,
+                   fZ = vh(aZ.dailySeries.sessionMinutes),
+                   QZ = uh(aZ.dailyPlays, fZ);
+                 if (null === ZZ || null === QZ) return null;
+                 const sZ = ZZ => Math.round(10 * ZZ) / 10;
```

#### 1181. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14557-L14560` → after: `L14515-L14518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14515-L14518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14515-L14518) · [Before (L14557-L14560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14557-L14560)

```diff
-                   now: Ri(ii.now),
-                   helped: Ri(Math.max(uY(ii.now, ii.typical, .1), ii.now + (null !== (Gi = null === ui || void 0 === ui ? void 0 : ui.averageMargin) && void 0 !== Gi ? Gi : 0))),
-                   wait: "days" === Ui.kind && null !== Ui.swing ? {
-                     ...Ui,
+                   now: sZ(ZZ.now),
+                   helped: sZ(Math.max(Gh(ZZ.now, ZZ.typical, .1), ZZ.now + (null !== (rZ = null === fZ || void 0 === fZ ? void 0 : fZ.averageMargin) && void 0 !== rZ ? rZ : 0))),
+                   wait: "days" === QZ.kind && null !== QZ.swing ? {
+                     ...QZ,
```

#### 1182. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14562-L14563` → after: `L14520-L14521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14520-L14521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14520-L14521) · [Before (L14562-L14563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14562-L14563)

```diff
-                       low: Ri(Ui.swing.low),
-                       high: Ri(Ui.swing.high)
+                       low: sZ(QZ.swing.low),
+                       high: sZ(QZ.swing.high)
```

#### 1183. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14565` → after: `L14523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14523) · [Before (L14565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14565)

```diff
-                   } : Ui
+                   } : QZ
```

#### 1184. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14569-L14572` → after: `L14527-L14530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14527-L14530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14527-L14530) · [Before (L14569-L14572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14569-L14572)

```diff
-                 const ii = ei.sessionsPerPlayer,
-                   ui = null === ii ? null : IY(ii.days, ei.dailyPlays);
-                 if (null === ii || null === ui) return null;
-                 const Ui = ii => Math.round(100 * ii) / 100;
+                 const ZZ = aZ.sessionsPerPlayer,
+                   fZ = null === ZZ ? null : Kh(ZZ.days, aZ.dailyPlays);
+                 if (null === ZZ || null === fZ) return null;
+                 const QZ = ZZ => Math.round(100 * ZZ) / 100;
```

#### 1185. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14576` → after: `L14534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14534) · [Before (L14576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14576)

```diff
-                     days: ii.days
+                     days: ZZ.days
```

#### 1186. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14578-L14580` → after: `L14536-L14538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14536-L14538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14536-L14538) · [Before (L14578-L14580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14578-L14580)

```diff
-                   now: Ui(ii.now),
-                   helped: Ui(ii.now + Math.max(.05, null === ii.typical ? 0 : (ii.typical - ii.now) * Kz)),
-                   wait: ui
+                   now: QZ(ZZ.now),
+                   helped: QZ(ZZ.now + Math.max(.05, null === ZZ.typical ? 0 : (ZZ.typical - ZZ.now) * Yz)),
+                   wait: fZ
```

#### 1187. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14586-L14590` → after: `L14544-L14548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14544-L14548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14544-L14548) · [Before (L14586-L14590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14586-L14590)

```diff
-           }(li, ii, [null !== (Ri = ii.title) && void 0 !== Ri ? Ri : "", ...wz(ii), null !== (Wi = ii.target) && void 0 !== Wi ? Wi : ""].join("\n"), ui);
-           if (null === Gi) return null;
-           const Ii = XY(ii, Ui, li, Gi.now);
-           let vi = null === Ii ? Gi.helped : Math.min(Gi.helped, Ii);
-           if (null !== Ii && Ii - vi < (vi - Gi.now) / 2 && (vi = Ii), vi <= Gi.now) return null;
+           }(yZ, ZZ, [null !== (sZ = ZZ.title) && void 0 !== sZ ? sZ : "", ...Bz(ZZ), null !== (GZ = ZZ.target) && void 0 !== GZ ? GZ : ""].join("\n"), fZ);
+           if (null === rZ) return null;
+           const NZ = oh(ZZ, QZ, yZ, rZ.now);
+           let gZ = null === NZ ? rZ.helped : Math.min(rZ.helped, NZ);
+           if (null !== NZ && NZ - gZ < (gZ - rZ.now) / 2 && (gZ = NZ), gZ <= rZ.now) return null;
```

#### 1188. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14592-L14596` → after: `L14550-L14554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14550-L14554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14550-L14554) · [Before (L14592-L14596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14592-L14596)

```diff
-             measure: Si
-           } = Gi, Pi = "players" === Gi.wait.kind && "progressStep" === Si.kind ? {
-             ...Gi.wait,
-             helpedPlayers: zY(Si.toPlayers, vi, Gi.wait.more)
-           } : Gi.wait;
+             measure: IZ
+           } = rZ, CZ = "players" === rZ.wait.kind && "progressStep" === IZ.kind ? {
+             ...rZ.wait,
+             helpedPlayers: Jh(IZ.toPlayers, gZ, rZ.wait.more)
+           } : rZ.wait;
```

#### 1189. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14598-L14604` → after: `L14556-L14562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14556-L14562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14556-L14562) · [Before (L14598-L14604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14598-L14604)

```diff
-             statKey: li,
-             ...Gi,
-             selection: null !== (mi = Gi.selection) && void 0 !== mi ? mi : null,
-             helped: vi,
-             goal: Ii,
-             wait: Pi,
-             undo: PY(ii.code, ei)
+             statKey: yZ,
+             ...rZ,
+             selection: null !== (pZ = rZ.selection) && void 0 !== pZ ? pZ : null,
+             helped: gZ,
+             goal: NZ,
+             wait: CZ,
+             undo: qh(ZZ.code, aZ)
```

#### 1190. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14608-L14609` → after: `L14566-L14567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14566-L14567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14566-L14567) · [Before (L14608-L14609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14608-L14609)

```diff
-         function zY(ii, ui, Ui) {
-           return Math.round(ii + ui / 100 * Ui)
+         function Jh(ZZ, fZ, QZ) {
+           return Math.round(ZZ + fZ / 100 * QZ)
```

#### 1191. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14612-L14618` → after: `L14570-L14576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14570-L14576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14570-L14576) · [Before (L14612-L14618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14612-L14618)

```diff
-         function YY(ii, ui) {
-           return function(ii) {
-             if (0 === ii.length) return null;
-             const ui = [...ii].sort(((ii, ui) => ii - ui)),
-               Ui = Math.floor(ui.length / 2);
-             return ui.length % 2 === 1 ? ui[Ui] : (ui[Ui - 1] + ui[Ui]) / 2
-           }(ii.filter((ii => ii !== ui && ii.group === ui.group && !ii.isBranch && ii.fromPlayers >= Nz)).map((ii => ii.share)))
+         function ch(ZZ, fZ) {
+           return function(ZZ) {
+             if (0 === ZZ.length) return null;
+             const fZ = [...ZZ].sort(((ZZ, fZ) => ZZ - fZ)),
+               QZ = Math.floor(fZ.length / 2);
+             return fZ.length % 2 === 1 ? fZ[QZ] : (fZ[QZ - 1] + fZ[QZ]) / 2
+           }(ZZ.filter((ZZ => ZZ !== fZ && ZZ.group === fZ.group && !ZZ.isBranch && ZZ.fromPlayers >= Vz)).map((ZZ => ZZ.share)))
```

#### 1192. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14621-L14622` → after: `L14579-L14580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14579-L14580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14579-L14580) · [Before (L14621-L14622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14621-L14622)

```diff
-         function dY(ii) {
-           return ii.toLocaleString("en-US", {
+         function bh(ZZ) {
+           return ZZ.toLocaleString("en-US", {
```

#### 1193. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14627-L14628` → after: `L14585-L14586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14585-L14586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14585-L14586) · [Before (L14627-L14628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14627-L14628)

```diff
-         function sY(ii, ui) {
-           return 1 === ii ? ui("last 1 minute or more") : `${ui("last")} ${ii} ${ui("minutes or more")}`
+         function Ah(ZZ, fZ) {
+           return 1 === ZZ ? fZ("last 1 minute or more") : `${fZ("last")} ${ZZ} ${fZ("minutes or more")}`
```

#### 1194. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14631` → after: `L14589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14589) · [Before (L14631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14631)

```diff
-         function OY(ii) {
+         function Wh(ZZ) {
```

#### 1195. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14633-L14634` → after: `L14591-L14592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14591-L14592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14591-L14592) · [Before (L14633-L14634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14633-L14634)

```diff
-             stat: ii.statKey,
-             selection: ii.selection
+             stat: ZZ.statKey,
+             selection: ZZ.selection
```

#### 1196. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14638` → after: `L14596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14596) · [Before (L14638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14638)

```diff
-         function tY(ii, ui) {
+         function Sh(ZZ, fZ) {
```

#### 1197. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14640-L14645` → after: `L14598-L14603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14598-L14603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14598-L14603) · [Before (L14640-L14645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14640-L14645)

```diff
-             measure: Ui,
-             now: ei,
-             wait: Ri
-           } = ii, Wi = "players" === Ri.kind || 7 === Ri.days ? ui("in a week") : `${ui("in")} ${Ri.days} ${ui("days")}`;
-           let mi;
-           switch (Ui.kind) {
+             measure: QZ,
+             now: aZ,
+             wait: sZ
+           } = ZZ, GZ = "players" === sZ.kind || 7 === sZ.days ? fZ("in a week") : `${fZ("in")} ${sZ.days} ${fZ("days")}`;
+           let pZ;
+           switch (QZ.kind) {
```

#### 1198. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14647` → after: `L14605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14605) · [Before (L14647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14647)

```diff
-               mi = [`${ui("if more than")} ${ei} ${ui("in 100")} ${ui("sessions")} ${sY(Ui.minutes,ui)}`];
+               pZ = [`${fZ("if more than")} ${aZ} ${fZ("in 100")} ${fZ("sessions")} ${Ah(QZ.minutes,fZ)}`];
```

#### 1199. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14650-L14654` → after: `L14608-L14612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14608-L14612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14608-L14612) · [Before (L14650-L14654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14650-L14654)

```diff
-               mi = [`${ui("if more players at")} `, {
-                 code: Ui.from
-               }, ` ${ui("reach")} `, {
-                 code: Ui.to
-               }, Ui.isOrLater ? ` ${ui("or a later one")}` : "", ` ${ui("than now")} (${ei} ${ui("in 100")})`];
+               pZ = [`${fZ("if more players at")} `, {
+                 code: QZ.from
+               }, ` ${fZ("reach")} `, {
+                 code: QZ.to
+               }, QZ.isOrLater ? ` ${fZ("or a later one")}` : "", ` ${fZ("than now")} (${aZ} ${fZ("in 100")})`];
```

#### 1200. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14657` → after: `L14615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14615) · [Before (L14657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14657)

```diff
-               mi = [`${ui("if more players at")} ${Ui.from} ${ui("reach")} ${Ui.to} ${ui("than now")} (${ei} ${ui("in 100")})`];
+               pZ = [`${fZ("if more players at")} ${QZ.from} ${fZ("reach")} ${QZ.to} ${fZ("than now")} (${aZ} ${fZ("in 100")})`];
```

#### 1201. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14660` → after: `L14618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14618) · [Before (L14660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14660)

```diff
-               mi = [ui("if most days have more plays than now")];
+               pZ = [fZ("if most days have more plays than now")];
```

#### 1202. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14663` → after: `L14621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14621) · [Before (L14663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14663)

```diff
-               mi = [`${ui("if sessions last longer than now")} (${dY(ei)} ${ui("minutes")})`];
+               pZ = [`${fZ("if sessions last longer than now")} (${bh(aZ)} ${fZ("minutes")})`];
```

#### 1203. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14666-L14689` → after: `L14624-L14647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14624-L14647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14624-L14647) · [Before (L14666-L14689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14666-L14689)

```diff
-               mi = [ui("if players come back more often than now")]
-           }
-           return [`${ui("Check")} `, OY(ii), ` ${Wi}: `, ...mi, `, ${ui("it helped")}.`]
-         }
-         const TY = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i,
-           qY = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i,
-           hY = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengthen|increase|decrease|reduce|fix|replace)\b/i;
- 
-         function gY(ii) {
-           return TY.test(ii) || qY.test(ii) && !hY.test(ii)
-         }
- 
-         function rY(ii) {
-           let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           const Ui = ii.steps.filter((ii => gY(ii.text))),
-             ei = new Set(ui ? Ui.slice(1) : Ui);
- ... (8 more removed lines; see GitHub link above)
+               pZ = [fZ("if players come back more often than now")]
+           }
+           return [`${fZ("Check")} `, Wh(ZZ), ` ${GZ}: `, ...pZ, `, ${fZ("it helped")}.`]
+         }
+         const Lh = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i,
+           eh = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i,
+           Mh = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengthen|increase|decrease|reduce|fix|replace)\b/i;
+ 
+         function Xh(ZZ) {
+           return Lh.test(ZZ) || eh.test(ZZ) && !Mh.test(ZZ)
+         }
+ 
+         function dh(ZZ) {
+           let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           const QZ = ZZ.steps.filter((ZZ => Xh(ZZ.text))),
+             aZ = new Set(fZ ? QZ.slice(1) : QZ);
+ ... (8 more added lines; see GitHub link above)
```

#### 1204. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14693-L14733` → after: `L14651-L14691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14651-L14691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14651-L14691) · [Before (L14693-L14733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14693-L14733)

```diff
-             ...ii,
-             blocks: Wi,
-             steps: ii.steps.filter(Ri)
-           }
-         }
-         const kY = BG,
-           jY = 10,
-           nY = 3,
-           VY = 8,
-           HY = /tutorial|onboarding/i,
-           EY = /event|flow|heatmap|order players/i,
-           fY = .15,
-           NY = .1,
-           yY = 3,
-           KY = .25,
-           cY = .1,
- ... (25 more removed lines; see GitHub link above)
+             ...ZZ,
+             blocks: GZ,
+             steps: ZZ.steps.filter(sZ)
+           }
+         }
+         const Eh = ZN,
+           th = 10,
+           ih = 3,
+           Hh = 8,
+           Ph = /tutorial|onboarding/i,
+           Uh = /event|flow|heatmap|order players/i,
+           kh = .15,
+           Vh = .1,
+           Dh = 3,
+           Yh = .25,
+           Oh = .1,
+ ... (25 more added lines; see GitHub link above)
```

#### 1205. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14735` → after: `L14693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14693) · [Before (L14735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14735)

```diff
-               Ri = (ii, ui) => {
+               sZ = (ZZ, fZ) => {
```

#### 1206. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14737-L14741` → after: `L14695-L14699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14695-L14699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14695-L14699) · [Before (L14737-L14741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14737-L14741)

```diff
-                   from: MY(ii.from),
-                   to: MY(ii.to),
-                   isOrLater: ii.isOrLater,
-                   fromPlayers: ii.fromPlayers,
-                   lost: ii.lost,
+                   from: xh(ZZ.from),
+                   to: xh(ZZ.to),
+                   isOrLater: ZZ.isOrLater,
+                   fromPlayers: ZZ.fromPlayers,
+                   lost: ZZ.lost,
```

#### 1207. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14745-L14747` → after: `L14703-L14705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14703-L14705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14703-L14705) · [Before (L14745-L14747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14745-L14747)

```diff
-                   share: ii.share,
-                   players: (Ui = ii.fromPlayers, mi > 0 ? Math.min(Ui, mi) : Ui),
-                   later: ui
+                   share: ZZ.share,
+                   players: (QZ = ZZ.fromPlayers, pZ > 0 ? Math.min(QZ, pZ) : QZ),
+                   later: fZ
```

#### 1208. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14749` → after: `L14707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14707) · [Before (L14749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14749)

```diff
-                 var Ui
+                 var QZ
```

#### 1209. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14751-L14758` → after: `L14709-L14716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14709-L14716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14709-L14716) · [Before (L14751-L14758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14751-L14758)

```diff
-               li = [Wi.step, Wi.mostLost, ii.lowestShare].filter((ii => null !== ii && ei.includes(ii)));
-             return [...new Set(li)].map((ui => {
-               const Ui = function(ii, ui) {
-                   const Ui = new Set([ui]),
-                     ei = [ui];
-                   for (; ei.length > 0;) {
-                     const ui = ei.shift();
-                     for (const Ri of ii) Ri.from !== ui || Ui.has(Ri.to) || (Ui.add(Ri.to), ei.push(Ri.to))
+               yZ = [GZ.step, GZ.mostLost, ZZ.lowestShare].filter((ZZ => null !== ZZ && aZ.includes(ZZ)));
+             return [...new Set(yZ)].map((fZ => {
+               const QZ = function(ZZ, fZ) {
+                   const QZ = new Set([fZ]),
+                     aZ = [fZ];
+                   for (; aZ.length > 0;) {
+                     const fZ = aZ.shift();
+                     for (const sZ of ZZ) sZ.from !== fZ || QZ.has(sZ.to) || (QZ.add(sZ.to), aZ.push(sZ.to))
```

#### 1210. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14760-L14763` → after: `L14718-L14721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14718-L14721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14718-L14721) · [Before (L14760-L14763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14760-L14763)

```diff
-                   return Ui
-                 }(ii.steps, ui.to),
-                 Wi = ei.filter((ii => ii !== ui && Ui.has(ii.from)));
-               return Ri(ui, Wi.map((ii => Ri(ii, []))))
+                   return QZ
+                 }(ZZ.steps, fZ.to),
+                 GZ = aZ.filter((ZZ => ZZ !== fZ && QZ.has(ZZ.from)));
+               return sZ(fZ, GZ.map((ZZ => sZ(ZZ, []))))
```

#### 1211. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14766` → after: `L14724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14724) · [Before (L14766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14766)

```diff
-           if ("progressStep" === (null === Wi || void 0 === Wi ? void 0 : Wi.kind)) {
+           if ("progressStep" === (null === GZ || void 0 === GZ ? void 0 : GZ.kind)) {
```

#### 1212. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14768-L14774` → after: `L14726-L14732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14726-L14732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14726-L14732) · [Before (L14768-L14774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14768-L14774)

```diff
-               progression: ii
-             } = Wi, ui = ii.values[0].players, Ui = ii.steps.filter((ii => ii.from.players >= ui * NY)), ei = (Ui, ei) => ({
-               from: AY(ii.eventType, Ui.from.value),
-               to: AY(ii.eventType, Ui.to.value),
-               isOrLater: Ui.reached > Ui.to.players,
-               fromPlayers: Ui.from.players,
-               lost: Ui.lost,
+               progression: ZZ
+             } = GZ, fZ = ZZ.values[0].players, QZ = ZZ.steps.filter((ZZ => ZZ.from.players >= fZ * Vh)), aZ = (QZ, aZ) => ({
+               from: lh(ZZ.eventType, QZ.from.value),
+               to: lh(ZZ.eventType, QZ.to.value),
+               isOrLater: QZ.reached > QZ.to.players,
+               fromPlayers: QZ.from.players,
+               lost: QZ.lost,
```

#### 1213. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14778-L14779` → after: `L14736-L14737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14736-L14737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14736-L14737) · [Before (L14778-L14779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14778-L14779)

```diff
-                 gameCategory: ii.gameCategory,
-                 eventType: ii.eventType,
+                 gameCategory: ZZ.gameCategory,
+                 eventType: ZZ.eventType,
```

#### 1214. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14782-L14786` → after: `L14740-L14744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14740-L14744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14740-L14744) · [Before (L14782-L14786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14782-L14786)

```diff
-               share: Ui.share,
-               players: Ui.from.players * Math.min(1, ui > 0 && mi > 0 ? mi / ui : 1),
-               later: ei
-             }), Ri = [Wi.step, Wi.mostLost, ii.lowestShare].filter((ii => null !== ii && Ui.includes(ii)));
-             return [...new Set(Ri)].map((ii => ei(ii, Ui.slice(Ui.indexOf(ii) + 1).map((ii => ei(ii, []))))))
+               share: QZ.share,
+               players: QZ.from.players * Math.min(1, fZ > 0 && pZ > 0 ? pZ / fZ : 1),
+               later: aZ
+             }), sZ = [GZ.step, GZ.mostLost, ZZ.lowestShare].filter((ZZ => null !== ZZ && QZ.includes(ZZ)));
+             return [...new Set(sZ)].map((ZZ => aZ(ZZ, QZ.slice(QZ.indexOf(ZZ) + 1).map((ZZ => aZ(ZZ, []))))))
```

#### 1215. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14791-L14808` → after: `L14749-L14766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14749-L14766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14749-L14766) · [Before (L14791-L14808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14791-L14808)

```diff
-         function JY(ii, ui) {
-           const Ui = (0, dG.l)(ii);
-           return Ui.startsWith(`${ui}: `) ? Ui.slice(ui.length + 2) : null
-         }
- 
-         function wY(ii, ui) {
-           var Ui, ei;
-           const Ri = function(ii) {
-             var ui, Ui, ei, Ri;
-             const Wi = null !== (ui = null === (Ui = ii.playerTotals) || void 0 === Ui ? void 0 : Ui.playerTotals) && void 0 !== ui ? ui : {},
-               mi = null !== (ei = null === (Ri = ii.flow) || void 0 === Ri ? void 0 : Ri.edges) && void 0 !== ei ? ei : [];
-             let li = null;
-             return (0, dG.d)(Wi, ((ui, Ui, ei) => {
-               var Ri;
-               const Wi = null === (Ri = ii.worldCode) || void 0 === Ri ? void 0 : Ri.events.find((ii => ii.isLiteralType && ii.eventType === Ui));
-               if (!HY.test(Ui) || void 0 === Wi || null !== Wi.valueExpression) return;
- ... (2 more removed lines; see GitHub link above)
+         function jh(ZZ, fZ) {
+           const QZ = (0, br.k)(ZZ);
+           return QZ.startsWith(`${fZ}: `) ? QZ.slice(fZ.length + 2) : null
+         }
+ 
+         function Bh(ZZ, fZ) {
+           var QZ, aZ;
+           const sZ = function(ZZ) {
+             var fZ, QZ, aZ, sZ;
+             const GZ = null !== (fZ = null === (QZ = ZZ.playerTotals) || void 0 === QZ ? void 0 : QZ.playerTotals) && void 0 !== fZ ? fZ : {},
+               pZ = null !== (aZ = null === (sZ = ZZ.flow) || void 0 === sZ ? void 0 : sZ.edges) && void 0 !== aZ ? aZ : [];
+             let yZ = null;
+             return (0, br.b)(GZ, ((fZ, QZ, aZ) => {
+               var sZ;
+               const GZ = null === (sZ = ZZ.worldCode) || void 0 === sZ ? void 0 : sZ.events.find((ZZ => ZZ.isLiteralType && ZZ.eventType === QZ));
+               if (!Ph.test(QZ) || void 0 === GZ || null !== GZ.valueExpression) return;
+ ... (2 more added lines; see GitHub link above)
```

#### 1216. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14810-L14811` → after: `L14768-L14769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14768-L14769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14768-L14769) · [Before (L14810-L14811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14810-L14811)

```diff
-                     value: ui,
-                     players: Ui
+                     value: fZ,
+                     players: QZ
```

#### 1217. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14813-L14814` → after: `L14771-L14772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14771-L14772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14771-L14772) · [Before (L14813-L14814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14813-L14814)

```diff
-                 })).sort(((ii, ui) => ui.players - ii.players)),
-                 Ii = new Map(Gi.map(((ii, ui) => {
+                 })).sort(((ZZ, fZ) => fZ.players - ZZ.players)),
+                 NZ = new Map(rZ.map(((ZZ, fZ) => {
```

#### 1218. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14816-L14818` → after: `L14774-L14776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14774-L14776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14774-L14776) · [Before (L14816-L14818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14816-L14818)

```diff
-                     value: Ui
-                   } = ii;
-                   return [Ui, ui]
+                     value: QZ
+                   } = ZZ;
+                   return [QZ, fZ]
```

#### 1219. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14820` → after: `L14778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14778) · [Before (L14820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14820)

```diff
-                 vi = Gi.every((ii => {
+                 gZ = rZ.every((ZZ => {
```

#### 1220. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14822-L14824` → after: `L14780-L14782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14780-L14782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14780-L14782) · [Before (L14822-L14824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14822-L14824)

```diff
-                     value: ui
-                   } = ii;
-                   return Wi.values.includes(ui)
+                     value: fZ
+                   } = ZZ;
+                   return GZ.values.includes(fZ)
```

#### 1221. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14826` → after: `L14784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14784) · [Before (L14826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14826)

```diff
-                 Si = Gi.slice(1).every(((ii, ui) => {
+                 IZ = rZ.slice(1).every(((ZZ, fZ) => {
```

#### 1222. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14828-L14830` → after: `L14786-L14788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14786-L14788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14786-L14788) · [Before (L14828-L14830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14828-L14830)

```diff
-                     players: Ui
-                   } = ii;
-                   return Ui < Gi[ui].players
+                     players: QZ
+                   } = ZZ;
+                   return QZ < rZ[fZ].players
```

#### 1223. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14832-L14836` → after: `L14790-L14794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14790-L14794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14790-L14794) · [Before (L14832-L14836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14832-L14836)

```diff
-                 Pi = mi.some((ii => {
-                   var ui, ei;
-                   const Ri = Ii.get(null !== (ui = JY(ii.from, Ui)) && void 0 !== ui ? ui : ""),
-                     Wi = Ii.get(null !== (ei = JY(ii.to, Ui)) && void 0 !== ei ? ei : "");
-                   return void 0 !== Ri && void 0 !== Wi && Ri > Wi
+                 CZ = pZ.some((ZZ => {
+                   var fZ, aZ;
+                   const sZ = NZ.get(null !== (fZ = jh(ZZ.from, QZ)) && void 0 !== fZ ? fZ : ""),
+                     GZ = NZ.get(null !== (aZ = jh(ZZ.to, QZ)) && void 0 !== aZ ? aZ : "");
+                   return void 0 !== sZ && void 0 !== GZ && sZ > GZ
```

#### 1224. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14838-L14842` → after: `L14796-L14800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14796-L14800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14796-L14800) · [Before (L14838-L14842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14838-L14842)

```diff
-                 Di = null === li || Gi[0].players > li.values[0].players;
-               Gi.length >= nY && vi && Si && !Pi && Di && (li = {
-                 gameCategory: ui,
-                 eventType: Ui,
-                 values: Gi
+                 KZ = null === yZ || rZ[0].players > yZ.values[0].players;
+               rZ.length >= ih && gZ && IZ && !CZ && KZ && (yZ = {
+                 gameCategory: fZ,
+                 eventType: QZ,
+                 values: rZ
```

#### 1225. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14844-L14847` → after: `L14802-L14805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14802-L14805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14802-L14805) · [Before (L14844-L14847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14844-L14847)

```diff
-             })), li
-           }(ii);
-           if (null === Ri) return [];
-           const Wi = null !== (Ui = null === (ei = ii.stats) || void 0 === ei ? void 0 : ei.rankingWindow.uniquePlayers) && void 0 !== Ui ? Ui : 0,
+             })), yZ
+           }(ZZ);
+           if (null === sZ) return [];
+           const GZ = null !== (QZ = null === (aZ = ZZ.stats) || void 0 === aZ ? void 0 : aZ.rankingWindow.uniquePlayers) && void 0 !== QZ ? QZ : 0,
```

#### 1226. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14849-L14855` → after: `L14807-L14813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14807-L14813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14807-L14813) · [Before (L14849-L14855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14849-L14855)

```diff
-               values: mi,
-               eventType: li
-             } = Ri,
-             Gi = mi[0].players,
-             Ii = {
-               gameCategory: Ri.gameCategory,
-               eventType: li,
+               values: pZ,
+               eventType: yZ
+             } = sZ,
+             rZ = pZ[0].players,
+             NZ = {
+               gameCategory: sZ.gameCategory,
+               eventType: yZ,
```

#### 1227. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14858-L14863` → after: `L14816-L14821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14816-L14821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14816-L14821) · [Before (L14858-L14863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14858-L14863)

```diff
-             vi = mi.slice(1).flatMap(((ii, Ui) => {
-               const ei = mi[Ui];
-               return ei.players >= ui && ei.players >= Gi * NY ? [{
-                 from: ei,
-                 to: ii,
-                 lost: ei.players - ii.players
+             gZ = pZ.slice(1).flatMap(((ZZ, QZ) => {
+               const aZ = pZ[QZ];
+               return aZ.players >= fZ && aZ.players >= rZ * Vh ? [{
+                 from: aZ,
+                 to: ZZ,
+                 lost: aZ.players - ZZ.players
```

#### 1228. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14866-L14868` → after: `L14824-L14826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14824-L14826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14824-L14826) · [Before (L14866-L14868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14866-L14868)

```diff
-             Si = (ii, ui) => ({
-               from: ii.from.value,
-               to: ii.to.value,
+             IZ = (ZZ, fZ) => ({
+               from: ZZ.from.value,
+               to: ZZ.to.value,
```

#### 1229. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14870-L14871` → after: `L14828-L14829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14828-L14829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14828-L14829) · [Before (L14870-L14871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14870-L14871)

```diff
-               fromPlayers: ii.from.players,
-               lost: ii.lost,
+               fromPlayers: ZZ.from.players,
+               lost: ZZ.lost,
```

#### 1230. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14874-L14878` → after: `L14832-L14836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14832-L14836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14832-L14836) · [Before (L14874-L14878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14874-L14878)

```diff
-               selection: Ii,
-               group: li,
-               share: ii.to.players / ii.from.players,
-               players: ii.from.players * Math.min(1, Gi > 0 && Wi > 0 ? Wi / Gi : 1),
-               later: ui
+               selection: NZ,
+               group: yZ,
+               share: ZZ.to.players / ZZ.from.players,
+               players: ZZ.from.players * Math.min(1, rZ > 0 && GZ > 0 ? GZ / rZ : 1),
+               later: fZ
```

#### 1231. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14880-L14885` → after: `L14838-L14843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14838-L14843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14838-L14843) · [Before (L14880-L14885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14880-L14885)

```diff
-             Pi = [...vi].sort(((ii, ui) => ui.lost - ii.lost))[0],
-             Di = [...vi].sort(((ii, ui) => ii.to.players / ii.from.players - ui.to.players / ui.from.players))[0];
-           return [...new Set([Pi, Di])].flatMap((ii => {
-             if (void 0 === ii) return [];
-             const ui = vi.slice(vi.indexOf(ii) + 1).map((ii => Si(ii, [])));
-             return [Si(ii, ui)]
+             CZ = [...gZ].sort(((ZZ, fZ) => fZ.lost - ZZ.lost))[0],
+             KZ = [...gZ].sort(((ZZ, fZ) => ZZ.to.players / ZZ.from.players - fZ.to.players / fZ.from.players))[0];
+           return [...new Set([CZ, KZ])].flatMap((ZZ => {
+             if (void 0 === ZZ) return [];
+             const fZ = gZ.slice(gZ.indexOf(ZZ) + 1).map((ZZ => IZ(ZZ, [])));
+             return [IZ(ZZ, fZ)]
```

#### 1232. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14889` → after: `L14847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14847) · [Before (L14889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14889)

```diff
-         function BY(ii, ui) {
+         function Zo(ZZ, fZ) {
```

#### 1233. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14891-L14897` → after: `L14849-L14855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14849-L14855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14849-L14855) · [Before (L14891-L14897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14891-L14897)

```diff
-             share: Ui,
-             players: ei,
-             later: Ri,
-             ...Wi
-           } = ii, mi = 1 - Ui - fY;
-           return mi > 0 && ei >= ui && Wi.fromPlayers >= ui ? {
-             ...Wi,
+             share: QZ,
+             players: aZ,
+             later: sZ,
+             ...GZ
+           } = ZZ, pZ = 1 - QZ - kh;
+           return pZ > 0 && aZ >= fZ && GZ.fromPlayers >= fZ ? {
+             ...GZ,
```

#### 1234. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14899` → after: `L14857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14857) · [Before (L14899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14899)

```diff
-             score: mi * ei
+             score: pZ * aZ
```

#### 1235. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14903-L14908` → after: `L14861-L14866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14861-L14866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14861-L14866) · [Before (L14903-L14908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14903-L14908)

```diff
-         function pY(ii, ui, Ui, ei, Ri, Wi) {
-           if (Ui.length < nY || Ui[0].players < ei) return null;
-           const mi = Ui.slice(1).flatMap(((ii, ui) => {
-             const Wi = Ui[ui],
-               mi = Ri > 0 ? Math.min(Wi.players, Ri) : Wi.players;
-             return Wi.players >= ei ? [(1 - Math.min(1, ii.players / Wi.players) - fY) * mi] : []
+         function fo(ZZ, fZ, QZ, aZ, sZ, GZ) {
+           if (QZ.length < ih || QZ[0].players < aZ) return null;
+           const pZ = QZ.slice(1).flatMap(((ZZ, fZ) => {
+             const GZ = QZ[fZ],
+               pZ = sZ > 0 ? Math.min(GZ.players, sZ) : GZ.players;
+             return GZ.players >= aZ ? [(1 - Math.min(1, ZZ.players / GZ.players) - kh) * pZ] : []
```

#### 1236. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14912-L14929` → after: `L14870-L14887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14870-L14887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14870-L14887) · [Before (L14912-L14929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14912-L14929)

```diff
-             eventType: ii,
-             order: ui,
-             values: Ui.slice(0, VY),
-             hasMore: Ui.length > VY,
-             selection: Wi,
-             score: (0, Gi.V)(mi, 0)
-           }
-         }
- 
-         function LY(ii, ui, Ui) {
-           var ei, Ri, Wi, mi;
-           const li = null !== (ei = null === (Ri = ii.stats) || void 0 === Ri ? void 0 : Ri.rankingWindow.uniquePlayers) && void 0 !== ei ? ei : 0,
-             Gi = null !== (Wi = null === (mi = ui.dropoff) || void 0 === mi ? void 0 : mi.mostAboveMedian) && void 0 !== Wi ? Wi : null;
-           if (null === Gi || li < Ui) return null;
-           const Ii = PP(Gi);
-           if (null === Ii.medianEndedPercent) return null;
- ... (2 more removed lines; see GitHub link above)
+             eventType: ZZ,
+             order: fZ,
+             values: QZ.slice(0, Hh),
+             hasMore: QZ.length > Hh,
+             selection: GZ,
+             score: (0, rZ.T)(pZ, 0)
+           }
+         }
+ 
+         function Qo(ZZ, fZ, QZ) {
+           var aZ, sZ, GZ, pZ;
+           const yZ = null !== (aZ = null === (sZ = ZZ.stats) || void 0 === sZ ? void 0 : sZ.rankingWindow.uniquePlayers) && void 0 !== aZ ? aZ : 0,
+             rZ = null !== (GZ = null === (pZ = fZ.dropoff) || void 0 === pZ ? void 0 : pZ.mostAboveMedian) && void 0 !== GZ ? GZ : null;
+           if (null === rZ || yZ < QZ) return null;
+           const NZ = qC(rZ);
+           if (null === NZ.medianEndedPercent) return null;
+ ... (2 more added lines; see GitHub link above)
```

#### 1237. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14931-L14934` → after: `L14889-L14892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14889-L14892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14889-L14892) · [Before (L14931-L14934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14931-L14934)

```diff
-             minute: Ii.minute,
-             ended: Ii.endedPercent,
-             typicalEnded: Ii.medianEndedPercent,
-             score: vi / 100 * li
+             minute: NZ.minute,
+             ended: NZ.endedPercent,
+             typicalEnded: NZ.medianEndedPercent,
+             score: gZ / 100 * yZ
```

#### 1238. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14938-L14939` → after: `L14896-L14897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14896-L14897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14896-L14897) · [Before (L14938-L14939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14938-L14939)

```diff
-         function CY(ii, ui) {
-           const Ui = 1 === ii.events.filter((ii => ii.eventType === ui.eventType)).length;
+         function ao(ZZ, fZ) {
+           const QZ = 1 === ZZ.events.filter((ZZ => ZZ.eventType === fZ.eventType)).length;
```

#### 1239. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14941-L14943` → after: `L14899-L14901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14899-L14901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14899-L14901) · [Before (L14941-L14943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14941-L14943)

```diff
-             gameCategory: ii.gameCategoryId,
-             eventType: ui.eventType,
-             eventValue: Ui ? null : ui.eventValue
+             gameCategory: ZZ.gameCategoryId,
+             eventType: fZ.eventType,
+             eventValue: QZ ? null : fZ.eventValue
```

#### 1240. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14947-L14951` → after: `L14905-L14909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14905-L14909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14905-L14909) · [Before (L14947-L14951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14947-L14951)

```diff
-         function ud(ii, ui) {
-           var Ui, ei;
-           const Ri = null !== (Ui = null === (ei = ii.stats) || void 0 === ei ? void 0 : ei.rankingWindow.uniquePlayers) && void 0 !== Ui ? Ui : 0,
-             Wi = [...ii.heatmaps].sort(((ii, ui) => ui.players.totalCount - ii.players.totalCount))[0];
-           if (void 0 === Wi || Ri < ui) return null;
+         function so(ZZ, fZ) {
+           var QZ, aZ;
+           const sZ = null !== (QZ = null === (aZ = ZZ.stats) || void 0 === aZ ? void 0 : aZ.rankingWindow.uniquePlayers) && void 0 !== QZ ? QZ : 0,
+             GZ = [...ZZ.heatmaps].sort(((ZZ, fZ) => fZ.players.totalCount - ZZ.players.totalCount))[0];
+           if (void 0 === GZ || sZ < fZ) return null;
```

#### 1241. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14953-L14960` → after: `L14911-L14918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14911-L14918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14911-L14918) · [Before (L14953-L14960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14953-L14960)

```diff
-             areas: mi,
-             total: li
-           } = VD(Wi.players), Gi = mi[0];
-           if (void 0 === Gi || li <= 0 || Gi.count / li < KY) return null;
-           const Ii = ii => ({
-               x: ii.x,
-               z: ii.z,
-               y: ii.busiestY
+             areas: pZ,
+             total: yZ
+           } = HK(GZ.players), rZ = pZ[0];
+           if (void 0 === rZ || yZ <= 0 || rZ.count / yZ < Yh) return null;
+           const NZ = ZZ => ({
+               x: ZZ.x,
+               z: ZZ.z,
+               y: ZZ.busiestY
```

#### 1242. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14962` → after: `L14920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14920) · [Before (L14962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14962)

```diff
-             vi = Gi.count / li;
+             gZ = rZ.count / yZ;
```

#### 1243. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14965-L14970` → after: `L14923-L14928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14923-L14928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14923-L14928) · [Before (L14965-L14970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14965-L14970)

```diff
-             category: Wi.gameCategoryId,
-             square: Ii(Gi),
-             share: vi,
-             next: mi.slice(1, 1 + oY).filter((ii => ii.count / li >= cY)).map((ii => ({
-               square: Ii(ii),
-               share: ii.count / li
+             category: GZ.gameCategoryId,
+             square: NZ(rZ),
+             share: gZ,
+             next: pZ.slice(1, 1 + Fh).filter((ZZ => ZZ.count / yZ >= Oh)).map((ZZ => ({
+               square: NZ(ZZ),
+               share: ZZ.count / yZ
```

#### 1244. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14973` → after: `L14931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14931) · [Before (L14973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14973)

```diff
-               gameCategory: Wi.gameCategoryId,
+               gameCategory: GZ.gameCategoryId,
```

#### 1245. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14977-L14993` → after: `L14935-L14951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14935-L14951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14935-L14951) · [Before (L14977-L14993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14977-L14993)

```diff
-             score: (vi - KY) * Ri
-           }
-         }
-         const Ud = /^(?:checkpoint|wave|island|zone|level)s?$/,
-           ed = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
- 
-         function Rd(ii, ui) {
-           var Ui, ei, Ri, Wi;
-           if (! function(ii) {
-               var ui, Ui, ei, Ri;
-               const Wi = ii.worldCode;
-               return [...(null !== (ui = null === Wi || void 0 === Wi ? void 0 : Wi.functions) && void 0 !== ui ? ui : []).map((ii => ii.name)), ...(null !== (Ui = null === Wi || void 0 === Wi ? void 0 : Wi.constants) && void 0 !== Ui ? Ui : []).map((ii => ii.name)), ...(null !== … [truncated]
-             }(ii)) return null;
-           const mi = ii.heatmaps.some((ii => ii.players.totalCount > 0 || ii.events.some((ii => ii.heatmap.totalCount > 0)))),
-             li = ii.missing.some((ii => EY.test(ii)));
-           if ((null !== (Ui = null === (ei = ii.flow) || void 0 === ei ? void 0 : ei.edges.length) && void 0 !== Ui ? Ui : 0) > 0 || ui.progressions.length > 0 || mi || li) return null;
- ... (1 more removed lines; see GitHub link above)
+             score: (gZ - Yh) * sZ
+           }
+         }
+         const Go = /^(?:checkpoint|wave|island|zone|level)s?$/,
+           po = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
+ 
+         function yo(ZZ, fZ) {
+           var QZ, aZ, sZ, GZ;
+           if (! function(ZZ) {
+               var fZ, QZ, aZ, sZ;
+               const GZ = ZZ.worldCode;
+               return [...(null !== (fZ = null === GZ || void 0 === GZ ? void 0 : GZ.functions) && void 0 !== fZ ? fZ : []).map((ZZ => ZZ.name)), ...(null !== (QZ = null === GZ || void 0 === GZ ? void 0 : GZ.constants) && void 0 !== QZ ? QZ : []).map((ZZ => ZZ.name)), ...(null !== … [truncated]
+             }(ZZ)) return null;
+           const pZ = ZZ.heatmaps.some((ZZ => ZZ.players.totalCount > 0 || ZZ.events.some((ZZ => ZZ.heatmap.totalCount > 0)))),
+             yZ = ZZ.missing.some((ZZ => Uh.test(ZZ)));
+           if ((null !== (QZ = null === (aZ = ZZ.flow) || void 0 === aZ ? void 0 : aZ.edges.length) && void 0 !== QZ ? QZ : 0) > 0 || fZ.progressions.length > 0 || pZ || yZ) return null;
+ ... (1 more added lines; see GitHub link above)
```

#### 1246. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L14996` → after: `L14954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14954) · [Before (L14996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L14996)

```diff
-             line: bS(ii.worldCode, Gi),
+             line: wI(ZZ.worldCode, rZ),
```

#### 1247. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15001-L15014` → after: `L14959-L14972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14959-L14972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14959-L14972) · [Before (L15001-L15014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15001-L15014)

```diff
-         function Wd(ii) {
-           var ui, Ui, ei, Ri;
-           const Wi = sD(ii),
-             mi = null !== (ui = null === (Ui = ii.stats) || void 0 === Ui ? void 0 : Ui.rankingWindow.uniquePlayers) && void 0 !== ui ? ui : 0,
-             li = mi >= jY && mi < kY,
-             Gi = li ? jY : kY,
-             Ii = function(ii, ui) {
-               return ii.flatMap((ii => {
-                 const Ui = BY(ii, ui);
-                 if (null === Ui) return [];
-                 const ei = ii.later.map((ii => BY(ii, ui))).filter((ii => null !== ii && ii.lost >= Ui.lost * xY)).sort(((ii, ui) => ui.lost - ii.lost))[0];
-                 return [void 0 === ei ? Ui : {
-                   ...Ui,
-                   next: ei
+         function ro(ZZ) {
+           var fZ, QZ, aZ, sZ;
+           const GZ = AK(ZZ),
+             pZ = null !== (fZ = null === (QZ = ZZ.stats) || void 0 === QZ ? void 0 : QZ.rankingWindow.uniquePlayers) && void 0 !== fZ ? fZ : 0,
+             yZ = pZ >= th && pZ < Eh,
+             rZ = yZ ? th : Eh,
+             NZ = function(ZZ, fZ) {
+               return ZZ.flatMap((ZZ => {
+                 const QZ = Zo(ZZ, fZ);
+                 if (null === QZ) return [];
+                 const aZ = ZZ.later.map((ZZ => Zo(ZZ, fZ))).filter((ZZ => null !== ZZ && ZZ.lost >= QZ.lost * Rh)).sort(((ZZ, fZ) => fZ.lost - ZZ.lost))[0];
+                 return [void 0 === aZ ? QZ : {
+                   ...QZ,
+                   next: aZ
```

#### 1248. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15016-L15021` → after: `L14974-L14979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14974-L14979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14974-L14979) · [Before (L15016-L15021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15016-L15021)

```diff
-               })).sort(((ii, ui) => ui.score - ii.score)).slice(0, FY)
-             }([...bY(ii, Wi, Gi), ...wY(ii, Gi)], Gi),
-             vi = null !== (ei = li ? function(ii, ui, Ui) {
-               var ei, Ri;
-               const Wi = SP(null !== (ei = null === (Ri = ii.playerTotals) || void 0 === Ri ? void 0 : Ri.playerTotals) && void 0 !== ei ? ei : {}, ui)[0];
-               if (void 0 === Wi) return null;
+               })).sort(((ZZ, fZ) => fZ.score - ZZ.score)).slice(0, Th)
+             }([...wh(ZZ, GZ, rZ), ...Bh(ZZ, rZ)], rZ),
+             gZ = null !== (aZ = yZ ? function(ZZ, fZ, QZ) {
+               var aZ, sZ;
+               const GZ = uC(null !== (aZ = null === (sZ = ZZ.playerTotals) || void 0 === sZ ? void 0 : sZ.playerTotals) && void 0 !== aZ ? aZ : {}, fZ)[0];
+               if (void 0 === GZ) return null;
```

#### 1249. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15023-L15024` → after: `L14981-L14982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14981-L14982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14981-L14982) · [Before (L15023-L15024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15023-L15024)

```diff
-                 eventType: mi
-               } = Wi, li = Wi.values.map((ii => {
+                 eventType: pZ
+               } = GZ, yZ = GZ.values.map((ZZ => {
```

#### 1250. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15026-L15028` → after: `L14984-L14986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14984-L14986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14984-L14986) · [Before (L15026-L15028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15026-L15028)

```diff
-                   value: ui,
-                   players: Ui
-                 } = ii;
+                   value: fZ,
+                   players: QZ
+                 } = ZZ;
```

#### 1251. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15030-L15031` → after: `L14988-L14989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14988-L14989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14988-L14989) · [Before (L15030-L15031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15030-L15031)

```diff
-                   name: AY(mi, ui),
-                   players: Ui
+                   name: lh(pZ, fZ),
+                   players: QZ
```

#### 1252. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15033-L15035` → after: `L14991-L14993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14991-L14993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14991-L14993) · [Before (L15033-L15035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15033-L15035)

```diff
-               })), Gi = {
-                 gameCategory: Wi.gameCategory,
-                 eventType: mi,
+               })), rZ = {
+                 gameCategory: GZ.gameCategory,
+                 eventType: pZ,
```

#### 1253. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15037-L15039` → after: `L14995-L14997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14995-L14997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14995-L14997) · [Before (L15037-L15039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15037-L15039)

```diff
-               }, Ii = pY(mi, "number", li, ui, Ui, Gi), vi = Wi.steps.filter((ii => ii.from.players >= aY && 1 - ii.share > fY)).sort(((ii, ui) => ii.share - ui.share || ui.lost - ii.lost))[0];
-               return "ladder" !== (null === Ii || void 0 === Ii ? void 0 : Ii.kind) || void 0 === vi ? Ii : {
-                 ...Ii,
+               }, NZ = fo(pZ, "number", yZ, fZ, QZ, rZ), gZ = GZ.steps.filter((ZZ => ZZ.from.players >= mh && 1 - ZZ.share > kh)).sort(((ZZ, fZ) => ZZ.share - fZ.share || fZ.lost - ZZ.lost))[0];
+               return "ladder" !== (null === NZ || void 0 === NZ ? void 0 : NZ.kind) || void 0 === gZ ? NZ : {
+                 ...NZ,
```

#### 1254. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15041-L15045` → after: `L14999-L15003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR14999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L14999-L15003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L14999-L15003) · [Before (L15041-L15045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15041-L15045)

```diff
-                   from: AY(mi, vi.from.value),
-                   to: AY(mi, vi.to.value),
-                   fromPlayers: vi.from.players,
-                   reached: vi.reached,
-                   isOrLater: vi.reached > vi.to.players
+                   from: lh(pZ, gZ.from.value),
+                   to: lh(pZ, gZ.to.value),
+                   fromPlayers: gZ.from.players,
+                   reached: gZ.reached,
+                   isOrLater: gZ.reached > gZ.to.players
```

#### 1255. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15048-L15055` → after: `L15006-L15013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15006-L15013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15006-L15013) · [Before (L15048-L15055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15048-L15055)

```diff
-             }(ii, Gi, mi) : null) && void 0 !== ei ? ei : 0 === Ii.length ? function(ii, ui, Ui) {
-               var ei, Ri;
-               let Wi = null;
-               const mi = null !== (ei = null === (Ri = ii.playerTotals) || void 0 === Ri ? void 0 : Ri.playerTotals) && void 0 !== ei ? ei : {};
-               return (0, dG.d)(mi, ((ii, ei, Ri) => {
-                 if (!HY.test(ei)) return;
-                 const mi = pY(ei, "players", Object.entries(Ri).map((ii => {
-                   let [ui, Ui] = ii;
+             }(ZZ, rZ, pZ) : null) && void 0 !== aZ ? aZ : 0 === NZ.length ? function(ZZ, fZ, QZ) {
+               var aZ, sZ;
+               let GZ = null;
+               const pZ = null !== (aZ = null === (sZ = ZZ.playerTotals) || void 0 === sZ ? void 0 : sZ.playerTotals) && void 0 !== aZ ? aZ : {};
+               return (0, br.b)(pZ, ((ZZ, aZ, sZ) => {
+                 if (!Ph.test(aZ)) return;
+                 const pZ = fo(aZ, "players", Object.entries(sZ).map((ZZ => {
+                   let [fZ, QZ] = ZZ;
```

#### 1256. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15057-L15058` → after: `L15015-L15016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15015-L15016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15015-L15016) · [Before (L15057-L15058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15057-L15058)

```diff
-                     name: ui,
-                     players: Ui
+                     name: fZ,
+                     players: QZ
```

#### 1257. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15060-L15062` → after: `L15018-L15020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15018-L15020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15018-L15020) · [Before (L15060-L15062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15060-L15062)

```diff
-                 })).sort(((ii, ui) => ui.players - ii.players)), ui, Ui, {
-                   gameCategory: ii,
-                   eventType: ei,
+                 })).sort(((ZZ, fZ) => fZ.players - ZZ.players)), fZ, QZ, {
+                   gameCategory: ZZ,
+                   eventType: aZ,
```

#### 1258. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15065-L15077` → after: `L15023-L15035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15023-L15035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15023-L15035) · [Before (L15065-L15077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15065-L15077)

```diff
-                 "ladder" === (null === mi || void 0 === mi ? void 0 : mi.kind) && (null === Wi || mi.values[0].players > Wi.values[0].players) && (Wi = mi)
-               })), Wi
-             }(ii, Gi, mi) : null,
-             Si = null === vi ? Ii : [vi],
-             Pi = LY(ii, Wi, Gi),
-             Di = null !== (Ri = function(ii, ui) {
-               var Ui, ei;
-               const Ri = null !== (Ui = null === (ei = ii.stats) || void 0 === ei ? void 0 : ei.rankingWindow.uniquePlayers) && void 0 !== Ui ? Ui : 0;
-               if (Ri < ui) return null;
-               let Wi = null;
-               for (const mi of ii.heatmaps)
-                 for (const Ui of mi.events) {
-                   if (!(0, Vv.f)(Ui.eventType) || null !== (0, YG.g)(Ui.eventType, Ui.eventValue, ii.worldCode)) continue;
+                 "ladder" === (null === pZ || void 0 === pZ ? void 0 : pZ.kind) && (null === GZ || pZ.values[0].players > GZ.values[0].players) && (GZ = pZ)
+               })), GZ
+             }(ZZ, rZ, pZ) : null,
+             IZ = null === gZ ? NZ : [gZ],
+             CZ = Qo(ZZ, GZ, rZ),
+             KZ = null !== (sZ = function(ZZ, fZ) {
+               var QZ, aZ;
+               const sZ = null !== (QZ = null === (aZ = ZZ.stats) || void 0 === aZ ? void 0 : aZ.rankingWindow.uniquePlayers) && void 0 !== QZ ? QZ : 0;
+               if (sZ < fZ) return null;
+               let GZ = null;
+               for (const pZ of ZZ.heatmaps)
+                 for (const QZ of pZ.events) {
+                   if (!(0, Hg.m)(QZ.eventType) || null !== (0, cr.j)(QZ.eventType, QZ.eventValue, ZZ.worldCode)) continue;
```

#### 1259. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15079-L15082` → after: `L15037-L15040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15037-L15040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15037-L15040) · [Before (L15079-L15082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15079-L15082)

```diff
-                     areas: ei,
-                     total: Ri
-                   } = VD(Ui.heatmap), li = ei[0];
-                   void 0 === li || Ri < ui || li.count / Ri < KY || null !== Wi && li.count <= Wi.count || (Wi = {
+                     areas: aZ,
+                     total: sZ
+                   } = HK(QZ.heatmap), yZ = aZ[0];
+                   void 0 === yZ || sZ < fZ || yZ.count / sZ < Yh || null !== GZ && yZ.count <= GZ.count || (GZ = {
```

#### 1260. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15084` → after: `L15042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15042) · [Before (L15084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15084)

```diff
-                     category: mi.gameCategoryId,
+                     category: pZ.gameCategoryId,
```

#### 1261. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15086-L15088` → after: `L15044-L15046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15044-L15046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15044-L15046) · [Before (L15086-L15088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15086-L15088)

```diff
-                       x: li.x,
-                       z: li.z,
-                       y: li.busiestY
+                       x: yZ.x,
+                       z: yZ.z,
+                       y: yZ.busiestY
```

#### 1262. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15090-L15093` → after: `L15048-L15051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15048-L15051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15048-L15051) · [Before (L15090-L15093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15090-L15093)

```diff
-                     count: li.count,
-                     total: Ri,
-                     death: "" === Ui.eventValue ? null : `${Ui.eventType}: ${Ui.eventValue}`,
-                     selection: CY(mi, Ui)
+                     count: yZ.count,
+                     total: sZ,
+                     death: "" === QZ.eventValue ? null : `${QZ.eventType}: ${QZ.eventValue}`,
+                     selection: ao(pZ, QZ)
```

#### 1263. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15096-L15098` → after: `L15054-L15056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15054-L15056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15054-L15056) · [Before (L15096-L15098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15096-L15098)

```diff
-               return null === Wi ? null : {
-                 ...Wi,
-                 score: (Wi.count / Wi.total - KY) * Ri
+               return null === GZ ? null : {
+                 ...GZ,
+                 score: (GZ.count / GZ.total - Yh) * sZ
```

#### 1264. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15100-L15111` → after: `L15058-L15069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15058-L15069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15058-L15069) · [Before (L15100-L15111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15100-L15111)

```diff
-             }(ii, Gi)) && void 0 !== Ri ? Ri : ud(ii, Gi),
-             Zi = null !== Pi && (0 === Si.length || Pi.score > Si[0].score) ? [Pi, ...Si] : Si,
-             Xi = (null === Di ? Zi : [...Zi, Di]).map((ii => li ? {
-               ...ii,
-               fewPlayers: mi
-             } : ii)),
-             Qi = Rd(ii, Wi);
-           return null === Qi ? Xi : [...Xi, Qi]
-         }
- 
-         function md(ii) {
-           return ` ${ii.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const ld=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function Gd(ii,ui){const Ui=md(ui);switch(ii.kind){case"step":{const ui=function(ii){var ui,Ui;return null!==(ui … [truncated]
+             }(ZZ, rZ)) && void 0 !== sZ ? sZ : so(ZZ, rZ),
+             vZ = null !== CZ && (0 === IZ.length || CZ.score > IZ[0].score) ? [CZ, ...IZ] : IZ,
+             uZ = (null === KZ ? vZ : [...vZ, KZ]).map((ZZ => yZ ? {
+               ...ZZ,
+               fewPlayers: pZ
+             } : ZZ)),
+             qZ = yo(ZZ, GZ);
+           return null === qZ ? uZ : [...uZ, qZ]
+         }
+ 
+         function No(ZZ) {
+           return ` ${ZZ.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const go=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function Io(ZZ,fZ){const QZ=No(fZ);switch(ZZ.kind){case"step":{const fZ=function(ZZ){var fZ,QZ;return null!==(fZ … [truncated]
```

#### 1265. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15113` → after: `L15071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15071) · [Before (L15113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15113)

```diff
-             ui[1]
+             fZ[1]
```

#### 1266. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15116` → after: `L15074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15074) · [Before (L15116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15116)

```diff
-             ui[2]
+             fZ[2]
```

#### 1267. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15118` → after: `L15076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15076) · [Before (L15118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15118)

```diff
-           `]}(ii).some((ii=>function(ii,ui){const Ui=md(ui).trim();return""!==Ui&&ii.includes(`
+           `]}(ZZ).some((ZZ=>function(ZZ,fZ){const QZ=No(fZ).trim();return""!==QZ&&ZZ.includes(`
```

#### 1268. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15120` → after: `L15078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15078) · [Before (L15120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15120)

```diff
-             Ui
+             QZ
```

#### 1269. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15122` → after: `L15080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15080) · [Before (L15122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15122)

```diff
-           `)}(Ui,ii)));return ei(ii.to)||ei(ii.from)&&null!==ui&&Ui.includes(`
+           `)}(QZ,ZZ)));return aZ(ZZ.to)||aZ(ZZ.from)&&null!==fZ&&QZ.includes(`
```

#### 1270. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15124` → after: `L15082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15082) · [Before (L15124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15124)

```diff
-             ui
+             fZ
```

#### 1271. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15126` → after: `L15084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15084) · [Before (L15126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15126)

```diff
-           `)}case"deaths":case"place":{const{square:Ui}=ii;return function(ii){return[...ii.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((ii=>({x:Number(ii[1]),z:Number(ii[2])})))}(ui).some((ii=>function(ii,ui){return ii.x>=ui.x&&ii.x<ui.x+rD&&ii.z>=u … [truncated]
+           `)}case"deaths":case"place":{const{square:QZ}=ZZ;return function(ZZ){return[...ZZ.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((ZZ=>({x:Number(ZZ[1]),z:Number(ZZ[2])})))}(fZ).some((ZZ=>function(ZZ,fZ){return ZZ.x>=fZ.x&&ZZ.x<fZ.x+dK&&ZZ.z>=f … [truncated]
```

#### 1272. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15128` → after: `L15086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15086) · [Before (L15128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15128)

```diff
-             ei
+             aZ
```

#### 1273. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15132` → after: `L15090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15090) · [Before (L15132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15132)

```diff
-             ei
+             aZ
```

#### 1274. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15136` → after: `L15094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15094) · [Before (L15136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15136)

```diff
-             ei
+             aZ
```

#### 1275. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15140` → after: `L15098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15098) · [Before (L15140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15140)

```diff
-             ei
+             aZ
```

#### 1276. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15144` → after: `L15102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15102) · [Before (L15144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15144)

```diff
-             ii
+             ZZ
```

#### 1277. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15146` → after: `L15104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15104) · [Before (L15146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15146)

```diff
-           `)))}}}function Id(ii,ui,Ui){if("young"===Ui){var ei;const Ui=[ii.reduce(((ii,ui)=>"unseen"!==ui.kind&&(null===ii||ui.score>ii.score)?ui:ii),null),null!==(ei=ii.find((ii=>"unseen"===ii.kind)))&&void 0!==ei?ei:null].find((ii=>null!==ii&&!Gd(ii,ui)));return void 0===Ui||n … [truncated]
+           `)))}}}function Co(ZZ,fZ,QZ){if("young"===QZ){var aZ;const QZ=[ZZ.reduce(((ZZ,fZ)=>"unseen"!==fZ.kind&&(null===ZZ||fZ.score>ZZ.score)?fZ:ZZ),null),null!==(aZ=ZZ.find((ZZ=>"unseen"===ZZ.kind)))&&void 0!==aZ?aZ:null].find((ZZ=>null!==ZZ&&!Io(ZZ,fZ)));return void 0===QZ||n … [truncated]
```

#### 1278. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15148` → after: `L15106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15106) · [Before (L15148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15148)

```diff
-             ii
+             ZZ
```

#### 1279. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15151` → after: `L15109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15109) · [Before (L15151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15151)

```diff
-             ei[2]
+             aZ[2]
```

#### 1280. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15155` → after: `L15113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15113) · [Before (L15155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15155)

```diff
-             ii
+             ZZ
```

#### 1281. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15158` → after: `L15116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15116) · [Before (L15158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15158)

```diff
-             ui
+             fZ
```

#### 1282. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15162` → after: `L15120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15120) · [Before (L15162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15162)

```diff
-             ii.x
+             ZZ.x
```

#### 1283. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15165` → after: `L15123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15123) · [Before (L15165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15165)

```diff
-             ii.x + Ui
+             ZZ.x + QZ
```

#### 1284. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15167` → after: `L15125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15125) · [Before (L15167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15167)

```diff
-             ii.z
+             ZZ.z
```

#### 1285. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15170` → after: `L15128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15128) · [Before (L15170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15170)

```diff
-             ii.z + Ui
+             ZZ.z + QZ
```

#### 1286. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15173` → after: `L15131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15131) · [Before (L15173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15173)

```diff
-             ui ? ` (height y ${ii.y})` : ""
+             fZ ? ` (height y ${ZZ.y})` : ""
```

#### 1287. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15177` → after: `L15135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15135) · [Before (L15177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15177)

```diff
-             ii.x + ui
+             ZZ.x + fZ
```

#### 1288. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15179` → after: `L15137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15137) · [Before (L15179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15179)

```diff
-             ii.z + ui
+             ZZ.z + fZ
```

#### 1289. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15183` → after: `L15141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15141) · [Before (L15183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15183)

```diff
-             ui("deaths")
+             fZ("deaths")
```

#### 1290. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15185` → after: `L15143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15143) · [Before (L15185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15185)

```diff
-           `];const Ui=ii.indexOf(": "),ei=-1===Ui?null:function(ii){const ui=ii.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((ii=>""!==ii));return ui.length>0&&ui.length<=3&&ui.every((ii=>/^[A-Za-z]+$/.test(ii)&&!/^[a-z]{3,}ed$/i.test(ii)&&!Zd.test(ii.toLowerCase()) … [truncated]
+           `];const QZ=ZZ.indexOf(": "),aZ=-1===QZ?null:function(ZZ){const fZ=ZZ.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((ZZ=>""!==ZZ));return fZ.length>0&&fZ.length<=3&&fZ.every((ZZ=>/^[A-Za-z]+$/.test(ZZ)&&!/^[a-z]{3,}ed$/i.test(ZZ)&&!zo.test(ZZ.toLowerCase()) … [truncated]
```

#### 1291. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15187` → after: `L15145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15145) · [Before (L15187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15187)

```diff
-             ui("deaths logged as")
+             fZ("deaths logged as")
```

#### 1292. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15191` → after: `L15149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15149) · [Before (L15191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15191)

```diff
-             ei
+             aZ
```

#### 1293. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15194` → after: `L15152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15152) · [Before (L15194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15194)

```diff
-             ui("deaths")
+             fZ("deaths")
```

#### 1294. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15198` → after: `L15156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15156) · [Before (L15198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15198)

```diff
-             ii.to
+             ZZ.to
```

#### 1295. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15201` → after: `L15159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15159) · [Before (L15201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15201)

```diff
-             Ui("or later")
+             QZ("or later")
```

#### 1296. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15205` → after: `L15163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15163) · [Before (L15205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15205)

```diff
-             (0, xW.d)(ii.group)
+             (0, TG.b)(ZZ.group)
```

#### 1297. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15207` → after: `L15165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15165) · [Before (L15207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15207)

```diff
-             ii.from
+             ZZ.from
```

#### 1298. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15210` → after: `L15168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15168) · [Before (L15210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15210)

```diff
-             ii.to
+             ZZ.to
```

#### 1299. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15214` → after: `L15172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15172) · [Before (L15214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15214)

```diff
-             (0, xW.j)(ii.lost)
+             (0, TG.g)(ZZ.lost)
```

#### 1300. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15217` → after: `L15175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15175) · [Before (L15217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15217)

```diff
-             Ui("of the")
+             QZ("of the")
```

#### 1301. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15220` → after: `L15178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15178) · [Before (L15220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15220)

```diff
-             (0, xW.j)(ii.fromPlayers)
+             (0, TG.g)(ZZ.fromPlayers)
```

#### 1302. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15223` → after: `L15181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15181) · [Before (L15223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15223)

```diff
-             Ui("players who reached")
+             QZ("players who reached")
```

#### 1303. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15226` → after: `L15184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15184) · [Before (L15226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15226)

```diff
-             ii.from
+             ZZ.from
```

#### 1304. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15229` → after: `L15187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15187) · [Before (L15229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15229)

```diff
-             Ui("didn't reach")
+             QZ("didn't reach")
```

#### 1305. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15232` → after: `L15190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15190) · [Before (L15232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15232)

```diff
-             Ri
+             sZ
```

#### 1306. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15234` → after: `L15192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15192) · [Before (L15234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15234)

```diff
-             Gi
+             rZ
```

#### 1307. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15237` → after: `L15195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15195) · [Before (L15237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15237)

```diff
-             Wi
+             GZ
```

#### 1308. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15240` → after: `L15198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15198) · [Before (L15240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15240)

```diff
-             Ui("in 100 players who get to")
+             QZ("in 100 players who get to")
```

#### 1309. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15243` → after: `L15201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15201) · [Before (L15243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15243)

```diff
-             ii.from
+             ZZ.from
```

#### 1310. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15246` → after: `L15204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15204) · [Before (L15246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15246)

```diff
-             Ui("don't get to")
+             QZ("don't get to")
```

#### 1311. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15249` → after: `L15207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15207) · [Before (L15249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15249)

```diff
-             Ri
+             sZ
```

#### 1312. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15253` → after: `L15211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15211) · [Before (L15253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15253)

```diff
-             Wi
+             GZ
```

#### 1313. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15256` → after: `L15214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15214) · [Before (L15256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15256)

```diff
-             Ui("of every 100 players who reach")
+             QZ("of every 100 players who reach")
```

#### 1314. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15259` → after: `L15217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15217) · [Before (L15259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15259)

```diff
-             ii.from
+             ZZ.from
```

#### 1315. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15261` → after: `L15219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15219) · [Before (L15261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15261)

```diff
-             (0, xW.j)(ii.fromPlayers)
+             (0, TG.g)(ZZ.fromPlayers)
```

#### 1316. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15263` → after: `L15221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15221) · [Before (L15263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15263)

```diff
-             Ui("don't reach")
+             QZ("don't reach")
```

#### 1317. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15266` → after: `L15224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15224) · [Before (L15266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15266)

```diff
-             Ri
+             sZ
```

#### 1318. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15268` → after: `L15226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15226) · [Before (L15268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15268)

```diff
-             (0, xW.j)(ii.fromPlayers - ii.lost)
+             (0, TG.g)(ZZ.fromPlayers - ZZ.lost)
```

#### 1319. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15270` → after: `L15228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15228) · [Before (L15270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15270)

```diff
-             Gi
+             rZ
```

#### 1320. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15274` → after: `L15232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15232) · [Before (L15274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15274)

```diff
-             Wi
+             GZ
```

#### 1321. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15277` → after: `L15235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15235) · [Before (L15277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15277)

```diff
-             Ui("of every 100 players who reach")
+             QZ("of every 100 players who reach")
```

#### 1322. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15280` → after: `L15238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15238) · [Before (L15280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15280)

```diff
-             ii.from
+             ZZ.from
```

#### 1323. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15283` → after: `L15241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15241) · [Before (L15283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15283)

```diff
-             Ui("don't reach")
+             QZ("don't reach")
```

#### 1324. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15286` → after: `L15244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15244) · [Before (L15286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15286)

```diff
-             Ri
+             sZ
```

#### 1325. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15288` → after: `L15246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15246) · [Before (L15288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15288)

```diff
-               (0, xW.j)(ii.lost)
+               (0, TG.g)(ZZ.lost)
```

#### 1326. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15291` → after: `L15249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15249) · [Before (L15291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15291)

```diff
-               Ui("of")
+               QZ("of")
```

#### 1327. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15294` → after: `L15252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15252) · [Before (L15294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15294)

```diff
-               (0, xW.j)(ii.fromPlayers)
+               (0, TG.g)(ZZ.fromPlayers)
```

#### 1328. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15296` → after: `L15254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15254) · [Before (L15296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15296)

```diff
-               Gi
+               rZ
```

#### 1329. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15299` → after: `L15257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15257) · [Before (L15299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15299)

```diff
-             Ui("in")
+             QZ("in")
```

#### 1330. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15302` → after: `L15260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15260) · [Before (L15302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15302)

```diff
-             ii.category
+             ZZ.category
```

#### 1331. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15306` → after: `L15264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15264) · [Before (L15306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15306)

```diff
-             (0, xW.j)(ii.count)
+             (0, TG.g)(ZZ.count)
```

#### 1332. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15309` → after: `L15267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15267) · [Before (L15309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15309)

```diff
-             Ui("of")
+             QZ("of")
```

#### 1333. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15312` → after: `L15270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15270) · [Before (L15312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15312)

```diff
-             (0, xW.j)(ii.total)
+             (0, TG.g)(ZZ.total)
```

#### 1334. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15314` → after: `L15272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15272) · [Before (L15314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15314)

```diff
-           `:null,mi=vd(ii.count,ii.total),li=Xd(ii.death,Ui);return ui?{label:2*ii.count>ii.total?Ui("Most deaths"):Ui("Many deaths"),parts:[null!==Wi&&void 0!==Wi?Wi:`
+           `:null,pZ=Ko(ZZ.count,ZZ.total),yZ=ho(ZZ.death,QZ);return fZ?{label:2*ZZ.count>ZZ.total?QZ("Most deaths"):QZ("Many deaths"),parts:[null!==GZ&&void 0!==GZ?GZ:`
```

#### 1335. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15316` → after: `L15274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15274) · [Before (L15316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15316)

```diff
-             mi
+             pZ
```

#### 1336. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15319` → after: `L15277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15277) · [Before (L15319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15319)

```diff
-             Ui("in 100")
+             QZ("in 100")
```

#### 1337. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15323` → after: `L15281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15281) · [Before (L15323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15323)

```diff
-             Ui("happen near")
+             QZ("happen near")
```

#### 1338. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15326` → after: `L15284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15284) · [Before (L15326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15326)

```diff
-             Dd(ii.square)
+             qo(ZZ.square)
```

#### 1339. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15329` → after: `L15287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15287) · [Before (L15329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15329)

```diff
-             Ri
+             sZ
```

#### 1340. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15333` → after: `L15291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15291) · [Before (L15333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15333)

```diff
-             Ui("Death hotspot")
+             QZ("Death hotspot")
```

#### 1341. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15336` → after: `L15294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15294) · [Before (L15336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15336)

```diff
-             Ri
+             sZ
```

#### 1342. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15338` → after: `L15296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15296) · [Before (L15338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15338)

```diff
-           `,parts:[null!==Wi&&void 0!==Wi?Wi:`
+           `,parts:[null!==GZ&&void 0!==GZ?GZ:`
```

#### 1343. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15340` → after: `L15298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15298) · [Before (L15340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15340)

```diff
-             mi
+             pZ
```

#### 1344. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15343` → after: `L15301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15301) · [Before (L15343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15343)

```diff
-             Ui("of every 100")
+             QZ("of every 100")
```

#### 1345. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15347` → after: `L15305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15305) · [Before (L15347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15347)

```diff
-             Ri
+             sZ
```

#### 1346. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15350` → after: `L15308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15308) · [Before (L15350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15350)

```diff
-             Ui("in the past week happened at")
+             QZ("in the past week happened at")
```

#### 1347. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15353` → after: `L15311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15311) · [Before (L15353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15353)

```diff
-             Pd(ii.square)
+             uo(ZZ.square)
```

#### 1348. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15357` → after: `L15315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15315) · [Before (L15357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15357)

```diff
-             Ui("in")
+             QZ("in")
```

#### 1349. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15360` → after: `L15318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15318) · [Before (L15360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15360)

```diff
-             ii.category
+             ZZ.category
```

#### 1350. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15364` → after: `L15322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15322) · [Before (L15364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15364)

```diff
-             Ui("near")
+             QZ("near")
```

#### 1351. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15367` → after: `L15325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15325) · [Before (L15367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15367)

```diff
-             Dd(ii.square)
+             qo(ZZ.square)
```

#### 1352. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15370` → after: `L15328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15328) · [Before (L15370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15370)

```diff
-             ei
+             aZ
```

#### 1353. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15372` → after: `L15330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15330) · [Before (L15372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15372)

```diff
-             Ri
+             sZ
```

#### 1354. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15375` → after: `L15333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15333) · [Before (L15375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15375)

```diff
-             Ui("in 100 minutes of play")
+             QZ("in 100 minutes of play")
```

#### 1355. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15379` → after: `L15337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15337) · [Before (L15379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15379)

```diff
-             Pd(ui, !1)
+             uo(fZ, !1)
```

#### 1356. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15381` → after: `L15339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15339) · [Before (L15381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15381)

```diff
-               vd(ei, 1)
+               Ko(aZ, 1)
```

#### 1357. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15384` → after: `L15342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15342) · [Before (L15384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15384)

```diff
-               Ui("of 100")
+               QZ("of 100")
```

#### 1358. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15387` → after: `L15345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15345) · [Before (L15387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15387)

```diff
-             Ui("Busiest place")
+             QZ("Busiest place")
```

#### 1359. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15390` → after: `L15348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15348) · [Before (L15390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15390)

```diff
-             ei
+             aZ
```

#### 1360. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15394` → after: `L15352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15352) · [Before (L15394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15394)

```diff
-             Pd(ii.square)
+             uo(ZZ.square)
```

#### 1361. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15396` → after: `L15354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15354) · [Before (L15396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15396)

```diff
-             Ui("with")
+             QZ("with")
```

#### 1362. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15399` → after: `L15357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15357) · [Before (L15399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15399)

```diff
-             Ri
+             sZ
```

#### 1363. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15402` → after: `L15360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15360) · [Before (L15402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15402)

```diff
-             Ui("of every 100 minutes played")
+             QZ("of every 100 minutes played")
```

#### 1364. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15405` → after: `L15363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15363) · [Before (L15405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15405)

```diff
-             0 === Wi.length ? "" : `; ${Ui("next busiest")}: ${Wi.join(", ")}`
+             0 === GZ.length ? "" : `; ${QZ("next busiest")}: ${GZ.join(", ")}`
```

#### 1365. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15409` → after: `L15367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15367) · [Before (L15409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15409)

```diff
-             ei
+             aZ
```

#### 1366. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15411` → after: `L15369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15369) · [Before (L15411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15411)

```diff
-             (0, xW.j)(Ri)
+             (0, TG.g)(sZ)
```

#### 1367. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15414` → after: `L15372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15372) · [Before (L15414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15414)

```diff
-             0 === ui ? ` ${Ui("players")}` : ""
+             0 === fZ ? ` ${QZ("players")}` : ""
```

#### 1368. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15418` → after: `L15376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15376) · [Before (L15418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15418)

```diff
-             Ui("Players per")
+             QZ("Players per")
```

#### 1369. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15421` → after: `L15379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15379) · [Before (L15421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15421)

```diff
-             ii.eventType
+             ZZ.eventType
```

#### 1370. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15424` → after: `L15382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15382) · [Before (L15424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15424)

```diff
-             Ui("event")
+             QZ("event")
```

#### 1371. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15428` → after: `L15386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15386) · [Before (L15428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15428)

```diff
-             Ui("Players at each")
+             QZ("Players at each")
```

#### 1372. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15431` → after: `L15389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15389) · [Before (L15431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15431)

```diff
-             ii.eventType
+             ZZ.eventType
```

#### 1373. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15434` → after: `L15392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15392) · [Before (L15434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15434)

```diff
-             Sd(Wi.from, Wi.to)
+             vo(GZ.from, GZ.to)
```

#### 1374. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15437` → after: `L15395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15395) · [Before (L15437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15437)

```diff
-             Wi.isOrLater ? ` ${Ui("or later")}` : ""
+             GZ.isOrLater ? ` ${QZ("or later")}` : ""
```

#### 1375. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15440` → after: `L15398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15398) · [Before (L15440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15440)

```diff
-             Ui("loses the most")
+             QZ("loses the most")
```

#### 1376. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15442` → after: `L15400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15400) · [Before (L15442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15442)

```diff
-             (0, xW.j)(Wi.fromPlayers)
+             (0, TG.g)(GZ.fromPlayers)
```

#### 1377. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15445` → after: `L15403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15403) · [Before (L15445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15445)

```diff
-             (0, xW.j)(Wi.reached)
+             (0, TG.g)(GZ.reached)
```

#### 1378. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15448` → after: `L15406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15406) · [Before (L15448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15448)

```diff
-             Ui("players")
+             QZ("players")
```

#### 1379. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15452` → after: `L15410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15410) · [Before (L15452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15452)

```diff
-             Ri
+             sZ
```

#### 1380. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15454` → after: `L15412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15412) · [Before (L15454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15454)

```diff
-             ui.join(", ")
+             fZ.join(", ")
```

#### 1381. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15457` → after: `L15415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15415) · [Before (L15457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15457)

```diff
-             ii.hasMore ? ", \u2026" : ""
+             ZZ.hasMore ? ", \u2026" : ""
```

#### 1382. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15460` → after: `L15418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15418) · [Before (L15460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15460)

```diff
-             mi
+             pZ
```

#### 1383. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15464` → after: `L15422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15422) · [Before (L15464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15464)

```diff
-             Ri
+             sZ
```

#### 1384. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15467` → after: `L15425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15425) · [Before (L15467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15467)

```diff
-             Ui("This line, first inside")
+             QZ("This line, first inside")
```

#### 1385. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15470` → after: `L15428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15428) · [Before (L15470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15470)

```diff
-             Ui("would log it")
+             QZ("would log it")
```

#### 1386. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15473` → after: `L15431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15431) · [Before (L15473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15473)

```diff
-             Ui("between minute")
+             QZ("between minute")
```

#### 1387. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15476` → after: `L15434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15434) · [Before (L15476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15476)

```diff
-             ii.minute - 1
+             ZZ.minute - 1
```

#### 1388. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15479` → after: `L15437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15437) · [Before (L15479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15479)

```diff
-             Ui("and")
+             QZ("and")
```

#### 1389. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15482` → after: `L15440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15440) · [Before (L15482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15482)

```diff
-             ii.minute
+             ZZ.minute
```

#### 1390. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15486` → after: `L15444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15444) · [Before (L15486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15486)

```diff
-             Ui("Minute")
+             QZ("Minute")
```

#### 1391. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15489` → after: `L15447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15447) · [Before (L15489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15489)

```diff
-             ii.minute
+             ZZ.minute
```

#### 1392. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15493` → after: `L15451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15451) · [Before (L15493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15493)

```diff
-             ii.ended
+             ZZ.ended
```

#### 1393. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15496` → after: `L15454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15454) · [Before (L15496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15496)

```diff
-             Ui("in 100 plays end")
+             QZ("in 100 plays end")
```

#### 1394. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15499` → after: `L15457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15457) · [Before (L15499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15499)

```diff
-             ei
+             aZ
```

#### 1395. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15501` → after: `L15459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15459) · [Before (L15501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15501)

```diff
-             Ui("most games")
+             QZ("most games")
```

#### 1396. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15503` → after: `L15461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15461) · [Before (L15503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15503)

```diff
-             ii.typicalEnded
+             ZZ.typicalEnded
```

#### 1397. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15506` → after: `L15464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15464) · [Before (L15506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15506)

```diff
-             ii.ended
+             ZZ.ended
```

#### 1398. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15509` → after: `L15467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15467) · [Before (L15509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15509)

```diff
-             Ui("of every 100 sessions end")
+             QZ("of every 100 sessions end")
```

#### 1399. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15512` → after: `L15470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15470) · [Before (L15512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15512)

```diff
-             ei
+             aZ
```

#### 1400. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15515` → after: `L15473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15473) · [Before (L15515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15515)

```diff
-             Ui("in a typical Bloxd game")
+             QZ("in a typical Bloxd game")
```

#### 1401. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15517` → after: `L15475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15475) · [Before (L15517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15517)

```diff
-             ii.typicalEnded
+             ZZ.typicalEnded
```

#### 1402. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15520` → after: `L15478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15478) · [Before (L15520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15520)

```diff
-             Ui("do")
+             QZ("do")
```

#### 1403. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15524` → after: `L15482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15482) · [Before (L15524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15524)

```diff
-             Ui("Only")
+             QZ("Only")
```

#### 1404. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15527` → after: `L15485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15485) · [Before (L15527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15527)

```diff
-             (0, xW.j)(ii.fewPlayers)
+             (0, TG.g)(ZZ.fewPlayers)
```

#### 1405. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15530` → after: `L15488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15488) · [Before (L15530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15530)

```diff
-             Ui("players this week, so this is a hint.")
+             QZ("players this week, so this is a hint.")
```

#### 1406. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15534` → after: `L15492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15492) · [Before (L15534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15534)

```diff
-             Ui("Only")
+             QZ("Only")
```

#### 1407. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15537` → after: `L15495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15495) · [Before (L15537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15537)

```diff
-             (0, xW.j)(ii.fewPlayers)
+             (0, TG.g)(ZZ.fewPlayers)
```

#### 1408. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15540` → after: `L15498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15498) · [Before (L15540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15540)

```diff
-             Ui("players this week, so this is a hint:")
+             QZ("players this week, so this is a hint:")
```

#### 1409. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15544` → after: `L15502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15502) · [Before (L15544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15544)

```diff
-             mi
+             pZ
```

#### 1410. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15547` → after: `L15505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15505) · [Before (L15547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15547)

```diff
-             Ri
+             sZ
```

#### 1411. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15549` → after: `L15507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15507) · [Before (L15549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15549)

```diff
-           `,...Wi]:[mi,...ei.parts]}}function Yd(ii,ui){var Ui,ei;const Ri=null!==(Ui=null===(ei=ii.stats)||void 0===ei?void 0:ei.rankingWindow.uniquePlayers)&&void 0!==Ui?Ui:0;return ii.heatmaps.flatMap((Ui=>Ui.events.flatMap((ei=>{if(!(0,Vv.f)(ei.eventType)||null!==(0,YG.g)(ei. … [truncated]
+           `,...GZ]:[pZ,...aZ.parts]}}function Jo(ZZ,fZ){var QZ,aZ;const sZ=null!==(QZ=null===(aZ=ZZ.stats)||void 0===aZ?void 0:aZ.rankingWindow.uniquePlayers)&&void 0!==QZ?QZ:0;return ZZ.heatmaps.flatMap((QZ=>QZ.events.flatMap((aZ=>{if(!(0,Hg.m)(aZ.eventType)||null!==(0,cr.j)(aZ. … [truncated]
```

#### 1412. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15551` → after: `L15509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15509) · [Before (L15551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15551)

```diff
-             ei.eventType
+             aZ.eventType
```

#### 1413. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15553` → after: `L15511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15511) · [Before (L15553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15553)

```diff
-             ei.eventValue
+             aZ.eventValue
```

#### 1414. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15555` → after: `L15513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15513) · [Before (L15555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15555)

```diff
-           `,selection:CY(Ui,ei),score:(li.count/mi-KY)*Ri}]}))))}function dd(ii){var ui,Ui;if((null!==(ui=null===(Ui=ii.stats)||void 0===Ui?void 0:Ui.rankingWindow.uniquePlayers)&&void 0!==ui?ui:0)<kY)return[];const ei=LY(ii,sD(ii),kY),Ri=ud(ii,kY);return[...null===ei?[]:[ei],... … [truncated]
+           `,selection:ao(QZ,aZ),score:(yZ.count/pZ-Yh)*sZ}]}))))}function co(ZZ){var fZ,QZ;if((null!==(fZ=null===(QZ=ZZ.stats)||void 0===QZ?void 0:QZ.rankingWindow.uniquePlayers)&&void 0!==fZ?fZ:0)<Eh)return[];const aZ=Qo(ZZ,AK(ZZ),Eh),sZ=so(ZZ,Eh);return[...null===aZ?[]:[aZ],... … [truncated]
```

#### 1415. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15557` → after: `L15515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15515) · [Before (L15557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15557)

```diff
-             ui[Ui - 1]
+             fZ[QZ - 1]
```

#### 1416. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15560` → after: `L15518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15518) · [Before (L15560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15560)

```diff
-             ii
+             ZZ
```

#### 1417. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15562` → after: `L15520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15520) · [Before (L15562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15562)

```diff
-           `])).some((ii=>td.test(ii)))&&!ui.some((ii=>Td.test(ii)))}((0,dG.l)(ii.to))&&ii.players>=Od&&ii.players>=ii.fromPlayers*sd));if(1!==Ri.length)return null;const[Wi]=Ri;return{step:ui.from,fromPlayers:Wi.fromPlayers,event:(0,dG.l)(Wi.to),players:Wi.players}}function gd(ii … [truncated]
+           `])).some((ZZ=>Wo.test(ZZ)))&&!fZ.some((ZZ=>So.test(ZZ)))}((0,br.k)(ZZ.to))&&ZZ.players>=Ao&&ZZ.players>=ZZ.fromPlayers*bo));if(1!==sZ.length)return null;const[GZ]=sZ;return{step:fZ.from,fromPlayers:GZ.fromPlayers,event:(0,br.k)(GZ.to),players:GZ.players}}function Mo(ZZ … [truncated]
```

#### 1418. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15564-L15565` → after: `L15522-L15523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15522-L15523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15522-L15523) · [Before (L15564-L15565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15564-L15565)

```diff
-             mi.params[Ri]
-           })`;return xS(Wi,mi.callback,mi.params[ui],Ui,li,ei)}}function od(ii){return ui=>{const Ui=bS(ui,[]);return null!==Ui&&ii.test(Ui.code)?Ui:null}}const Fd=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),xd=new Set(["e … [truncated]
+             pZ.params[sZ]
+           })`;return RI(GZ,pZ.callback,pZ.params[fZ],QZ,yZ,aZ)}}function Fo(ZZ){return fZ=>{const QZ=wI(fZ,[]);return null!==QZ&&ZZ.test(QZ.code)?QZ:null}}const To=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),Ro=new Set(["e … [truncated]
```

#### 1419. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15567` → after: `L15525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15525) · [Before (L15567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15567)

```diff
-             ui("and")
+             fZ("and")
```

#### 1420. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15569` → after: `L15527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15527) · [Before (L15569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15569)

```diff
-           `:", "],{code:Ui}]))}const is=3;const us=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,Us=/\b(?:finish|finished|win|won|complete|completed|escape|escaped|victory|done)\b/i,es=3,Rs=.15,Ws=5,ms=.1,ls=3,Gs=3,Is=2;function vs( … [truncated]
+           `:", "],{code:QZ}]))}const sn=3;const Gn=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,pn=/\b(?:finish|finished|win|won|complete|completed|escape|escaped|victory|done)\b/i,yn=3,rn=.15,Nn=5,gn=.1,In=3,Cn=3,Kn=2;function vn( … [truncated]
```

#### 1421. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15571` → after: `L15529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15529) · [Before (L15571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15571)

```diff
-             ii
+             ZZ
```

#### 1422. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15574` → after: `L15532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15532) · [Before (L15574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15574)

```diff
-             ui
+             fZ
```

#### 1423. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15576` → after: `L15534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15534) · [Before (L15576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15576)

```diff
-           `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function Ds(ii,ui){return ii.filter((ii=>ii.fromPlayers>=Math.max(Ws,ui*ms)&&1-ii.reached/ii.fromPlayers>Rs)).sort(((ii,ui)=>ii.reached/ii.fromPlayers-ui.reached/ui.fromPlayers||ui.fromPlayers-ui.reached-(ii.fro … [truncated]
+           `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function zn(ZZ,fZ){return ZZ.filter((ZZ=>ZZ.fromPlayers>=Math.max(Nn,fZ*gn)&&1-ZZ.reached/ZZ.fromPlayers>rn)).sort(((ZZ,fZ)=>ZZ.reached/ZZ.fromPlayers-fZ.reached/fZ.fromPlayers||fZ.fromPlayers-fZ.reached-(ZZ.fro … [truncated]
```

#### 1424. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15578` → after: `L15536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15536) · [Before (L15578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15578)

```diff
-             Gi.from.split(" / ").slice(0, -1).join(" / ")
+             rZ.from.split(" / ").slice(0, -1).join(" / ")
```

#### 1425. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15580` → after: `L15538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15538) · [Before (L15580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15580)

```diff
-             ii.type
+             ZZ.type
```

#### 1426. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15582` → after: `L15540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15540) · [Before (L15582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15582)

```diff
-           `,ei=null!==(mi=Wi.get(Ui))&&void 0!==mi?mi:{steps:[],firstPlayers:0,lastFrom:Gi.from,lastNumber:-1/0};ei.steps.push({from:Ss(Gi.from),to:Ss(Gi.to),fromPlayers:Gi.fromPlayers,reached:Gi.players,isEnd:!1}),ei.firstPlayers=Math.max(ei.firstPlayers,Gi.fromPlayers),ui.to>ei … [truncated]
+           `,aZ=null!==(pZ=GZ.get(QZ))&&void 0!==pZ?pZ:{steps:[],firstPlayers:0,lastFrom:rZ.from,lastNumber:-1/0};aZ.steps.push({from:un(rZ.from),to:un(rZ.to),fromPlayers:rZ.fromPlayers,reached:rZ.players,isEnd:!1}),aZ.firstPlayers=Math.max(aZ.firstPlayers,rZ.fromPlayers),fZ.to>aZ … [truncated]
```

#### 1427. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15584` → after: `L15542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15542) · [Before (L15584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15584)

```diff
-             ui.type
+             fZ.type
```

#### 1428. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15587` → after: `L15545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15545) · [Before (L15587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15587)

```diff
-             ui.value
+             fZ.value
```

#### 1429. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15589-L15590` → after: `L15547-L15548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15547-L15548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15547-L15548) · [Before (L15589-L15590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15589-L15590)

```diff
-           `)})),Ui=void 0===ii?Gi.steps:[...Gi.steps,{from:Ss(ii.from),to:Ss(ii.to),fromPlayers:ii.fromPlayers,reached:ii.players,isEnd:!0}];Ui.length>=es&&Gi.firstPlayers>=ui&&(null===li||Gi.firstPlayers>li.firstPlayers)&&(li={steps:Ui,firstPlayers:Gi.firstPlayers})}return li}(i … [truncated]
-             ui.toLocaleString("en-US")
+           `)})),QZ=void 0===ZZ?rZ.steps:[...rZ.steps,{from:un(ZZ.from),to:un(ZZ.to),fromPlayers:ZZ.fromPlayers,reached:ZZ.players,isEnd:!0}];QZ.length>=yn&&rZ.firstPlayers>=fZ&&(null===yZ||rZ.firstPlayers>yZ.firstPlayers)&&(yZ={steps:QZ,firstPlayers:rZ.firstPlayers})}return yZ}(Z … [truncated]
+             fZ.toLocaleString("en-US")
```

#### 1430. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15592` → after: `L15550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15550) · [Before (L15592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15592)

```diff
-             ui
+             fZ
```

#### 1431. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15595` → after: `L15553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15553) · [Before (L15595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15595)

```diff
-             Ui(ii.fromPlayers)
+             QZ(ZZ.fromPlayers)
```

#### 1432. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15598-L15599` → after: `L15556-L15557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15556-L15557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15556-L15557) · [Before (L15598-L15599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15598-L15599)

```diff
-             Ui(ii.reached)
-           }( ? ![\\d] | [, .]\\ d)`);return(0,aW.d)(ui,ei,(0,aW.j)("\\d,.")).length>0}(ii,Ui))).slice(0,"young"===ei?0:LD(ei)?Is:Gs)}function Os(ii,ui,Ui,ei){const Ri=LD(Ui),Wi=ui[0]===ii.steps[0],mi=ei(Wi?"Hardest steps":"Next hardest steps"),li="week"===ii.since?ei("past week") … [truncated]
+             QZ(ZZ.reached)
+           }( ? ![\\d] | [, .]\\ d)`);return(0,RG.h)(fZ,aZ,(0,RG.k)("\\d,.")).length>0}(ZZ,QZ))).slice(0,"young"===aZ?0:Qv(aZ)?Kn:Cn)}function Sn(ZZ,fZ,QZ,aZ){const sZ=Qv(QZ),GZ=fZ[0]===ZZ.steps[0],pZ=aZ(GZ?"Hardest steps":"Next hardest steps"),yZ="week"===ZZ.since?aZ("past week") … [truncated]
```

#### 1433. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15601` → after: `L15559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15559) · [Before (L15601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15601)

```diff
-             mi
+             pZ
```

#### 1434. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15603` → after: `L15561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15561) · [Before (L15603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15603)

```diff
-             li
+             yZ
```

#### 1435. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15606` → after: `L15564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15564) · [Before (L15606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15606)

```diff
-             ei("get to")
+             aZ("get to")
```

#### 1436. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15609` → after: `L15567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15567) · [Before (L15609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15609)

```diff
-             ui.to
+             fZ.to
```

#### 1437. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15613` → after: `L15571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15571) · [Before (L15613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15613)

```diff
-             ii.isFew ? `${(0,xW.j)(Wi)} ${ei("of the")} ${(0,xW.j)(ui.fromPlayers)}` : `${mi=Wi,li=ui.fromPlayers,String(mi>0?Math.max(1,Math.round(mi/li*100)):0)} ${ei("in 100")}`
+             ZZ.isFew ? `${(0,TG.g)(GZ)} ${aZ("of the")} ${(0,TG.g)(fZ.fromPlayers)}` : `${pZ=GZ,yZ=fZ.fromPlayers,String(pZ>0?Math.max(1,Math.round(pZ/yZ*100)):0)} ${aZ("in 100")}`
```

#### 1438. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15616` → after: `L15574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15574) · [Before (L15616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15616)

```diff
-             ei("players who get to")
+             aZ("players who get to")
```

#### 1439. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15619` → after: `L15577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15577) · [Before (L15619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15619)

```diff
-             ui.from
+             fZ.from
```

#### 1440. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15622` → after: `L15580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15580) · [Before (L15622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15622)

```diff
-             ei("don't")
+             aZ("don't")
```

#### 1441. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15625` → after: `L15583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15583) · [Before (L15625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15625)

```diff
-             Ri
+             sZ
```

#### 1442. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15627` → after: `L15585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15585) · [Before (L15627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15627)

```diff
-           `,Gi]}}var mi,li;const Ii=ii.isFew?(0,xW.j)(Wi):`
+           `,rZ]}}var pZ,yZ;const NZ=ZZ.isFew?(0,TG.g)(GZ):`
```

#### 1443. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15629` → after: `L15587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15587) · [Before (L15629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15629)

```diff
-             Math.round(Wi / ui.fromPlayers * 100)
+             Math.round(GZ / fZ.fromPlayers * 100)
```

#### 1444. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15632` → after: `L15590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15590) · [Before (L15632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15632)

```diff
-             (0, xW.j)(ui.fromPlayers)
+             (0, TG.g)(fZ.fromPlayers)
```

#### 1445. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15635` → after: `L15593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15593) · [Before (L15635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15635)

```diff
-             (0, xW.j)(ui.reached)
+             (0, TG.g)(fZ.reached)
```

#### 1446. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15638` → after: `L15596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15596) · [Before (L15638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15638)

```diff
-             ei("players")
+             aZ("players")
```

#### 1447. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15640` → after: `L15598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15598) · [Before (L15640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15640)

```diff
-               Ii
+               NZ
```

#### 1448. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15643-L15644` → after: `L15601-L15602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15601-L15602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15601-L15602) · [Before (L15643-L15644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15643-L15644)

```diff
-               ei("get no further")
-             }) `,Gi]}}))}}const ts=10,Ts=.25,qs=.9,hs=20,gs=.15,rs=5,ks=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,ns=3,Vs=3,Hs=2,Es=5,fs=new Set(["player","players","other","start","started","middle","minutes","seconds","count", … [truncated]
+               aZ("get no further")
+             }) `,rZ]}}))}}const Ln=10,en=.25,Mn=.9,Xn=20,dn=.15,En=5,tn=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,Hn=3,Pn=3,Un=2,kn=5,Vn=new Set(["player","players","other","start","started","middle","minutes","seconds","count", … [truncated]
```

#### 1449. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15646` → after: `L15604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15604) · [Before (L15646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15646)

```diff
-             ii.eventType
+             ZZ.eventType
```

#### 1450. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15649` → after: `L15607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15607) · [Before (L15649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15649)

```diff
-             Ui
+             QZ
```

#### 1451. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15651` → after: `L15609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15609) · [Before (L15651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15651)

```diff
-           `))})))return null;const ui=Object.fromEntries(ii.values.map((ii=>{let{value:ui,players:Ui}=ii;return[ui,Ui]}))),Ui=SP({[ii.gameCategory]:{[ii.eventType]:ui}},rs)[0];if(void 0===Ui)return null;const ei=Ui.steps.filter((ii=>ii.from.players>=rs&&1-ii.share>gs)).sort(((ii, … [truncated]
+           `))})))return null;const fZ=Object.fromEntries(ZZ.values.map((ZZ=>{let{value:fZ,players:QZ}=ZZ;return[fZ,QZ]}))),QZ=uC({[ZZ.gameCategory]:{[ZZ.eventType]:fZ}},En)[0];if(void 0===QZ)return null;const aZ=QZ.steps.filter((ZZ=>ZZ.from.players>=En&&1-ZZ.share>dn)).sort(((ZZ, … [truncated]
```

#### 1452. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15653` → after: `L15611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15611) · [Before (L15653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15653)

```diff
-             Xi
+             uZ
```

#### 1453. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15655` → after: `L15613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15613) · [Before (L15655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15655)

```diff
-             Qi
+             qZ
```

#### 1454. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15657` → after: `L15615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15615) · [Before (L15657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15657)

```diff
-           `);var Xi,Qi;const zi="numbers"===vi.kind?"eventValues":"spot"===vi.kind?"heatmap":"playersPerEvent";return[{name:Zi,eventType:ui.eventType,players:li,names:Ks(ui.eventType,ui.values.map((ii=>{let{value:ui}=ii;return ui}))),valueKeys:ui.values.flatMap((ii=>{let{value:ui … [truncated]
+           `);var uZ,qZ;const zZ="numbers"===gZ.kind?"eventValues":"spot"===gZ.kind?"heatmap":"playersPerEvent";return[{name:vZ,eventType:fZ.eventType,players:yZ,names:On(fZ.eventType,fZ.values.map((ZZ=>{let{value:fZ}=ZZ;return fZ}))),valueKeys:fZ.values.flatMap((ZZ=>{let{value:fZ … [truncated]
```

#### 1455. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15659` → after: `L15617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15617) · [Before (L15659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15659)

```diff
-             (0, xW.M)(ui)
+             (0, TG.G)(fZ)
```

#### 1456. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15661` → after: `L15619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15619) · [Before (L15661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15661)

```diff
-           `;return ii.names.some((ii=>{const ui=(0,xW.M)(ii);return""!==ui&&(Ui.includes(`
+           `;return ZZ.names.some((ZZ=>{const fZ=(0,TG.G)(ZZ);return""!==fZ&&(QZ.includes(`
```

#### 1457. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15663` → after: `L15621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15621) · [Before (L15663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15663)

```diff
-             ui
+             fZ
```

#### 1458. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15667` → after: `L15625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15625) · [Before (L15667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15667)

```diff
-             ui
+             fZ
```

#### 1459. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15671` → after: `L15629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15629) · [Before (L15671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15671)

```diff
-             ui
+             fZ
```

#### 1460. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15673` → after: `L15631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15631) · [Before (L15673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15673)

```diff
-           es `))}))}function xs(ii,ui){const Ui=ii.valueKeys.length<=ui.valueKeys.length?ii:ui,ei=new Set(Ui===ii?ui.valueKeys:ii.valueKeys),Ri=Ui.valueKeys.filter((ii=>ei.has(ii))).length;return Ri>0&&2*Ri>=Ui.valueKeys.length}function as(ii,ui,Ui){const ei="young"===ui,Ri={stat … [truncated]
+           es `))}))}function mn(ZZ,fZ){const QZ=ZZ.valueKeys.length<=fZ.valueKeys.length?ZZ:fZ,aZ=new Set(QZ===ZZ?fZ.valueKeys:ZZ.valueKeys),sZ=QZ.valueKeys.filter((ZZ=>aZ.has(ZZ))).length;return sZ>0&&2*sZ>=QZ.valueKeys.length}function xn(ZZ,fZ,QZ){const aZ="young"===fZ,sZ={stat … [truncated]
```

#### 1461. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15675` → after: `L15633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15633) · [Before (L15675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15675)

```diff
-             As(ii, ei, Wi, Ui)
+             wn(ZZ, aZ, GZ, QZ)
```

#### 1462. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15679` → after: `L15637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15637) · [Before (L15679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15679)

```diff
-             (0, xW.j)(Ri.players)
+             (0, TG.g)(sZ.players)
```

#### 1463. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15682` → after: `L15640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15640) · [Before (L15682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15682)

```diff
-             ei("players so far")
+             aZ("players so far")
```

#### 1464. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15686` → after: `L15644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15644) · [Before (L15686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15686)

```diff
-             (0, xW.j)(Ri.players)
+             (0, TG.g)(sZ.players)
```

#### 1465. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15689` → after: `L15647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15647) · [Before (L15689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15689)

```diff
-             ei("players sent it")
+             aZ("players sent it")
```

#### 1466. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15692` → after: `L15650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15650) · [Before (L15692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15692)

```diff
-             Ui
+             QZ
```

#### 1467. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15696` → after: `L15654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15654) · [Before (L15696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15696)

```diff
-             Ri
+             sZ
```

#### 1468. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15698` → after: `L15656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15656) · [Before (L15698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15698)

```diff
-             (0, xW.j)(Wi)
+             (0, TG.g)(GZ)
```

#### 1469. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15701` → after: `L15659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15659) · [Before (L15701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15701)

```diff
-             0 === Ui || ui ? ` ${ei("players")}` : ""
+             0 === QZ || fZ ? ` ${aZ("players")}` : ""
```

#### 1470. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15705` → after: `L15663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15663) · [Before (L15705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15705)

```diff
-             ii.join(", ")
+             ZZ.join(", ")
```

#### 1471. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15708` → after: `L15666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15666) · [Before (L15708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15708)

```diff
-             Ri.hasMore ? ", \u2026" : ""
+             sZ.hasMore ? ", \u2026" : ""
```

#### 1472. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15712` → after: `L15670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15670) · [Before (L15712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15712)

```diff
-             Wi
+             GZ
```

#### 1473. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15714` → after: `L15672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15672) · [Before (L15714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15714)

```diff
-             Ui
+             QZ
```

#### 1474. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15717` → after: `L15675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15675) · [Before (L15717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15717)

```diff
-             Wi
+             GZ
```

#### 1475. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15719` → after: `L15677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15677) · [Before (L15719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15719)

```diff
-               Ui
+               QZ
```

#### 1476. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15722` → after: `L15680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15680) · [Before (L15722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15722)

```diff
-               Ri.isFirstAndLast ? "" : `, ${ei("most first")}`
+               sZ.isFirstAndLast ? "" : `, ${aZ("most first")}`
```

#### 1477. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15725` → after: `L15683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15683) · [Before (L15725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15725)

```diff
-             Ri.to
+             sZ.to
```

#### 1478. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15728` → after: `L15686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15686) · [Before (L15728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15728)

```diff
-             ei("or later")
+             aZ("or later")
```

#### 1479. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15732` → after: `L15690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15690) · [Before (L15732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15732)

```diff
-             (0, xW.j)(Ri.fromPlayers)
+             (0, TG.g)(sZ.fromPlayers)
```

#### 1480. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15735` → after: `L15693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15693) · [Before (L15735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15735)

```diff
-             ei("players got to")
+             aZ("players got to")
```

#### 1481. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15738` → after: `L15696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15696) · [Before (L15738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15738)

```diff
-             Ri.from
+             sZ.from
```

#### 1482. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15740` → after: `L15698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15698) · [Before (L15740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15740)

```diff
-             ei("only")
+             aZ("only")
```

#### 1483. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15743` → after: `L15701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15701) · [Before (L15743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15743)

```diff
-             (0, xW.j)(Ri.reached)
+             (0, TG.g)(sZ.reached)
```

#### 1484. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15746` → after: `L15704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15704) · [Before (L15746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15746)

```diff
-             ei("got to")
+             aZ("got to")
```

#### 1485. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15749` → after: `L15707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15707) · [Before (L15749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15749)

```diff
-             ii
+             ZZ
```

#### 1486. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15751` → after: `L15709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15709) · [Before (L15751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15751)

```diff
-             Ui
+             QZ
```

#### 1487. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15754` → after: `L15712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15712) · [Before (L15754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15754)

```diff
-             Ri.from
+             sZ.from
```

#### 1488. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15757` → after: `L15715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15715) · [Before (L15757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15757)

```diff
-             ii
+             ZZ
```

#### 1489. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15760` → after: `L15718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15718) · [Before (L15760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15760)

```diff
-             ei("loses the most")
+             aZ("loses the most")
```

#### 1490. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15762` → after: `L15720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15720) · [Before (L15762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15762)

```diff
-             (0, xW.j)(Ri.fromPlayers)
+             (0, TG.g)(sZ.fromPlayers)
```

#### 1491. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15765` → after: `L15723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15723) · [Before (L15765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15765)

```diff
-             (0, xW.j)(Ri.reached)
+             (0, TG.g)(sZ.reached)
```

#### 1492. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15768` → after: `L15726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15726) · [Before (L15768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15768)

```diff
-             ei("players")
+             aZ("players")
```

#### 1493. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15770` → after: `L15728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15728) · [Before (L15770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15770)

```diff
-             Ui
+             QZ
```

#### 1494. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15772` → after: `L15730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15730) · [Before (L15772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15772)

```diff
-             ei("few players")
+             aZ("few players")
```

#### 1495. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15776` → after: `L15734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15734) · [Before (L15776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15776)

```diff
-             ei("the usual number is about")
+             aZ("the usual number is about")
```

#### 1496. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15779` → after: `L15737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15737) · [Before (L15779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15779)

```diff
-             uW(Ri.median)
+             sG(sZ.median)
```

#### 1497. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15781` → after: `L15739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15739) · [Before (L15781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15781)

```diff
-             ei("this week")
+             aZ("this week")
```

#### 1498. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15784` → after: `L15742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15742) · [Before (L15784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15784)

```diff
-             ei("the middle number this week is")
+             aZ("the middle number this week is")
```

#### 1499. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15787` → after: `L15745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15745) · [Before (L15787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15787)

```diff
-             uW(Ri.median)
+             sG(sZ.median)
```

#### 1500. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15789` → after: `L15747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15747) · [Before (L15789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15789)

```diff
-             ei("and half are between")
+             aZ("and half are between")
```

#### 1501. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15792` → after: `L15750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15750) · [Before (L15792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15792)

```diff
-             uW(Ri.p25)
+             sG(sZ.p25)
```

#### 1502. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15795` → after: `L15753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15753) · [Before (L15795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15795)

```diff
-             ei("and")
+             aZ("and")
```

#### 1503. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15798` → after: `L15756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15756) · [Before (L15798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15798)

```diff
-             uW(Ri.p75)
+             sG(sZ.p75)
```

#### 1504. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15800` → after: `L15758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15758) · [Before (L15800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15800)

```diff
-               (0, xW.j)(Ri.players)
+               (0, TG.g)(sZ.players)
```

#### 1505. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15803` → after: `L15761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR15761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L15761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/118.js#L15761) · [Before (L15803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/118.js#L15803)

```diff
-               ei("players")
+               aZ("players")
```
