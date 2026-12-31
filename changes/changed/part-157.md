# Changed — Bundle Modifications Report (Part 157 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `157 / 210` (**355** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 156](part-156.md) · [Part 158 →](part-158.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (1226 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169)

#### 676. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10239` → after: `L10644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10644) · [Before (L10239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10239)

```diff
-           return ny(`${um?"rxCryoShortLine":"rxWaterShortLine"}${1===em.makersShort?"One":""}${!um&&mm.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
+           return HM(`${bU?"rxCryoShortLine":"rxWaterShortLine"}${1===AU.makersShort?"One":""}${!bU&&UU.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
```

#### 677. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10248-L10256` → after: `L10653-L10654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10653-L10654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10653-L10654) · [Before (L10248-L10256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10248-L10256)

```diff
-       const tm = function(mm) {
-         const [xm, Qm, am] = mm.baf2RxStats, Xm = my(mm), Om = qg({
-           fuelHeat: xm,
-           cooling: Qm,
-           size: am
-         }, "cryo" === Xm.ly ? nx.f : 1, !0);
-         return Math.max(0, Om * HK(Xm.ly) - Xm.inPerS)
-       }(mm);
-       if (Qm && tm > 0) return ny("cryo" === em.ly ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
+       const rU = DM(UU);
+       if (aU && rU > 0) return HM("cryo" === AU.YA ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
```

#### 678. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10265` → after: `L10663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10663) · [Before (L10265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10265)

```diff
-         safe: null !== (Am = Jm.hotAbove) && void 0 !== Am ? Am : 100
+         safe: null !== (fU = TU.hotAbove) && void 0 !== fU ? fU : 100
```

#### 679. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10280-L10283` → after: `L10678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10678) · [Before (L10280-L10283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10280-L10283)

```diff
-       const km = function(mm) {
-         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         return null !== xm && ("running" !== xm || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === mm.rods ? `${Lg}rxLimitNoRods` : `${Lg}rxLimit_${lg(mm)}`
-       }({
+       const qU = ah({
```

#### 680. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10287` → after: `L10682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10682) · [Before (L10287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10287)

```diff
-       if (km === `${LK}rxLimit_size`) {
+       if (qU === `${gn}rxLimit_size`) {
```

#### 681. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10313` → after: `L10717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10717) · [Before (L10313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10313)

```diff
-         return ny(mm.canFill ? `rxPlanLeft${xm}` : `rxPlanLeftNoFill${xm}`, "info", {
+         return HM(UU.canFill ? `rxPlanLeft${pU}` : `rxPlanLeftNoFill${pU}`, "info", {
```

#### 682. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10318` → after: `L10722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10722) · [Before (L10318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10318)

```diff
-       const Qm = null !== (xm = mm.idle) && void 0 !== xm ? xm : 0;
+       const aU = null !== (pU = UU.idle) && void 0 !== pU ? pU : 0;
```

#### 683. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10332` → after: `L10740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10740) · [Before (L10332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10332)

```diff
-           key: 0 === xm ? `${LK}rxWhy_rodAlone` : 1 === xm ? `${LK}rxWhy_rodOne` : `${LK}rxWhy_rod`,
+           key: 0 === pU ? `${gn}rxWhy_rodAlone` : 1 === pU ? `${gn}rxWhy_rodOne` : `${gn}rxWhy_rod`,
```

#### 684. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10340` → after: `L10748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10748) · [Before (L10340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10340)

```diff
-         key: `${LK}rxWhy_channel`,
+         key: `${gn}rxWhy_channel`,
```

#### 685. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10345` → after: `L10753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10753) · [Before (L10345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10345)

```diff
-         key: `${LK}rxWhy_deadChannel`,
+         key: `${gn}rxWhy_deadChannel`,
```

#### 686. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10348` → after: `L10756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10756) · [Before (L10348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10348)

```diff
-         key: `${LK}rxWhy_graphite`,
+         key: `${gn}rxWhy_graphite`,
```

#### 687. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10351` → after: `L10759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10759) · [Before (L10351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10351)

```diff
-         key: `${LK}rxWhy_core`,
+         key: `${gn}rxWhy_core`,
```

#### 688. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10355-L10359` → after: `L10763-L10781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10763-L10781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10763-L10781) · [Before (L10355-L10359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10355-L10359)

```diff
-     const Ky = "buildAFactory2Game:";
- 
-     function yy(mm, xm) {
-       return 0 !== (mm.baf2RxFlags & xm)
-     }
+     const KM = "buildAFactory2Game:";
+ 
+     function VM(UU, pU) {
+       return 0 !== (UU.baf2RxFlags & pU)
+     }
+ 
+     function bM(UU) {
+       return {
+         press: () => {
+           UU.throttlePress()
+         },
+         drag: pU => {
+           UU.throttleDrag(pU)
+         },
+         release: () => {
+           UU.throttleRelease()
+ ... (3 more added lines; see GitHub link above)
```

#### 689. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10370-L10382` → after: `L10792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10792) · [Before (L10370-L10382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10370-L10382)

```diff
-       } = (0, FX.A)(), nm = yy(xm, hm), gm = xm.baf2RxTarget, Ym = xm.baf2RxThrottle, cm = function(mm) {
-         return {
-           press: () => {
-             mm.throttlePress()
-           },
-           drag: xm => {
-             mm.throttleDrag(xm)
-           },
-           release: () => {
-             mm.throttleRelease()
-           }
-         }
-       }(am), Km = null === (ym = Qy(xm, 100).hotAbove) ? {
+       } = (0, jc.J)(), dU = VM(pU, LU), HU = pU.baf2RxTarget, sU = pU.baf2RxThrottle, hU = bM(EU), DU = null === (vU = EM(pU, 100).hotAbove) ? {
```

#### 690. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10396` → after: `L10806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10806) · [Before (L10396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10396)

```diff
-           nm && Xm(`${Ky}rxWhy_startFirst`)
+           dU && cU(`${KM}rxWhy_startFirst`)
```

#### 691. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10400` → after: `L10810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10810) · [Before (L10400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10400)

```diff
-           children: Om(`${Ky}rxThrottle`)
+           children: XU(`${KM}rxThrottle`)
```

#### 692. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10413` → after: `L10823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10823) · [Before (L10413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10413)

```diff
-             "aria-label": Om(`${Ky}rxThrottle`),
+             "aria-label": XU(`${KM}rxThrottle`),
```

#### 693. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10428` → after: `L10838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10838) · [Before (L10428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10428)

```diff
-               background: `linear-gradient(90deg, #4cc46a 0 ${Km.amber}%, #ffb020 ${Km.amber}% ${Km.red}%, #ff3b30 ${Km.red}%)`
+               background: `linear-gradient(90deg, #4cc46a 0 ${DU.amber}%, #ffb020 ${DU.amber}% ${DU.red}%, #ff3b30 ${DU.red}%)`
```

#### 694. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10434` → after: `L10844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10844) · [Before (L10434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10434)

```diff
-               left: `calc(${Ym}% + ${8*(1-Ym/50)}px)`
+               left: `calc(${sU}% + ${8*(1-sU/50)}px)`
```

#### 695. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10439` → after: `L10849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10849) · [Before (L10439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10439)

```diff
-           children: [`${gm}%`, (0, vO.jsx)("i", {
+           children: [`${HU}%`, (0, jX.jsx)("i", {
```

#### 696. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10455` → after: `L10865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10865) · [Before (L10455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10455)

```diff
-       } = (0, FX.A)(), am = Qy(xm, xm.baf2RxTarget), Xm = my(xm).ly, Om = Qm("cryo" === Xm ? `${Ky}rxRateCryo` : `${Ky}rxRateWater`, {
+       } = (0, jc.J)(), EU = EM(pU, pU.baf2RxTarget), cU = UM(pU).YA, XU = aU("cryo" === cU ? `${KM}rxRateCryo` : `${KM}rxRateWater`, {
```

#### 697. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10457` → after: `L10867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10867) · [Before (L10457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10457)

```diff
-       }), nm = Qm(`${Ky}rxChain`, {
+       }), dU = aU(`${KM}rxChain`, {
```

#### 698. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10462` → after: `L10872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10872) · [Before (L10462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10462)

```diff
-       }), gm = null !== am.coolantSecs ? am.coolantSecs >= 1 ? Qm("cryo" === Xm ? `${Ky}rxThrottleCryoOut` : `${Ky}rxThrottleWaterOut`, {
+       }), HU = null !== EU.coolantSecs ? EU.coolantSecs >= 1 ? aU("cryo" === cU ? `${KM}rxThrottleCryoOut` : `${KM}rxThrottleWaterOut`, {
```

#### 699. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10464` → after: `L10874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10874) · [Before (L10464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10464)

```diff
-       }) : Qm("cryo" === Xm ? `${Ky}rxThrottleCryoDry` : `${Ky}rxThrottleWaterDry`) : null;
+       }) : aU("cryo" === cU ? `${KM}rxThrottleCryoDry` : `${KM}rxThrottleWaterDry`) : null;
```

#### 700. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10471` → after: `L10881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10881) · [Before (L10471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10471)

```diff
-           children: [" \xb7 ", Qm(`${Ky}rxChainPellets`, {
+           children: [" \xb7 ", aU(`${KM}rxChainPellets`, {
```

#### 701. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10487` → after: `L10897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10897) · [Before (L10487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10487)

```diff
-       } = (0, FX.A)(), {
+       } = (0, jc.J)(), {
```

#### 702. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10500` → after: `L10910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10910) · [Before (L10500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10500)

```diff
-             label: em ? nm(`${Ky}rxOdLeft`, {
+             label: vU ? dU(`${KM}rxOdLeft`, {
```

#### 703. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10502` → after: `L10912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10912) · [Before (L10502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10502)

```diff
-             }) : nm(`${Ky}rxOverdrive`),
+             }) : dU(`${KM}rxOverdrive`),
```

#### 704. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10506` → after: `L10916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10916) · [Before (L10506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10506)

```diff
-               Fm ? Xm(`${Ky}rxOverdriveTier`, {
+               nU ? cU(`${KM}rxOverdriveTier`, {
```

#### 705. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10510` → after: `L10920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10920) · [Before (L10510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10510)

```diff
-           }), Km || xm.startGuard ? (0, vO.jsx)(nn.t, {
+           }), DU || pU.startGuard ? (0, jX.jsx)(Jd.m, {
```

#### 706. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10517` → after: `L10927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10927) · [Before (L10517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10517)

```diff
-             children: nm(xm.startGuard ? `${Ky}rxStarting` : `${Ky}rxStart`)
+             children: dU(pU.startGuard ? `${KM}rxStarting` : `${KM}rxStart`)
```

#### 707. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10522` → after: `L10932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10932) · [Before (L10522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10522)

```diff
-             children: (0, vO.jsx)(nn.T, {
+             children: (0, jX.jsx)(Jd.K, {
```

#### 708. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10526` → after: `L10936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10936) · [Before (L10526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10526)

```diff
-               children: nm(`${Ky}rxScram`)
+               children: dU(`${KM}rxScram`)
```

#### 709. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10533-L10535` → after: `L10943-L10945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10943-L10945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10943-L10945) · [Before (L10533-L10535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10533-L10535)

```diff
-           title: `${Ky}rxOdConfirmTitle`,
-           body: `${Ky}rxOdConfirmBody`,
-           yes: `${Ky}rxOdConfirm`,
+           title: `${KM}rxOdConfirmTitle`,
+           body: `${KM}rxOdConfirmBody`,
+           yes: `${KM}rxOdConfirm`,
```

#### 710. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10542` → after: `L10952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10952) · [Before (L10542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10542)

```diff
-             })), Om(`${Ky}rxWhy_overdrive`)
+             })), XU(`${KM}rxWhy_overdrive`)
```

#### 711. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10556` → after: `L10966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10966) · [Before (L10556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10556)

```diff
-       } = (0, FX.A)(), {
+       } = (0, jc.J)(), {
```

#### 712. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10570` → after: `L10980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10980) · [Before (L10570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10570)

```diff
-         }), am ? (0, vO.jsx)(nn.g, {
+         }), EU ? (0, jX.jsx)(Jd.e, {
```

#### 713. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10572` → after: `L10982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10982) · [Before (L10572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10572)

```diff
-           children: Xm(`${Ky}rxKeepSize`)
+           children: cU(`${KM}rxKeepSize`)
```

#### 714. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10576` → after: `L10986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10986) · [Before (L10576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10576)

```diff
-             label: Xm(`${Ky}rxGuide`),
+             label: cU(`${KM}rxGuide`),
```

#### 715. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10582` → after: `L10992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R10992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L10992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10992) · [Before (L10582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10582)

```diff
-             label: Xm(`${Ky}rxStarter`),
+             label: cU(`${KM}rxStarter`),
```

#### 716. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10603` → after: `L11013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11013) · [Before (L10603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10603)

```diff
-       } = (0, FX.A)(), Om = xm.length <= 3, nm = xm.reduce(((mm, xm) => {
+       } = (0, jc.J)(), XU = pU.length <= 3, dU = pU.reduce(((UU, pU) => {
```

#### 717. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10613` → after: `L11023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11023) · [Before (L10613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10613)

```diff
-           am("battery" === Qm ? `${Ky}batWhy_store` : `${Ky}rxShellHint`)
+           EU("battery" === aU ? `${KM}batWhy_store` : `${KM}rxShellHint`)
```

#### 718. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10617` → after: `L11027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11027) · [Before (L10617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10617)

```diff
-           children: 1 === nm ? Xm(`${Ky}rxBlocksOne`) : Xm(`${Ky}rxBlocks`, {
+           children: 1 === dU ? cU(`${KM}rxBlocksOne`) : cU(`${KM}rxBlocks`, {
```

#### 719. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10622` → after: `L11032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11032) · [Before (L10622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10622)

```diff
-           children: Xm("battery" === Qm ? `${Ky}batPartsDone` : `${Ky}rxShellDone`)
+           children: cU("battery" === aU ? `${KM}batPartsDone` : `${KM}rxShellDone`)
```

#### 720. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10625-L10630` → after: `L11035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11035) · [Before (L10625-L10630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10625-L10630)

```diff
-           const nm = function(mm) {
-             const xm = YY[mm];
-             if (void 0 === xm) return null;
-             const [Qm, am, Xm] = nY[xm].colour.map((mm => Math.round(255 * mm)));
-             return `rgb(${Qm}, ${am}, ${Xm})`
-           }(xm);
+           const dU = nh(pU);
```

#### 721. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10633` → after: `L11038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11038) · [Before (L10633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10633)

```diff
-             title: (0, MX.g)(Xm, xm),
+             title: (0, fX.h)(cU, pU),
```

#### 722. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10641` → after: `L11046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11046) · [Before (L10641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10641)

```diff
-               title: Xm(`${Ky}rxShopGhost`)
+               title: cU(`${KM}rxShopGhost`)
```

#### 723. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10650` → after: `L11055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11055) · [Before (L10650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10650)

```diff
-               children: Om ? `${Qm} ${gm=(0,MX.g)(Xm,xm),gm.replace(/^(Reactor|Battery) (?=\S)/,"")}` : Qm
+               children: XU ? `${aU} ${HU=(0,fX.h)(cU,pU),HU.replace(/^(Reactor|Battery) (?=\S)/,"")}` : aU
```

#### 724. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10656` → after: `L11061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11061) · [Before (L10656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10656)

```diff
-               children: Om ? Xm(`${Ky}rxShopShort`, {
+               children: XU ? cU(`${KM}rxShopShort`, {
```

#### 725. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10675` → after: `L11080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11080) · [Before (L10675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10675)

```diff
-       } = (0, FX.A)(), em = un(), Fm = MK(cm), {
+       } = (0, jc.J)(), AU = XH(), nU = en(hU), {
```

#### 726. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10682-L10684` → after: `L11087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11087) · [Before (L10682-L10684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10682-L10684)

```diff
-       }, [Jm, Am, Zm] = null !== (xm = null === Fm || void 0 === Fm ? void 0 : Fm.dims) && void 0 !== xm ? xm : [0, 0, 0], km = KY(null !== (Qm = null === Fm || void 0 === Fm ? void 0 : Fm.capacity) && void 0 !== Qm ? Qm : 0), om = !0 === (null === um || void 0 === um ? void 0 :  … [truncated]
-         return Qm > 0 && xm >= Qm ? "full" : void 0 !== mm && mm >= .05 ? "charging" : void 0 !== mm && mm <= -.05 && xm > 0 ? "draining" : "steady"
-       }(dm, Sm, null !== (nm = null === um || void 0 === um ? void 0 : um.baf2BatIslandCap) && void 0 !== nm ? nm : 0), hm = null !== (gm = null === um || void 0 === um ? void 0 : um.baf2BatMadePerS) && void 0 !== gm ? gm : 0, Um = null !== (Ym = null === um || void 0 === um ? vo … [truncated]
+       }, [TU, fU, WU] = null !== (pU = null === nU || void 0 === nU ? void 0 : nU.dims) && void 0 !== pU ? pU : [0, 0, 0], qU = bh(null !== (aU = null === nU || void 0 === nU ? void 0 : nU.capacity) && void 0 !== aU ? aU : 0), lU = !0 === (null === bU || void 0 === bU ? void 0 :  … [truncated]
```

#### 727. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10688-L10692` → after: `L11091-L11095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11091-L11095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11091-L11095) · [Before (L10688-L10692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10688-L10692)

```diff
-         if (om) "charging" === sm ? (Nm = `${uy}batLine_charging`, wm = {
-           time: gO(ym, (Tm - Sm) / Math.max(.05, null !== dm && void 0 !== dm ? dm : 0))
-         }, Im = "ok") : "draining" === sm ? (Nm = `${uy}batLine_draining`, wm = {
-           time: gO(ym, Sm / Math.max(.05, -(null !== dm && void 0 !== dm ? dm : 0)))
-         }, Im = "warn") : Nm = "full" === sm ? `${uy}batLine_full` : Sm <= 0 && Um > 0 ? `${uy}batLine_empty` : `${uy}batLine_steady`;
+         if (lU) "charging" === ZU ? (BU = `${qM}batLine_charging`, uU = {
+           time: SX(vU, (FU - RU) / Math.max(.05, null !== IU && void 0 !== IU ? IU : 0))
+         }, LU = "ok") : "draining" === ZU ? (BU = `${qM}batLine_draining`, uU = {
+           time: SX(vU, RU / Math.max(.05, -(null !== IU && void 0 !== IU ? IU : 0)))
+         }, LU = "warn") : BU = "full" === ZU ? `${qM}batLine_full` : RU <= 0 && zU > 0 ? `${qM}batLine_empty` : `${qM}batLine_steady`;
```

#### 728. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10706` → after: `L11109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11109) · [Before (L10706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10706)

```diff
-             count: String(null !== (Em = mm.params.count) && void 0 !== Em ? Em : 0)
+             count: String(null !== (GU = UU.params.count) && void 0 !== GU ? GU : 0)
```

#### 729. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10709` → after: `L11112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11112) · [Before (L10709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10709)

```diff
-       else Nm = `${uy}batLine_steady`;
+       else BU = `${qM}batLine_steady`;
```

#### 730. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10733` → after: `L11136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11136) · [Before (L10733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10733)

```diff
-                   children: ym(`${uy}batTitle`)
+                   children: vU(`${qM}batTitle`)
```

#### 731. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10739` → after: `L11142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11142) · [Before (L10739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10739)

```diff
-                   children: [Jm, "\xd7", Am, "\xd7", Zm, " \xb7 ", ym(om ? `${uy}batState_${sm}` : `${uy}rxSubPlanShort`)]
+                   children: [TU, "\xd7", fU, "\xd7", WU, " \xb7 ", vU(lU ? `${qM}batState_${ZU}` : `${qM}rxSubPlanShort`)]
```

#### 732. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10746` → after: `L11149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11149) · [Before (L10746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10746)

```diff
-                 cap: om ? km : void 0,
+                 cap: lU ? qU : void 0,
```

#### 733. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10753` → after: `L11156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11156) · [Before (L10753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10753)

```diff
-               }), (0, vO.jsx)(nn.h, {
+               }), (0, jX.jsx)(Jd.f, {
```

#### 734. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10765-L10768` → after: `L11168-L11171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11168-L11171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11168-L11171) · [Before (L10765-L10768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10765-L10768)

```diff
-                 label: ym(`${uy}batMade`),
-                 number: om ? `\u26a1 ${KY(hm)}/s` : "\u2014",
-                 note: ym(`${uy}batMadeNote`),
-                 share: om ? hm / Bm : void 0,
+                 label: vU(`${qM}batMade`),
+                 number: lU ? `\u26a1 ${bh(xU)}/s` : "\u2014",
+                 note: vU(`${qM}batMadeNote`),
+                 share: lU ? xU / SU : void 0,
```

#### 735. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10770` → after: `L11173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11173) · [Before (L10770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10770)

```diff
-                   Dm(`${uy}batWhy_made`)
+                   VU(`${qM}batWhy_made`)
```

#### 736. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10780` → after: `L11183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11183) · [Before (L10780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10780)

```diff
-                   Dm(`${uy}batWhy_store`)
+                   VU(`${qM}batWhy_store`)
```

#### 737. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10785` → after: `L11188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11188) · [Before (L10785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10785)

```diff
-                     upTo: om ? rm : 0,
+                     upTo: lU ? PU : 0,
```

#### 738. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10797` → after: `L11200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11200) · [Before (L10797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10797)

```diff
-                     children: om ? ym(`${uy}batStoredOf`, {
+                     children: lU ? vU(`${qM}batStoredOf`, {
```

#### 739. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10800` → after: `L11203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11203) · [Before (L10800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10800)

```diff
-                     }) : ym(`${uy}batWillHold`, {
+                     }) : vU(`${qM}batWillHold`, {
```

#### 740. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10804` → after: `L11207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11207) · [Before (L10804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10804)

```diff
-                     children: ym(`${uy}batAdds`, {
+                     children: vU(`${qM}batAdds`, {
```

#### 741. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10808` → after: `L11211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11211) · [Before (L10808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10808)

```diff
-                     children: ym(`${uy}batBreakNote`, {
+                     children: vU(`${qM}batBreakNote`, {
```

#### 742. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10819-L10822` → after: `L11222-L11225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11222-L11225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11222-L11225) · [Before (L10819-L10822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10819-L10822)

```diff
-                 label: ym(`${uy}batUsed`),
-                 number: om ? `\u26a1 ${KY(Um)}/s` : "\u2014",
-                 note: ym(`${uy}batUsedNote`),
-                 share: om ? Um / Bm : void 0,
+                 label: vU(`${qM}batUsed`),
+                 number: lU ? `\u26a1 ${bh(zU)}/s` : "\u2014",
+                 note: vU(`${qM}batUsedNote`),
+                 share: lU ? zU / SU : void 0,
```

#### 743. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10824` → after: `L11227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11227) · [Before (L10824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10824)

```diff
-                   Dm(`${uy}batWhy_used`)
+                   VU(`${qM}batWhy_used`)
```

#### 744. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10833` → after: `L11236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11236) · [Before (L10833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10833)

```diff
-               children: ym(`${uy}rxNotYours`)
+               children: vU(`${qM}rxNotYours`)
```

#### 745. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10848` → after: `L11251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11251) · [Before (L10848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10848)

```diff
-                   label: ym(`${uy}rxGuide`),
+                   label: vU(`${qM}rxGuide`),
```

#### 746. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10852` → after: `L11255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11255) · [Before (L10852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10852)

```diff
-                 }), um.baf2BatCanFill && (0, vO.jsx)(nn.l, {
+                 }), bU.baf2BatCanFill && (0, jX.jsx)(Jd.j, {
```

#### 747. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10859` → after: `L11262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11262) · [Before (L10859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10859)

```diff
-                   children: ym(`${uy}rxFill`)
+                   children: vU(`${qM}rxFill`)
```

#### 748. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10890` → after: `L11293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11293) · [Before (L10890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10890)

```diff
-       } = (0, FX.A)(), [cm, Km, ym] = xm, em = Math.max(0, Math.min(Km - 1, am)), Fm = [];
+       } = (0, jc.J)(), [hU, DU, vU] = pU, AU = Math.max(0, Math.min(DU - 1, EU)), nU = [];
```

#### 749. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10894` → after: `L11297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11297) · [Before (L10894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10894)

```diff
-           const xm = null !== (bm = Qm[(em * ym + Vm) * cm + mm]) && void 0 !== bm ? bm : Ng,
+           const pU = null !== (MU = aU[(AU * vU + KU) * hU + UU]) && void 0 !== MU ? MU : xs,
```

#### 750. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10902` → after: `L11305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11305) · [Before (L10902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10902)

```diff
-           }, `${mm},${Vm}`) : (0, vO.jsx)("rect", {
+           }, `${UU},${KU}`) : (0, jX.jsx)("rect", {
```

#### 751. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10908` → after: `L11311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11311) · [Before (L10908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10908)

```diff
-             opacity: Xm && !nm ? .5 + .5 * Om : 1,
+             opacity: cU && !dU ? .5 + .5 * XU : 1,
```

#### 752. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10915` → after: `L11318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11318) · [Before (L10915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10915)

```diff
-           }, `${mm},${Vm}`))
+           }, `${UU},${KU}`))
```

#### 753. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10924` → after: `L11327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11327) · [Before (L10924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10924)

```diff
-           viewBox: `0 0 ${Math.max(1,cm)} ${Math.max(1,ym)}`,
+           viewBox: `0 0 ${Math.max(1,hU)} ${Math.max(1,vU)}`,
```

#### 754. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10927` → after: `L11330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11330) · [Before (L10927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10927)

```diff
-           "aria-label": Ym(`${ty}rxWhy_core`),
+           "aria-label": sU(`${RM}rxWhy_core`),
```

#### 755. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10929` → after: `L11332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11332) · [Before (L10929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10929)

```diff
-             gm(`${ty}rxWhy_core`, {})
+             HU(`${RM}rxWhy_core`, {})
```

#### 756. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10936` → after: `L11339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11339) · [Before (L10936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10936)

```diff
-             "aria-label": Ym(`${ty}rxLayerDown`),
+             "aria-label": sU(`${RM}rxLayerDown`),
```

#### 757. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10945` → after: `L11348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11348) · [Before (L10945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10945)

```diff
-               children: Ym(`${ty}rxLayer`, {
+               children: sU(`${RM}rxLayer`, {
```

#### 758. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10951` → after: `L11354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11354) · [Before (L10951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10951)

```diff
-               children: Ym(`${ty}rxLayerShort`, {
+               children: sU(`${RM}rxLayerShort`, {
```

#### 759. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10958` → after: `L11361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11361) · [Before (L10958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10958)

```diff
-             "aria-label": Ym(`${ty}rxLayerUp`),
+             "aria-label": sU(`${RM}rxLayerUp`),
```

#### 760. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L10993-L10995` → after: `L11400-L11402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11400-L11402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11400-L11402) · [Before (L10993-L10995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L10993-L10995)

```diff
-           ["fuel", `${ky}rxBarRods`, xm.fuelHeat],
-           ["cooling", `${ky}rxBarCooling`, xm.cooling],
-           ["size", `${ky}rxBarSize`, xm.size]
+           ["fuel", `${ZM}rxBarRods`, pU.fuelHeat],
+           ["cooling", `${ZM}rxBarCooling`, pU.cooling],
+           ["size", `${ZM}rxBarSize`, pU.size]
```

#### 761. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11001` → after: `L11408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11408) · [Before (L11001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11001)

```diff
-           am(`${ky}rxWhy_bars`)
+           EU(`${ZM}rxWhy_bars`)
```

#### 762. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11005` → after: `L11412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11412) · [Before (L11005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11005)

```diff
-           children: Qm(`${ky}rxMost`, {
+           children: aU(`${ZM}rxMost`, {
```

#### 763. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11043` → after: `L11450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11450) · [Before (L11043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11043)

```diff
-       } = (0, FX.A)(), {
+       } = (0, jc.J)(), {
```

#### 764. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11049` → after: `L11456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11456) · [Before (L11049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11049)

```diff
-       const bm = null !== (xm = Qm.plan) && void 0 !== xm ? xm : mY(Km),
+       const MU = null !== (pU = aU.plan) && void 0 !== pU ? pU : Eh(DU),
```

#### 765. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11053-L11055` → after: `L11460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11460) · [Before (L11053-L11055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11053-L11055)

```diff
-       const Pm = !Km.baf2RxFormed && function(mm, xm) {
-           return 0 !== (mm.baf2RxFlags & xm)
-         }(Km, Nm),
+       const CU = !DU.baf2RxFormed && BM(DU, SU),
```

#### 766. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11059` → after: `L11464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11464) · [Before (L11059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11059)

```diff
-         className: cX()("Baf2RxCore", null !== Dm && void 0 !== Dm ? Dm : "plan"),
+         className: Nc()("Baf2RxCore", null !== VU && void 0 !== VU ? VU : "plan"),
```

#### 767. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11074` → after: `L11479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11479) · [Before (L11074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11074)

```diff
-               Ym(`${ky}rxWhy_heat`)
+               sU(`${ZM}rxWhy_heat`)
```

#### 768. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11078` → after: `L11483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11483) · [Before (L11078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11078)

```diff
-                 children: cm(`${ky}rxHeatPct`, {
+                 children: hU(`${ZM}rxHeatPct`, {
```

#### 769. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11083` → after: `L11488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11488) · [Before (L11083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11083)

```diff
-                 children: cm(`${ky}rxBand_${Dm}`)
+                 children: hU(`${ZM}rxBand_${VU}`)
```

#### 770. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11086` → after: `L11491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11491) · [Before (L11086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11086)

```diff
-               children: cm(`${ky}rxHeat`)
+               children: hU(`${ZM}rxHeat`)
```

#### 771. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11094` → after: `L11499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11499) · [Before (L11094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11094)

```diff
-               children: [cm(`${ky}rxDamageLine`, {
+               children: [hU(`${ZM}rxDamageLine`, {
```

#### 772. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11096` → after: `L11501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11501) · [Before (L11096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11096)

```diff
-               }), " \xb7 ", cm(`${ky}rxDamage_${Jm}`), (0, vO.jsx)("i", {
+               }), " \xb7 ", hU(`${ZM}rxDamage_${TU}`), (0, jX.jsx)("i", {
```

#### 773. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11099` → after: `L11504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11504) · [Before (L11099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11099)

```diff
-                     width: `${Math.min(100,tm)}%`
+                     width: `${Math.min(100,rU)}%`
```

#### 774. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11112` → after: `L11517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11517) · [Before (L11112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11112)

```diff
-               Ym(`${ky}rxWhy_heat`)
+               sU(`${ZM}rxWhy_heat`)
```

#### 775. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11123` → after: `L11528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11528) · [Before (L11123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11123)

```diff
-             Ym(`${ky}rxWhy_perPellet`)
+             sU(`${ZM}rxWhy_perPellet`)
```

#### 776. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11125` → after: `L11530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11530) · [Before (L11125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11125)

```diff
-           children: cm(`${ky}rxPerPellet`, {
+           children: hU(`${ZM}rxPerPellet`, {
```

#### 777. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11135` → after: `L11579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11579) · [Before (L11135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11135)

```diff
-         note: xm(`${ky}rxUpTo`, {
+         note: pU(`${ZM}rxUpTo`, {
```

#### 778. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11140-L11144` → after: `L11584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11584) · [Before (L11140-L11144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11140-L11144)

```diff
-       const [am, Xm] = mm.baf2RxStore, Om = Xm > 0 ? am / Xm : 0, nm = String(Math.floor(100 * Om)), gm = null !== (Qm = mm.baf2RxStoreNetPerS) && void 0 !== Qm ? Qm : 0, Ym = function(mm) {
-         var xm, Qm;
-         const [am, Xm] = null !== (xm = mm.baf2RxStore) && void 0 !== xm ? xm : [0, 0], Om = null !== (Qm = mm.baf2RxStoreNetPerS) && void 0 !== Qm ? Qm : 0;
-         return Xm > 0 && am >= Xm - 1 ? "running" === mm.baf2RxState ? `${LK}rxStoreFull` : `${LK}rxStoreFullOnly` : Om > .05 ? `${LK}rxStoreLine` : Om < -.05 ? "running" === mm.baf2RxState ? `${LK}rxStoreUsesMore` : `${LK}rxStoreDraining` : `${LK}rxStorePct`
-       }(mm);
+       const [EU, cU] = UU.baf2RxStore, XU = cU > 0 ? EU / cU : 0, dU = String(Math.floor(100 * XU)), HU = null !== (aU = UU.baf2RxStoreNetPerS) && void 0 !== aU ? aU : 0, sU = sM(UU);
```

#### 779. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11146` → after: `L11586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11586) · [Before (L11146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11146)

```diff
-         note: xm(Ym, Ym === `${ky}rxStoreLine` ? {
+         note: pU(sU, sU === `${ZM}rxStoreLine` ? {
```

#### 780. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11164` → after: `L11604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11604) · [Before (L11164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11164)

```diff
-       } = (0, FX.A)(), {
+       } = (0, jc.J)(), {
```

#### 781. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11166-L11205` → after: `L11606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11606) · [Before (L11166-L11205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11166-L11205)

```diff
-       } = xm, nm = Gg(hg(...xm.dims)), gm = ay(Om), Ym = Math.min(Math.round(Om.baf2RxFuel), nm.fuel), cm = "running" === Om.baf2RxState, Km = cm ? Xy(Om.baf2RxOut, Om.baf2RxMaxNow) : 0, ym = function(mm, xm, Qm) {
-         const am = my(mm),
-           Xm = "cryo" === am.ly,
-           Om = Qm ? Qm.coolantSecs : am.pct >= 100 && mm.baf2RxOut >= 1 ? Qy(mm, mm.baf2RxThrottle).coolantSecs : null;
-         let nm, gm = !1;
-         if (am.pct < 100) {
-           const Qm = 1 === am.makersShort,
-             Om = !Xm && mm.baf2RxCryoOpen ? "OrCryo" : "";
-           nm = am.makersShort > 0 ? xm(Xm ? `${ky}rxCryoAddMixer${Qm?"":"s"}` : `${ky}rxWaterAddCondenser${Qm?"":"s"}${Om}`, {
-             count: String(am.makersShort)
-           }) : xm(`${ky}rxWaterNeeds`, {
-             rate: jK(am.needPerS)
-           })
-         } else if (null !== Om) nm = xm(`${ky}rxWaterRunsOut`, {
-           time: gO(xm, Om)
-         });
- ... (24 more removed lines; see GitHub link above)
+       } = pU, dU = Fs(Is(...pU.dims)), HU = cM(XU), sU = Math.min(Math.round(XU.baf2RxFuel), dU.fuel), hU = "running" === XU.baf2RxState, DU = hU ? XM(XU.baf2RxOut, XU.baf2RxMaxNow) : 0, vU = NM(XU, cU, EU), AU = sh(XU, dU.waste, HU), nU = LM(XU, cU), MU = EM(XU, XU.baf2RxTarget) … [truncated]
```

#### 782. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11212` → after: `L11613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11613) · [Before (L11212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11212)

```diff
-             label: Xm(`${ky}rxFuel`),
+             label: cU(`${ZM}rxFuel`),
```

#### 783. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11215` → after: `L11616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11616) · [Before (L11215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11215)

```diff
-             note: Om.baf2RxFuel <= 0 ? Xm(`${ky}rxFuelEmpty`) : gm > 0 ? Xm(`${ky}rxFuelLeft`, {
+             note: XU.baf2RxFuel <= 0 ? cU(`${ZM}rxFuelEmpty`) : HU > 0 ? cU(`${ZM}rxFuelLeft`, {
```

#### 784. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11217` → after: `L11618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11618) · [Before (L11217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11217)

```diff
-             }) : Xm(1 === Ym ? `${ky}rxFuelPellet` : `${ky}rxFuelPellets`),
+             }) : cU(1 === sU ? `${ZM}rxFuelPellet` : `${ZM}rxFuelPellets`),
```

#### 785. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11221` → after: `L11622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11622) · [Before (L11221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11221)

```diff
-               Qm(`${ky}rxWhy_fuel`)
+               aU(`${ZM}rxWhy_fuel`)
```

#### 786. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11250` → after: `L11651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11651) · [Before (L11250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11250)

```diff
-           settleLine: Vm ? Xm(`${ky}rxHeatSettles`, {
+           settleLine: KU ? cU(`${ZM}rxHeatSettles`, {
```

#### 787. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11263` → after: `L11664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11664) · [Before (L11263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11263)

```diff
-             step: cm && Om.baf2RxFuel - Om.baf2RxPu > 0 ? Km : 0,
+             step: hU && XU.baf2RxFuel - XU.baf2RxPu > 0 ? DU : 0,
```

#### 788. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11270-L11271` → after: `L11671-L11672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11671-L11672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11671-L11672) · [Before (L11270-L11271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11270-L11271)

```diff
-             label: Xm(`${ky}rxPowerOut`),
-             number: `\u26a1 ${KY(Om.baf2RxOut)}/s`,
+             label: cU(`${ZM}rxPowerOut`),
+             number: `\u26a1 ${bh(XU.baf2RxOut)}/s`,
```

#### 789. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11276` → after: `L11677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11677) · [Before (L11276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11276)

```diff
-               Qm(`${ky}rxWhy_power`)
+               aU(`${ZM}rxWhy_power`)
```

#### 790. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11280-L11282` → after: `L11681-L11683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11681-L11683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11681-L11683) · [Before (L11280-L11282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11280-L11282)

```diff
-             label: Xm(`${ky}rxWaste`),
-             number: `${Math.floor(Om.baf2RxWaste)}/${nm.waste}`,
-             note: em.full ? Xm(`${ky}rxWasteFull`) : null !== em.fullInS ? Xm(`${ky}rxWasteFullIn`, {
+             label: cU(`${ZM}rxWaste`),
+             number: `${Math.floor(XU.baf2RxWaste)}/${dU.waste}`,
+             note: AU.full ? cU(`${ZM}rxWasteFull`) : null !== AU.fullInS ? cU(`${ZM}rxWasteFullIn`, {
```

#### 791. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11284` → after: `L11685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11685) · [Before (L11284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11284)

```diff
-             }) : Xm(`${ky}rxWasteSpent`),
+             }) : cU(`${ZM}rxWasteSpent`),
```

#### 792. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11288` → after: `L11689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11689) · [Before (L11288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11288)

```diff
-               Qm(`${ky}rxWhy_waste`)
+               aU(`${ZM}rxWhy_waste`)
```

#### 793. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11302` → after: `L11703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11703) · [Before (L11302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11302)

```diff
-       } = (0, FX.A)(), Xm = xm.plan;
+       } = (0, jc.J)(), cU = pU.plan;
```

#### 794. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11305` → after: `L11706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11706) · [Before (L11305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11305)

```diff
-         nm = am(`${ky}rxPlanAtFull`);
+         dU = EU(`${ZM}rxPlanAtFull`);
```

#### 795. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11312-L11313` → after: `L11713-L11714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11713-L11714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11713-L11714) · [Before (L11312-L11313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11312-L11313)

```diff
-             label: am(`${ky}rxFuel`),
-             number: am(`${ky}rxPlanPerMin`, {
+             label: EU(`${ZM}rxFuel`),
+             number: EU(`${ZM}rxPlanPerMin`, {
```

#### 796. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11316` → after: `L11717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11717) · [Before (L11316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11316)

```diff
-             note: am(`${ky}rxPlanPellets`),
+             note: EU(`${ZM}rxPlanPellets`),
```

#### 797. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11318` → after: `L11719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11719) · [Before (L11318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11318)

```diff
-               Qm(`${ky}rxWhy_fuel`)
+               aU(`${ZM}rxWhy_fuel`)
```

#### 798. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11322-L11325` → after: `L11723-L11726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11723-L11726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11723-L11726) · [Before (L11322-L11325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11322-L11325)

```diff
-             label: am(`${ky}rxWater`),
-             number: `${jK(Xm.waterPerS)}/s`,
-             note: xm.status.baf2RxCryoOpen && Xm.waterPerS > 0 ? am(`${ky}rxPlanOrCryo`, {
-               rate: jK(qg(Xm, nx.f) * nx.m)
+             label: EU(`${ZM}rxWater`),
+             number: `${Jn(cU.waterPerS)}/s`,
+             note: pU.status.baf2RxCryoOpen && cU.waterPerS > 0 ? EU(`${ZM}rxPlanOrCryo`, {
+               rate: Jn(ys(cU, Ap.f) * Ap.q)
```

#### 799. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11328` → after: `L11729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11729) · [Before (L11328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11328)

```diff
-               Qm(`${ky}rxWhy_water`)
+               aU(`${ZM}rxWhy_water`)
```

#### 800. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11346` → after: `L11747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11747) · [Before (L11346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11346)

```diff
-           settleLine: null === Om ? null : am(`${ky}rxPlanHeat`, {
+           settleLine: null === XU ? null : EU(`${ZM}rxPlanHeat`, {
```

#### 801. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11366-L11367` → after: `L11767-L11768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11767-L11768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11767-L11768) · [Before (L11366-L11367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11366-L11367)

```diff
-             label: am(`${ky}rxPowerOut`),
-             number: `\u26a1 ${KY(Xm.max)}/s`,
+             label: EU(`${ZM}rxPowerOut`),
+             number: `\u26a1 ${bh(cU.max)}/s`,
```

#### 802. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11370` → after: `L11771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11771) · [Before (L11370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11370)

```diff
-               Qm(`${ky}rxWhy_power`)
+               aU(`${ZM}rxWhy_power`)
```

#### 803. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11374-L11375` → after: `L11775-L11776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11775-L11776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11775-L11776) · [Before (L11374-L11375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11374-L11375)

```diff
-             label: am(`${ky}rxWaste`),
-             number: am(`${ky}rxPlanPerMin`, {
+             label: EU(`${ZM}rxWaste`),
+             number: EU(`${ZM}rxPlanPerMin`, {
```

#### 804. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11378` → after: `L11779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11779) · [Before (L11378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11378)

```diff
-             note: am(`${ky}rxWasteSpent`),
+             note: EU(`${ZM}rxWasteSpent`),
```

#### 805. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11380` → after: `L11781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11781) · [Before (L11380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11380)

```diff
-               Qm(`${ky}rxWhy_waste`)
+               aU(`${ZM}rxWhy_waste`)
```

#### 806. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11400` → after: `L11819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11819) · [Before (L11400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11400)

```diff
-       } = (0, FX.A)(), gm = MK(Xm), {
+       } = (0, jc.J)(), HU = en(cU), {
```

#### 807. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11416-L11421` → after: `L11835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11835) · [Before (L11416-L11421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11416-L11421)

```diff
-         Zm = Pm ? Jm ? Cg(Pm) : null !== gm && void 0 !== gm && gm.plan ? function(mm, xm) {
-           if (mm <= 0) return "off";
-           if (xm <= 0) return "alarm";
-           const Qm = 100 * mm / xm;
-           return Qm < 50 ? "calm" : Qm < Mg ? "warm" : Qm <= 100 ? "hot" : "alarm"
-         }(gm.plan.fuelHeat, gm.plan.cooling) : "off" : "off",
+         WU = CU ? TU ? ms(CU) : null !== HU && void 0 !== HU && HU.plan ? ph(HU.plan.fuelHeat, HU.plan.cooling) : "off" : "off",
```

#### 808. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11423-L11439` → after: `L11837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11837) · [Before (L11423-L11439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11423-L11439)

```diff
-         om = gm ? Jm ? gy(gm.status) : function(mm) {
-           var xm, Qm;
-           const {
-             status: am
-           } = mm;
-           return Yy({
-             left: am.baf2RxNeed.reduce(((mm, xm) => {
-               let [, Qm] = xm;
-               return mm + Qm
-             }), 0),
-             bad: am.baf2RxBad,
-             rods: null !== (xm = null === (Qm = mm.plan) || void 0 === Qm ? void 0 : Qm.rods) && void 0 !== xm ? xm : 0,
-             canFill: hy(am, wm),
-             melted: hy(am, Nm),
-             idle: mm.looks.reduce(((mm, xm) => mm + (xm === Eg ? 1 : 0)), 0)
-           })
- ... (1 more removed lines; see GitHub link above)
+         lU = HU ? TU ? hM(HU.status) : eM(HU) : null,
```

#### 809. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11441-L11455` → after: `L11839-L11841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11839-L11841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11839-L11841) · [Before (L11441-L11455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11441-L11455)

```diff
-         Tm = Pm ? function(mm) {
-           const xm = 0 !== (mm.baf2RxFlags & hm),
-             Qm = mm.baf2RxHeat < rg;
-           return 0 !== (mm.baf2RxFlags & Nm) || Qm && (xm || !mm.baf2RxFormed) ? null : mm.baf2RxFormed && !xm ? {
-             key: `${Lg}rxApartScram`,
-             params: {}
-           } : {
-             key: `${Lg}rxApartCooling`,
-             params: {
-               pct: String(rg)
-             }
-           }
-         }(Pm) : null,
-         [rm, dm, sm] = null !== (xm = null === gm || void 0 === gm ? void 0 : gm.dims) && void 0 !== xm ? xm : [0, 0, 0],
-         Gm = `${rm}\xd7${dm}\xd7${sm}`;
+         FU = CU ? Uh(CU) : null,
+         [PU, IU, ZU] = null !== (pU = null === HU || void 0 === HU ? void 0 : HU.dims) && void 0 !== pU ? pU : [0, 0, 0],
+         xU = `${PU}\xd7${IU}\xd7${ZU}`;
```

#### 810. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11474` → after: `L11860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11860) · [Before (L11474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11474)

```diff
-                   children: nm(`${fy}rxTitle`)
+                   children: dU(`${iM}rxTitle`)
```

#### 811. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11480` → after: `L11866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11866) · [Before (L11480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11480)

```diff
-                     "aria-label": nm(`${fy}rxChangeSize`),
+                     "aria-label": dU(`${iM}rxChangeSize`),
```

#### 812. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11488` → after: `L11874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11874) · [Before (L11488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11488)

```diff
-                       }).scram && xm.heat < rg ? Vm(!0) : em(mm ? `${fy}rxResizeCooling` : `${fy}rxResizeHot`, {
+                       }).scram && pU.heat < fs ? KU(!0) : AU(UU ? `${iM}rxResizeCooling` : `${iM}rxResizeHot`, {
```

#### 813. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11493` → after: `L11879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11879) · [Before (L11493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11493)

```diff
-                   }) : Gm, " \xb7 ", nm(Jm ? null !== (Qm = null === km || void 0 === km ? void 0 : km.label) && void 0 !== Qm ? Qm : `${fy}rxState_running` : `${fy}rxSubPlanShort`)]
+                   }) : xU, " \xb7 ", dU(TU ? null !== (aU = null === qU || void 0 === qU ? void 0 : qU.label) && void 0 !== aU ? aU : `${iM}rxState_running` : `${iM}rxSubPlanShort`)]
```

#### 814. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11509` → after: `L11895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11895) · [Before (L11509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11509)

```diff
-               }), (0, vO.jsx)(nn.h, {
+               }), (0, jX.jsx)(Jd.f, {
```

#### 815. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11523` → after: `L11909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11909) · [Before (L11523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11523)

```diff
-               text: Sm ? `${Oy(nm,om)} ${nm(`${fy}rxTapHint`)}` : Oy(nm, om),
+               text: RU ? `${dM(dU,lU)} ${dU(`${iM}rxTapHint`)}` : dM(dU, lU),
```

#### 816. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11529` → after: `L11915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11915) · [Before (L11529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11529)

```diff
-                 children: nm(`${fy}rxNotYours`)
+                 children: dU(`${iM}rxNotYours`)
```

#### 817. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11571-L11573` → after: `L11957-L11959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R11957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L11957-L11959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11957-L11959) · [Before (L11571-L11573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11571-L11573)

```diff
-               title: `${fy}rxResizeConfirmTitle`,
-               body: `${fy}rxResizeConfirmBody`,
-               yes: `${fy}rxChangeSize`,
+               title: `${iM}rxResizeConfirmTitle`,
+               body: `${iM}rxResizeConfirmBody`,
+               yes: `${iM}rxChangeSize`,
```

#### 818. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11646` → after: `L12032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12032) · [Before (L11646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11646)

```diff
-           openSocial: Pm ? Dm : null
+           openSocial: CU ? VU : null
```

#### 819. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11680` → after: `L12066-L12070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12066-L12070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12066-L12070) · [Before (L11680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11680)

```diff
-     var Iy = Qm(65959);
+ 
+     function yM(UU, pU) {
+       return "core" === (null === UU || void 0 === UU ? void 0 : UU.kind) && pU.baf2CoreTier > UU.core.message.baf2CoreTier
+     }
+     var kM = aU(66812);
```

#### 820. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11713` → after: `L12103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12103) · [Before (L11713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11713)

```diff
-         })), this.remPx = 16, this.RK = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.lD = () => {
+         })), this.remPx = 16, this.pA = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.mV = () => {
```

#### 821. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11715` → after: `L12105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12105) · [Before (L11715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11715)

```diff
-         }, window.addEventListener("resize", this.lD)
+         }, window.addEventListener("resize", this.mV)
```

#### 822. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11728` → after: `L12118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12118) · [Before (L11728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11728)

```diff
-         this.RK.length = 0, this.hud && this.RK.push(...this.hud.boxes(performance.now()));
+         this.pA.length = 0, this.hud && this.pA.push(...this.hud.boxes(performance.now()));
```

#### 823. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11737` → after: `L12127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12127) · [Before (L11737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11737)

```diff
-           }(null !== (Xm = Om.element.dataset.crowded) && void 0 !== Xm ? Xm : "no") !== xm && ("no" === xm ? delete Om.element.dataset.crowded : Om.element.dataset.crowded = xm), "hidden" !== xm && (0, Iy.d)(Om.element, Om.x, Om.y)
+           }(null !== (cU = XU.element.dataset.crowded) && void 0 !== cU ? cU : "no") !== pU && ("no" === pU ? delete XU.element.dataset.crowded : XU.element.dataset.crowded = pU), "hidden" !== pU && (0, kM.d)(XU.element, XU.x, XU.y)
```

#### 824. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11745` → after: `L12135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12135) · [Before (L11745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11745)

```diff
-           gm = this.RK;
+           HU = this.pA;
```

#### 825. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11751` → after: `L12141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12141) · [Before (L11751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11751)

```diff
-         this.observer.disconnect(), window.removeEventListener("resize", this.lD)
+         this.observer.disconnect(), window.removeEventListener("resize", this.mV)
```

#### 826. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11765` → after: `L12155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12155) · [Before (L11765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11765)

```diff
-           const mm = null !== (xm = this.cards[Qm][0]) && void 0 !== xm ? xm : null;
+           const UU = null !== (pU = this.cards[aU][0]) && void 0 !== pU ? pU : null;
```

#### 827. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11792` → after: `L12182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12182) · [Before (L11792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11792)

```diff
-         (Qm && this.sizes.unobserve(Qm), this.watched[mm] = xm, this.stale = !0, xm && this.sizes.observe(xm), 0 === mm) && (null === (am = this.hud) || void 0 === am || am.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (Xm = null == … [truncated]
+         (aU && this.sizes.unobserve(aU), this.watched[UU] = pU, this.stale = !0, pU && this.sizes.observe(pU), 0 === UU) && (null === (EU = this.hud) || void 0 === EU || EU.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (cU = null == … [truncated]
```

#### 828. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11800` → after: `L12190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12190) · [Before (L11800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11800)

```diff
-     var iy = Qm(65968);
+     var UK = aU(66816);
```

#### 829. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11847` → after: `L12237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12237) · [Before (L11847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11847)

```diff
-           const Om = (0, iy.e)(Xm, mm, xm, am.pos, 1.05, 24);
+           const XU = (0, UK.c)(cU, UU, pU, EU.pos, 1.05, 24);
```

#### 830. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11874-L11882` → after: `L12274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12274) · [Before (L11874-L11882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11874-L11882)

```diff
-         } = (0, FX.A)(), Om = function(mm, xm) {
-           var Qm;
-           if ("noFuel" === mm) {
-             var am, Xm;
-             const mm = null === (am = kx[xm]) || void 0 === am || null === (Xm = am.fuels) || void 0 === Xm ? void 0 : Xm.find((mm => qx.includes(mm)));
-             return null !== mm && void 0 !== mm ? mm : jy.noFuel
-           }
-           return void 0 !== (null === (Qm = kx[xm]) || void 0 === Qm ? void 0 : Qm.cryoMade) ? "noOutlet" === mm ? "Fluid Pipe" : "noInput" === mm ? "Biomass" : jy[mm] : jy[mm]
-         }(xm, Qm);
+         } = (0, jc.J)(), XU = EK(pU, aU);
```

#### 831. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11898` → after: `L12290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12290) · [Before (L11898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11898)

```diff
-             children: Xm(`buildAFactory2Game:stallTag_${xm}`)
+             children: cU(`buildAFactory2Game:stallTag_${pU}`)
```

#### 832. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11918` → after: `L12310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12310) · [Before (L11918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11918)

```diff
-       Ly = nQ.o + 150;
+       dK = Va.h + 150;
```

#### 833. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11925` → after: `L12317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12317) · [Before (L11925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11925)

```diff
-         null === this.offset || Qm < this.offset ? this.offset = Qm : this.offset = Math.min(Qm, this.offset + .02 * (xm - this.sampledAt)), this.sampledAt = xm
+         null === this.offset || aU < this.offset ? this.offset = aU : this.offset = Math.min(aU, this.offset + .02 * (pU - this.sampledAt)), this.sampledAt = pU
```

#### 834. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11929` → after: `L12321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12321) · [Before (L11929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11929)

```diff
-         return mm + (null !== (xm = this.offset) && void 0 !== xm ? xm : 0) + Ly
+         return UU + (null !== (pU = this.offset) && void 0 !== pU ? pU : 0) + dK
```

#### 835. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11932` → after: `L12324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12324) · [Before (L11932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11932)

```diff
-     var Ry = Qm(65974);
+     var sK = aU(66818);
```

#### 836. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11986` → after: `L12385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12385) · [Before (L11986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11986)

```diff
-       const Ym = nQ.h * (null !== nm && void 0 !== nm ? nm : 1),
+       const sU = Va.f * (null !== dU && void 0 !== dU ? dU : 1),
```

#### 837. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L11996` → after: `L12395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12395) · [Before (L11996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L11996)

```diff
-       for (const Fm of null !== gm && void 0 !== gm ? gm : []) em[Fm >> 1] |= 1 & Fm ? 2 : 1;
+       for (const nU of null !== HU && void 0 !== HU ? HU : []) AU[nU >> 1] |= 1 & nU ? 2 : 1;
```

#### 838. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12003` → after: `L12402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12402) · [Before (L12003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12003)

```diff
-         wG: ym,
+         YF: vU,
```

#### 839. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12036-L12038` → after: `L12435-L12437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12435-L12437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12435-L12437) · [Before (L12036-L12038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12036-L12038)

```diff
-         Om = Xm ? mm.edges[Qm] : mm.wG[Qm],
-         nm = Xm ? mm.wG[Qm] : mm.edges[Qm + 1],
-         gm = Xm ? 2 * am : 2 * am - 1;
+         XU = cU ? UU.edges[aU] : UU.YF[aU],
+         dU = cU ? UU.YF[aU] : UU.edges[aU + 1],
+         HU = cU ? 2 * EU : 2 * EU - 1;
```

#### 840. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12055` → after: `L12454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12454) · [Before (L12055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12055)

```diff
-         }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.lD = () => {
+         }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.mV = () => {
```

#### 841. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12067` → after: `L12466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12466) · [Before (L12067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12067)

```diff
-         for (const [am, Xm, Om, nm] of mm.baf2BeltMoveList) null === Xm ? this.queue(Qm - Om, null, am, null, null, null !== nm && void 0 !== nm ? nm : 0) : this.queue(Qm - Om, null, am, Xm, null !== nm && void 0 !== nm ? nm : null, 0);
+         for (const [EU, cU, XU, dU] of UU.baf2BeltMoveList) null === cU ? this.queue(aU - XU, null, EU, null, null, null !== dU && void 0 !== dU ? dU : 0) : this.queue(aU - XU, null, EU, cU, null !== dU && void 0 !== dU ? dU : null, 0);
```

#### 842. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12071` → after: `L12470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12470) · [Before (L12071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12071)

```diff
-         this.pool = new Ry.d(mm, {
+         this.pool = new sK.e(UU, {
```

#### 843. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12074` → after: `L12473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12473) · [Before (L12074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12074)

```diff
-         }, 64), this.lD(), window.addEventListener("resize", this.lD)
+         }, 64), this.mV(), window.addEventListener("resize", this.mV)
```

#### 844. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12095` → after: `L12494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12494) · [Before (L12095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12095)

```diff
-           mm.changed = !1, mm.loop && (ge(mm, Xm), (0, nQ.x)(mm.items, mm.length, Xm, mm.cellsPerMs));
+           UU.changed = !1, UU.loop && (CK(UU, cU), (0, Va.u)(UU.items, UU.length, cU, UU.cellsPerMs));
```

#### 845. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12099-L12100` → after: `L12498-L12499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12498-L12499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12498-L12499) · [Before (L12099-L12100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12099-L12100)

```diff
-               am = (0, nQ.C)(Qm.at, Om, Xm, mm.cellsPerMs);
-             if (Om = am - nQ.r, Ye(mm, am)) {
+               EU = (0, Va.E)(aU.at, XU, cU, UU.cellsPerMs);
+             if (XU = EU - Va.n, rK(UU, EU)) {
```

#### 846. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12116` → after: `L12515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12515) · [Before (L12116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12116)

```diff
-         window.removeEventListener("resize", this.lD), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (mm = this.pool) || void 0 === mm || mm.dispose(), this.pool = null
+         window.removeEventListener("resize", this.mV), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (UU = this.pool) || void 0 === UU || UU.dispose(), this.pool = null
```

#### 847. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12131-L12136` → after: `L12530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12530) · [Before (L12131-L12136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12131-L12136)

```diff
-         ! function(mm, xm, Qm, am, Xm, Om, nm) {
-           let gm = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
-           mm.x = xm[0], mm.y = xm[1], mm.z = xm[2], mm.dx = Qm[0], mm.dy = Qm[1], mm.dz = Qm[2];
-           const Ym = Math.min(Math.PI, Math.atan(Math.sqrt(am * am + Xm * Xm)) + Hy + gm);
-           mm.cosHalf = Math.cos(Ym), mm.sinHalf = Math.sin(Ym), mm.pxPerBlock = Om / (2 * Xm), mm.frameMs = nm
-         }(this.view, xm, Qm, cm, cm * Ym / gm, Ym * window.devicePixelRatio, this.frameMs, nm)
+         nK(this.view, pU, aU, hU, hU * sU / HU, sU * window.devicePixelRatio, this.frameMs, dU)
```

#### 848. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12174` → after: `L12568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12568) · [Before (L12174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12174)

```diff
-         mm.changed = !0, mm.loop && (ge(mm, Qm), (0, nQ.x)(mm.items, mm.length, Qm, mm.cellsPerMs)), null !== am && null !== Xm ? (0, nQ.z)(mm.items, mm.length, Xe(am, Qm), Xm, Qm, mm.cellsPerMs) : null !== am ? mm.items.push(Xe(am, Qm)) : mm.items.length > Om && this.release((0, … [truncated]
+         UU.changed = !0, UU.loop && (CK(UU, aU), (0, Va.u)(UU.items, UU.length, aU, UU.cellsPerMs)), null !== EU && null !== cU ? (0, Va.w)(UU.items, UU.length, KK(EU, aU), cU, aU, UU.cellsPerMs) : null !== EU ? UU.items.push(KK(EU, aU)) : UU.items.length > XU && this.release((0, … [truncated]
```

#### 849. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12187-L12188` → after: `L12581-L12589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12581-L12589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12581-L12589) · [Before (L12187-L12188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12187-L12188)

```diff
-     var ye = Qm(42764),
-       ee = Qm(65977);
+     var qK = aU(43370),
+       lK = aU(66826);
+ 
+     function RK(UU) {
+       const [pU, aU] = (0, EU.useState)(UU.lastPlayerY());
+       return (0, Kv.c)(wc, aU), (0, EU.useEffect)((() => {
+         aU(UU.lastPlayerY())
+       }), [UU]), pU
+     }
```

#### 850. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12196-L12201` → after: `L12597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12597) · [Before (L12196-L12201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12196-L12201)

```diff
-       const Om = function(mm) {
-         const [xm, Qm] = (0, am.useState)(mm.lastPlayerY());
-         return (0, Nv.d)(kX, Qm), (0, am.useEffect)((() => {
-           Qm(mm.lastPlayerY())
-         }), [mm]), xm
-       }(Qm);
+       const cU = RK(aU);
```

#### 851. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12203` → after: `L12599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12599) · [Before (L12203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12203)

```diff
-       const [nm, gm] = xm, Ym = Om > nm ? nm : null !== gm && Om < gm ? gm : null, cm = {
+       const [XU, dU] = pU, HU = cU > XU ? XU : null !== dU && cU < dU ? dU : null, sU = {
```

#### 852. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12211` → after: `L12607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12607) · [Before (L12211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12211)

```diff
-         children: Xm(`${Bv}${null===Ym?"questDepthReached":"questDepth"}`, cm)
+         children: EU(`${Tv}${null===HU?"questDepthReached":"questDepth"}`, sU)
```

#### 853. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12230` → after: `L12626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12626) · [Before (L12230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12230)

```diff
-             children: am(`${Bv}questAlsoDownHere`)
+             children: EU(`${Tv}questAlsoDownHere`)
```

#### 854. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12237` → after: `L12633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12633) · [Before (L12237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12237)

```diff
-                 "aria-label": am(`${Bv}questAlsoItem`, {
+                 "aria-label": EU(`${Tv}questAlsoItem`, {
```

#### 855. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12246` → after: `L12642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12642) · [Before (L12246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12246)

```diff
-                   children: `${Xm}/${Om}`
+                   children: `${cU}/${XU}`
```

#### 856. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12249` → after: `L12645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12645) · [Before (L12249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12249)

```diff
-                   children: am(`${Bv}questAlsoDepth`, {
+                   children: EU(`${Tv}questAlsoDepth`, {
```

#### 857. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12277` → after: `L12682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12682) · [Before (L12277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12277)

```diff
-       return am > 0 ? am : mm
+       return EU > 0 ? EU : UU
```

#### 858. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12302-L12303` → after: `L12707-L12708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12707-L12708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12707-L12708) · [Before (L12302-L12303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12302-L12303)

```diff
-     var Pe = Qm(7065),
-       te = Qm(7562);
+     var BK = aU(7209),
+       uK = aU(7712);
```

#### 859. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12318-L12319` → after: `L12723-L12724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12723-L12724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12723-L12724) · [Before (L12318-L12319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12318-L12319)

```diff
-           gm = `${nm}, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory`;
-         return (0, ee.b)(gm, [am, Xm], (() => {
+           HU = `${dU}, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory`;
+         return (0, lK.e)(HU, [EU, cU], (() => {
```

#### 860. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12321` → after: `L12726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12726) · [Before (L12321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12321)

```diff
-           if (0 === Om.length && !(0, te.c)()) return;
+           if (0 === XU.length && !(0, uK.d)()) return;
```

#### 861. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12328` → after: `L12733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12733) · [Before (L12328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12328)

```diff
-             mm.style.setProperty("--baf2-quest-room", `${Qm}px`), mm.classList.toggle("NoRoom", Qm < 150)
+             UU.style.setProperty("--baf2-quest-room", `${aU}px`), UU.classList.toggle("NoRoom", aU < 150)
```

#### 862. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12331-L12337` → after: `L12736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12736) · [Before (L12331-L12337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12331-L12337)

```diff
-             ym = function(mm, xm, Qm) {
-               const am = xm.getBoundingClientRect(),
-                 Xm = mm.getBoundingClientRect(),
-                 Om = (0, Pe.p)(Xm.left, Xm.right, am.top + Qm);
-               if (null !== Om && Om < am.bottom) return Om - am.top;
-               return am.height - (parseFloat(getComputedStyle(xm).paddingBottom) || 0)
-             }(mm, am, Km) - 8,
+             vU = NK(UU, EU, DU) - 8,
```

#### 863. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12344-L12351` → after: `L12743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12743) · [Before (L12344-L12351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12344-L12351)

```diff
-             } = function(mm, xm, Qm, am, Xm) {
-               const Om = Math.min(Qm, Math.max(0, xm - mm)),
-                 nm = Xm ? mm : Math.max(mm, Math.min(am - Om / 2, xm - Om));
-               return {
-                 top: nm,
-                 maxHeight: Math.max(0, xm - nm)
-               }
-             }(Km, ym, Fm, em, (0, YO.d)());
+             } = IK(DU, vU, nU, AU, (0, iX.e)());
```

#### 864. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12354` → after: `L12746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12746) · [Before (L12354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12354)

```diff
-             Dm = Fm <= Vm + 8 ? Fm : De(Vm, ue(Xm), 8);
+             VU = nU <= KU + 8 ? nU : xK(KU, zK(cU), 8);
```

#### 865. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12359` → after: `L12751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12751) · [Before (L12359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12359)

```diff
-               Dm = xm <= Vm + 8 ? xm : De(Vm, ue(Xm), 8)
+               VU = pU <= KU + 8 ? pU : xK(KU, zK(cU), 8)
```

#### 866. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12362` → after: `L12754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12754) · [Before (L12362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12362)

```diff
-           mm.style.top = `${bm}px`, mm.style.maxHeight = `${Dm}px`
+           UU.style.top = `${MU}px`, UU.style.maxHeight = `${VU}px`
```

#### 867. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12386` → after: `L12785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12785) · [Before (L12386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12386)

```diff
-           children: Qm(`${Bv}questStepsDone`, {
+           children: aU(`${Tv}questStepsDone`, {
```

#### 868. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12408` → after: `L12807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12807) · [Before (L12408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12408)

```diff
-       const Xm = (0, Nv.h)(ZX, Qm.get()),
+       const cU = (0, Kv.e)(mc, aU.get()),
```

#### 869. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12412-L12415` → after: `L12811-L12814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12811-L12814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12811-L12814) · [Before (L12412-L12415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12412-L12415)

```diff
-         } = (0, FX.A)(),
-         Ym = (0, YO.f)(),
-         cm = (0, gX.m)(),
-         Km = "inventory" === (0, YX.B)(cm),
+         } = (0, jc.J)(),
+         sU = (0, iX.i)(),
+         hU = (0, Bc.n)(),
+         DU = "inventory" === (0, uc.y)(hU),
```

#### 870. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12417-L12419` → after: `L12816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12816) · [Before (L12417-L12419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12417-L12419)

```diff
-       if (! function(mm) {
-           return null !== mm.name || null !== mm.side
-         }(Xm) || ym || "off" === Xm.tutorial) return null;
+       if (!aX(cU) || vU || "off" === cU.tutorial) return null;
```

#### 871. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12422-L12434` → after: `L12819-L12820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12819-L12820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12819-L12820) · [Before (L12422-L12434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12422-L12434)

```diff
-         bm = function(mm, xm) {
-           const Qm = hX(mm);
-           let am = 0;
-           return mm.filter(((mm, Xm) => !!mm.justFinished || !(mm.done || Xm < Qm || am > xm) && (am++, !0)))
-         }(Xm.rows, Ym ? 0 : 2),
-         Vm = Ym ? bm : function(mm, xm) {
-           const Qm = xm.filter((mm => !mm.justFinished));
-           if (Qm.length < 2) return [...xm];
-           const am = mm.indexOf(Qm[0]),
-             Xm = mm.indexOf(Qm[Qm.length - 1]),
-             Om = new Set(sX(mm));
-           return mm.filter(((mm, Qm) => xm.includes(mm) || mm.done && Om.has(mm) && Qm > am && Qm < Xm))
-         }(Xm.rows, bm),
+         MU = AX(cU.rows, sU ? 0 : 2),
+         KU = sU ? MU : DX(cU.rows, MU),
```

#### 872. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12436-L12442` → after: `L12822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12822) · [Before (L12436-L12442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12436-L12442)

```diff
-         um = Om || Ym ? [] : function(mm, xm) {
-           const Qm = new Array(xm.length + 1).fill(0),
-             am = new Set(sX(mm));
-           let Xm = 0;
-           for (const Om of mm) Xm < xm.length && Om === xm[Xm] ? Xm++ : Om.done && am.has(Om) && Qm[Xm]++;
-           return Qm
-         }(Xm.rows, Vm),
+         bU = XU || sU ? [] : vX(cU.rows, KU),
```

#### 873. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12445-L12464` → after: `L12825-L12827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12825-L12827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12825-L12827) · [Before (L12445-L12464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12445-L12464)

```diff
-         Jm = tm ? gm(`${Bv}questLineComplete`) : Xm.tier ? zv(gm, Xm.tier) : gm(`${Bv}currentQuest`),
-         Am = function(mm) {
-           var xm, Qm;
-           if (dX(mm)) return null;
-           const am = null === (xm = mm.chapters) || void 0 === xm ? void 0 : xm.find((xm => {
-             let [Qm] = xm;
-             return Qm === mm.tier
-           }));
-           if (!am) return null;
-           const Xm = am[1].filter((mm => !mm[4]));
-           if (0 === Xm.length) return null;
-           const Om = null === (Qm = mm.name) || void 0 === Qm ? void 0 : Qm[0],
-             nm = mm => Xm.findIndex((xm => xm[0] === Om && (!mm || !xm[3]))),
-             gm = nm(!0),
-             Ym = gm >= 0 ? gm : nm(!1);
-           if (Ym >= 0) return [Ym + 1, Xm.length];
- ... (4 more removed lines; see GitHub link above)
+         TU = rU ? HU(`${Tv}questLineComplete`) : cU.tier ? Zv(HU, cU.tier) : HU(`${Tv}currentQuest`),
+         fU = XX(cU);
+       return (0, jX.jsx)(qK.d, {
```

#### 874. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12483` → after: `L12846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12846) · [Before (L12483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12483)

```diff
-                     "aria-label": gm(`${Bv}questPlaceLabel`, {
+                     "aria-label": HU(`${Tv}questPlaceLabel`, {
```

#### 875. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12487` → after: `L12850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12850) · [Before (L12487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12487)

```diff
-                     children: gm(`${Bv}questPlace`, {
+                     children: HU(`${Tv}questPlace`, {
```

#### 876. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12498` → after: `L12861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12861) · [Before (L12498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12498)

```diff
-                 children: gm(`${Bv}${Xm.name[0]}`, Mv(Xm.name[1]))
+                 children: HU(`${Tv}${cU.name[0]}`, lv(cU.name[1]))
```

#### 877. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12513` → after: `L12876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12876) · [Before (L12513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12513)

```diff
-                     children: gm(`${Bv}questStepsToggle`, {
+                     children: HU(`${Tv}questStepsToggle`, {
```

#### 878. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12529` → after: `L12892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12892) · [Before (L12529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12529)

```diff
-                     children: [(null !== (Om = um[xm]) && void 0 !== Om ? Om : 0) > 0 && (0, vO.jsx)(Ae, {
+                     children: [(null !== (XU = bU[pU]) && void 0 !== XU ? XU : 0) > 0 && (0, jX.jsx)(LK, {
```

#### 879. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12543` → after: `L12906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12906) · [Before (L12543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12543)

```diff
-                 })), (null !== (xm = um[Dm.length]) && void 0 !== xm ? xm : 0) > 0 && (0, vO.jsx)(Ae, {
+                 })), (null !== (pU = bU[VU.length]) && void 0 !== pU ? pU : 0) > 0 && (0, jX.jsx)(LK, {
```

#### 880. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12553` → after: `L12916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12916) · [Before (L12553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12553)

```diff
-                 children: [gm(`${Bv}questReward`), (0, vO.jsx)(Wv, {
+                 children: [HU(`${Tv}questReward`), (0, jX.jsx)(Fv, {
```

#### 881. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12563` → after: `L12926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12926) · [Before (L12563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12563)

```diff
-                 children: gm(`${Bv}questSide`)
+                 children: HU(`${Tv}questSide`)
```

#### 882. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12566` → after: `L12929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12929) · [Before (L12566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12566)

```diff
-                 children: gm(`${Bv}${Xm.side.name[0]}`, Mv(Xm.side.name[1]))
+                 children: HU(`${Tv}${cU.side.name[0]}`, lv(cU.side.name[1]))
```

#### 883. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12624` → after: `L12987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12987) · [Before (L12624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12624)

```diff
-         }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === mm.baf2ToastStyle ? 1500 : xm), this.LK();
+         }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === UU.baf2ToastStyle ? 1500 : pU), this.Ov();
```

#### 884. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12634-L12635` → after: `L12997-L12998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R12997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L12997-L12998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12997-L12998) · [Before (L12634-L12635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12634-L12635)

```diff
-         }, this.LK(), this.timer = setTimeout((() => {
-           this.timer = null, this.view = null, this.LK()
+         }, this.Ov(), this.timer = setTimeout((() => {
+           this.timer = null, this.view = null, this.Ov()
```

#### 885. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12647` → after: `L13010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13010) · [Before (L12647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12647)

```diff
-         tX.k.LK(oe, this.view, !0)
+         kc.n.Ov(iK, this.view, !0)
```

#### 886. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12650-L12651` → after: `L13013-L13014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13013-L13014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13013-L13014) · [Before (L12650-L12651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12650-L12651)

```diff
-     var Te = Qm(63),
-       re = Qm(1929);
+     var eK = aU(89),
+       QK = aU(2016);
```

#### 887. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12663-L12664` → after: `L13026-L13027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13026-L13027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13026-L13027) · [Before (L12663-L12664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12663-L12664)

```diff
-       const Qm = (0, Nv.h)(oe, xm.get()),
-         am = null !== (0, gX.r)(),
+       const aU = (0, Kv.e)(iK, pU.get()),
+         EU = null !== (0, Bc.q)(),
```

#### 888. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12678` → after: `L13041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13041) · [Before (L12678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12678)

```diff
-             children: (0, vO.jsx)(DX.b, {
+             children: (0, jX.jsx)(tc.c, {
```

#### 889. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12686` → after: `L13049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13049) · [Before (L12686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12686)

```diff
-       }), (0, re.g)()) : (0, vO.jsx)(ye.c, {
+       }), (0, QK.d)()) : (0, jX.jsx)(qK.d, {
```

#### 890. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12702-L12704` → after: `L13069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13069) · [Before (L12702-L12704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12702-L12704)

```diff
-         xm && function(mm) {
-           return "home" === mm.baf2AreaPlace && void 0 !== mm.baf2AreaNameText
-         }(mm) ? this.held = mm : this.show(mm)
+         pU && kK(UU) ? this.held = UU : this.show(UU)
```

#### 891. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12717-L12718` → after: `L13082-L13083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13082-L13083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13082-L13083) · [Before (L12717-L12718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12717-L12718)

```diff
-         }, this.LK(), this.timer = setTimeout((() => {
-           this.timer = null, this.view = null, this.LK()
+         }, this.Ov(), this.timer = setTimeout((() => {
+           this.timer = null, this.view = null, this.Ov()
```

#### 892. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12728` → after: `L13093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13093) · [Before (L12728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12728)

```diff
-         tX.k.LK(Ge, this.view, !0)
+         kc.n.Ov(yK, this.view, !0)
```

#### 893. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12739` → after: `L13104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13104) · [Before (L12739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12739)

```diff
-       } = (0, FX.A)(), Xm = (0, Nv.h)(Ge, Qm.get());
+       } = (0, jc.J)(), cU = (0, Kv.e)(yK, aU.get());
```

#### 894. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12748` → after: `L13113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13113) · [Before (L12748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12748)

```diff
-           "--baf2-area-ms": `${Xm.ms}ms`
+           "--baf2-area-ms": `${cU.ms}ms`
```

#### 895. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12760` → after: `L13125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13125) · [Before (L12760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12760)

```diff
-           children: null !== (xm = Om.baf2AreaNameText) && void 0 !== xm ? xm : am(Om.baf2AreaName)
+           children: null !== (pU = XU.baf2AreaNameText) && void 0 !== pU ? pU : EU(XU.baf2AreaName)
```

#### 896. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12801` → after: `L13166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13166) · [Before (L12801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12801)

```diff
-         this.view = mm, tX.k.LK(Ue, mm, !0)
+         this.view = UU, kc.n.Ov(mK, UU, !0)
```

#### 897. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12818` → after: `L13183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13183) · [Before (L12818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12818)

```diff
-       const Qm = (0, Nv.h)(Ue, xm.get());
+       const aU = (0, Kv.e)(mK, pU.get());
```

#### 898. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12832` → after: `L13197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13197) · [Before (L12832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12832)

```diff
-       } = (0, FX.A)(), {
+       } = (0, jc.J)(), {
```

#### 899. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12872-L12895` → after: `L13237-L13238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13237-L13238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13237-L13238) · [Before (L12872-L12895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12872-L12895)

```diff
-       } = (0, FX.A)(), am = function(mm, xm) {
-         switch (xm.gearPowerKind) {
-           case "skyPack":
-             return mm("buildAFactory2Game:gearSkyPack", {
-               charge: xm.gearCharge,
-               max: xm.gearChargeMax
-             });
-           case "arcCaster":
-           case "novaBlade":
-             return mm("buildAFactory2Game:gearIslandDraw", {
-               power: Ox(xm.gearIslandPower),
-               cost: Ox(xm.gearCostPerUse)
-             });
-           case "barrier":
-             return mm("buildAFactory2Game:gearBarrier", {
-               shield: Math.round(xm.gearCharge),
- ... (8 more removed lines; see GitHub link above)
+       } = (0, jc.J)(), EU = EV(aU, pU);
+       return null === EU ? null : (0, jX.jsx)(qK.d, {
```

#### 900. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12908` → after: `L13275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13275) · [Before (L12908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12908)

```diff
-         return `${(40*Math.cos(xm)).toFixed(2)} ${(40*Math.sin(xm)).toFixed(2)}`
+         return `${(40*Math.cos(pU)).toFixed(2)} ${(40*Math.sin(pU)).toFixed(2)}`
```

#### 901. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12910` → after: `L13277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13277) · [Before (L12910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12910)

```diff
-       return `M ${mm(160)} A 40 40 0 1 1 ${mm(380)}`
+       return `M ${UU(160)} A 40 40 0 1 1 ${UU(380)}`
```

#### 902. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12920` → after: `L13287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13287) · [Before (L12920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12920)

```diff
-           const mm = `${Qm},${am},${Xm}`,
+           const UU = `${aU},${EU},${cU}`,
```

#### 903. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12922` → after: `L13289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13289) · [Before (L12922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12922)

```diff
-           null === Om ? xm = this.labels.delete(mm) || xm : gm && gm.item === Om && (gm.count === nm || gm.count >= 0 && nm >= 0) ? gm.count !== nm && (gm.count = nm, this.writeCount(mm, nm)) : (this.labels.set(mm, {
+           null === XU ? pU = this.labels.delete(UU) || pU : HU && HU.item === XU && (HU.count === dU || HU.count >= 0 && dU >= 0) ? HU.count !== dU && (HU.count = dU, this.writeCount(UU, dU)) : (this.labels.set(UU, {
```

#### 904. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12935` → after: `L13302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13302) · [Before (L12935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12935)

```diff
-         const xm = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${mm}`;
+         const pU = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${UU}`;
```

#### 905. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12939` → after: `L13306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13306) · [Before (L12939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12939)

```diff
-           Qm ? (this.countElements.set(xm, Qm), this.writeCount(mm, null !== (am = null === (Xm = this.labels.get(mm)) || void 0 === Xm ? void 0 : Xm.count) && void 0 !== am ? am : -1)) : (this.countElements.delete(xm), this.countRefs.delete(xm))
+           aU ? (this.countElements.set(pU, aU), this.writeCount(UU, null !== (EU = null === (cU = this.labels.get(UU)) || void 0 === cU ? void 0 : cU.count) && void 0 !== EU ? EU : -1)) : (this.countElements.delete(pU), this.countRefs.delete(pU))
```

#### 906. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12944` → after: `L13311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13311) · [Before (L12944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12944)

```diff
-         for (const [xm, Qm] of this.labels) this.writePart(`words|${xm}`, mm(Qm.count), Qm.count)
+         for (const [pU, aU] of this.labels) this.writePart(`words|${pU}`, UU(aU.count), aU.count)
```

#### 907. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12947` → after: `L13314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13314) · [Before (L12947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12947)

```diff
-         this.writePart(`bare|${mm}`, OO(xm), xm), this.countElements.has(`words|${mm}`) && this.writePart(`words|${mm}`, this.countWords(xm), xm)
+         this.writePart(`bare|${UU}`, LX(pU), pU), this.countElements.has(`words|${UU}`) && this.writePart(`words|${UU}`, this.countWords(pU), pU)
```

#### 908. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12959` → after: `L13326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13326) · [Before (L12959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12959)

```diff
-         return this.labels.get(`${mm[0]},${mm[1]},${mm[2]}`)
+         return this.labels.get(`${UU[0]},${UU[1]},${UU[2]}`)
```

#### 909. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12983` → after: `L13350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13350) · [Before (L12983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12983)

```diff
-             (0, Iy.g)(Om, !0);
+             (0, kM.f)(XU, !0);
```

#### 910. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L12986` → after: `L13353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13353) · [Before (L12986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L12986)

```diff
-           const nm = (0, iy.e)(Om, mm, xm, Xm.pos, 1.1, 24);
+           const dU = (0, UK.c)(XU, UU, pU, cU.pos, 1.1, 24);
```

#### 911. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13034` → after: `L13401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13401) · [Before (L13034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13034)

```diff
-         } = (0, FX.A)(), [Xm, Om] = (0, am.useState)((() => xm.list()));
+         } = (0, jc.J)(), [cU, XU] = (0, EU.useState)((() => pU.list()));
```

#### 912. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13057` → after: `L13424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13424) · [Before (L13057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13057)

```diff
-       return `${mm[0]},${mm[1]},${mm[2]}`
+       return `${UU[0]},${UU[1]},${UU[2]}`
```

#### 913. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13067` → after: `L13431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13431) · [Before (L13067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13067)

```diff
-         box: fQ([xm, Qm, am], Xm, Om, nm, gm, Fm),
+         box: ta([pU, aU, EU], cU, XU, dU, HU, void 0 === vU || void 0 === AU ? ya(XU) : [vU, AU]),
```

#### 914. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13084` → after: `L13466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13466) · [Before (L13084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13084)

```diff
-         this.plans = Qm, this.layouts = new Map((null !== (xm = mm.baf2RxLayouts) && void 0 !== xm ? xm : []).map((mm => {
+         this.plans = aU, this.layouts = new Map((null !== (pU = UU.baf2RxLayouts) && void 0 !== pU ? pU : []).map((UU => {
```

#### 915. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13115` → after: `L13497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13497) · [Before (L13115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13115)

```diff
-         return this.predicted.has(Qm) ? null : null !== (xm = this.layouts.get(Qm)) && void 0 !== xm ? xm : null
+         return this.predicted.has(aU) ? null : null !== (pU = this.layouts.get(aU)) && void 0 !== pU ? pU : null
```

#### 916. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13155-L13156` → after: `L13537-L13538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13537-L13538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13537-L13538) · [Before (L13155-L13156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13155-L13156)

```diff
-     var Ce = Qm(898),
-       Re = Qm(65784);
+     var KV = aU(951),
+       VV = aU(66608);
```

#### 917. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13161-L13168` → after: `L13543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13543) · [Before (L13161-L13168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13161-L13168)

```diff
-       return 1 === function(mm, xm, Qm, am) {
-         const [Xm, Om, nm] = mm;
-         if (Number(Xm <= 2) + Number(Om <= 2) + Number(nm <= 2) >= 2) return function(mm, xm, Qm) {
-           return (mm + xm + Qm) % 2 === 0 ? 1 : 3
-         }(xm, Qm, am);
-         const [gm, Ym] = Xm >= Om && Xm >= nm ? [Qm, am] : Om >= nm ? [xm, am] : [xm, Qm];
-         return gm % 2 === 0 && Ym % 2 === 0 ? 1 : 3
-       }([Qm, mm.h - 2, am], xm % Qm, Math.floor(xm / (Qm * am)), Math.floor(xm / Qm) % am) ? "rod" : "channel"
+       return 1 === qs([aU, UU.h - 2, EU], pU % aU, Math.floor(pU / (aU * EU)), Math.floor(pU / aU) % EU) ? "rod" : "channel"
```

#### 918. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13192` → after: `L13567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13567) · [Before (L13192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13192)

```diff
-           return Qm && null !== (cm = gY(Qm)) && void 0 !== cm ? cm : null
+           return aU && null !== (hU = vh(aU)) && void 0 !== hU ? hU : null
```

#### 919. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13198` → after: `L13573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13573) · [Before (L13198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13198)

```diff
-       return null === Km ? null : null !== (Om = gY(Km)) && void 0 !== Om ? Om : null
+       return null === DU ? null : null !== (XU = vh(DU)) && void 0 !== XU ? XU : null
```

#### 920. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13212-L13214` → after: `L13591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13591) · [Before (L13212-L13214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13212-L13214)

```diff
-         return null !== am && function(mm, xm) {
-           return "reactor" !== mm.kind || xm !== BQ(mm.box) && "inside" !== iQ(mm.box, xm)
-         }(mm, Qm) && "ok" !== zQ(mm.kind, iQ(mm.box, Qm), am)
+         return null !== EU && fV(UU, aU) && "ok" !== HE(UU.kind, EE(UU.box, aU), EU)
```

#### 921. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13252-L13256` → after: `L13635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13635) · [Before (L13252-L13256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13252-L13256)

```diff
-         Om = fQ([mm[0], mm[1], mm[2]], function(mm, xm) {
-           const Qm = xm[0] - (mm[0] + .5),
-             am = xm[2] - (mm[2] + .5);
-           return Math.abs(Qm) >= Math.abs(am) ? Qm >= 0 ? 2 : 4 : am >= 0 ? 1 : 3
-         }(mm, xm), Xm, Xm, Xm, hQ("reactor", Xm)),
+         XU = ta([UU[0], UU[1], UU[2]], FV(UU, pU), cU, cU, cU, Ja("reactor", cU)),
```

#### 922. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13290` → after: `L13669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13669) · [Before (L13290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13290)

```diff
-       const Om = (0, Re.u)([Qm - .02, am - .02, Xm - .02], [Qm + 1.02, am + 1.02, Xm + 1.02], .07);
+       const XU = (0, VV.l)([aU - .02, EU - .02, cU - .02], [aU + 1.02, EU + 1.02, cU + 1.02], .07);
```

#### 923. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13317-L13318` → after: `L13706-L13707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13706-L13707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13706-L13707) · [Before (L13317-L13318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13317-L13318)

```diff
-           this.setGoal(null !== (xm = null === mm || void 0 === mm ? void 0 : mm.goal) && void 0 !== xm ? xm : null, null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.startsBattery) && void 0 !== Qm && Qm)
-         }, uF ??= [tX.k.subscribe("setDirectionArrow", (mm => {
+           this.setGoal(null !== (pU = null === UU || void 0 === UU ? void 0 : UU.goal) && void 0 !== pU ? pU : null, null !== (aU = null === UU || void 0 === UU ? void 0 : UU.startsBattery) && void 0 !== aU && aU)
+         }, iV ??= [kc.n.subscribe("setDirectionArrow", (UU => {
```

#### 924. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13326` → after: `L13715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13715) · [Before (L13326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13326)

```diff
-             startsBattery: JSON.stringify(null !== am && void 0 !== am ? am : null).includes("arrowStartBattery")
+             startsBattery: JSON.stringify(null !== EU && void 0 !== EU ? EU : null).includes("arrowStartBattery")
```

#### 925. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13328` → after: `L13717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13717) · [Before (L13328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13328)

```diff
-         })), tX.k.subscribe("clearDirectionArrow", (mm => {
+         })), kc.n.subscribe("clearDirectionArrow", (UU => {
```

#### 926. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13351-L13373` → after: `L13740-L13741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13740-L13741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13740-L13741) · [Before (L13351-L13373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13351-L13373)

```diff
-           Xm = function(mm, xm) {
-             const Qm = Ce.g.vy,
-               am = new Map;
-             for (const Om of xm) {
-               const xm = lQ(Om.box, 0),
-                 nm = lQ(Om.box, IQ(Om.box) - 1),
-                 gm = [Math.min(xm[0], nm[0]), Math.min(xm[1], nm[1]), Math.min(xm[2], nm[2])].map((mm => Math.floor(mm / Qm))),
-                 Ym = [Math.max(xm[0], nm[0]), Math.max(xm[1], nm[1]), Math.max(xm[2], nm[2])].map((mm => Math.floor(mm / Qm)));
-               for (let Qm = gm[0]; Qm <= Ym[0]; Qm++)
-                 for (let xm = gm[1]; xm <= Ym[1]; xm++)
-                   for (let Om = gm[2]; Om <= Ym[2]; Om++) {
-                     var Xm;
-                     am.set(`${Qm},${xm},${Om}`, null !== (Xm = mm.getChunkVersion(Qm, xm, Om)) && void 0 !== Xm ? Xm : -1)
-                   }
-             }
-             return am
- ... (7 more removed lines; see GitHub link above)
+           cU = QV(UU, EU);
+         this.plans.getVersion() === this.storeVersion && (tV(cU, this.chunkVersions) || aU - this.lastRescanMs < 600) || (this.lastRescanMs = aU, this.storeVersion = this.plans.getVersion(), this.chunkVersions = cU, this.redraw(UU, EU))
```

#### 927. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13399` → after: `L13767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13767) · [Before (L13399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13399)

```diff
-                 xm = mm ? `${Km}Dim` : Km;
+                 pU = UU ? `${DU}Dim` : DU;
```

#### 928. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13419` → after: `L13787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13787) · [Before (L13419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13419)

```diff
-             const mm = null !== (nm = am.get("cell")) && void 0 !== nm ? nm : {
+             const UU = null !== (dU = EU.get("cell")) && void 0 !== dU ? dU : {
```

#### 929. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13430` → after: `L13798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13798) · [Before (L13430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13430)

```diff
-           Ym = [...gm.map((mm => `${mm}:${am.get(mm).list.join(";")}`)), `cue:${Xm.join(";")}`].join("|");
+           sU = [...HU.map((UU => `${UU}:${EU.get(UU).list.join(";")}`)), `cue:${cU.join(";")}`].join("|");
```

#### 930. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13440` → after: `L13808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13808) · [Before (L13440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13440)

```diff
-           for (const [xm, Qm] of Xm) this.cues.push((0, Re.r)(mm, FF(xm, Qm), yF))
+           for (const [pU, aU] of cU) this.cues.push((0, VV.i)(UU, YV(pU, aU), BV))
```

#### 931. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13453` → after: `L13821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13821) · [Before (L13453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13453)

```diff
-         for (const [ym, em, Fm] of Qm)(0, Re.k)(cm, Km, [ym - Ym[0] + .5, em - Ym[1] + .5, Fm - Ym[2] + .5], [Om, Om, Om]);
+         for (const [vU, AU, nU] of aU)(0, VV.f)(hU, DU, [vU - sU[0] + .5, AU - sU[1] + .5, nU - sU[2] + .5], [XU, XU, XU]);
```

#### 932. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13479` → after: `L13872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13872) · [Before (L13479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13479)

```diff
-           nm = null === (am = mm.yI(xm)) || void 0 === am ? void 0 : am.name,
+           dU = null === (EU = UU.rY(pU)) || void 0 === EU ? void 0 : EU.name,
```

#### 933. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13481` → after: `L13874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13874) · [Before (L13481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13481)

```diff
-           Ym = gm ? [gm.sG[0], gm.sG[1], gm.sG[2]] : null,
+           sU = HU ? [HU.vF[0], HU.vF[1], HU.vF[2]] : null,
```

#### 934. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13483` → after: `L13876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13876) · [Before (L13483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13483)

```diff
-           Km = cm ? `${cm.box.ctrl.join()}|${cm.box.rot}|${cm.fits}` : "";
+           DU = hU ? `${hU.box.ctrl.join()}|${hU.box.rot}|${hU.fits}` : "";
```

#### 935. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13497` → after: `L13890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13890) · [Before (L13497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13497)

```diff
-         } = Qm, Om = Xm ? JF : AF, {
+         } = aU, XU = cU ? JV : yV, {
```

#### 936. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13501` → after: `L13894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13894) · [Before (L13501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13501)

```diff
-         this.meshes.push((0, Re.r)(mm, (0, Re.u)(nm, gm, .05), {
+         this.meshes.push((0, VV.i)(UU, (0, VV.l)(dU, HU, .05), {
```

#### 937. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13514` → after: `L13907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13907) · [Before (L13514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13514)

```diff
-         this.meshes.push((0, Re.r)(mm, Ym, {
+         this.meshes.push((0, VV.i)(UU, sU, {
```

#### 938. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13533-L13586` → after: `L13933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R13933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L13933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13933) · [Before (L13533-L13586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13533-L13586)

```diff
-       const Om = function(mm, xm, Qm) {
-         const {
-           w: am,
-           h: Xm,
-           d: Om
-         } = mm.box, nm = "reactor" === mm.kind ? `${kF}rxTitle` : `${kF}batTitle`;
-         if (mm.formed) return {
-           key: `${kF}lookPlanFormed`,
-           kindKey: nm,
-           w: am,
-           h: Xm,
-           d: Om,
-           count: 0
-         };
-         let gm = 0,
-           Ym = 0;
- ... (38 more removed lines; see GitHub link above)
+       const XU = wV(cU, pU, aU);
```

#### 939. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13606` → after: `L14001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14001) · [Before (L13606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13606)

```diff
-         return this.age() > AX.e
+         return this.age() > gc.c
```

#### 940. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13628` → after: `L14023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14023) · [Before (L13628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13628)

```diff
-         return null !== (mm = null === (xm = this.echoes.at(-1)) || void 0 === xm ? void 0 : xm.age()) && void 0 !== mm ? mm : null
+         return null !== (UU = null === (pU = this.echoes.at(-1)) || void 0 === pU ? void 0 : pU.age()) && void 0 !== UU ? UU : null
```

#### 941. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13639` → after: `L14034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14034) · [Before (L13639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13639)

```diff
-         return null === this.value ? mm : this.down || this.value !== this.sent ? this.value : mm === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), mm) : this.value
+         return null === this.value ? UU : this.down || this.value !== this.sent ? this.value : UU === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), UU) : this.value
```

#### 942. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13677` → after: `L14072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14072) · [Before (L13677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13677)

```diff
-         const Xm = null !== (am = this.pending.get(mm)) && void 0 !== am ? am : {
+         const cU = null !== (EU = this.pending.get(UU)) && void 0 !== EU ? EU : {
```

#### 943. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13688` → after: `L14083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14083) · [Before (L13688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13688)

```diff
-           }] of this.pending) 0 !== (mm & Qm) === am && Xm.agreeCounts() || Xm.answered() ? this.pending.delete(Qm) : xm = am ? xm | Qm : xm & ~Qm;
+           }] of this.pending) 0 !== (UU & aU) === EU && cU.agreeCounts() || cU.answered() ? this.pending.delete(aU) : pU = EU ? pU | aU : pU & ~aU;
```

#### 944. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13705` → after: `L14100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14100) · [Before (L13705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13705)

```diff
-           if (null !== nm) xm = Math.max(null !== (Qm = xm) && void 0 !== Qm ? Qm : 0, nm)
+           if (null !== dU) pU = Math.max(null !== (aU = pU) && void 0 !== aU ? aU : 0, dU)
```

#### 945. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13719` → after: `L14114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14114) · [Before (L13719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13719)

```diff
-         return this.dims && (hF(this.dims, mm) && this.echoes.agreeCounts() || this.echoes.answered()) && (hF(this.dims, mm) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (xm = this.dims) && void 0 !== xm ? xm : mm
+         return this.dims && (db(this.dims, UU) && this.echoes.agreeCounts() || this.echoes.answered()) && (db(this.dims, UU) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (pU = this.dims) && void 0 !== pU ? pU : UU
```

#### 946. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13755` → after: `L14150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14150) · [Before (L13755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13755)

```diff
-         return !!xm && (!(this.now() - xm.at >= AX.e) || (this.taps.delete(mm), !1))
+         return !!pU && (!(this.now() - pU.at >= gc.c) || (this.taps.delete(UU), !1))
```

#### 947. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13856` → after: `L14258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14258) · [Before (L13856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13856)

```diff
-         !mm.baf2RxOpen && this.raw && BF(this.raw.baf2RxAt) === BF(mm.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(mm), this.LK(mm)
+         !UU.baf2RxOpen && this.raw && nb(this.raw.baf2RxAt) === nb(UU.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(UU), this.Ov(UU)
```

#### 948. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13865` → after: `L14267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14267) · [Before (L13865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13865)

```diff
-         this.raw && (this.size.wF(this.plans, this.raw.baf2RxAt, mm), this.LK(this.raw))
+         this.raw && (this.size.mM(this.plans, this.raw.baf2RxAt, UU), this.Ov(this.raw))
```

#### 949. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13870` → after: `L14272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14272) · [Before (L13870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13870)

```diff
-         this.plans.setStarter(mm, !this.plans.showsStarter(mm)), this.LK(this.raw)
+         this.plans.setStarter(UU, !this.plans.showsStarter(UU)), this.Ov(this.raw)
```

#### 950. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13873` → after: `L14275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14275) · [Before (L13873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13873)

```diff
-         this.plans.setGuide(!this.plans.guideOn()), this.raw && this.LK(this.raw)
+         this.plans.setGuide(!this.plans.guideOn()), this.raw && this.Ov(this.raw)
```

#### 951. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13876` → after: `L14278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14278) · [Before (L13876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13876)

```diff
-         this.odConfirmed = !0, this.raw && this.LK(this.raw)
+         this.odConfirmed = !0, this.raw && this.Ov(this.raw)
```

#### 952. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13885-L13890` → after: `L14287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14287) · [Before (L13885-L13890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13885-L13890)

```diff
-         this.raw && this.oneShots.tap(mm, function(mm, xm) {
-           if ("start" === mm) return mm => 0 === (mm.baf2RxFlags & hm);
-           if ("odConfirm" === mm) return mm => 0 !== (mm.baf2RxFlags & Um);
-           const Qm = wF(xm);
-           return mm => wF(mm) !== Qm
-         }(mm, this.raw), xm) && ("start" === mm && (this.startedAt = this.now()), this.LK(this.raw))
+         this.raw && this.oneShots.tap(UU, Db(UU, this.raw), pU) && ("start" === UU && (this.startedAt = this.now()), this.Ov(this.raw))
```

#### 953. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13901` → after: `L14298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14298) · [Before (L13901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13901)

```diff
-         this.flags.set(mm, xm, Qm), xm && mm === hm && this.throttle.assume(0, Qm), this.LK(this.raw)
+         this.flags.set(UU, pU, aU), pU && UU === LU && this.throttle.assume(0, aU), this.Ov(this.raw)
```

#### 954. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13907` → after: `L14304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14304) · [Before (L13907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13907)

```diff
-         this.throttle.drag(mm), this.raw && this.LK(this.raw)
+         this.throttle.drag(UU), this.raw && this.Ov(this.raw)
```

#### 955. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13910` → after: `L14307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14307) · [Before (L13910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13910)

```diff
-         this.throttle.release(), this.raw && this.LK(this.raw)
+         this.throttle.release(), this.raw && this.Ov(this.raw)
```

#### 956. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13944` → after: `L14341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14341) · [Before (L13944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13944)

```diff
-           em = [Math.max(0, mm - 2), Math.max(0, xm - 2), Math.max(0, Qm - 2)], cm = Array.from(am.baf2RxCells, Number), Km = `${em.join(",")}:${am.baf2RxCells}`
+           AU = [Math.max(0, UU - 2), Math.max(0, pU - 2), Math.max(0, aU - 2)], hU = Array.from(EU.baf2RxCells, Number), DU = `${AU.join(",")}:${EU.baf2RxCells}`
```

#### 957. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13950` → after: `L14347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14347) · [Before (L13950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13950)

```diff
-           ym = Ug(em, Qm), cm = Qm, Km = `${em.join(",")}:${Qm.join("")}`
+           vU = Zs(AU, aU), hU = aU, DU = `${AU.join(",")}:${aU.join("")}`
```

#### 958. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13968` → after: `L14365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14365) · [Before (L13968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13968)

```diff
-           this.redraw = null, this.raw && this.LK(this.raw)
+           this.redraw = null, this.raw && this.Ov(this.raw)
```

#### 959. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13978` → after: `L14375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14375) · [Before (L13978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13978)

```diff
-         !mm.baf2BatOpen && this.view && BF(this.view.status.baf2BatAt) === BF(mm.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(mm), this.LK(mm)
+         !UU.baf2BatOpen && this.view && nb(this.view.status.baf2BatAt) === nb(UU.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(UU), this.Ov(UU)
```

#### 960. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13983` → after: `L14380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14380) · [Before (L13983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13983)

```diff
-         this.oneShots.tap(mm, (mm => EF(mm) !== Qm), xm) && this.LK(this.view.status)
+         this.oneShots.tap(UU, (UU => Ab(UU) !== aU), pU) && this.Ov(this.view.status)
```

#### 961. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13992` → after: `L14389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14389) · [Before (L13992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13992)

```diff
-         this.view && (this.size.wF(this.plans, this.view.status.baf2BatAt, mm), this.LK(this.view.status))
+         this.view && (this.size.mM(this.plans, this.view.status.baf2BatAt, UU), this.Ov(this.view.status))
```

#### 962. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L13995` → after: `L14392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14392) · [Before (L13995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L13995)

```diff
-         this.plans.setGuide(!this.plans.guideOn()), this.view && this.LK(this.view.status)
+         this.plans.setGuide(!this.plans.guideOn()), this.view && this.Ov(this.view.status)
```

#### 963. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14013` → after: `L14410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14410) · [Before (L14013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14013)

```diff
-           this.redraw = null, this.view && this.LK(this.view.status)
+           this.redraw = null, this.view && this.Ov(this.view.status)
```

#### 964. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14024-L14032` → after: `L14421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14421) · [Before (L14024-L14032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14024-L14032)

```diff
-       return function(mm, xm) {
-         const Qm = xm ? xm.left - 8 : mm.right;
-         return {
-           left: mm.left,
-           top: mm.top,
-           width: Math.max(0, Qm - mm.left),
-           height: mm.height
-         }
-       }(xm.getBoundingClientRect(), null !== (mm = null === Qm || void 0 === Qm ? void 0 : Qm.getBoundingClientRect()) && void 0 !== mm ? mm : null)
+       return hh(pU.getBoundingClientRect(), null !== (UU = null === aU || void 0 === aU ? void 0 : aU.getBoundingClientRect()) && void 0 !== UU ? UU : null)
```

#### 965. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14040` → after: `L14429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14429) · [Before (L14040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14040)

```diff
-       } = (0, FX.A)(), [Xm, Om] = (0, am.useState)((() => xm.get())), [nm, gm] = (0, am.useState)((() => performance.now()));
+       } = (0, jc.J)(), [cU, XU] = (0, EU.useState)((() => pU.get())), [dU, HU] = (0, EU.useState)((() => performance.now()));
```

#### 966. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14072` → after: `L14461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14461) · [Before (L14072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14072)

```diff
-           children: Qm(Ym.hot ? `${jF}rxAlarmSiren` : `${jF}rxAlarmDamaged`, {
+           children: aU(sU.hot ? `${rb}rxAlarmSiren` : `${rb}rxAlarmDamaged`, {
```

#### 967. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14077` → after: `L14466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14466) · [Before (L14077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14077)

```diff
-           style: null !== ym && void 0 !== ym ? ym : void 0,
+           style: null !== vU && void 0 !== vU ? vU : void 0,
```

#### 968. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14079` → after: `L14468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14468) · [Before (L14079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14079)

```diff
-           children: Qm(`${jF}rxAlarmCountdown`, {
+           children: aU(`${rb}rxAlarmCountdown`, {
```

#### 969. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14105` → after: `L14494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14494) · [Before (L14105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14105)

```diff
-             secs: null !== (Xm = mm.baf2RxAlarmSecs) && void 0 !== Xm ? Xm : null,
+             secs: null !== (cU = UU.baf2RxAlarmSecs) && void 0 !== cU ? cU : null,
```

#### 970. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14110` → after: `L14499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14499) · [Before (L14110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14110)

```diff
-         this.LK(am)
+         this.Ov(EU)
```

#### 971. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14115` → after: `L14504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14504) · [Before (L14115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14115)

```diff
-         xm && this.LK(this.snapshot.boomAt)
+         pU && this.Ov(this.snapshot.boomAt)
```

#### 972. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14159` → after: `L14548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14548) · [Before (L14159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14159)

```diff
-       return `${mm[0]},${mm[1]},${mm[2]}`
+       return `${UU[0]},${UU[1]},${UU[2]}`
```

#### 973. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14172` → after: `L14561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14561) · [Before (L14172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14172)

```diff
-               log: [...null !== (mm = this.devLog) && void 0 !== mm ? mm : []]
+               log: [...null !== (UU = this.devLog) && void 0 !== UU ? UU : []]
```

#### 974. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14180` → after: `L14569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14569) · [Before (L14180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14180)

```diff
-         return null !== (mm = this.devLog) && void 0 !== mm ? mm : []
+         return null !== (UU = this.devLog) && void 0 !== UU ? UU : []
```

#### 975. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14184-L14194` → after: `L14573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14573) · [Before (L14184-L14194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14184-L14194)

```diff
-         for (const nm of function(mm, xm) {
-             const Qm = [],
-               am = new Map(mm);
-             mm.clear();
-             for (const Xm of xm) {
-               const xm = qe(Xm.box.ctrl),
-                 Om = Xm.formed ? Xm.level : 0;
-               mm.set(xm, Om), Om > 0 && 0 === am.get(xm) && Qm.push(Xm)
-             }
-             return Qm
-           }(this.levels, this.plans.all())) am.has(HF(nm.box.ctrl)) && this.show(mm, nm, "on", Qm);
+         for (const dU of AV(this.levels, this.plans.all())) EU.has(Rb(dU.box.ctrl)) && this.show(UU, dU, "on", aU);
```

#### 976. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14198-L14202` → after: `L14577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14577) · [Before (L14198-L14202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14198-L14202)

```diff
-         const Om = function(mm, xm) {
-           var Qm;
-           const am = qe(mm);
-           return null !== (Qm = xm.find((mm => qe(mm.box.ctrl) === am))) && void 0 !== Qm ? Qm : null
-         }(Xm.ctrl, xm);
+         const XU = nV(cU.ctrl, pU);
```

#### 977. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14215` → after: `L14590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14590) · [Before (L14215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14215)

```diff
-             visibility: "formed" === Xm ? 1 - gm : Math.sin(Math.PI * gm)
+             visibility: "formed" === cU ? 1 - HU : Math.sin(Math.PI * HU)
```

#### 978. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14242` → after: `L14617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14617) · [Before (L14242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14242)

```diff
-           mesh: this.build(mm, Qm, (0, Re.u)(Xm, Om, CF[Qm].thick)),
+           mesh: this.build(UU, aU, (0, VV.l)(cU, XU, qb[aU].thick)),
```

#### 979. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14249` → after: `L14624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14624) · [Before (L14249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14249)

```diff
-         const am = (0, Re.r)(mm, Qm, {
+         const EU = (0, VV.i)(UU, aU, {
```

#### 980. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14271` → after: `L14646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14646) · [Before (L14271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14271)

```diff
-         blendMode: Vg.d.Standard,
+         blendMode: hs.e.Standard,
```

#### 981. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14290` → after: `L14665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14665) · [Before (L14290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14290)

```diff
-         blendMode: Vg.d.Add,
+         blendMode: hs.e.Add,
```

#### 982. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14300` → after: `L14675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14675) · [Before (L14300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14300)

```diff
-       return null === xm.fuelSlot || zx(xm) ? gb.includes(mm) ? nb : Ob : Qb
+       return null === pU.fuelSlot || ca(pU) ? ub.includes(UU) ? Bb : zb : Ib
```

#### 983. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14313` → after: `L14692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14692) · [Before (L14313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14313)

```diff
-         texture: mm.soft ? vb : "square_particle",
+         texture: UU.soft ? Nb : "square_particle",
```

#### 984. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14347` → after: `L14726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14726) · [Before (L14347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14347)

```diff
-         const Om = null !== (am = this.fixed) && void 0 !== am ? am : gm() ? ab : Qb;
+         const XU = null !== (EU = this.fixed) && void 0 !== EU ? EU : HU() ? Zb : Ib;
```

#### 985. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14349-L14351` → after: `L14728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14728) · [Before (L14349-L14351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14349-L14351)

```diff
-         return nm || (nm = mm.createParticles(function(mm) {
-           return Kb(mm, Math.ceil(12 * mm.count * mm.life[1]) + mm.count)
-         }(Om), {
+         return dU || (dU = UU.createParticles(Gb(XU), {
```

#### 986. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14370` → after: `L14747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14747) · [Before (L14370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14370)

```diff
-             const Xm = mm.blockNameToBlockId(`${xm}|meta|rot${am}|Running`, !0);
+             const cU = UU.blockNameToBlockId(`${pU}|meta|rot${EU}|Running`, !0);
```

#### 987. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14402` → after: `L14779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14779) · [Before (L14402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14402)

```diff
-             qY: mm,
+             fH: UU,
```

#### 988. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14414` → after: `L14791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14791) · [Before (L14414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14414)

```diff
-             this.cursor = (this.cursor + 1) % Qm, mm.getBlockId(xm.pos[0], xm.pos[1], xm.pos[2]) === xm.qY && (xm.puffer.puff(mm, xm.pos, this.frame) && this.budget--)
+             this.cursor = (this.cursor + 1) % aU, UU.getBlockId(pU.pos[0], pU.pos[1], pU.pos[2]) === pU.fH && (pU.puffer.puff(UU, pU.pos, this.frame) && this.budget--)
```

#### 989. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14444` → after: `L14821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14821) · [Before (L14444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14444)

```diff
-       return `${mm.ctrl.join(",")}:${mm.rot}:${mm.cu},${mm.cv}:${mm.w},${mm.h},${mm.d}`
+       return `${UU.ctrl.join(",")}:${UU.rot}:${UU.cu},${UU.cv}:${UU.w},${UU.h},${UU.d}`
```

#### 990. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14524-L14526` → after: `L14901-L14903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14901-L14903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14901-L14903) · [Before (L14524-L14526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14524-L14526)

```diff
-             budget: null !== (nm = null === em || void 0 === em ? void 0 : em.budget) && void 0 !== nm ? nm : 0,
-             cursor: null !== (gm = null === em || void 0 === em ? void 0 : em.cursor) && void 0 !== gm ? gm : 0,
-             glassBudget: null !== (Ym = null === em || void 0 === em ? void 0 : em.glassBudget) && void 0 !== Ym ? Ym : 0
+             budget: null !== (dU = null === AU || void 0 === AU ? void 0 : AU.budget) && void 0 !== dU ? dU : 0,
+             cursor: null !== (HU = null === AU || void 0 === AU ? void 0 : AU.cursor) && void 0 !== HU ? HU : 0,
+             glassBudget: null !== (sU = null === AU || void 0 === AU ? void 0 : AU.glassBudget) && void 0 !== sU ? sU : 0
```

#### 991. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14539-L14540` → after: `L14916-L14917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14916-L14917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14916-L14917) · [Before (L14539-L14540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14539-L14540)

```diff
-         const nm = Xm > 8 ? 8 / Xm : 1,
-           gm = Om > 6 ? 6 / Om : 1;
+         const dU = cU > 8 ? 8 / cU : 1,
+           HU = XU > 6 ? 6 / XU : 1;
```

#### 992. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14549` → after: `L14926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14926) · [Before (L14549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14549)

```diff
-         const [ym, em] = Ym, Fm = null !== (am = this.emitter) && void 0 !== am ? am : this.create(mm, ym, em);
+         const [vU, AU] = sU, nU = null !== (EU = this.emitter) && void 0 !== EU ? EU : this.create(UU, vU, AU);
```

#### 993. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14589` → after: `L14966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14966) · [Before (L14589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14589)

```diff
-         blendMode: Vg.d.Standard
+         blendMode: hs.e.Standard
```

#### 994. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14615` → after: `L14992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R14992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L14992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14992) · [Before (L14615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14615)

```diff
-           OX: [Xm.box.ctrl[0] + .5, Xm.box.ctrl[1], Xm.box.ctrl[2] + .5],
+           vp: [cU.box.ctrl[0] + .5, cU.box.ctrl[1], cU.box.ctrl[2] + .5],
```

#### 995. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14639-L14643` → after: `L15016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R15016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L15016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15016) · [Before (L14639-L14643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14639-L14643)

```diff
-         if (function(mm, xm, Qm) {
-             const am = Math.max(mm[0] - Qm[0], 0, Qm[0] - xm[0]),
-               Xm = Math.max(mm[2] - Qm[2], 0, Qm[2] - xm[2]);
-             return Math.hypot(am, Qm[1] - xm[1], Xm)
-           }(gm, Ym, Qm) < 6 && Math.random() > ob) return;
+         if (XC(HU, sU, aU) < 6 && Math.random() > UC) return;
```

#### 996. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14653` → after: `L15026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R15026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L15026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15026) · [Before (L14653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14653)

```diff
-         for (const nm of Qm) "reactor" === nm.kind && nm.level > 0 && db(nm.box.ctrl, am) <= 576 && Xm.set(`${Om=nm.box.ctrl,`${Om[0]},${Om[1]},${Om[2]}`}:${nm.level}`, nm);
+         for (const dU of aU) "reactor" === dU.kind && dU.level > 0 && cC(dU.box.ctrl, EU) <= 576 && cU.set(`${XU=dU.box.ctrl,`${XU[0]},${XU[1]},${XU[2]}`}:${dU.level}`, dU);
```

#### 997. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14662` → after: `L15035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R15035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L15035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15035) · [Before (L14662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14662)

```diff
-             OX: Xm,
+             vp: cU,
```

#### 998. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14687` → after: `L15066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R15066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L15066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15066) · [Before (L14687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14687)

```diff
-           this.LK({
+           this.Ov({
```

#### 999. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14697` → after: `L15076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R15076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L15076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15076) · [Before (L14697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14697)

```diff
-         } else this.LK({
+         } else this.Ov({
```

#### 1000. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14732` → after: `L15115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R15115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L15115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15115) · [Before (L14732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14732)

```diff
-       } = (0, FX.A)(), [Om, nm] = (0, am.useState)((() => Qm.get())), [gm, Ym] = (0, am.useState)((() => performance.now()));
+       } = (0, jc.J)(), [XU, dU] = (0, EU.useState)((() => aU.get())), [HU, sU] = (0, EU.useState)((() => performance.now()));
```

#### 1001. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14760-L14762` → after: `L15143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R15143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L15143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15143) · [Before (L14760-L14762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14760-L14762)

```diff
-       const Fm = cm ? function(mm, xm) {
-         return mm.endsAt <= xm ? 0 : Math.ceil((mm.endsAt - xm) / 1e3)
-       }(cm, gm) : 0;
+       const nU = hU ? HC(hU, HU) : 0;
```

#### 1002. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14769` → after: `L15150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R15150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L15150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15150) · [Before (L14769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14769)

```diff
-             radius: String(null !== (xm = null === cm || void 0 === cm ? void 0 : cm.r) && void 0 !== xm ? xm : 0)
+             radius: String(null !== (pU = null === hU || void 0 === hU ? void 0 : hU.r) && void 0 !== pU ? pU : 0)
```

#### 1003. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14810` → after: `L15191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R15191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L15191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15191) · [Before (L14810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14810)

```diff
-         blend: Vg.d.Standard,
+         blend: hs.e.Standard,
```

#### 1004. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14827` → after: `L15208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R15208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L15208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15208) · [Before (L14827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14827)

```diff
-         blend: Vg.d.Standard,
+         blend: hs.e.Standard,
```

#### 1005. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14844` → after: `L15225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R15225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L15225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15225) · [Before (L14844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14844)

```diff
-         blend: Vg.d.Standard,
+         blend: hs.e.Standard,
```

#### 1006. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L14874` → after: `L15255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R15255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L15255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15255) · [Before (L14874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L14874)

```diff
-         blendMode: Vg.d.Add
+         blendMode: hs.e.Add
```

#### 1007. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15084-L15086` → after: `L15469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R15469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L15469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15469) · [Before (L15084-L15086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15084-L15086)

```diff
-         this.state = new qb, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(mm) {
-           return mm ? jb : Wb
-         }(mm)
+         this.state = new lC, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = qC(UU)
```

#### 1008. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15095` → after: `L15478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R15478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L15478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15478) · [Before (L15095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15095)

```diff
-         this.state.My(mm, performance.now())
+         this.state.NA(UU, performance.now())
```

#### 1009. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15110` → after: `L15493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R15493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L15493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15493) · [Before (L15110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15110)

```diff
-         const Ym = null !== (Qm = this.systems) && void 0 !== Qm ? Qm : this.create(mm, gm),
+         const sU = null !== (aU = this.systems) && void 0 !== aU ? aU : this.create(UU, HU),
```

#### 1010. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15117` → after: `L15500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R15500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L15500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15500) · [Before (L15117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15117)

```diff
-         for (const xm of null !== (mm = this.systems) && void 0 !== mm ? mm : []) {
+         for (const pU of null !== (UU = this.systems) && void 0 !== UU ? UU : []) {
```

#### 1011. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15155` → after: `L15538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R15538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L15538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15538) · [Before (L15155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15155)

```diff
-             blendMode: Vg.d.Standard
+             blendMode: hs.e.Standard
```

#### 1012. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15175-L15177` → after: `L15558-L15568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R15558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L15558-L15568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15558-L15568) · [Before (L15175-L15177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15175-L15177)

```diff
-     var aV = Qm(438),
-       XV = Qm(65981);
-     const OV = new Set(aV.h);
+ 
+     function uC(UU, pU, aU) {
+       if ("Chest" !== pU) return !1;
+       const EU = UU.split("|")[0];
+       if (!Da(EU) || 0 === zp[EU].outputSlots.length) return !1;
+       const cU = BC(UU);
+       return aU[0] === cU[0] && aU[1] === cU[1] && aU[2] === cU[2]
+     }
+     var YC = aU(447),
+       NC = aU(66832);
+     const LC = new Set(YC.n);
```

#### 1013. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15182` → after: `L15573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R15573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L15573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15573) · [Before (L15182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15182)

```diff
-       return null !== xm && OV.has(xm) ? xm : null
+       return null !== pU && LC.has(pU) ? pU : null
```

#### 1014. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15397-L15404` → after: `L15788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R15788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L15788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15788) · [Before (L15397-L15404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15397-L15404)

```diff
-         const gm = function(mm, xm, Qm, am, Xm) {
-             const [Om, nm, gm] = Xm[Math.floor(Math.random() * Xm.length)], Ym = .04, cm = (mm, xm, Qm) => mm > 0 ? xm + Qm + Ym : mm < 0 ? xm - Ym : xm + .1, Km = (mm, xm, Qm) => mm > 0 ? xm + Qm + Ym : mm < 0 ? xm - Ym : xm + Qm - .1, ym = [cm(Om, mm, 1), cm(nm, xm, am), cm(gm, … [truncated]
-             return {
-               pos: [(ym[0] + em[0]) / 2, (ym[1] + em[1]) / 2, (ym[2] + em[2]) / 2],
-               half: [(em[0] - ym[0]) / 2, (em[1] - ym[1]) / 2, (em[2] - ym[2]) / 2],
-               out: [Om, nm, gm]
-             }
-           }(Qm, am, Xm, Om, nm),
+         const HU = gC(aU, EU, cU, XU, dU),
```

#### 1015. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15457` → after: `L15850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R15850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L15850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15850) · [Before (L15457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15457)

```diff
-         this.green.Py(mm, Qm, am), this.pink.Py(mm, Qm, am)
+         this.green.rA(UU, aU, EU), this.pink.rA(UU, aU, EU)
```

#### 1016. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15476` → after: `L15869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R15869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L15869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15869) · [Before (L15476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15476)

```diff
-             scale: [Qm.alongX ? 1 : am, am, Qm.alongX ? am : 1]
+             scale: [aU.alongX ? 1 : EU, EU, aU.alongX ? EU : 1]
```

#### 1017. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15501` → after: `L15894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R15894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L15894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15894) · [Before (L15501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15501)

```diff
-           FV(ym, 0, 0, 0, Km ? Om : .2, .2, Km ? .2 : Om);
+           yC(vU, 0, 0, 0, DU ? XU : .2, .2, DU ? .2 : XU);
```

#### 1018. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15552` → after: `L15945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R15945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L15945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15945) · [Before (L15552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15552)

```diff
-         return `${xm.join(";")}|${Qm.join(";")}|${am.join(";")}|${Xm.join(";")}`
+         return `${pU.join(";")}|${aU.join(";")}|${EU.join(";")}|${cU.join(";")}`
```

#### 1019. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15573` → after: `L15966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R15966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L15966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15966) · [Before (L15573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15573)

```diff
-         const Xm = null === (am = mm.yI(xm)) || void 0 === am ? void 0 : am.name;
+         const cU = null === (EU = UU.rY(pU)) || void 0 === EU ? void 0 : EU.name;
```

#### 1020. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15601` → after: `L15994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R15994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L15994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15994) · [Before (L15601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15601)

```diff
-           am = Qm ? [Qm.sG[0], Qm.sG[1], Qm.sG[2]] : null,
+           EU = aU ? [aU.vF[0], aU.vF[1], aU.vF[2]] : null,
```

#### 1021. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15604-L15621` → after: `L15997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R15997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L15997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15997) · [Before (L15604-L15621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15604-L15621)

```diff
-           nm = Xm && Om ? function(mm, xm, Qm) {
-             const am = Oa(mm);
-             if (!am.every(xm)) return null;
-             const Xm = ca(mm, Qm);
-             return {
-               column: am,
-               spots: rY({
-                 focus: am[1],
-                 lasers: [!1, !1, !1, !1],
-                 open: Xm,
-                 live: [!1, !1, !1, !1],
-                 on: !1,
-                 state: "noLasers",
-                 blockers: []
-               }, xm),
-               fits: Xm.filter(Boolean).length >= CQ.MIN_SPOTS
- ... (2 more removed lines; see GitHub link above)
+           dU = cU && XU ? Qh(EU, hr(UU), XU) : null,
```

#### 1022. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15623` → after: `L15999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R15999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L15999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15999) · [Before (L15623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15623)

```diff
-           Ym = nm ? `preview ${am.join(",")}|${nm.fits}|${sV(gm)}` : "";
+           sU = dU ? `preview ${EU.join(",")}|${dU.fits}|${Dr(HU)}` : "";
```

#### 1023. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15625` → after: `L16001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16001) · [Before (L15625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15625)

```diff
-         Ym !== this.shownKey && this.show(mm, Ym, gm, null !== (cm = null === nm || void 0 === nm ? void 0 : nm.column) && void 0 !== cm ? cm : [], null === (Km = null === nm || void 0 === nm ? void 0 : nm.fits) || void 0 === Km || Km)
+         sU !== this.shownKey && this.show(UU, sU, HU, null !== (hU = null === dU || void 0 === dU ? void 0 : dU.column) && void 0 !== hU ? hU : [], null === (DU = null === dU || void 0 === dU ? void 0 : dU.fits) || void 0 === DU || DU)
```

#### 1024. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15630` → after: `L16006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16006) · [Before (L15630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15630)

```diff
-         this.clear(mm), this.shownKey = xm, am.length > 0 && this.meshes.push(GV(mm, am, bV(Xm ? SV : oV)));
+         this.clear(UU), this.shownKey = pU, EU.length > 0 && this.meshes.push(vr(UU, EU, kC(cU ? dr : Xr)));
```

#### 1025. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15715` → after: `L16091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16091) · [Before (L15715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15715)

```diff
-         let Qm = null !== (xm = this.stored.get(mm)) && void 0 !== xm ? xm : 0;
+         let aU = null !== (pU = this.stored.get(UU)) && void 0 !== pU ? pU : 0;
```

#### 1026. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15721` → after: `L16097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16097) · [Before (L15721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15721)

```diff
-         let Qm = null !== (xm = this.held.get(mm)) && void 0 !== xm ? xm : 0;
+         let aU = null !== (pU = this.held.get(UU)) && void 0 !== pU ? pU : 0;
```

#### 1027. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15754` → after: `L16130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16130) · [Before (L15754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15754)

```diff
-     var UV = Qm(65984);
+     var Mr = aU(66834);
```

#### 1028. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15756` → after: `L16132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16132) · [Before (L15756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15756)

```diff
-       isBlock: mm => void 0 !== rm.k[mm],
+       isBlock: UU => void 0 !== ZU.l[UU],
```

#### 1029. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15759` → after: `L16135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16135) · [Before (L15759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15759)

```diff
-         return null === (xm = rm.k[mm]) || void 0 === xm ? void 0 : xm.harvestType
+         return null === (pU = ZU.l[UU]) || void 0 === pU ? void 0 : pU.harvestType
```

#### 1030. `bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L15763` → after: `L16139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169R16139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecc9c133b9f254f505ae17ed1589ca8e6520b881ec3ab968b9b7097727b8b169) · [After (L16139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16139) · [Before (L15763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L15763)

```diff
-         return null === (xm = rm.k[mm]) || void 0 === xm ? void 0 : xm.harvestLevel
+         return null === (pU = ZU.l[UU]) || void 0 === pU ? void 0 : pU.harvestLevel
```
