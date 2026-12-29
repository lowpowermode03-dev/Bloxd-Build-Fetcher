# Changed — Bundle Modifications Report (Part 007 / 100)

- **Updated at**: `2026-12-30T01:02 JST`
- **Part**: `7 / 100` (**368** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 006](part-006.md) · [Part 008 →](part-008.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/101.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/101.js` (1559 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e)

#### 1124. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9290-L9292` → after: `L6391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6391) · [Before (L9290-L9292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9290-L9292)

```diff
-       ...(0, MZ.yb)("Gorilla"),
-       ...(0, MZ.yb)("Wildcat"),
-       "Fruity Maple Leaves": {
+       "Aura XP Orb": {
```

#### 1125. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9294` → after: `L6393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6393) · [Before (L9294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9294)

```diff
-           translationKey: "item:fruityMapleLeaves"
+           translationKey: "item:auraXpOrb"
```

#### 1126. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9296-L9307` → after: `L6395-L6403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6395-L6403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6395-L6403) · [Before (L9296-L9307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9296-L9307)

```diff
-         ttb: 350,
-         textureInfo: "leaves_maple_fruity",
-         harvestType: "cuttable",
-         drops: null,
-         specialToolDrop: {
-           tool: "Shears",
-           drops: "Fruity Maple Leaves"
-         }
-       },
-       "Pine Cone Leaves": {
-         displayName: {
-           translationKey: "item:pineConeLeaves"
+         type: "Chargeable",
+         textureInfo: "aura_xp_orb",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0,
+         eatable: !0,
+         chargeSound: "eat1",
+         description: {
+           translationKey: "item:auraXpOrbDescription"
```

#### 1127. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9309-L9316` → after: `L6405-L6407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6405-L6407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6405-L6407) · [Before (L9309-L9316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9309-L9316)

```diff
-         ttb: 350,
-         textureInfo: "leaves_pine_cone",
-         harvestType: "cuttable",
-         drops: null,
-         specialToolDrop: {
-           tool: "Shears",
-           drops: "Pine Cone Leaves"
-         }
+         chargeStages: 1,
+         chargeTime: 1250,
+         rootMetaDesc: "Aura XP Orb|meta|charging1"
```

#### 1128. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9318` → after: `L6409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6409) · [Before (L9318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9318)

```diff
-       "Fruity Plum Leaves": {
+       "Aura XP Potion": {
```

#### 1129. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9320` → after: `L6411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6411) · [Before (L9320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9320)

```diff
-           translationKey: "item:fruityPlumLeaves"
+           translationKey: "item:auraXpPotion"
```

#### 1130. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9322-L9329` → after: `L6413-L6426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6413-L6426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6413-L6426) · [Before (L9322-L9329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9322-L9329)

```diff
-         ttb: 350,
-         textureInfo: "leaves_plum_fruity",
-         harvestType: "cuttable",
-         drops: null,
-         specialToolDrop: {
-           tool: "Shears",
-           drops: "Fruity Plum Leaves"
-         }
+         type: "Chargeable",
+         textureInfo: "aura_xp_potion",
+         weight: 1,
+         heldItemScale: 1,
+         eatable: !0,
+         chargeSound: "drink",
+         stackable: !1,
+         afterEatenItem: "Empty Bottle",
+         description: {
+           translationKey: "item:auraXpPotionDescription"
+         },
+         chargeStages: 1,
+         chargeTime: 1600,
+         rootMetaDesc: "Aura XP Potion|meta|charging1"
```

#### 1131. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9331` → after: `L6428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6428) · [Before (L9331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9331)

```diff
-       "Fruity Palm Leaves": {
+       "Aura XP Potion II": {
```

#### 1132. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9333` → after: `L6430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6430) · [Before (L9333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9333)

```diff
-           translationKey: "item:fruityPalmLeaves"
+           translationKey: "item:auraXpPotionII"
```

#### 1133. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9335-L9342` → after: `L6432-L6445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6432-L6445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6432-L6445) · [Before (L9335-L9342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9335-L9342)

```diff
-         ttb: 350,
-         textureInfo: "leaves_palm_fruity",
-         harvestType: "cuttable",
-         drops: null,
-         specialToolDrop: {
-           tool: "Shears",
-           drops: "Fruity Palm Leaves"
-         }
+         type: "Chargeable",
+         textureInfo: "aura_xp_potion",
+         weight: 1,
+         heldItemScale: 1,
+         eatable: !0,
+         chargeSound: "drink",
+         stackable: !1,
+         afterEatenItem: "Empty Bottle",
+         description: {
+           translationKey: "item:auraXpPotionDescription"
+         },
+         chargeStages: 1,
+         chargeTime: 1600,
+         rootMetaDesc: "Aura XP Potion II|meta|charging1"
```

#### 1134. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9344` → after: `L6447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6447) · [Before (L9344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9344)

```diff
-       "Fruity Pear Leaves": {
+       "Splash Aura XP Potion": {
```

#### 1135. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9346` → after: `L6449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6449) · [Before (L9346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9346)

```diff
-           translationKey: "item:fruityPearLeaves"
+           translationKey: "item:splashAuraXpPotion"
```

#### 1136. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9348-L9354` → after: `L6451-L6457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6451-L6457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6451-L6457) · [Before (L9348-L9354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9348-L9354)

```diff
-         ttb: 350,
-         textureInfo: "leaves_pear_fruity",
-         harvestType: "cuttable",
-         drops: null,
-         specialToolDrop: {
-           tool: "Shears",
-           drops: "Fruity Pear Leaves"
+         type: "Item",
+         textureInfo: "splash_aura_xp_potion",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         description: {
+           translationKey: "item:splashAuraXpPotionDescription"
```

#### 1137. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9357` → after: `L6460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6460) · [Before (L9357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9357)

```diff
-       "Fruity Cherry Leaves": {
+       "Splash Aura XP Potion II": {
```

#### 1138. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9359` → after: `L6462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6462) · [Before (L9359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9359)

```diff
-           translationKey: "item:fruityCherryLeaves"
+           translationKey: "item:splashAuraXpPotionII"
```

#### 1139. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9361-L9367` → after: `L6464-L6470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6464-L6470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6464-L6470) · [Before (L9361-L9367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9361-L9367)

```diff
-         ttb: 350,
-         textureInfo: "leaves_cherry_fruity",
-         harvestType: "cuttable",
-         drops: null,
-         specialToolDrop: {
-           tool: "Shears",
-           drops: "Fruity Cherry Leaves"
+         type: "Item",
+         textureInfo: "splash_aura_xp_potion",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         description: {
+           translationKey: "item:splashAuraXpPotionDescription"
```

#### 1140. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9370` → after: `L6473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6473) · [Before (L9370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9370)

```diff
-       "Fruity Mango Leaves": {
+       "Arrow of Aura XP": {
```

#### 1141. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9372` → after: `L6475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6475) · [Before (L9372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9372)

```diff
-           translationKey: "item:fruityMangoLeaves"
+           translationKey: "item:arrowOfAuraXp"
```

#### 1142. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9374-L9381` → after: `L6477-L6482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6477-L6482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6477-L6482) · [Before (L9374-L9381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9374-L9381)

```diff
-         ttb: 350,
-         textureInfo: "leaves_mango_fruity",
-         harvestType: "cuttable",
-         drops: null,
-         specialToolDrop: {
-           tool: "Shears",
-           drops: "Fruity Mango Leaves"
-         }
+         type: "Item",
+         textureInfo: "aura_xp_arrow",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0,
+         secondaryDamage: 1
```

#### 1143. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9383-L9385` → after: `L6484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6484) · [Before (L9383-L9385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9383-L9385)

```diff
-       ...(0, MZ.yb)("Draugr Huntress"),
-       ...(0, MZ.yb)("Magma Golem"),
-       "Black Portal": {
+       Firecracker: {
```

#### 1144. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9387` → after: `L6486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6486) · [Before (L9387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9387)

```diff
-           translationKey: "item:blackPortal"
+           translationKey: "item:firecracker"
```

#### 1145. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9389-L9392` → after: `L6488-L6494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6488-L6494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6488-L6494) · [Before (L9389-L9392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9389-L9392)

```diff
-         textureInfo: {
-           animTextures: ["black_portal0", "black_portal1", "black_portal2", "black_portal3"],
-           animationInterval: 500,
-           interpolateFrames: !1
+         type: "Item",
+         textureInfo: "firecracker",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0,
+         description: {
+           translationKey: "item:firecrackerDescription"
```

#### 1146. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9394-L9397` → after: `L6496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6496) · [Before (L9394-L9397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9394-L9397)

```diff
-         drops: null,
-         harvestType: "rock",
-         solid: !0,
-         UH: (0, MZ.Jb)("Black")
+         secondaryDamage: 15
```

#### 1147. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9399` → after: `L6498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6498) · [Before (L9399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9399)

```diff
-       "Blue Portal": {
+       "Rainbow Firecracker": {
```

#### 1148. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9401` → after: `L6500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6500) · [Before (L9401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9401)

```diff
-           translationKey: "item:bluePortal"
+           translationKey: "item:rainbowFirecracker"
```

#### 1149. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9403-L9406` → after: `L6502-L6508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6502-L6508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6502-L6508) · [Before (L9403-L9406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9403-L9406)

```diff
-         textureInfo: {
-           animTextures: ["blue_portal0", "blue_portal1", "blue_portal2", "blue_portal3"],
-           animationInterval: 500,
-           interpolateFrames: !1
+         type: "Item",
+         textureInfo: "firecracker_rainbow",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0,
+         description: {
+           translationKey: "item:firecrackerDescription"
```

#### 1150. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9408-L9411` → after: `L6510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6510) · [Before (L9408-L9411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9408-L9411)

```diff
-         drops: null,
-         harvestType: "rock",
-         solid: !0,
-         UH: (0, MZ.Jb)("Blue")
+         secondaryDamage: 15
```

#### 1151. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9413` → after: `L6512-L6526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6512-L6526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6512-L6526) · [Before (L9413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9413)

```diff
-       "Brown Portal": {
+       ...(0, Zh.E)((hh => `${hh} Firecracker`), {
+         displayName: hh => ({
+           translationKey: `item:${(0,xh.hd)(hh)}Firecracker`
+         }),
+         textureInfo: hh => `firecracker_${(0,xh.kd)(hh)}`,
+         type: "Item",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0,
+         description: {
+           translationKey: "item:firecrackerDescription"
+         },
+         secondaryDamage: 15
+       }),
+       "Firecracker Pebble": {
```

#### 1152. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9415` → after: `L6528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6528) · [Before (L9415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9415)

```diff
-           translationKey: "item:brownPortal"
+           translationKey: "item:firecrackerPebble"
```

#### 1153. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9417-L9420` → after: `L6530-L6536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6530-L6536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6530-L6536) · [Before (L9417-L9420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9417-L9420)

```diff
-         textureInfo: {
-           animTextures: ["brown_portal0", "brown_portal1", "brown_portal2", "brown_portal3"],
-           animationInterval: 500,
-           interpolateFrames: !1
+         type: "Item",
+         textureInfo: "firecracker_pebble",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0,
+         description: {
+           translationKey: "item:firecrackerPebbleDescription"
```

#### 1154. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9422-L9425` → after: `L6538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6538) · [Before (L9422-L9425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9422-L9425)

```diff
-         drops: null,
-         harvestType: "rock",
-         solid: !0,
-         UH: (0, MZ.Jb)("Brown")
+         secondaryDamage: 15
```

#### 1155. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9427` → after: `L6540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6540) · [Before (L9427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9427)

```diff
-       "Cyan Portal": {
+       "Rainbow Firecracker Pebble": {
```

#### 1156. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9429` → after: `L6542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6542) · [Before (L9429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9429)

```diff
-           translationKey: "item:cyanPortal"
+           translationKey: "item:rainbowFirecrackerPebble"
```

#### 1157. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9431-L9434` → after: `L6544-L6550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6544-L6550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6544-L6550) · [Before (L9431-L9434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9431-L9434)

```diff
-         textureInfo: {
-           animTextures: ["cyan_portal0", "cyan_portal1", "cyan_portal2", "cyan_portal3"],
-           animationInterval: 500,
-           interpolateFrames: !1
+         type: "Item",
+         textureInfo: "firecracker_pebble_rainbow",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0,
+         description: {
+           translationKey: "item:firecrackerPebbleDescription"
```

#### 1158. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9436-L9439` → after: `L6552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6552) · [Before (L9436-L9439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9436-L9439)

```diff
-         drops: null,
-         harvestType: "rock",
-         solid: !0,
-         UH: (0, MZ.Jb)("Cyan")
+         secondaryDamage: 15
```

#### 1159. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9441-L9443` → after: `L6554-L6564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6554-L6564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6554-L6564) · [Before (L9441-L9443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9441-L9443)

```diff
-       "Gray Portal": {
-         displayName: {
-           translationKey: "item:grayPortal"
+       ...(0, Zh.E)((hh => `${hh} Firecracker Pebble`), {
+         displayName: hh => ({
+           translationKey: `item:${(0,xh.hd)(hh)}FirecrackerPebble`
+         }),
+         textureInfo: hh => `firecracker_pebble_${(0,xh.kd)(hh)}`,
+         type: "Item",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0,
+         description: {
+           translationKey: "item:firecrackerPebbleDescription"
```

#### 1160. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9445-L9448` → after: `L6566-L6570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6566-L6570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6566-L6570) · [Before (L9445-L9448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9445-L9448)

```diff
-         textureInfo: {
-           animTextures: ["gray_portal0", "gray_portal1", "gray_portal2", "gray_portal3"],
-           animationInterval: 500,
-           interpolateFrames: !1
+         secondaryDamage: 15
+       }),
+       "WorldBuilder Wand": {
+         displayName: {
+           translationKey: "item:worldBuilderWand"
```

#### 1161. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9450-L9453` → after: `L6572-L6579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6572-L6579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6572-L6579) · [Before (L9450-L9453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9450-L9453)

```diff
-         drops: null,
-         harvestType: "rock",
-         solid: !0,
-         UH: (0, MZ.Jb)("Gray")
+         type: "Item",
+         textureInfo: "worldbuilder_wand",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0,
+         description: {
+           translationKey: "item:worldBuilderWandDescription"
+         }
```

#### 1162. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9455` → after: `L6581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6581) · [Before (L9455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9455)

```diff
-       "Green Portal": {
+       "Red Strongfish": {
```

#### 1163. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9457-L9462` → after: `L6583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6583) · [Before (L9457-L9462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9457-L9462)

```diff
-           translationKey: "item:greenPortal"
-         },
-         textureInfo: {
-           animTextures: ["green_portal0", "green_portal1", "green_portal2", "green_portal3"],
-           animationInterval: 500,
-           interpolateFrames: !1
+           translationKey: "item:redStrongfish"
```

#### 1164. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9464-L9467` → after: `L6585-L6589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6585-L6589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6585-L6589) · [Before (L9464-L9467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9464-L9467)

```diff
-         drops: null,
-         harvestType: "rock",
-         solid: !0,
-         UH: (0, MZ.Jb)("Green")
+         type: "Item",
+         textureInfo: "strongfish_red",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1165. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9469` → after: `L6591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6591) · [Before (L9469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9469)

```diff
-       "Grey Portal": {
+       "Green Strongfish": {
```

#### 1166. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9471-L9476` → after: `L6593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6593) · [Before (L9471-L9476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9471-L9476)

```diff
-           translationKey: "item:greyPortal"
-         },
-         textureInfo: {
-           animTextures: ["grey_portal0", "grey_portal1", "grey_portal2", "grey_portal3"],
-           animationInterval: 500,
-           interpolateFrames: !1
+           translationKey: "item:greenStrongfish"
```

#### 1167. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9478-L9481` → after: `L6595-L6599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6595-L6599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6595-L6599) · [Before (L9478-L9481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9478-L9481)

```diff
-         drops: null,
-         harvestType: "rock",
-         solid: !0,
-         UH: (0, MZ.Jb)("Grey")
+         type: "Item",
+         textureInfo: "strongfish_green",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1168. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9483` → after: `L6601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6601) · [Before (L9483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9483)

```diff
-       "Light Blue Portal": {
+       "Moon Strongfish": {
```

#### 1169. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9485-L9490` → after: `L6603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6603) · [Before (L9485-L9490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9485-L9490)

```diff
-           translationKey: "item:lightbluePortal"
-         },
-         textureInfo: {
-           animTextures: ["lightblue_portal0", "lightblue_portal1", "lightblue_portal2", "lightblue_portal3"],
-           animationInterval: 500,
-           interpolateFrames: !1
+           translationKey: "item:moonStrongfish"
```

#### 1170. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9492-L9495` → after: `L6605-L6609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6605-L6609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6605-L6609) · [Before (L9492-L9495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9492-L9495)

```diff
-         drops: null,
-         harvestType: "rock",
-         solid: !0,
-         UH: (0, MZ.Jb)("Light Blue")
+         type: "Item",
+         textureInfo: "strongfish_moon",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1171. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9497` → after: `L6611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6611) · [Before (L9497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9497)

```diff
-       "Light Gray Portal": {
+       Wheatfish: {
```

#### 1172. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9499` → after: `L6613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6613) · [Before (L9499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9499)

```diff
-           translationKey: "item:lightgrayPortal"
+           translationKey: "item:wheatfish"
```

#### 1173. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9501-L9504` → after: `L6615-L6621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6615-L6621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6615-L6621) · [Before (L9501-L9504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9501-L9504)

```diff
-         textureInfo: {
-           animTextures: ["lightgray_portal0", "lightgray_portal1", "lightgray_portal2", "lightgray_portal3"],
-           animationInterval: 500,
-           interpolateFrames: !1
+         type: "Chargeable",
+         textureInfo: "wheatfish",
+         weight: 1,
+         heldItemScale: .5,
+         stackable: !0,
+         description: {
+           translationKey: "item:wheatfishDescription"
```

#### 1174. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9506-L9509` → after: `L6623-L6628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6623-L6628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6623-L6628) · [Before (L9506-L9509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9506-L9509)

```diff
-         drops: null,
-         harvestType: "rock",
-         solid: !0,
-         UH: (0, MZ.Jb)("Light Gray")
+         chargeStages: 1,
+         eatable: !0,
+         chargeSound: "eat1",
+         chargeTime: 750,
+         eatHealAmt: 15,
+         rootMetaDesc: "Wheatfish|meta|charging1"
```

#### 1175. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9511` → after: `L6630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6630) · [Before (L9511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9511)

```diff
-       "Lime Portal": {
+       Moonfish: {
```

#### 1176. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9513-L9518` → after: `L6632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6632) · [Before (L9513-L9518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9513-L9518)

```diff
-           translationKey: "item:limePortal"
-         },
-         textureInfo: {
-           animTextures: ["lime_portal0", "lime_portal1", "lime_portal2", "lime_portal3"],
-           animationInterval: 500,
-           interpolateFrames: !1
+           translationKey: "item:moonfish"
```

#### 1177. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9520-L9523` → after: `L6634-L6638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6634-L6638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6634-L6638) · [Before (L9520-L9523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9520-L9523)

```diff
-         drops: null,
-         harvestType: "rock",
-         solid: !0,
-         UH: (0, MZ.Jb)("Lime")
+         type: "Item",
+         textureInfo: "moonfish",
+         weight: 1,
+         heldItemScale: .5,
+         stackable: !0
```

#### 1178. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9525` → after: `L6640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6640) · [Before (L9525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9525)

```diff
-       "Magenta Portal": {
+       Bombfish: {
```

#### 1179. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9527-L9532` → after: `L6642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6642) · [Before (L9527-L9532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9527-L9532)

```diff
-           translationKey: "item:magentaPortal"
-         },
-         textureInfo: {
-           animTextures: ["magenta_portal0", "magenta_portal1", "magenta_portal2", "magenta_portal3"],
-           animationInterval: 500,
-           interpolateFrames: !1
+           translationKey: "item:bombfish"
```

#### 1180. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9534-L9537` → after: `L6644-L6648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6644-L6648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6644-L6648) · [Before (L9534-L9537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9534-L9537)

```diff
-         drops: null,
-         harvestType: "rock",
-         solid: !0,
-         UH: (0, MZ.Jb)("Magenta")
+         type: "Item",
+         textureInfo: "bombfish",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1181. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9539` → after: `L6650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6650) · [Before (L9539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9539)

```diff
-       "Orange Portal": {
+       "Boomerang Fish": {
```

#### 1182. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9541-L9546` → after: `L6652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6652) · [Before (L9541-L9546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9541-L9546)

```diff
-           translationKey: "item:orangePortal"
-         },
-         textureInfo: {
-           animTextures: ["orange_portal0", "orange_portal1", "orange_portal2", "orange_portal3"],
-           animationInterval: 500,
-           interpolateFrames: !1
+           translationKey: "item:boomerangFish"
```

#### 1183. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9548-L9551` → after: `L6654-L6658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6654-L6658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6654-L6658) · [Before (L9548-L9551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9548-L9551)

```diff
-         drops: null,
-         harvestType: "rock",
-         solid: !0,
-         UH: (0, MZ.Jb)("Orange")
+         type: "Item",
+         textureInfo: "boomerang_fish",
+         weight: 1,
+         heldItemScale: 1.25,
+         stackable: !0
```

#### 1184. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9553` → after: `L6660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6660) · [Before (L9553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9553)

```diff
-       "Pink Portal": {
+       "Root Flounder": {
```

#### 1185. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9555` → after: `L6662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6662) · [Before (L9555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9555)

```diff
-           translationKey: "item:pinkPortal"
+           translationKey: "item:rootFlounder"
```

#### 1186. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9557-L9565` → after: `L6664-L6668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6664-L6668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6664-L6668) · [Before (L9557-L9565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9557-L9565)

```diff
-         textureInfo: {
-           animTextures: ["pink_portal0", "pink_portal1", "pink_portal2", "pink_portal3"],
-           animationInterval: 500,
-           interpolateFrames: !1
-         },
-         drops: null,
-         harvestType: "rock",
-         solid: !0,
-         UH: (0, MZ.Jb)("Pink")
+         type: "Item",
+         textureInfo: "root_flounder",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1187. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9567` → after: `L6670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6670) · [Before (L9567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9567)

```diff
-       "Purple Portal": {
+       "Abyss Carp": {
```

#### 1188. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9569` → after: `L6672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6672) · [Before (L9569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9569)

```diff
-           translationKey: "item:purplePortal"
+           translationKey: "item:abyssCarp"
```

#### 1189. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9571-L9579` → after: `L6674-L6678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6674-L6678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6674-L6678) · [Before (L9571-L9579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9571-L9579)

```diff
-         textureInfo: {
-           animTextures: ["purple_portal0", "purple_portal1", "purple_portal2", "purple_portal3"],
-           animationInterval: 500,
-           interpolateFrames: !1
-         },
-         drops: null,
-         harvestType: "rock",
-         solid: !0,
-         UH: (0, MZ.Jb)("Purple")
+         type: "Item",
+         textureInfo: "abyss_carp",
+         weight: 1,
+         heldItemScale: 1.5,
+         stackable: !0
```

#### 1190. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9581` → after: `L6680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6680) · [Before (L9581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9581)

```diff
-       "Red Portal": {
+       "Boulder Bass": {
```

#### 1191. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9583-L9588` → after: `L6682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6682) · [Before (L9583-L9588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9583-L9588)

```diff
-           translationKey: "item:redPortal"
-         },
-         textureInfo: {
-           animTextures: ["red_portal0", "red_portal1", "red_portal2", "red_portal3"],
-           animationInterval: 500,
-           interpolateFrames: !1
+           translationKey: "item:boulderBass"
```

#### 1192. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9590-L9593` → after: `L6684-L6688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6684-L6688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6684-L6688) · [Before (L9590-L9593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9590-L9593)

```diff
-         drops: null,
-         harvestType: "rock",
-         solid: !0,
-         UH: (0, MZ.Jb)("Red")
+         type: "Item",
+         textureInfo: "boulder_bass",
+         weight: 1,
+         heldItemScale: 2,
+         stackable: !0
```

#### 1193. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9595` → after: `L6690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6690) · [Before (L9595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9595)

```diff
-       "White Portal": {
+       Barnaclejaw: {
```

#### 1194. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9597` → after: `L6692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6692) · [Before (L9597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9597)

```diff
-           translationKey: "item:whitePortal"
+           translationKey: "item:barnacleJaw"
```

#### 1195. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9599-L9607` → after: `L6694-L6698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6694-L6698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6694-L6698) · [Before (L9599-L9607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9599-L9607)

```diff
-         textureInfo: {
-           animTextures: ["white_portal0", "white_portal1", "white_portal2", "white_portal3"],
-           animationInterval: 500,
-           interpolateFrames: !1
-         },
-         drops: null,
-         harvestType: "rock",
-         solid: !0,
-         UH: (0, MZ.Jb)("White")
+         type: "Item",
+         textureInfo: "barnaclejaw",
+         weight: 1,
+         heldItemScale: 2,
+         stackable: !0
```

#### 1196. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9609` → after: `L6700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6700) · [Before (L9609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9609)

```diff
-       "Yellow Portal": {
+       "Crystalized Wheatfish": {
```

#### 1197. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9611-L9616` → after: `L6702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6702) · [Before (L9611-L9616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9611-L9616)

```diff
-           translationKey: "item:yellowPortal"
-         },
-         textureInfo: {
-           animTextures: ["yellow_portal0", "yellow_portal1", "yellow_portal2", "yellow_portal3"],
-           animationInterval: 500,
-           interpolateFrames: !1
+           translationKey: "item:crystalizedWheatfish"
```

#### 1198. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9618-L9621` → after: `L6704-L6708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6704-L6708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6704-L6708) · [Before (L9618-L9621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9618-L9621)

```diff
-         drops: null,
-         harvestType: "rock",
-         solid: !0,
-         UH: (0, MZ.Jb)("Yellow")
+         type: "Item",
+         textureInfo: "crystalized_wheatfish",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1199. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9623` → after: `L6710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6710) · [Before (L9623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9623)

```diff
-       "Leather Block": {
+       Darter: {
```

#### 1200. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9625` → after: `L6712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6712) · [Before (L9625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9625)

```diff
-           translationKey: "item:leatherBlock"
+           translationKey: "item:darter"
```

#### 1201. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9627-L9634` → after: `L6714-L6727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6714-L6727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6714-L6727) · [Before (L9627-L9634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9627-L9634)

```diff
-         ttb: 960,
-         textureInfo: ["leather_block_side", "leather_block_top"],
-         texturePerSide: [0, 0, 1, 1, 0, 0],
-         harvestType: "cuttable",
-         soundType: {
-           break: "cloth",
-           place: "cloth"
-         }
+         type: "Chargeable",
+         textureInfo: "darter",
+         weight: 1,
+         heldItemScale: .5,
+         stackable: !0,
+         description: {
+           translationKey: "item:darterDescription"
+         },
+         chargeStages: 1,
+         eatable: !0,
+         chargeSound: "eat1",
+         chargeTime: 750,
+         eatHealAmt: 10,
+         rootMetaDesc: "Darter|meta|charging1"
```

#### 1202. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9636-L9637` → after: `L6729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6729) · [Before (L9636-L9637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9636-L9637)

```diff
-       ...(0, MZ.yb)("Horse"),
-       "Tomato Plant": {
+       "Shadow Darter": {
```

#### 1203. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9639` → after: `L6731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6731) · [Before (L9639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9639)

```diff
-           translationKey: "item:tomato"
+           translationKey: "item:shadowDarter"
```

#### 1204. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9641-L9646` → after: `L6733-L6737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6733-L6737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6733-L6737) · [Before (L9641-L9646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9641-L9646)

```diff
-         ttb: 400,
-         textureInfo: "tomato_plant_stage0",
-         itemTexture: "tomato_plant_stage0",
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable"
+         type: "Item",
+         textureInfo: "darter_shadow",
+         weight: 1,
+         heldItemScale: .5,
+         stackable: !0
```

#### 1205. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9648` → after: `L6739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6739) · [Before (L9648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9648)

```diff
-       ...(0, MZ.Gb)("Tomato Plant", {
+       "Electric Eel": {
```

#### 1206. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9650` → after: `L6741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6741) · [Before (L9650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9650)

```diff
-           translationKey: "item:tomato"
+           translationKey: "item:electricEel"
```

#### 1207. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9652-L9662` → after: `L6743-L6749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6743-L6749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6743-L6749) · [Before (L9652-L9662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9652-L9662)

```diff
-         ttb: 400,
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable",
-         drops: null
-       }, ["tomato_plant_stage1"], {
-         1: {
-           itemTexture: "tomato_plant_stage1"
-         }
-       }),
-       "Tomato Plant|FreshlyGrown": {
+         type: "Item",
+         textureInfo: "electric_eel",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
+       },
+       "Grass Snapper": {
```

#### 1208. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9664` → after: `L6751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6751) · [Before (L9664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9664)

```diff
-           translationKey: "item:tomato"
+           translationKey: "item:grassSnapper"
```

#### 1209. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9666-L9672` → after: `L6753-L6757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6753-L6757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6753-L6757) · [Before (L9666-L9672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9666-L9672)

```diff
-         ttb: 400,
-         textureInfo: "tomato_plant_stage2",
-         itemTexture: "tomato_plant_stage2",
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable",
-         onMinedAura: 5
+         type: "Item",
+         textureInfo: "grass_snapper",
+         weight: 1,
+         heldItemScale: 1.5,
+         stackable: !0
```

#### 1210. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9674` → after: `L6759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6759) · [Before (L9674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9674)

```diff
-       "Tomato Plant|Top|FreshlyGrown": {
+       "Jungle Spinefish": {
```

#### 1211. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9676` → after: `L6761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6761) · [Before (L9676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9676)

```diff
-           translationKey: "item:tomato"
+           translationKey: "item:jungleSpinefish"
```

#### 1212. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9678-L9684` → after: `L6763-L6767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6763-L6767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6763-L6767) · [Before (L9678-L9684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9678-L9684)

```diff
-         ttb: 400,
-         textureInfo: "tomato_plant_stage2_top",
-         itemTexture: "tomato_plant_stage2_top",
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable",
-         onMinedAura: 5
+         type: "Item",
+         textureInfo: "jungle_spinefish",
+         weight: 1,
+         heldItemScale: 1.5,
+         stackable: !0
```

#### 1213. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9686` → after: `L6769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6769) · [Before (L9686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9686)

```diff
-       "Carrot Plant": {
+       "Mangler Catfish": {
```

#### 1214. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9688` → after: `L6771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6771) · [Before (L9688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9688)

```diff
-           translationKey: "item:carrotSeeds"
+           translationKey: "item:manglerCatfish"
```

#### 1215. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9690-L9699` → after: `L6773-L6777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6773-L6777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6773-L6777) · [Before (L9690-L9699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9690-L9699)

```diff
-         ttb: 400,
-         textureInfo: "carrot_plant_stage0",
-         itemTexture: "carrot_seeds",
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable",
-         drops: "Carrot Seeds",
-         description: {
-           translationKey: "item:carrotSeedsDescription"
-         }
+         type: "Item",
+         textureInfo: "mangler_catfish",
+         weight: 1,
+         heldItemScale: 1.5,
+         stackable: !0
```

#### 1216. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9701` → after: `L6779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6779) · [Before (L9701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9701)

```diff
-       ...(0, MZ.Gb)("Carrot Plant", {
+       "Mossback Arapaima": {
```

#### 1217. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9703` → after: `L6781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6781) · [Before (L9703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9703)

```diff
-           translationKey: "item:carrotSeeds"
+           translationKey: "item:mossbackArapaima"
```

#### 1218. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9705-L9715` → after: `L6783-L6789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6783-L6789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6783-L6789) · [Before (L9705-L9715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9705-L9715)

```diff
-         ttb: 400,
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable",
-         itemTexture: "carrot_seeds",
-         drops: "Carrot Seeds",
-         description: {
-           translationKey: "item:carrotSeedsDescription"
-         }
-       }, ["carrot_plant_stage1"]),
-       "Carrot Plant|FreshlyGrown": {
+         type: "Item",
+         textureInfo: "mossback_arapaima",
+         weight: 1,
+         heldItemScale: 1.5,
+         stackable: !0
+       },
+       "Sandbelly Piranha": {
```

#### 1219. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9717` → after: `L6791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6791) · [Before (L9717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9717)

```diff
-           translationKey: "item:carrotSeeds"
+           translationKey: "item:sandbellyPiranha"
```

#### 1220. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9719-L9724` → after: `L6793-L6797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6793-L6797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6793-L6797) · [Before (L9719-L9724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9719-L9724)

```diff
-         ttb: 400,
-         textureInfo: "carrot_plant_stage2",
-         itemTexture: "carrot_seeds",
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable",
+         type: "Chargeable",
+         textureInfo: "sandbelly_piranha",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0,
```

#### 1221. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9726` → after: `L6799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6799) · [Before (L9726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9726)

```diff
-           translationKey: "item:carrotSeedsDescription"
+           translationKey: "item:sandbellyPiranhaDescription"
```

#### 1222. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9728` → after: `L6801-L6806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6801-L6806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6801-L6806) · [Before (L9728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9728)

```diff
-         onMinedAura: 5
+         chargeStages: 1,
+         eatable: !0,
+         chargeSound: "eat1",
+         chargeTime: 750,
+         eatHealAmt: 10,
+         rootMetaDesc: "Sandbelly Piranha|meta|charging1"
```

#### 1223. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9730` → after: `L6808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6808) · [Before (L9730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9730)

```diff
-       "Potato Plant": {
+       "Shadeback Ray": {
```

#### 1224. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9732` → after: `L6810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6810) · [Before (L9732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9732)

```diff
-           translationKey: "item:potatoSeeds"
+           translationKey: "item:shadebackRay"
```

#### 1225. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9734-L9743` → after: `L6812-L6816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6812-L6816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6812-L6816) · [Before (L9734-L9743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9734-L9743)

```diff
-         ttb: 400,
-         textureInfo: "potato_plant_stage0",
-         itemTexture: "potato_seeds",
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable",
-         drops: "Potato Seeds",
-         description: {
-           translationKey: "item:potatoSeedsDescription"
-         }
+         type: "Item",
+         textureInfo: "shadeback_ray",
+         weight: 2,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1226. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9745` → after: `L6818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6818) · [Before (L9745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9745)

```diff
-       ...(0, MZ.Gb)("Potato Plant", {
+       "Mudbelly Tilapia": {
```

#### 1227. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9747` → after: `L6820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6820) · [Before (L9747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9747)

```diff
-           translationKey: "item:potatoSeeds"
+           translationKey: "item:mudbellyTilapia"
```

#### 1228. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9749-L9754` → after: `L6822-L6826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6822-L6826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6822-L6826) · [Before (L9749-L9754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9749-L9754)

```diff
-         ttb: 400,
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable",
-         itemTexture: "potato_seeds",
-         drops: "Potato Seeds",
+         type: "Chargeable",
+         textureInfo: "mudbelly_tilapia",
+         weight: 1.5,
+         heldItemScale: 1,
+         stackable: !0,
```

#### 1229. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9756-L9759` → after: `L6828-L6837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6828-L6837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6828-L6837) · [Before (L9756-L9759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9756-L9759)

```diff
-           translationKey: "item:potatoSeedsDescription"
-         }
-       }, ["potato_plant_stage1"]),
-       "Potato Plant|FreshlyGrown": {
+           translationKey: "item:mudbellyTilapiaDescription"
+         },
+         chargeStages: 1,
+         eatable: !0,
+         chargeSound: "eat1",
+         chargeTime: 750,
+         eatHealAmt: 30,
+         rootMetaDesc: "Mudbelly Tilapia|meta|charging1"
+       },
+       "Mireback Carp": {
```

#### 1230. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9761` → after: `L6839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6839) · [Before (L9761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9761)

```diff
-           translationKey: "item:potatoSeeds"
+           translationKey: "item:mirebackCarp"
```

#### 1231. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9763-L9772` → after: `L6841-L6845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6841-L6845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6841-L6845) · [Before (L9763-L9772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9763-L9772)

```diff
-         ttb: 400,
-         textureInfo: "potato_plant_stage2",
-         itemTexture: "potato_seeds",
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable",
-         onMinedAura: 5,
-         description: {
-           translationKey: "item:potatoSeedsDescription"
-         }
+         type: "Item",
+         textureInfo: "mireback_carp",
+         weight: 1,
+         heldItemScale: 1.5,
+         stackable: !0
```

#### 1232. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9774` → after: `L6847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6847) · [Before (L9774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9774)

```diff
-       "Strawberry Bush": {
+       "Rotslab Eel": {
```

#### 1233. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9776` → after: `L6849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6849) · [Before (L9776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9776)

```diff
-           translationKey: "item:strawberries"
+           translationKey: "item:rotslabEel"
```

#### 1234. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9778-L9783` → after: `L6851-L6855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6851-L6855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6851-L6855) · [Before (L9778-L9783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9778-L9783)

```diff
-         ttb: 400,
-         textureInfo: "strawberry_bush_stage0",
-         itemTexture: "strawberry_bush_stage0",
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable"
+         type: "Item",
+         textureInfo: "rotslab_eel",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1235. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9785` → after: `L6857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6857) · [Before (L9785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9785)

```diff
-       ...(0, MZ.Gb)("Strawberry Bush", {
+       "Aether Minnow": {
```

#### 1236. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9787` → after: `L6859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6859) · [Before (L9787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9787)

```diff
-           translationKey: "item:strawberries"
+           translationKey: "item:aetherMinnow"
```

#### 1237. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9789-L9796` → after: `L6861-L6869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6861-L6869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6861-L6869) · [Before (L9789-L9796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9789-L9796)

```diff
-         ttb: 400,
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable",
-         drops: null
-       }, ["strawberry_bush_stage1", "strawberry_bush_stage2"], {
-         1: {
-           itemTexture: "strawberry_bush_stage1"
+         type: "Item",
+         textureInfo: "aether_minnow",
+         weight: 1,
+         heldItemScale: .5,
+         stackable: !0
+       },
+       "Murkborne Ray": {
+         displayName: {
+           translationKey: "item:murkborneRay"
```

#### 1238. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9798-L9803` → after: `L6871-L6877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6871-L6877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6871-L6877) · [Before (L9798-L9803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9798-L9803)

```diff
-         2: {
-           itemTexture: "strawberry_bush_stage2",
-           onMinedAura: 5
-         }
-       }),
-       "Sugar Cane Plant": {
+         type: "Item",
+         textureInfo: "murkborne_ray",
+         weight: 1,
+         heldItemScale: 2,
+         stackable: !0
+       },
+       "Eldertide Leviathan": {
```

#### 1239. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9805` → after: `L6879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6879) · [Before (L9805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9805)

```diff
-           translationKey: "item:sugarCane"
+           translationKey: "item:eldertideLeviathan"
```

#### 1240. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9807-L9812` → after: `L6881-L6885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6881-L6885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6881-L6885) · [Before (L9807-L9812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9807-L9812)

```diff
-         ttb: 400,
-         textureInfo: "sugar_cane_plant_stage0",
-         itemTexture: "sugar_cane_plant_stage0",
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable"
+         type: "Item",
+         textureInfo: "eldertide_leviathan",
+         weight: 1,
+         heldItemScale: 3,
+         stackable: !0
```

#### 1241. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9814` → after: `L6887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6887) · [Before (L9814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9814)

```diff
-       ...(0, MZ.Gb)("Sugar Cane Plant", {
+       Oarfish: {
```

#### 1242. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9816` → after: `L6889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6889) · [Before (L9816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9816)

```diff
-           translationKey: "item:sugarCane"
+           translationKey: "item:oarfish"
```

#### 1243. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9818-L9828` → after: `L6891-L6897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6891-L6897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6891-L6897) · [Before (L9818-L9828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9818-L9828)

```diff
-         ttb: 400,
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable",
-         drops: null
-       }, ["sugar_cane_plant_stage1"], {
-         1: {
-           itemTexture: "sugar_cane_plant_stage1"
-         }
-       }),
-       "Sugar Cane Plant|FreshlyGrown": {
+         type: "Item",
+         textureInfo: "oarfish",
+         weight: 1,
+         heldItemScale: 2,
+         stackable: !0
+       },
+       "Alpha Moon Strongfish": {
```

#### 1244. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9830` → after: `L6899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6899) · [Before (L9830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9830)

```diff
-           translationKey: "item:sugarCane"
+           translationKey: "item:alphaMoonStrongfish"
```

#### 1245. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9832-L9838` → after: `L6901-L6905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6901-L6905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6901-L6905) · [Before (L9832-L9838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9832-L9838)

```diff
-         ttb: 400,
-         textureInfo: "sugar_cane_plant_stage2",
-         itemTexture: "sugar_cane_plant_stage2",
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable",
-         onMinedAura: 5
+         type: "Item",
+         textureInfo: "alpha_moon_strongfish",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1246. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9840` → after: `L6907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6907) · [Before (L9840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9840)

```diff
-       "Sugar Cane Plant|Top|FreshlyGrown": {
+       "Bamboo Catfish": {
```

#### 1247. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9842` → after: `L6909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6909) · [Before (L9842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9842)

```diff
-           translationKey: "item:sugarCane"
+           translationKey: "item:bambooCatfish"
```

#### 1248. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9844-L9850` → after: `L6911-L6915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6911-L6915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6911-L6915) · [Before (L9844-L9850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9844-L9850)

```diff
-         ttb: 400,
-         textureInfo: "sugar_cane_plant_stage2_top",
-         itemTexture: "sugar_cane_plant_stage2_top",
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable",
-         onMinedAura: 5
+         type: "Item",
+         textureInfo: "bamboo_catfish",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1249. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9852` → after: `L6917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6917) · [Before (L9852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9852)

```diff
-       "Lettuce Plant": {
+       "Blackwater Bream": {
```

#### 1250. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9854` → after: `L6919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6919) · [Before (L9854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9854)

```diff
-           translationKey: "item:lettuce"
+           translationKey: "item:blackwaterBream"
```

#### 1251. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9856-L9861` → after: `L6921-L6925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6921-L6925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6921-L6925) · [Before (L9856-L9861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9856-L9861)

```diff
-         ttb: 400,
-         textureInfo: "lettuce_plant_stage0",
-         itemTexture: "lettuce_plant_stage0",
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable"
+         type: "Item",
+         textureInfo: "blackwater_bream",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1252. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9863` → after: `L6927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6927) · [Before (L9863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9863)

```diff
-       ...(0, MZ.Gb)("Lettuce Plant", {
+       "Blackwater Leviathan": {
```

#### 1253. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9865` → after: `L6929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6929) · [Before (L9865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9865)

```diff
-           translationKey: "item:lettuce"
+           translationKey: "item:blackwaterLeviathan"
```

#### 1254. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9867-L9877` → after: `L6931-L6937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6931-L6937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6931-L6937) · [Before (L9867-L9877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9867-L9877)

```diff
-         ttb: 400,
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable",
-         drops: null
-       }, ["lettuce_plant_stage1"], {
-         1: {
-           itemTexture: "lettuce_plant_stage1"
-         }
-       }),
-       "Lettuce Plant|FreshlyGrown": {
+         type: "Item",
+         textureInfo: "blackwater_leviathan",
+         weight: 1,
+         heldItemScale: 5,
+         stackable: !0
+       },
+       "Boned Sturgeon": {
```

#### 1255. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9879` → after: `L6939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6939) · [Before (L9879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9879)

```diff
-           translationKey: "item:lettuce"
+           translationKey: "item:bonedSturgeon"
```

#### 1256. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9881-L9914` → after: `L6941-L6947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6941-L6947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6941-L6947) · [Before (L9881-L9914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9881-L9914)

```diff
-         ttb: 400,
-         textureInfo: "lettuce_plant_stage2",
-         itemTexture: "lettuce_plant_stage2",
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable",
-         onMinedAura: 5
-       },
-       "Coffee Plant": {
-         displayName: {
-           translationKey: "item:coffeeBean"
-         },
-         ttb: 400,
-         textureInfo: "coffee_plant_stage0",
-         itemTexture: "coffee_plant_stage0",
-         model: "CentreCross",
- ... (18 more removed lines; see GitHub link above)
+         type: "Item",
+         textureInfo: "boned_sturgeon",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
+       },
+       "Bull Shark": {
```

#### 1257. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9916` → after: `L6949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6949) · [Before (L9916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9916)

```diff
-           translationKey: "item:coffeeBean"
+           translationKey: "item:bullShark"
```

#### 1258. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9918-L9924` → after: `L6951-L6955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6951-L6955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6951-L6955) · [Before (L9918-L9924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9918-L9924)

```diff
-         ttb: 400,
-         textureInfo: "coffee_plant_stage2",
-         itemTexture: "coffee_plant_stage2",
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable",
-         onMinedAura: 5
+         type: "Item",
+         textureInfo: "bull_shark",
+         weight: 1,
+         heldItemScale: 2,
+         stackable: !0
```

#### 1259. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9926` → after: `L6957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6957) · [Before (L9926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9926)

```diff
-       "Cauliflower Plant": {
+       "Channel Sawfish": {
```

#### 1260. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9928` → after: `L6959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6959) · [Before (L9928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9928)

```diff
-           translationKey: "item:cauliflower"
+           translationKey: "item:channelSawfish"
```

#### 1261. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9930-L9935` → after: `L6961-L6965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6961-L6965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6961-L6965) · [Before (L9930-L9935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9930-L9935)

```diff
-         ttb: 400,
-         textureInfo: "cauliflower_plant_stage0",
-         itemTexture: "cauliflower_plant_stage0",
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable"
+         type: "Item",
+         textureInfo: "channel_sawfish",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1262. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9937` → after: `L6967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6967) · [Before (L9937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9937)

```diff
-       ...(0, MZ.Gb)("Cauliflower Plant", {
+       "Coastal Mullet": {
```

#### 1263. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9939` → after: `L6969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6969) · [Before (L9939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9939)

```diff
-           translationKey: "item:cauliflower"
+           translationKey: "item:coastalMullet"
```

#### 1264. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9941-L9951` → after: `L6971-L6977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6971-L6977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6971-L6977) · [Before (L9941-L9951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9941-L9951)

```diff
-         ttb: 400,
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable",
-         drops: null
-       }, ["cauliflower_plant_stage1"], {
-         1: {
-           itemTexture: "cauliflower_plant_stage1"
-         }
-       }),
-       "Cauliflower Plant|FreshlyGrown": {
+         type: "Item",
+         textureInfo: "coastal_mullet",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
+       },
+       Coelacanth: {
```

#### 1265. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9953` → after: `L6979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6979) · [Before (L9953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9953)

```diff
-           translationKey: "item:cauliflower"
+           translationKey: "item:coelacanth"
```

#### 1266. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9955-L9961` → after: `L6981-L6985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6981-L6985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6981-L6985) · [Before (L9955-L9961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9955-L9961)

```diff
-         ttb: 400,
-         textureInfo: "cauliflower_plant_stage2",
-         itemTexture: "cauliflower_plant_stage2",
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable",
-         onMinedAura: 5
+         type: "Item",
+         textureInfo: "coelacanth",
+         weight: 1,
+         heldItemScale: 4,
+         stackable: !0
```

#### 1267. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9963` → after: `L6987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6987) · [Before (L9963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9963)

```diff
-       "Parsnip Plant": {
+       "Driftwood Catfish": {
```

#### 1268. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9965` → after: `L6989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6989) · [Before (L9965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9965)

```diff
-           translationKey: "item:parsnip"
+           translationKey: "item:driftwoodCatfish"
```

#### 1269. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9967-L9972` → after: `L6991-L6995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6991-L6995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6991-L6995) · [Before (L9967-L9972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9967-L9972)

```diff
-         ttb: 400,
-         textureInfo: "parsnip_plant_stage0",
-         itemTexture: "parsnip_plant_stage0",
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable"
+         type: "Item",
+         textureInfo: "driftwood_catfish",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1270. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9974` → after: `L6997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6997) · [Before (L9974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9974)

```diff
-       ...(0, MZ.Gb)("Parsnip Plant", {
+       "Eagle Ray": {
```

#### 1271. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9976` → after: `L6999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L6999) · [Before (L9976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9976)

```diff
-           translationKey: "item:parsnip"
+           translationKey: "item:eagleRay"
```

#### 1272. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9978-L9988` → after: `L7001-L7007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7001-L7007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7001-L7007) · [Before (L9978-L9988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9978-L9988)

```diff
-         ttb: 400,
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable",
-         drops: null
-       }, ["parsnip_plant_stage1"], {
-         1: {
-           itemTexture: "parsnip_plant_stage1"
-         }
-       }),
-       "Parsnip Plant|FreshlyGrown": {
+         type: "Item",
+         textureInfo: "eagle_ray",
+         weight: 1,
+         heldItemScale: 1.5,
+         stackable: !0
+       },
+       "Giant Grouper": {
```

#### 1273. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9990` → after: `L7009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7009) · [Before (L9990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9990)

```diff
-           translationKey: "item:parsnip"
+           translationKey: "item:giantGrouper"
```

#### 1274. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9992-L9998` → after: `L7011-L7015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7011-L7015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7011-L7015) · [Before (L9992-L9998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L9992-L9998)

```diff
-         ttb: 400,
-         textureInfo: "parsnip_plant_stage2",
-         itemTexture: "parsnip_plant_stage2",
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable",
-         onMinedAura: 5
+         type: "Item",
+         textureInfo: "giant_grouper",
+         weight: 1,
+         heldItemScale: 1.25,
+         stackable: !0
```

#### 1275. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10000` → after: `L7017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7017) · [Before (L10000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10000)

```diff
-       "Blueberry Bush": {
+       "Giant Moray": {
```

#### 1276. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10002` → after: `L7019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7019) · [Before (L10002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10002)

```diff
-           translationKey: "item:blueberries"
+           translationKey: "item:giantMoray"
```

#### 1277. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10004-L10009` → after: `L7021-L7025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7021-L7025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7021-L7025) · [Before (L10004-L10009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10004-L10009)

```diff
-         ttb: 400,
-         textureInfo: "blueberry_bush_stage0",
-         itemTexture: "blueberry_bush_stage0",
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable"
+         type: "Item",
+         textureInfo: "giant_moray",
+         weight: 1,
+         heldItemScale: 1.25,
+         stackable: !0
```

#### 1278. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10011` → after: `L7027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7027) · [Before (L10011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10011)

```diff
-       ...(0, MZ.Gb)("Blueberry Bush", {
+       "Giant Stingray": {
```

#### 1279. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10013` → after: `L7029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7029) · [Before (L10013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10013)

```diff
-           translationKey: "item:blueberries"
+           translationKey: "item:giantStingray"
```

#### 1280. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10015-L10022` → after: `L7031-L7039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7031-L7039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7031-L7039) · [Before (L10015-L10022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10015-L10022)

```diff
-         ttb: 400,
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable",
-         drops: null
-       }, ["blueberry_bush_stage1", "blueberry_bush_stage2"], {
-         1: {
-           itemTexture: "blueberry_bush_stage1"
+         type: "Item",
+         textureInfo: "giant_stingray",
+         weight: 1,
+         heldItemScale: 2,
+         stackable: !0
+       },
+       "Golden Mahseer": {
+         description: {
+           translationKey: "item:goldenMahseerDescription"
```

#### 1281. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10031` → after: `L7042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7042) · [Before (L10031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10031)

```diff
-           translationKey: "item:redCabbage"
+           translationKey: "item:goldenMahseer"
```

#### 1282. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10033-L10038` → after: `L7044-L7048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7044-L7048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7044-L7048) · [Before (L10033-L10038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10033-L10038)

```diff
-         ttb: 400,
-         textureInfo: "red_cabbage_stage0",
-         itemTexture: "red_cabbage_stage0",
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable"
+         type: "Item",
+         textureInfo: "golden_mahseer",
+         weight: 1,
+         heldItemScale: 1.5,
+         stackable: !0
```

#### 1283. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10040` → after: `L7050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7050) · [Before (L10040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10040)

```diff
-       ...(0, MZ.Gb)("Red Cabbage Plant", {
+       "Greenfin Loach": {
```

#### 1284. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10042` → after: `L7052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7052) · [Before (L10042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10042)

```diff
-           translationKey: "item:redCabbage"
+           translationKey: "item:greenfinLoach"
```

#### 1285. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10044-L10054` → after: `L7054-L7060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7054-L7060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7054-L7060) · [Before (L10044-L10054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10044-L10054)

```diff
-         ttb: 400,
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable",
-         drops: null
-       }, ["red_cabbage_stage1"], {
-         1: {
-           itemTexture: "red_cabbage_stage1"
-         }
-       }),
-       "Red Cabbage Plant|FreshlyGrown": {
+         type: "Item",
+         textureInfo: "greenfin_loach",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
+       },
+       "Mangrove Herring": {
```

#### 1286. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10056` → after: `L7062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7062) · [Before (L10056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10056)

```diff
-           translationKey: "item:redCabbage"
+           translationKey: "item:mangroveHerring"
```

#### 1287. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10058-L10064` → after: `L7064-L7068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7064-L7068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7064-L7068) · [Before (L10058-L10064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10058-L10064)

```diff
-         ttb: 400,
-         textureInfo: "red_cabbage_stage2",
-         itemTexture: "red_cabbage_stage2",
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable",
-         onMinedAura: 5
+         type: "Item",
+         textureInfo: "mangrove_herring",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1288. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10066` → after: `L7070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7070) · [Before (L10066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10066)

```diff
-       "Beetroot Plant": {
+       "Moonlit Boomerang Fish": {
```

#### 1289. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10068` → after: `L7072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7072) · [Before (L10068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10068)

```diff
-           translationKey: "item:beetrootSeeds"
+           translationKey: "item:moonlitBoomerangFish"
```

#### 1290. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10070-L10079` → after: `L7074-L7078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7074-L7078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7074-L7078) · [Before (L10070-L10079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10070-L10079)

```diff
-         ttb: 400,
-         textureInfo: "beetroot_plant_stage0",
-         itemTexture: "beetroot_seeds",
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable",
-         drops: "Beetroot Seeds",
-         description: {
-           translationKey: "item:beetrootSeedsDescription"
-         }
+         type: "Item",
+         textureInfo: "moonlit_boomerang_fish",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1291. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10081` → after: `L7080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7080) · [Before (L10081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10081)

```diff
-       ...(0, MZ.Gb)("Beetroot Plant", {
+       "Moonstone Pupfish": {
```

#### 1292. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10083` → after: `L7082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7082) · [Before (L10083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10083)

```diff
-           translationKey: "item:beetrootSeeds"
+           translationKey: "item:moonstonePupfish"
```

#### 1293. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10085-L10090` → after: `L7084-L7088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7084-L7088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7084-L7088) · [Before (L10085-L10090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10085-L10090)

```diff
-         ttb: 400,
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable",
-         itemTexture: "beetroot_seeds",
-         drops: "Beetroot Seeds",
+         type: "Chargeable",
+         textureInfo: "moonstone_pupfish",
+         weight: 1,
+         heldItemScale: .75,
+         stackable: !0,
```

#### 1294. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10092-L10097` → after: `L7090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7090) · [Before (L10092-L10097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10092-L10097)

```diff
-           translationKey: "item:beetrootSeedsDescription"
-         }
-       }, ["beetroot_plant_stage1"]),
-       "Beetroot Plant|FreshlyGrown": {
-         displayName: {
-           translationKey: "item:beetrootSeeds"
+           translationKey: "item:moonstonePupfishDescription"
```

#### 1295. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10099-L10108` → after: `L7092-L7097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7092-L7097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7092-L7097) · [Before (L10099-L10108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10099-L10108)

```diff
-         ttb: 400,
-         textureInfo: "beetroot_plant_stage2",
-         itemTexture: "beetroot_seeds",
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable",
-         onMinedAura: 5,
-         description: {
-           translationKey: "item:beetrootSeedsDescription"
-         }
+         chargeStages: 1,
+         eatable: !0,
+         chargeSound: "eat1",
+         chargeTime: 750,
+         eatHealAmt: 10,
+         rootMetaDesc: "Moonstone Pupfish|meta|charging1"
```

#### 1296. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10110` → after: `L7099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7099) · [Before (L10110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10110)

```diff
-       "Autumn Aspen Leaves": {
+       "Mudline Perch": {
```

#### 1297. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10112` → after: `L7101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7101) · [Before (L10112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10112)

```diff
-           translationKey: "item:autumnAspenLeaves"
+           translationKey: "item:mudlinePerch"
```

#### 1298. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10114-L10122` → after: `L7103-L7107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7103-L7107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7103-L7107) · [Before (L10114-L10122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10114-L10122)

```diff
-         ttb: 350,
-         textureInfo: "leaves_aspen_autumn",
-         harvestType: "cuttable"
-       },
-       "Autumn Aspen Leaves|TreeCanopy": {
-         ttb: 350,
-         textureInfo: "leaves_aspen_autumn",
-         harvestType: "cuttable",
-         drops: "Autumn Aspen Leaves"
+         type: "Item",
+         textureInfo: "mudline_perch",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1299. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10124` → after: `L7109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7109) · [Before (L10124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10124)

```diff
-       "Autumn Fern": {
+       "Murk Stingray": {
```

#### 1300. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10126` → after: `L7111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7111) · [Before (L10126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10126)

```diff
-           translationKey: "item:autumnFern"
+           translationKey: "item:murkStingray"
```

#### 1301. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10128-L10137` → after: `L7113-L7121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7113-L7121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7113-L7121) · [Before (L10128-L10137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10128-L10137)

```diff
-         ttb: 1,
-         textureInfo: "autumn_fern",
-         model: "CentreCross",
-         heldItemScale: .5,
-         solid: !1,
-         drops: null,
-         harvestType: "cuttable",
-         specialToolDrop: {
-           tool: "Shears",
-           drops: "Autumn Fern"
+         type: "Item",
+         textureInfo: "murk_stingray",
+         weight: 1,
+         heldItemScale: 1.5,
+         stackable: !0
+       },
+       Needlefish: {
+         displayName: {
+           translationKey: "item:needlefish"
```

#### 1302. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10139` → after: `L7123-L7127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7123-L7127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7123-L7127) · [Before (L10139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10139)

```diff
-         canBePlacedOver: !0
+         type: "Item",
+         textureInfo: "needlefish",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1303. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10141` → after: `L7129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7129) · [Before (L10141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10141)

```diff
-       ...(0, MZ.Xb)("Iron Chest", {
+       "Nomai Moray": {
```

#### 1304. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10143` → after: `L7131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7131) · [Before (L10143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10143)

```diff
-           translationKey: "item:ironChest"
+           translationKey: "item:nomaiMoray"
```

#### 1305. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10145-L10158` → after: `L7133-L7139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7133-L7139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7133-L7139) · [Before (L10145-L10158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10145-L10158)

```diff
-         ttb: 7200,
-         textureInfo: ["iron_chest_front", "iron_chest_side", "iron_chest_top[rot[1", "iron_chest_top[rot[2", "iron_chest_top[rot[3", "iron_chest_top[rot[4", "iron_chest_back"],
-         harvestType: "rock",
-         rootMetaDesc: "Iron Chest|meta|rot1",
-         description: {
-           translationKey: "item:ironChestDescription"
-         }
-       }, [
-         [1, 1, 2, 2, 0, 6],
-         [0, 6, 3, 3, 1, 1],
-         [1, 1, 4, 4, 6, 0],
-         [6, 0, 5, 5, 1, 1]
-       ]),
-       Crate: {
+         type: "Item",
+         textureInfo: "nomai_moray",
+         weight: 1,
+         heldItemScale: 1.5,
+         stackable: !0
+       },
+       "Pearlescent Moonfish": {
```

#### 1306. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10160` → after: `L7141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7141) · [Before (L10160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10160)

```diff
-           translationKey: "item:crate"
+           translationKey: "item:pearlescentMoonfish"
```

#### 1307. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10162-L10164` → after: `L7143-L7147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7143-L7147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7143-L7147) · [Before (L10162-L10164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10162-L10164)

```diff
-         ttb: 600,
-         textureInfo: "crate",
-         harvestType: "wood"
+         type: "Item",
+         textureInfo: "pearlescent_moonfish",
+         weight: 1,
+         heldItemScale: .75,
+         stackable: !0
```

#### 1308. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10166` → after: `L7149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7149) · [Before (L10166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10166)

```diff
-       "Carrot Block": {
+       "Rainbow Guppy": {
```

#### 1309. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10168` → after: `L7151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7151) · [Before (L10168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10168)

```diff
-           translationKey: "item:carrotBlock"
+           translationKey: "item:rainbowGuppy"
```

#### 1310. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10170-L10173` → after: `L7153-L7157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7153-L7157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7153-L7157) · [Before (L10170-L10173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10170-L10173)

```diff
-         ttb: 600,
-         textureInfo: ["carrot_block_side", "carrot_block_top", "carrot_block_bottom"],
-         texturePerSide: [0, 0, 1, 2, 0, 0],
-         harvestType: "wood"
+         type: "Item",
+         textureInfo: "rainbow_guppy",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1311. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10175` → after: `L7159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7159) · [Before (L10175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10175)

```diff
-       "Carrot Seeds": {
+       "Red Snapper": {
```

#### 1312. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10177` → after: `L7161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7161) · [Before (L10177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10177)

```diff
-           translationKey: "item:carrotSeeds"
+           translationKey: "item:redSnapper"
```

#### 1313. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10179-L10187` → after: `L7163-L7167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7163-L7167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7163-L7167) · [Before (L10179-L10187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10179-L10187)

```diff
-         ttb: 400,
-         textureInfo: "carrot_plant_stage0",
-         itemTexture: "carrot_seeds",
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable",
-         description: {
-           translationKey: "item:carrotSeedsDescription"
-         }
+         type: "Item",
+         textureInfo: "red_snapper",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1314. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10189` → after: `L7169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7169) · [Before (L10189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10189)

```diff
-       "Potato Block": {
+       "Reedglass Minnow": {
```

#### 1315. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10191` → after: `L7171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7171) · [Before (L10191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10191)

```diff
-           translationKey: "item:potatoBlock"
+           translationKey: "item:reedglassMinnow"
```

#### 1316. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10193-L10195` → after: `L7173-L7177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7173-L7177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7173-L7177) · [Before (L10193-L10195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10193-L10195)

```diff
-         ttb: 600,
-         textureInfo: "potato_block",
-         harvestType: "wood"
+         type: "Item",
+         textureInfo: "reedglass_minnow",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1317. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10197` → after: `L7179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7179) · [Before (L10197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10197)

```diff
-       "Potato Seeds": {
+       "Reef Sardine": {
```

#### 1318. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10199` → after: `L7181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7181) · [Before (L10199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10199)

```diff
-           translationKey: "item:potatoSeeds"
+           translationKey: "item:reefSardine"
```

#### 1319. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10201-L10209` → after: `L7183-L7187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7183-L7187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7183-L7187) · [Before (L10201-L10209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10201-L10209)

```diff
-         ttb: 400,
-         textureInfo: "potato_plant_stage0",
-         itemTexture: "potato_seeds",
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable",
-         description: {
-           translationKey: "item:potatoSeedsDescription"
-         }
+         type: "Item",
+         textureInfo: "reef_sardine",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1320. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10211` → after: `L7189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7189) · [Before (L10211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10211)

```diff
-       "Beetroot Block": {
+       "Root Perch": {
```

#### 1321. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10213` → after: `L7191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7191) · [Before (L10213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10213)

```diff
-           translationKey: "item:beetrootBlock"
+           translationKey: "item:rootPerch"
```

#### 1322. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10215-L10218` → after: `L7193-L7197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7193-L7197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7193-L7197) · [Before (L10215-L10218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10215-L10218)

```diff
-         ttb: 600,
-         textureInfo: ["beetroot_block_side", "beetroot_block_top", "beetroot_block_bottom"],
-         texturePerSide: [0, 0, 1, 2, 0, 0],
-         harvestType: "wood"
+         type: "Item",
+         textureInfo: "root_perch",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1323. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10220` → after: `L7199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7199) · [Before (L10220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10220)

```diff
-       "Beetroot Seeds": {
+       "Rust Scad": {
```

#### 1324. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10222` → after: `L7201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7201) · [Before (L10222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10222)

```diff
-           translationKey: "item:beetrootSeeds"
+           translationKey: "item:rustScad"
```

#### 1325. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10224-L10232` → after: `L7203-L7207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7203-L7207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7203-L7207) · [Before (L10224-L10232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10224-L10232)

```diff
-         ttb: 400,
-         textureInfo: "beetroot_plant_stage0",
-         itemTexture: "beetroot_seeds",
-         model: "CentreCross",
-         solid: !1,
-         harvestType: "cuttable",
-         description: {
-           translationKey: "item:beetrootSeedsDescription"
-         }
+         type: "Item",
+         textureInfo: "rust_scad",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1326. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10234-L10645` → after: `L7209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7209) · [Before (L10234-L10645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10234-L10645)

```diff
-       ...(0, MZ.I)("White Banner", {
-         displayName: {
-           translationKey: "item:whiteBanner"
-         },
-         ttb: 240,
-         itemTexture: "banner_white",
-         model: "rotatable",
-         harvestType: "cuttable",
-         rootMetaDesc: "White Banner|meta|rot1|bot",
-         particlesIgnoreBlack: !0,
-         modelScale: 8,
-         customModelInfo: {
-           yOffset: -.5
-         },
-         solid: !1,
-         blockModel: "White Banner",
- ... (396 more removed lines; see GitHub link above)
+       Seahorse: {
```

#### 1327. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10647` → after: `L7211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7211) · [Before (L10647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10647)

```diff
-           translationKey: "item:luckyBlock"
+           translationKey: "item:seahorse"
```

#### 1328. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10649-L10651` → after: `L7213-L7217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7213-L7217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7213-L7217) · [Before (L10649-L10651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10649-L10651)

```diff
-         ttb: 1200,
-         textureInfo: "yellow_lucky_block",
-         harvestType: "rock"
+         type: "Item",
+         textureInfo: "seahorse",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1329. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10653` → after: `L7219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7219) · [Before (L10653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10653)

```diff
-       "Ultra Lucky Block": {
+       Snakehead: {
```

#### 1330. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10655` → after: `L7221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7221) · [Before (L10655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10655)

```diff
-           translationKey: "item:ultraLuckyBlock"
+           translationKey: "item:snakehead"
```

#### 1331. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10657-L10659` → after: `L7223-L7227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7223-L7227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7223-L7227) · [Before (L10657-L10659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10657-L10659)

```diff
-         ttb: 1200,
-         textureInfo: "light_blue_lucky_block",
-         harvestType: "rock"
+         type: "Item",
+         textureInfo: "snakehead",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1332. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10661` → after: `L7229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7229) · [Before (L10661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10661)

```diff
-       ...(0, MZ.Tb)("Gold Trophy", {
+       "Spined Stickleback": {
```

#### 1333. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10663` → after: `L7231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7231) · [Before (L10663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10663)

```diff
-           translationKey: "item:goldTrophy"
+           translationKey: "item:spinedStickleback"
```

#### 1334. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10665-L10672` → after: `L7233-L7241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7233-L7241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7233-L7241) · [Before (L10665-L10672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10665-L10672)

```diff
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "rotatable",
-         itemTexture: "gold_trophy",
-         rootMetaDesc: "Gold Trophy|meta|rot1",
-         modelScale: 8,
-         customModelInfo: {
-           yOffset: -.5
+         type: "Item",
+         textureInfo: "spined_stickleback",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
+       },
+       "Stone Grouper": {
+         displayName: {
+           translationKey: "item:stoneGrouper"
```

#### 1335. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10674-L10755` → after: `L7243-L7247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7243-L7247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7243-L7247) · [Before (L10674-L10755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10674-L10755)

```diff
-         blockModel: "Gold Trophy"
-       }),
-       ...(0, MZ.ac)("Magenta"),
-       ...(0, MZ.ac)("Light Gray"),
-       ...(0, MZ.ac)("Red"),
-       "INTERNAL_MESH_Gold Trophy": {
-         ttb: 2e3,
-         harvestType: "rock",
-         blockModel: "Gold Trophy",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 1
-       },
-       ...(0, MZ.yb)("Frost Wraith"),
-       ...(0, MZ.yb)("Draugr Reaver"),
-       ...(0, MZ.ac)("White"),
- ... (66 more removed lines; see GitHub link above)
+         type: "Item",
+         textureInfo: "stone_grouper",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1336. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10757-L10768` → after: `L7249-L7257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7249-L7257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7249-L7257) · [Before (L10757-L10768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10757-L10768)

```diff
-       "Bebek Bebek Bebek Statue": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         itemTexture: "bebek_bebek_bebek",
-         blockModel: "bebek_bebek_bebek",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 3,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Sumpback Carp": {
+         displayName: {
+           translationKey: "item:sumpbackCarp"
+         },
+         type: "Item",
+         textureInfo: "sumpback_carp",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1337. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10770-L10781` → after: `L7259-L7267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7259-L7267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7259-L7267) · [Before (L10770-L10781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10770-L10781)

```diff
-       "Bobino Musculino Statue": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         itemTexture: "bobino_musculino",
-         blockModel: "bobino_musculino",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 3,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Sunset Minnow": {
+         displayName: {
+           translationKey: "item:sunsetMinnow"
+         },
+         type: "Item",
+         textureInfo: "sunset_minnow",
+         weight: 1,
+         heldItemScale: .5,
+         stackable: !0
```

#### 1338. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10783-L10794` → after: `L7269-L7277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7269-L7277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7269-L7277) · [Before (L10783-L10794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10783-L10794)

```diff
-       "Bobzilla Statue": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         itemTexture: "bobzilla",
-         blockModel: "bobzilla",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 3,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       Tarpon: {
+         displayName: {
+           translationKey: "item:tarpon"
+         },
+         type: "Item",
+         textureInfo: "tarpon",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1339. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10796-L10807` → after: `L7279-L7287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7279-L7287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7279-L7287) · [Before (L10796-L10807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10796-L10807)

```diff
-       "Brra Brra Pachim Statue": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         itemTexture: "brra_brra_pachim",
-         blockModel: "brra_brra_pachim",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 2.5,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Threadfin Bream": {
+         displayName: {
+           translationKey: "item:threadfinBream"
+         },
+         type: "Item",
+         textureInfo: "threadfin_bream",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1340. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10809-L10820` → after: `L7289-L7297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7289-L7297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7289-L7297) · [Before (L10809-L10820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10809-L10820)

```diff
-       "Capitano Explovissimo Statue": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         itemTexture: "capitano_explovissimo",
-         blockModel: "capitano_explovissimo",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 3,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Tri-Pointed Needlefish": {
+         displayName: {
+           translationKey: "item:triPointedNeedlefish"
+         },
+         type: "Item",
+         textureInfo: "tri_pointed_needlefish",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1341. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10822-L10833` → after: `L7299-L7307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7299-L7307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7299-L7307) · [Before (L10822-L10833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10822-L10833)

```diff
-       "Cappuccino Ninjino Statue": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         itemTexture: "cappuccino_ninjino",
-         blockModel: "cappuccino_ninjino",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 3,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Game Dev Fish": {
+         displayName: {
+           translationKey: "item:gameDevFish"
+         },
+         type: "Item",
+         textureInfo: "ellie_fish",
+         weight: 1,
+         heldItemScale: 1.75,
+         stackable: !0
```

#### 1342. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10835-L10846` → after: `L7309-L7317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7309-L7317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7309-L7317) · [Before (L10835-L10846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10835-L10846)

```diff
-       "Chimpanzano Bananano Statue": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         itemTexture: "chimpanzano_bananano",
-         blockModel: "chimpanzano_bananano",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 3,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Armoured Searobin": {
+         displayName: {
+           translationKey: "item:armouredSearobin"
+         },
+         type: "Item",
+         textureInfo: "armoured_searobin",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1343. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10848-L10859` → after: `L7319-L7327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7319-L7327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7319-L7327) · [Before (L10848-L10859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10848-L10859)

```diff
-       "Il Wizardini Del Porko Statue": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         itemTexture: "il_wizardini_del_porko",
-         blockModel: "il_wizardini_del_porko",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 3,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Ash Lionfish": {
+         displayName: {
+           translationKey: "item:ashLionfish"
+         },
+         type: "Item",
+         textureInfo: "ash_lionfish",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1344. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10861-L10872` → after: `L7329-L7337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7329-L7337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7329-L7337) · [Before (L10861-L10872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10861-L10872)

```diff
-       "Lucchia Blocchi Statue": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         itemTexture: "lucchia_blocchi",
-         blockModel: "lucchia_blocchi",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 3,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Barefrost Toothfish": {
+         displayName: {
+           translationKey: "item:barefrostToothfish"
+         },
+         type: "Item",
+         textureInfo: "barefrost_toothfish",
+         weight: 1,
+         heldItemScale: 1.25,
+         stackable: !0
```

#### 1345. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10874-L10885` → after: `L7339-L7347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7339-L7347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7339-L7347) · [Before (L10874-L10885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10874-L10885)

```diff
-       "Monsieur Bedwar Statue": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         itemTexture: "monsieur_bedwar",
-         blockModel: "monsieur_bedwar",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 3,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Blackfin Icefish": {
+         displayName: {
+           translationKey: "item:blackfinIcefish"
+         },
+         type: "Item",
+         textureInfo: "blackfin_icefish",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1346. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10887-L10898` → after: `L7349-L7357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7349-L7357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7349-L7357) · [Before (L10887-L10898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10887-L10898)

```diff
-       "Twirlina Cappucina Statue": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         itemTexture: "twirlina_cappucina",
-         blockModel: "twirlina_cappucina",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 3,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Basalt Pipefish": {
+         displayName: {
+           translationKey: "item:basaltPipefish"
+         },
+         type: "Item",
+         textureInfo: "basalt_pipefish",
+         weight: 1,
+         heldItemScale: .5,
+         stackable: !0
```

#### 1347. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10900-L10920` → after: `L7359-L7367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7359-L7367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7359-L7367) · [Before (L10900-L10920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10900-L10920)

```diff
-       "Weapon Lucky Block": {
-         displayName: {
-           translationKey: "item:weaponLuckyBlock"
-         },
-         ttb: 1200,
-         textureInfo: ["red_lucky_block", "weapon_lucky_block"],
-         texturePerSide: [1, 1, 0, 0, 0, 0],
-         harvestType: "rock"
-       },
-       "Boiling Pot": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         itemTexture: "boiling_pot",
-         blockModel: "boiling_pot",
-         blockModelItem: !0,
- ... (5 more removed lines; see GitHub link above)
+       "Brimstone Spikefish": {
+         displayName: {
+           translationKey: "item:brimstoneSpikefish"
+         },
+         type: "Item",
+         textureInfo: "brimstone_spikefish",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1348. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10922-L10933` → after: `L7369-L7377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7369-L7377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7369-L7377) · [Before (L10922-L10933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10922-L10933)

```diff
-       "Chopping Board": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         itemTexture: "chopping_board",
-         blockModel: "chopping_board",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 8,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Cinder Leviathan": {
+         displayName: {
+           translationKey: "item:cinderLeviathan"
+         },
+         type: "Item",
+         textureInfo: "cinder_leviathan",
+         weight: 1,
+         heldItemScale: 3,
+         stackable: !0
```

#### 1349. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10935-L10946` → after: `L7379-L7387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7379-L7387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7379-L7387) · [Before (L10935-L10946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10935-L10946)

```diff
-       "Frying Pan": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         itemTexture: "frying_pan",
-         blockModel: "frying_pan",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 8,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Crowned Flame Angelfish": {
+         displayName: {
+           translationKey: "item:crownedFlameAngelfish"
+         },
+         type: "Item",
+         textureInfo: "crowned_flame_angelfish",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1350. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10948-L10959` → after: `L7389-L7397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7389-L7397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7389-L7397) · [Before (L10948-L10959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10948-L10959)

```diff
-       "Hob Boiling": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         itemTexture: "hob_boiling",
-         blockModel: "hob_boiling",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 8,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Deepwater Lanternfish": {
+         displayName: {
+           translationKey: "item:deepwaterLanternfish"
+         },
+         type: "Item",
+         textureInfo: "deepwater_lanternfish",
+         weight: 1,
+         heldItemScale: .5,
+         stackable: !0
```

#### 1351. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10961-L10972` → after: `L7399-L7407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7399-L7407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7399-L7407) · [Before (L10961-L10972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10961-L10972)

```diff
-       "Hob Frying": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         itemTexture: "hob_frying",
-         blockModel: "hob_frying",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 8,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Driftice Capelin": {
+         displayName: {
+           translationKey: "item:drifticeCapelin"
+         },
+         type: "Item",
+         textureInfo: "driftice_capelin",
+         weight: 1,
+         heldItemScale: .5,
+         stackable: !0
```

#### 1352. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10974-L10985` → after: `L7409-L7417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7409-L7417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7409-L7417) · [Before (L10974-L10985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10974-L10985)

```diff
-       "Kitchen Worktop": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         itemTexture: "kitchen_worktop",
-         blockModel: "kitchen_worktop",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 8,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Ember Chub": {
+         displayName: {
+           translationKey: "item:emberChub"
+         },
+         type: "Item",
+         textureInfo: "ember_chub",
+         weight: 1,
+         heldItemScale: .5,
+         stackable: !0
```

#### 1353. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10987-L10998` → after: `L7419-L7427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7419-L7427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7419-L7427) · [Before (L10987-L10998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L10987-L10998)

```diff
-       "Slicing Board": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         itemTexture: "slicing_board",
-         blockModel: "slicing_board",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 8,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Embermark Wrasse": {
+         displayName: {
+           translationKey: "item:embermarkWrasse"
+         },
+         type: "Item",
+         textureInfo: "embermark_wrasse",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1354. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11000` → after: `L7429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7429) · [Before (L11000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11000)

```diff
-       ...(0, MZ.Tb)("Wood Trophy", {
+       "Eviota Vader": {
```

#### 1355. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11002` → after: `L7431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7431) · [Before (L11002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11002)

```diff
-           translationKey: "item:woodTrophy"
+           translationKey: "item:eviotaVader"
```

#### 1356. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11004-L11011` → after: `L7433-L7441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7433-L7441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7433-L7441) · [Before (L11004-L11011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11004-L11011)

```diff
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "rotatable",
-         itemTexture: "wood_trophy",
-         rootMetaDesc: "Wood Trophy|meta|rot1",
-         modelScale: 8,
-         customModelInfo: {
-           yOffset: -.5
+         type: "Item",
+         textureInfo: "eviota_vader",
+         weight: 1,
+         heldItemScale: .5,
+         stackable: !0
+       },
+       "Frost Herring": {
+         displayName: {
+           translationKey: "item:frostHerring"
```

#### 1357. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11013-L11126` → after: `L7443-L7447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7443-L7447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7443-L7447) · [Before (L11013-L11126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11013-L11126)

```diff
-         blockModel: "Wood Trophy"
-       }),
-       "INTERNAL_MESH_Wood Trophy": {
-         ttb: 2e3,
-         harvestType: "wood",
-         blockModel: "Wood Trophy",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 1
-       },
-       ...(0, MZ.Tb)("Stone Trophy", {
-         displayName: {
-           translationKey: "item:stoneTrophy"
-         },
-         ttb: 2e3,
-         harvestType: "rock",
- ... (98 more removed lines; see GitHub link above)
+         type: "Item",
+         textureInfo: "frost_herring",
+         weight: 1,
+         heldItemScale: .5,
+         stackable: !0
```

#### 1358. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11128-L11138` → after: `L7449-L7457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7449-L7457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7449-L7457) · [Before (L11128-L11138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11128-L11138)

```diff
-       "Blue Wave": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         blockModel: "wave_blue",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 1,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Frost Wolf Eel": {
+         displayName: {
+           translationKey: "item:frostWolfEel"
+         },
+         type: "Item",
+         textureInfo: "frost_wolf_eel",
+         weight: 1,
+         heldItemScale: 1.25,
+         stackable: !0
```

#### 1359. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11140-L11150` → after: `L7459-L7467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7459-L7467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7459-L7467) · [Before (L11140-L11150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11140-L11150)

```diff
-       "Brown Wave": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         blockModel: "wave_brown",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 1,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Frostpaint Notie": {
+         displayName: {
+           translationKey: "item:frostpaintNotie"
+         },
+         type: "Item",
+         textureInfo: "frostpaint_notie",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1360. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11152-L11162` → after: `L7469-L7477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7469-L7477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7469-L7477) · [Before (L11152-L11162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11152-L11162)

```diff
-       "Cyan Wave": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         blockModel: "wave_cyan",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 1,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Frozen Grenadier": {
+         displayName: {
+           translationKey: "item:frozenGrenadier"
+         },
+         type: "Item",
+         textureInfo: "frozen_grenadier",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1361. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11164-L11174` → after: `L7479-L7487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7479-L7487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7479-L7487) · [Before (L11164-L11174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11164-L11174)

```diff
-       "Green Wave": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         blockModel: "wave_green",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 1,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Giant Trevally": {
+         displayName: {
+           translationKey: "item:giantTrevally"
+         },
+         type: "Item",
+         textureInfo: "giant_trevally",
+         weight: 1,
+         heldItemScale: 1.25,
+         stackable: !0
```

#### 1362. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11176-L11186` → after: `L7489-L7497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7489-L7497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7489-L7497) · [Before (L11176-L11186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11176-L11186)

```diff
-       "Grey Wave": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         blockModel: "wave_grey",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 1,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Glacial Lanternfish": {
+         displayName: {
+           translationKey: "item:glacialLanternfish"
+         },
+         type: "Item",
+         textureInfo: "glacial_lanternfish",
+         weight: 1,
+         heldItemScale: .5,
+         stackable: !0
```

#### 1363. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11188-L11198` → after: `L7499-L7507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7499-L7507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7499-L7507) · [Before (L11188-L11198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11188-L11198)

```diff
-       "Light Blue Wave": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         blockModel: "wave_light_blue",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 1,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Glacial Silverfish": {
+         displayName: {
+           translationKey: "item:glacialSilverfish"
+         },
+         type: "Item",
+         textureInfo: "glacial_silverfish",
+         weight: 1,
+         heldItemScale: .5,
+         stackable: !0
```

#### 1364. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11200-L11210` → after: `L7509-L7517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7509-L7517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7509-L7517) · [Before (L11200-L11210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11200-L11210)

```diff
-       "Light Grey Wave": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         blockModel: "wave_light_grey",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 1,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Heatwarp Flounder": {
+         displayName: {
+           translationKey: "item:heatwarpFlounder"
+         },
+         type: "Item",
+         textureInfo: "heatwarp_flounder",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1365. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11212-L11222` → after: `L7519-L7527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7519-L7527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7519-L7527) · [Before (L11212-L11222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11212-L11222)

```diff
-       "Lime Wave": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         blockModel: "wave_lime",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 1,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       Hatchetfish: {
+         displayName: {
+           translationKey: "item:hatchetfish"
+         },
+         type: "Item",
+         textureInfo: "hatchetfish",
+         weight: 1,
+         heldItemScale: .5,
+         stackable: !0
```

#### 1366. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11224-L11234` → after: `L7529-L7537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7529-L7537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7529-L7537) · [Before (L11224-L11234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11224-L11234)

```diff
-       "Magenta Wave": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         blockModel: "wave_magenta",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 1,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Ice Spined Notothenia": {
+         displayName: {
+           translationKey: "item:iceSpinedNotothenia"
+         },
+         type: "Item",
+         textureInfo: "ice_spined_notothenia",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1367. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11236-L11246` → after: `L7539-L7547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7539-L7547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7539-L7547) · [Before (L11236-L11246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11236-L11246)

```diff
-       "Orange Wave": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         blockModel: "wave_orange",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 1,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Iceshelf Skate": {
+         displayName: {
+           translationKey: "item:iceshelfSkate"
+         },
+         type: "Item",
+         textureInfo: "iceshelf_skate",
+         weight: 1,
+         heldItemScale: 1.25,
+         stackable: !0
```

#### 1368. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11248-L11258` → after: `L7549-L7557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7549-L7557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7549-L7557) · [Before (L11248-L11258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11248-L11258)

```diff
-       "Pink Wave": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         blockModel: "wave_pink",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 1,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Icy Sculpin": {
+         displayName: {
+           translationKey: "item:icySculpin"
+         },
+         type: "Item",
+         textureInfo: "icy_sculpin",
+         weight: 1,
+         heldItemScale: .5,
+         stackable: !0
```

#### 1369. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11260-L11270` → after: `L7559-L7567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7559-L7567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7559-L7567) · [Before (L11260-L11270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11260-L11270)

```diff
-       "Purple Wave": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         blockModel: "wave_purple",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 1,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Lavaflow Trout": {
+         displayName: {
+           translationKey: "item:lavaflowTrout"
+         },
+         type: "Item",
+         textureInfo: "lavaflow_trout",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1370. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11272-L11282` → after: `L7569-L7577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7569-L7577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7569-L7577) · [Before (L11272-L11282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11272-L11282)

```diff
-       "Red Wave": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         blockModel: "wave_red",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 1,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Lavawake Slopefish": {
+         displayName: {
+           translationKey: "item:lavawakeSlopefish"
+         },
+         type: "Item",
+         textureInfo: "lavawake_slopefish",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1371. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11284-L11294` → after: `L7579-L7587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7579-L7587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7579-L7587) · [Before (L11284-L11294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11284-L11294)

```diff
-       "White Wave": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         blockModel: "wave_white",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 1,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Magma Sardinella": {
+         displayName: {
+           translationKey: "item:magmaSardinella"
+         },
+         type: "Item",
+         textureInfo: "magma_sardinella",
+         weight: 1,
+         heldItemScale: .5,
+         stackable: !0
```

#### 1372. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11296-L11306` → after: `L7589-L7597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7589-L7597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7589-L7597) · [Before (L11296-L11306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11296-L11306)

```diff
-       "Yellow Wave": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         blockModel: "wave_yellow",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 1,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Magma Trout": {
+         displayName: {
+           translationKey: "item:magmaTrout"
+         },
+         type: "Item",
+         textureInfo: "magma_trout",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1373. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11308` → after: `L7599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7599) · [Before (L11308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11308)

```diff
-       ...(0, MZ.Tb)("White Directional Arrow", {
+       "Marbled Moray Cod": {
```

#### 1374. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11310-L11313` → after: `L7601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7601) · [Before (L11310-L11313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11310-L11313)

```diff
-           translationKey: "item:directionalArrow",
-           params: {
-             colour: "$t(colour:white)"
-           }
+           translationKey: "item:marbledMorayCod"
```

#### 1375. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11315-L11327` → after: `L7603-L7609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7603-L7609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7603-L7609) · [Before (L11315-L11327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11315-L11327)

```diff
-         ttb: 400,
-         itemTexture: "white_directional_arrow",
-         model: "rotatable",
-         harvestType: "cuttable",
-         rootMetaDesc: "White Directional Arrow|meta|rot1",
-         solid: !1,
-         blockModel: "White Directional Arrow",
-         modelScale: 8,
-         customModelInfo: {
-           yOffset: -.5
-         }
-       }),
-       ...(0, MZ.Tb)("Orange Directional Arrow", {
+         type: "Item",
+         textureInfo: "marbled_moray_cod",
+         weight: 1,
+         heldItemScale: 1.25,
+         stackable: !0
+       },
+       "Molten Lotella Cod": {
```

#### 1376. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11329-L11332` → after: `L7611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7611) · [Before (L11329-L11332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11329-L11332)

```diff
-           translationKey: "item:directionalArrow",
-           params: {
-             colour: "$t(colour:orange)"
-           }
+           translationKey: "item:moltenLotellaCod"
```

#### 1377. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11334-L11346` → after: `L7613-L7619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7613-L7619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7613-L7619) · [Before (L11334-L11346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11334-L11346)

```diff
-         ttb: 400,
-         itemTexture: "orange_directional_arrow",
-         model: "rotatable",
-         harvestType: "cuttable",
-         rootMetaDesc: "Orange Directional Arrow|meta|rot1",
-         solid: !1,
-         blockModel: "Orange Directional Arrow",
-         modelScale: 8,
-         customModelInfo: {
-           yOffset: -.5
-         }
-       }),
-       ...(0, MZ.Tb)("Magenta Directional Arrow", {
+         type: "Item",
+         textureInfo: "molten_lotella_cod",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
+       },
+       "Northern Wolffish": {
```

#### 1378. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11348-L11351` → after: `L7621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7621) · [Before (L11348-L11351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11348-L11351)

```diff
-           translationKey: "item:directionalArrow",
-           params: {
-             colour: "$t(colour:magenta)"
-           }
+           translationKey: "item:northernWolffish"
```

#### 1379. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11353-L11365` → after: `L7623-L7629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7623-L7629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7623-L7629) · [Before (L11353-L11365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11353-L11365)

```diff
-         ttb: 400,
-         itemTexture: "magenta_directional_arrow",
-         model: "rotatable",
-         harvestType: "cuttable",
-         rootMetaDesc: "Magenta Directional Arrow|meta|rot1",
-         solid: !1,
-         blockModel: "Magenta Directional Arrow",
-         modelScale: 8,
-         customModelInfo: {
-           yOffset: -.5
-         }
-       }),
-       ...(0, MZ.Tb)("Light Blue Directional Arrow", {
+         type: "Item",
+         textureInfo: "northern_wolffish",
+         weight: 1,
+         heldItemScale: 1.25,
+         stackable: !0
+       },
+       "Paleice Rockcod": {
```

#### 1380. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11367-L11370` → after: `L7631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7631) · [Before (L11367-L11370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11367-L11370)

```diff
-           translationKey: "item:directionalArrow",
-           params: {
-             colour: "$t(colour:light_blue)"
-           }
+           translationKey: "item:paleiceRockcod"
```

#### 1381. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11372-L11384` → after: `L7633-L7639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7633-L7639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7633-L7639) · [Before (L11372-L11384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11372-L11384)

```diff
-         ttb: 400,
-         itemTexture: "light_blue_directional_arrow",
-         model: "rotatable",
-         harvestType: "cuttable",
-         rootMetaDesc: "Light Blue Directional Arrow|meta|rot1",
-         solid: !1,
-         blockModel: "Light Blue Directional Arrow",
-         modelScale: 8,
-         customModelInfo: {
-           yOffset: -.5
-         }
-       }),
-       ...(0, MZ.Tb)("Yellow Directional Arrow", {
+         type: "Item",
+         textureInfo: "paleice_rockcod",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
+       },
+       "Permafrost Halibut": {
```

#### 1382. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11386-L11389` → after: `L7641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7641) · [Before (L11386-L11389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11386-L11389)

```diff
-           translationKey: "item:directionalArrow",
-           params: {
-             colour: "$t(colour:yellow)"
-           }
+           translationKey: "item:permafrostHalibut"
```

#### 1383. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11391-L11403` → after: `L7643-L7649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7643-L7649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7643-L7649) · [Before (L11391-L11403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11391-L11403)

```diff
-         ttb: 400,
-         itemTexture: "yellow_directional_arrow",
-         model: "rotatable",
-         harvestType: "cuttable",
-         rootMetaDesc: "Yellow Directional Arrow|meta|rot1",
-         solid: !1,
-         blockModel: "Yellow Directional Arrow",
-         modelScale: 8,
-         customModelInfo: {
-           yOffset: -.5
-         }
-       }),
-       ...(0, MZ.Tb)("Lime Directional Arrow", {
+         type: "Item",
+         textureInfo: "permafrost_halibut",
+         weight: 1,
+         heldItemScale: 1.25,
+         stackable: !0
+       },
+       Pithead: {
```

#### 1384. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11405-L11408` → after: `L7651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7651) · [Before (L11405-L11408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11405-L11408)

```diff
-           translationKey: "item:directionalArrow",
-           params: {
-             colour: "$t(colour:lime)"
-           }
+           translationKey: "item:pithead"
```

#### 1385. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11410-L11422` → after: `L7653-L7659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7653-L7659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7653-L7659) · [Before (L11410-L11422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11410-L11422)

```diff
-         ttb: 400,
-         itemTexture: "lime_directional_arrow",
-         model: "rotatable",
-         harvestType: "cuttable",
-         rootMetaDesc: "Lime Directional Arrow|meta|rot1",
-         solid: !1,
-         blockModel: "Lime Directional Arrow",
-         modelScale: 8,
-         customModelInfo: {
-           yOffset: -.5
-         }
-       }),
-       ...(0, MZ.Tb)("Pink Directional Arrow", {
+         type: "Item",
+         textureInfo: "pithead",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
+       },
+       "Polarflash Electron": {
```

#### 1386. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11424-L11427` → after: `L7661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7661) · [Before (L11424-L11427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11424-L11427)

```diff
-           translationKey: "item:directionalArrow",
-           params: {
-             colour: "$t(colour:pink)"
-           }
+           translationKey: "item:polarflashElectron"
```

#### 1387. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11429-L11441` → after: `L7663-L7669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7663-L7669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7663-L7669) · [Before (L11429-L11441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11429-L11441)

```diff
-         ttb: 400,
-         itemTexture: "pink_directional_arrow",
-         model: "rotatable",
-         harvestType: "cuttable",
-         rootMetaDesc: "Pink Directional Arrow|meta|rot1",
-         solid: !1,
-         blockModel: "Pink Directional Arrow",
-         modelScale: 8,
-         customModelInfo: {
-           yOffset: -.5
-         }
-       }),
-       ...(0, MZ.Tb)("Grey Directional Arrow", {
+         type: "Item",
+         textureInfo: "polarflash_electron",
+         weight: 1,
+         heldItemScale: .5,
+         stackable: !0
+       },
+       "Pyroclast Eel": {
```

#### 1388. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11443-L11446` → after: `L7671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7671) · [Before (L11443-L11446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11443-L11446)

```diff
-           translationKey: "item:directionalArrow",
-           params: {
-             colour: "$t(colour:gray)"
-           }
+           translationKey: "item:pyroclastEel"
```

#### 1389. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11448-L11460` → after: `L7673-L7679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7673-L7679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7673-L7679) · [Before (L11448-L11460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11448-L11460)

```diff
-         ttb: 400,
-         itemTexture: "grey_directional_arrow",
-         model: "rotatable",
-         harvestType: "cuttable",
-         rootMetaDesc: "Grey Directional Arrow|meta|rot1",
-         solid: !1,
-         blockModel: "Grey Directional Arrow",
-         modelScale: 8,
-         customModelInfo: {
-           yOffset: -.5
-         }
-       }),
-       ...(0, MZ.Tb)("Light Grey Directional Arrow", {
+         type: "Item",
+         textureInfo: "pyroclast_eel",
+         weight: 1,
+         heldItemScale: 1.25,
+         stackable: !0
+       },
+       "Pyroscale Grouper": {
```

#### 1390. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11462-L11465` → after: `L7681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7681) · [Before (L11462-L11465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11462-L11465)

```diff
-           translationKey: "item:directionalArrow",
-           params: {
-             colour: "$t(colour:light_gray)"
-           }
+           translationKey: "item:pyroscaleGrouper"
```

#### 1391. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11467-L11479` → after: `L7683-L7689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7683-L7689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7683-L7689) · [Before (L11467-L11479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11467-L11479)

```diff
-         ttb: 400,
-         itemTexture: "light_grey_directional_arrow",
-         model: "rotatable",
-         harvestType: "cuttable",
-         rootMetaDesc: "Light Grey Directional Arrow|meta|rot1",
-         solid: !1,
-         blockModel: "Light Grey Directional Arrow",
-         modelScale: 8,
-         customModelInfo: {
-           yOffset: -.5
-         }
-       }),
-       ...(0, MZ.Tb)("Cyan Directional Arrow", {
+         type: "Item",
+         textureInfo: "pyroscale_grouper",
+         weight: 1,
+         heldItemScale: 1.25,
+         stackable: !0
+       },
+       "Red Pyreside": {
```

#### 1392. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11481-L11484` → after: `L7691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7691) · [Before (L11481-L11484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11481-L11484)

```diff
-           translationKey: "item:directionalArrow",
-           params: {
-             colour: "$t(colour:cyan)"
-           }
+           translationKey: "item:redPyreside"
```

#### 1393. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11486-L11498` → after: `L7693-L7699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7693-L7699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7693-L7699) · [Before (L11486-L11498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11486-L11498)

```diff
-         ttb: 400,
-         itemTexture: "cyan_directional_arrow",
-         model: "rotatable",
-         harvestType: "cuttable",
-         rootMetaDesc: "Cyan Directional Arrow|meta|rot1",
-         solid: !1,
-         blockModel: "Cyan Directional Arrow",
-         modelScale: 8,
-         customModelInfo: {
-           yOffset: -.5
-         }
-       }),
-       ...(0, MZ.Tb)("Purple Directional Arrow", {
+         type: "Item",
+         textureInfo: "red_pyreside",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
+       },
+       "Rimesnouted Lancetfish": {
```

#### 1394. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11500-L11503` → after: `L7701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7701) · [Before (L11500-L11503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11500-L11503)

```diff
-           translationKey: "item:directionalArrow",
-           params: {
-             colour: "$t(colour:purple)"
-           }
+           translationKey: "item:rimesnoutedLancetfish"
```

#### 1395. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11505-L11517` → after: `L7703-L7709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7703-L7709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7703-L7709) · [Before (L11505-L11517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11505-L11517)

```diff
-         ttb: 400,
-         itemTexture: "purple_directional_arrow",
-         model: "rotatable",
-         harvestType: "cuttable",
-         rootMetaDesc: "Purple Directional Arrow|meta|rot1",
-         solid: !1,
-         blockModel: "Purple Directional Arrow",
-         modelScale: 8,
-         customModelInfo: {
-           yOffset: -.5
-         }
-       }),
-       ...(0, MZ.Tb)("Blue Directional Arrow", {
+         type: "Item",
+         textureInfo: "rimesnouted_lancetfish",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
+       },
+       "Scorched Sunfish": {
```

#### 1396. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11519-L11522` → after: `L7711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7711) · [Before (L11519-L11522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11519-L11522)

```diff
-           translationKey: "item:directionalArrow",
-           params: {
-             colour: "$t(colour:blue)"
-           }
+           translationKey: "item:scorchedSunfish"
```

#### 1397. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11524-L11536` → after: `L7713-L7719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7713-L7719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7713-L7719) · [Before (L11524-L11536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11524-L11536)

```diff
-         ttb: 400,
-         itemTexture: "blue_directional_arrow",
-         model: "rotatable",
-         harvestType: "cuttable",
-         rootMetaDesc: "Blue Directional Arrow|meta|rot1",
-         solid: !1,
-         blockModel: "Blue Directional Arrow",
-         modelScale: 8,
-         customModelInfo: {
-           yOffset: -.5
-         }
-       }),
-       ...(0, MZ.Tb)("Brown Directional Arrow", {
+         type: "Item",
+         textureInfo: "scorched_sunfish",
+         weight: 1,
+         heldItemScale: 1.25,
+         stackable: !0
+       },
+       "Scored Dace": {
```

#### 1398. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11538-L11541` → after: `L7721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7721) · [Before (L11538-L11541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11538-L11541)

```diff
-           translationKey: "item:directionalArrow",
-           params: {
-             colour: "$t(colour:brown)"
-           }
+           translationKey: "item:scoredDace"
```

#### 1399. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11543-L11555` → after: `L7723-L7729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7723-L7729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7723-L7729) · [Before (L11543-L11555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11543-L11555)

```diff
-         ttb: 400,
-         itemTexture: "brown_directional_arrow",
-         model: "rotatable",
-         harvestType: "cuttable",
-         rootMetaDesc: "Brown Directional Arrow|meta|rot1",
-         solid: !1,
-         blockModel: "Brown Directional Arrow",
-         modelScale: 8,
-         customModelInfo: {
-           yOffset: -.5
-         }
-       }),
-       ...(0, MZ.Tb)("Green Directional Arrow", {
+         type: "Item",
+         textureInfo: "scored_dace",
+         weight: 1,
+         heldItemScale: .5,
+         stackable: !0
+       },
+       "Silver Dragonfish": {
```

#### 1400. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11557-L11560` → after: `L7731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7731) · [Before (L11557-L11560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11557-L11560)

```diff
-           translationKey: "item:directionalArrow",
-           params: {
-             colour: "$t(colour:green)"
-           }
+           translationKey: "item:silverDragonfish"
```

#### 1401. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11562-L11574` → after: `L7733-L7739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7733-L7739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7733-L7739) · [Before (L11562-L11574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11562-L11574)

```diff
-         ttb: 400,
-         itemTexture: "green_directional_arrow",
-         model: "rotatable",
-         harvestType: "cuttable",
-         rootMetaDesc: "Green Directional Arrow|meta|rot1",
-         solid: !1,
-         blockModel: "Green Directional Arrow",
-         modelScale: 8,
-         customModelInfo: {
-           yOffset: -.5
-         }
-       }),
-       ...(0, MZ.Tb)("Red Directional Arrow", {
+         type: "Item",
+         textureInfo: "silver_dragonfish",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
+       },
+       "Snow Haddock": {
```

#### 1402. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11576-L11579` → after: `L7741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7741) · [Before (L11576-L11579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11576-L11579)

```diff
-           translationKey: "item:directionalArrow",
-           params: {
-             colour: "$t(colour:red)"
-           }
+           translationKey: "item:snowHaddock"
```

#### 1403. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11581-L11593` → after: `L7743-L7749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7743-L7749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7743-L7749) · [Before (L11581-L11593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11581-L11593)

```diff
-         ttb: 400,
-         itemTexture: "red_directional_arrow",
-         model: "rotatable",
-         harvestType: "cuttable",
-         rootMetaDesc: "Red Directional Arrow|meta|rot1",
-         solid: !1,
-         blockModel: "Red Directional Arrow",
-         modelScale: 8,
-         customModelInfo: {
-           yOffset: -.5
-         }
-       }),
-       ...(0, MZ.Tb)("Black Directional Arrow", {
+         type: "Item",
+         textureInfo: "snow_haddock",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
+       },
+       "Volcanic Catfish": {
```

#### 1404. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11595-L11598` → after: `L7751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7751) · [Before (L11595-L11598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11595-L11598)

```diff
-           translationKey: "item:directionalArrow",
-           params: {
-             colour: "$t(colour:black)"
-           }
+           translationKey: "item:volcanicCatfish"
```

#### 1405. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11600-L11660` → after: `L7753-L7757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7753-L7757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7753-L7757) · [Before (L11600-L11660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11600-L11660)

```diff
-         ttb: 400,
-         itemTexture: "black_directional_arrow",
-         model: "rotatable",
-         harvestType: "cuttable",
-         rootMetaDesc: "Black Directional Arrow|meta|rot1",
-         solid: !1,
-         blockModel: "Black Directional Arrow",
-         modelScale: 8,
-         customModelInfo: {
-           yOffset: -.5
-         }
-       }),
-       Bin: {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
- ... (45 more removed lines; see GitHub link above)
+         type: "Item",
+         textureInfo: "volcanic_catfish",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1406. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11662-L11673` → after: `L7759-L7767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7759-L7767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7759-L7767) · [Before (L11662-L11673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11662-L11673)

```diff
-       "John Beef Statue": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         itemTexture: "john_beef",
-         blockModel: "john_beef",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 3,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Volcanic Semperi": {
+         displayName: {
+           translationKey: "item:volcanicSemperi"
+         },
+         type: "Item",
+         textureInfo: "volcanic_semperi",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1407. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11675-L11686` → after: `L7769-L7783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7769-L7783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7769-L7783) · [Before (L11675-L11686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11675-L11686)

```diff
-       "67 Statue": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         itemTexture: "67",
-         blockModel: "67",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 3,
-         customModelInfo: {
-           yOffset: -.5
-         }
+       "Rusty Rod": {
+         description: {
+           translationKey: "item:rustyRodDescription"
+         },
+         displayName: {
+           translationKey: "item:rustyRod"
+         },
+         type: "Item",
+         fishingRodInfo: {
+           biteDelayMs: [7e3, 9e3]
+         },
+         textureInfo: "rusty_rod",
+         weight: 1,
+         heldItemScale: 1.25,
+         stackable: !1
```

#### 1408. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11688-L11699` → after: `L7785-L7799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7785-L7799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7785-L7799) · [Before (L11688-L11699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11688-L11699)

```diff
-       "Coloured Wheel": {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         itemTexture: "wheel",
-         blockModel: "wheel",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 4,
-         customModelInfo: {
-           yOffset: 0
-         }
+       "Lucky Rod": {
+         description: {
+           translationKey: "item:luckyRodDescription"
+         },
+         displayName: {
+           translationKey: "item:luckyRod"
+         },
+         type: "Item",
+         fishingRodInfo: {
+           biteDelayMs: [2e3, 4e3]
+         },
+         textureInfo: "lucky_rod",
+         weight: 1,
+         heldItemScale: 1.25,
+         stackable: !1
```

#### 1409. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11701-L11910` → after: `L7801-L7804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7801-L7804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7801-L7804) · [Before (L11701-L11910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11701-L11910)

```diff
-       UFO: {
-         ttb: 2e3,
-         harvestType: "rock",
-         model: "CustomModel",
-         blockModel: "ufo",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 1
-       },
-       ...(0, MZ.Ab)("Torch", {
-         ttb: 300,
-         harvestType: "cuttable",
-         itemTexture: "torch",
-         solid: !1,
-         model: "CustomModel",
-         modelScale: 8,
- ... (194 more removed lines; see GitHub link above)
+       "Sturdy Rod": {
+         description: {
+           translationKey: "item:sturdyRodDescription"
+         },
```

#### 1410. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11912` → after: `L7806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7806) · [Before (L11912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11912)

```diff
-           translationKey: "item:overgrownGrassBlock"
+           translationKey: "item:sturdyRod"
```

#### 1411. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11914-L11920` → after: `L7808-L7815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7808-L7815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7808-L7815) · [Before (L11914-L11920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11914-L11920)

```diff
-         ttb: 720,
-         textureInfo: "grass_top",
-         harvestType: "granule",
-         soundType: {
-           break: "grass",
-           place: "grass"
-         }
+         type: "Item",
+         fishingRodInfo: {
+           biteDelayMs: [5e3, 7e3]
+         },
+         textureInfo: "sturdy_rod",
+         weight: 1,
+         heldItemScale: 1.25,
+         stackable: !1
```

#### 1412. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11922` → after: `L7817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7817) · [Before (L11922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11922)

```diff
-       "Overgrown Pine Grass Block": {
+       "Jungle Rod": {
```

#### 1413. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11924` → after: `L7819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7819) · [Before (L11924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11924)

```diff
-           translationKey: "item:overgrownPineGrassBlock"
+           translationKey: "item:jungleRod"
```

#### 1414. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11926-L11932` → after: `L7821-L7828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7821-L7828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7821-L7828) · [Before (L11926-L11932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11926-L11932)

```diff
-         ttb: 720,
-         textureInfo: "pine_grass_block",
-         harvestType: "granule",
-         soundType: {
-           break: "grass",
-           place: "grass"
-         }
+         type: "Item",
+         fishingRodInfo: {
+           biteDelayMs: [2e3, 4e3]
+         },
+         textureInfo: "jungle_rod",
+         weight: 1,
+         heldItemScale: 1.25,
+         stackable: !1
```

#### 1415. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11934` → after: `L7830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7830) · [Before (L11934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11934)

```diff
-       "Overgrown Jungle Grass Block": {
+       "Draugr Rod": {
```

#### 1416. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11936` → after: `L7832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7832) · [Before (L11936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11936)

```diff
-           translationKey: "item:overgrownJungleGrassBlock"
+           translationKey: "item:draugrRod"
```

#### 1417. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11938-L11944` → after: `L7834-L7841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7834-L7841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7834-L7841) · [Before (L11938-L11944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11938-L11944)

```diff
-         ttb: 720,
-         textureInfo: "jungle_grass_block",
-         harvestType: "granule",
-         soundType: {
-           break: "grass",
-           place: "grass"
-         }
+         type: "Item",
+         fishingRodInfo: {
+           biteDelayMs: [2e3, 4e3]
+         },
+         textureInfo: "draugr_rod",
+         weight: 1,
+         heldItemScale: 1.25,
+         stackable: !1
```

#### 1418. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11946-L11951` → after: `L7843-L7849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7843-L7849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7843-L7849) · [Before (L11946-L11951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11946-L11951)

```diff
-       "Smoke Block": {
-         displayName: "Smoke Block",
-         ttb: 100,
-         textureInfo: {
-           animTextures: ["smoke0", "smoke1", "smoke2", "smoke3"],
-           animationInterval: 400
+       "Cursed Rod": {
+         displayName: {
+           translationKey: "item:cursedRod"
+         },
+         type: "Item",
+         fishingRodInfo: {
+           biteDelayMs: [2e3, 4e3]
```

#### 1419. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11953-L11956` → after: `L7851-L7854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7851-L7854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7851-L7854) · [Before (L11953-L11956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11953-L11956)

```diff
-         transTex: !0,
-         solid: !1,
-         drops: null,
-         harvestType: "cuttable"
+         textureInfo: "cursed_rod",
+         weight: 1,
+         heldItemScale: 1.25,
+         stackable: !1
```

#### 1420. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11958` → after: `L7856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7856) · [Before (L11958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11958)

```diff
-       ...(0, MZ.Db)("Pipe", "pipe", {
+       "Tangle Resistant Rod": {
```

#### 1421. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11960` → after: `L7858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7858) · [Before (L11960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11960)

```diff
-           translationKey: "item:pipe"
+           translationKey: "item:tangleResistantRod"
```

#### 1422. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11963` → after: `L7871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7871) · [Before (L11963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11963)

```diff
-           translationKey: "item:pipeDescription"
+           translationKey: "item:speedRodDescription"
```

#### 1423. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11979` → after: `L7874-L7939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7874-L7939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7874-L7939) · [Before (L11979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11979)

```diff
-           translationKey: "item:autoCrafter"
+           translationKey: "item:speedRod"
+         },
+         type: "Item",
+         fishingRodInfo: {
+           biteDelayMs: [2e3, 4e3]
+         },
+         textureInfo: "speed_rod",
+         weight: 1,
+         heldItemScale: 1.25,
+         stackable: !1
+       },
+       "Carbon Rod": {
+         displayName: {
+           translationKey: "item:carbonRod"
+         },
+         type: "Item",
+ ... (50 more added lines; see GitHub link above)
```

#### 1424. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11982` → after: `L7999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR7999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L7999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L7999) · [Before (L11982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11982)

```diff
-           translationKey: "item:autoCrafterDescription"
+           translationKey: "item:acornDescription"
```

#### 1425. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11984-L11989` → after: `L8001-L8006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8001-L8006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8001-L8006) · [Before (L11984-L11989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11984-L11989)

```diff
-         ttb: 3600,
-         textureInfo: ["autocrafter_side", "crafting_table_top", "autocrafter_bottom"],
-         texturePerSide: [0, 0, 1, 2, 0, 0],
-         harvestType: "rock",
-         particlesIgnoreBlack: !0,
-         altActionable: !0
+         chargeStages: 1,
+         eatable: !0,
+         chargeSound: "eat1",
+         chargeTime: 500,
+         eatHealAmt: 3,
+         rootMetaDesc: "Acorn|meta|charging1"
```

#### 1426. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11991-L11992` → after: `L8008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8008) · [Before (L11991-L11992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11991-L11992)

```diff
-       ...(0, MZ.Pb)(),
-       ...(0, MZ.Db)("Extractor Pipe", "extractor_pipe", {
+       "Acorn Jelly": {
```

#### 1427. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11994` → after: `L8010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8010) · [Before (L11994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11994)

```diff
-           translationKey: "item:extractorPipe"
+           translationKey: "item:acornJelly"
```

#### 1428. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11997` → after: `L8018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8018) · [Before (L11997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11997)

```diff
-           translationKey: "item:extractorPipeDescription"
+           translationKey: "item:acornJellyDescription"
```

#### 1429. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11999-L12010` → after: `L8020-L8026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8020-L8026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8020-L8026) · [Before (L11999-L12010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L11999-L12010)

```diff
-         ttb: 600,
-         itemTexture: "extractor_pipe",
-         model: "CustomModel",
-         harvestType: "rock",
-         solid: !1,
-         modelScale: 8,
-         heldItemScale: 6,
-         blockModelItem: !0,
-         particlesIgnoreBlack: !0,
-         rootMetaDesc: "Extractor Pipe|meta|conn|none"
-       }),
-       "Splitter Pipe": {
+         chargeStages: 1,
+         eatable: !0,
+         chargeSound: "eat1",
+         chargeTime: 750,
+         rootMetaDesc: "Acorn Jelly|meta|charging1"
+       },
+       "Cow's Milk": {
```

#### 1430. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12012` → after: `L8028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8028) · [Before (L12012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12012)

```diff
-           translationKey: "item:splitterPipe"
+           translationKey: "item:cowsMilk"
```

#### 1431. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12015` → after: `L8036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8036) · [Before (L12015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12015)

```diff
-           translationKey: "item:splitterPipeDescription"
+           translationKey: "item:cowsMilkDescription"
```

#### 1432. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12017-L12026` → after: `L8038-L8043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8038-L8043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8038-L8043) · [Before (L12017-L12026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12017-L12026)

```diff
-         ttb: 600,
-         itemTexture: "splitter_pipe",
-         model: "CustomModel",
-         blockModel: "splitter_pipe",
-         blockModelItem: !0,
-         harvestType: "rock",
-         solid: !1,
-         modelScale: 8,
-         heldItemScale: 6,
-         particlesIgnoreBlack: !0
+         chargeStages: 1,
+         eatable: !0,
+         chargeSound: "drink",
+         chargeTime: 500,
+         eatHealAmt: 3,
+         rootMetaDesc: "Cow's Milk|meta|charging1"
```

#### 1433. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12028-L12029` → after: `L8045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8045) · [Before (L12028-L12029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12028-L12029)

```diff
-       ...(0, MZ.bc)(),
-       ...(0, MZ.Db)("Wire", "wire", {
+       Cheese: {
```

#### 1434. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12031` → after: `L8047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8047) · [Before (L12031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12031)

```diff
-           translationKey: "item:wire"
+           translationKey: "item:cheese"
```

#### 1435. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12034` → after: `L8055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8055) · [Before (L12034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12034)

```diff
-           translationKey: "item:wireDescription"
+           translationKey: "item:cheeseDescription"
```

#### 1436. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12036-L12047` → after: `L8057-L8063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8057-L8063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8057-L8063) · [Before (L12036-L12047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12036-L12047)

```diff
-         ttb: 400,
-         itemTexture: "wire",
-         model: "CustomModel",
-         harvestType: "rock",
-         solid: !1,
-         modelScale: 8,
-         heldItemScale: 6,
-         blockModelItem: !0,
-         particlesIgnoreBlack: !0,
-         rootMetaDesc: "Wire|meta|conn|none"
-       }),
-       ...(0, MZ.ib)("Filter Pipe", "filter_pipe", "pz", {
+         chargeStages: 1,
+         eatable: !0,
+         chargeSound: "eat1",
+         chargeTime: 750,
+         rootMetaDesc: "Cheese|meta|charging1"
+       },
+       "Caught Fish": {
```

#### 1437. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12049` → after: `L8065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8065) · [Before (L12049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12049)

```diff
-           translationKey: "item:filterPipe"
+           translationKey: "item:caughtFish"
```

#### 1438. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12052` → after: `L8073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8073) · [Before (L12052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12052)

```diff
-           translationKey: "item:filterPipeDescription"
+           translationKey: "item:caughtFishDescription"
```

#### 1439. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12054-L12066` → after: `L8075-L8082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8075-L8082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8075-L8082) · [Before (L12054-L12066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12054-L12066)

```diff
-         ttb: 600,
-         itemTexture: "filter_pipe",
-         model: "CustomModel",
-         harvestType: "rock",
-         solid: !1,
-         modelScale: 8,
-         heldItemScale: 6,
-         blockModelItem: !0,
-         particlesIgnoreBlack: !0,
-         altActionable: !0,
-         rootMetaDesc: "Filter Pipe|meta|input|none"
-       }),
-       ...(0, MZ.vb)("Merger Pipe", "merger_pipe", "pz", {
+         chargeStages: 1,
+         eatable: !0,
+         chargeSound: "eat1",
+         chargeTime: 500,
+         eatHealAmt: 3,
+         rootMetaDesc: "Caught Fish|meta|charging1"
+       },
+       "Fish Fillet": {
```

#### 1440. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12068` → after: `L8084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8084) · [Before (L12068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12068)

```diff
-           translationKey: "item:mergerPipe"
+           translationKey: "item:fishFillet"
```

#### 1441. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12071` → after: `L8092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8092) · [Before (L12071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12071)

```diff
-           translationKey: "item:mergerPipeDescription"
+           translationKey: "item:fishFilletDescription"
```

#### 1442. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12073-L12085` → after: `L8094-L8100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8094-L8100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8094-L8100) · [Before (L12073-L12085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12073-L12085)

```diff
-         ttb: 600,
-         itemTexture: "merger_pipe",
-         model: "CustomModel",
-         harvestType: "rock",
-         solid: !1,
-         modelScale: 8,
-         heldItemScale: 6,
-         blockModelItem: !0,
-         particlesIgnoreBlack: !0,
-         altActionable: !0,
-         rootMetaDesc: "Merger Pipe|meta|output|none"
-       }),
-       "Auto Harvester": {
+         chargeStages: 1,
+         eatable: !0,
+         chargeSound: "eat1",
+         chargeTime: 750,
+         rootMetaDesc: "Fish Fillet|meta|charging1"
+       },
+       "Meaty Bone": {
```

#### 1443. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12087` → after: `L8102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8102) · [Before (L12087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12087)

```diff
-           translationKey: "item:autoHarvester"
+           translationKey: "item:meatyBone"
```

#### 1444. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12090` → after: `L8110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8110) · [Before (L12090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12090)

```diff
-           translationKey: "item:autoHarvesterDescription"
+           translationKey: "item:meatyBoneDescription"
```

#### 1445. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12092-L12097` → after: `L8112-L8117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8112-L8117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8112-L8117) · [Before (L12092-L12097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12092-L12097)

```diff
-         ttb: 3600,
-         textureInfo: ["harvester_side0", "harvester_side1", "harvester_top", "harvester_bottom"],
-         texturePerSide: [0, 1, 2, 3, 0, 1],
-         harvestType: "rock",
-         particlesIgnoreBlack: !0,
-         altActionable: !0
+         chargeStages: 1,
+         eatable: !0,
+         chargeSound: "eat1",
+         chargeTime: 500,
+         eatHealAmt: 3,
+         rootMetaDesc: "Meaty Bone|meta|charging1"
```

#### 1446. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12099-L12100` → after: `L8119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8119) · [Before (L12099-L12100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12099-L12100)

```diff
-       ...(0, MZ.yb)("Stalker"),
-       "Lunite Ore": {
+       "Blinding Pebble": {
```

#### 1447. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12102` → after: `L8121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8121) · [Before (L12102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12102)

```diff
-           translationKey: "item:luniteOre"
+           translationKey: "item:blindingPebble"
```

#### 1448. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12104-L12111` → after: `L8123-L8129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8123-L8129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8123-L8129) · [Before (L12104-L12111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12104-L12111)

```diff
-         ttb: 5e3,
-         textureInfo: "lunite_ore",
-         harvestType: "rock",
-         harvestLevel: 3,
-         drops: "Lunite",
-         specialToolDrop: {
-           tool: "Moonstone Pickaxe",
-           drops: "Lunite Ore"
+         type: "Item",
+         textureInfo: "blinding_pebble",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0,
+         description: {
+           translationKey: "item:blindingPebbleDescription"
```

#### 1449. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12113-L12114` → after: `L8131-L8135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8131-L8135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8131-L8135) · [Before (L12113-L12114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12113-L12114)

```diff
-         specialToolBonusDrops: {
-           "Golem Pickaxe": WZ.j
+         secondaryDamage: 15
+       },
+       "Sheep's Milk": {
+         displayName: {
+           translationKey: "item:sheepsMilk"
```

#### 1450. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12117` → after: `L8143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8143) · [Before (L12117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12117)

```diff
-           translationKey: "item:luniteOreDescription"
+           translationKey: "item:sheepsMilkDescription"
```

#### 1451. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12119-L12120` → after: `L8145-L8150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8145-L8150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8145-L8150) · [Before (L12119-L12120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12119-L12120)

```diff
-         onMinedAura: 40,
-         UH: [10, 3, 12]
+         chargeStages: 1,
+         eatable: !0,
+         chargeSound: "drink",
+         chargeTime: 500,
+         eatHealAmt: 3,
+         rootMetaDesc: "Sheep's Milk|meta|charging1"
```

#### 1452. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12122` → after: `L8152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8152) · [Before (L12122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12122)

```diff
-       "Block of Lunite": {
+       "Yoghurt Pot": {
```

#### 1453. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12124` → after: `L8154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8154) · [Before (L12124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12124)

```diff
-           translationKey: "item:blockOfLunite"
+           translationKey: "item:yoghurtPot"
```

#### 1454. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12127` → after: `L8162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8162) · [Before (L12127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12127)

```diff
-           translationKey: "item:blockOfLuniteDescription"
+           translationKey: "item:yoghurtPotDescription"
```

#### 1455. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12129-L12131` → after: `L8164-L8168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8164-L8168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8164-L8168) · [Before (L12129-L12131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12129-L12131)

```diff
-         ttb: 6750,
-         textureInfo: "lunite_block",
-         harvestType: "rock"
+         chargeStages: 1,
+         eatable: !0,
+         chargeSound: "eat1",
+         chargeTime: 750,
+         rootMetaDesc: "Yoghurt Pot|meta|charging1"
```

#### 1456. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12133-L12134` → after: `L8170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8170) · [Before (L12133-L12134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12133-L12134)

```diff
-       ...(0, MZ.pb)(),
-       "Lunite Auto Crafter": {
+       Truffle: {
```

#### 1457. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12136` → after: `L8172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8172) · [Before (L12136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12136)

```diff
-           translationKey: "item:luniteAutoCrafter"
+           translationKey: "item:truffle"
```

#### 1458. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12139` → after: `L8180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8180) · [Before (L12139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12139)

```diff
-           translationKey: "item:luniteAutoCrafterDescription"
+           translationKey: "item:truffleDescription"
```

#### 1459. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12141-L12146` → after: `L8182-L8187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8182-L8187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8182-L8187) · [Before (L12141-L12146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12141-L12146)

```diff
-         ttb: 3600,
-         textureInfo: ["autocrafter_lunite_side", "crafting_table_top", "autocrafter_lunite_bottom"],
-         texturePerSide: [0, 0, 1, 2, 0, 0],
-         harvestType: "rock",
-         particlesIgnoreBlack: !0,
-         altActionable: !0
+         chargeStages: 1,
+         eatable: !0,
+         chargeSound: "eat1",
+         chargeTime: 500,
+         eatHealAmt: 3,
+         rootMetaDesc: "Truffle|meta|charging1"
```

#### 1460. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12148` → after: `L8189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8189) · [Before (L12148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12148)

```diff
-       "Lunite Auto Harvester": {
+       "Truffle Oil": {
```

#### 1461. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12150` → after: `L8191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8191) · [Before (L12150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12150)

```diff
-           translationKey: "item:luniteAutoHarvester"
+           translationKey: "item:truffleOil"
```

#### 1462. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12153` → after: `L8199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8199) · [Before (L12153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12153)

```diff
-           translationKey: "item:luniteAutoHarvesterDescription"
+           translationKey: "item:truffleOilDescription"
```

#### 1463. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12155-L12160` → after: `L8201-L8205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8201-L8205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8201-L8205) · [Before (L12155-L12160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12155-L12160)

```diff
-         ttb: 3600,
-         textureInfo: ["harvester_lunite_side_0", "harvester_lunite_side_1", "harvester_lunite_top", "harvester_lunite_bottom"],
-         texturePerSide: [0, 1, 2, 3, 0, 1],
-         harvestType: "rock",
-         particlesIgnoreBlack: !0,
-         altActionable: !0
+         chargeStages: 1,
+         eatable: !0,
+         chargeSound: "drink",
+         chargeTime: 750,
+         rootMetaDesc: "Truffle Oil|meta|charging1"
```

#### 1464. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12162` → after: `L8207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8207) · [Before (L12162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12162)

```diff
-       "Bowling Alley Floor": {
+       Oats: {
```

#### 1465. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12164` → after: `L8209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8209) · [Before (L12164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12164)

```diff
-           translationKey: "item:bowlingAlleyFloor"
+           translationKey: "item:oats"
```

#### 1466. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12166-L12172` → after: `L8211-L8224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8211-L8224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8211-L8224) · [Before (L12166-L12172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12166-L12172)

```diff
-         ttb: 960,
-         textureInfo: "bowling_alley_floor",
-         harvestType: "cuttable",
-         soundType: {
-           break: "cloth",
-           place: "cloth"
-         }
+         type: "Chargeable",
+         textureInfo: "oats",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0,
+         description: {
+           translationKey: "item:oatsDescription"
+         },
+         chargeStages: 1,
+         eatable: !0,
+         chargeSound: "eat1",
+         chargeTime: 500,
+         eatHealAmt: 3,
+         rootMetaDesc: "Oats|meta|charging1"
```

#### 1467. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12174-L12177` → after: `L8226-L8242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8226-L8242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8226-L8242) · [Before (L12174-L12177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12174-L12177)

```diff
-       ...(0, MZ.yb)("Crone"),
-       ...(0, MZ.yb)("Slime"),
-       "Slime Trail|meta|rot1|Decaying": {
-         ...PZ
+       Porridge: {
+         displayName: {
+           translationKey: "item:porridge"
+         },
+         type: "Chargeable",
+         textureInfo: "porridge",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0,
+         description: {
+           translationKey: "item:porridgeDescription"
+         },
+         chargeStages: 1,
+         eatable: !0,
+         chargeSound: "eat1",
+         chargeTime: 750,
+ ... (1 more added lines; see GitHub link above)
```

#### 1468. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12179-L12180` → after: `L8244-L8261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8244-L8261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8244-L8261) · [Before (L12179-L12180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12179-L12180)

```diff
-       "Slime Trail|meta|rot2|Decaying": {
-         ...PZ
+       Dates: {
+         displayName: {
+           translationKey: "item:dates"
+         },
+         type: "Chargeable",
+         textureInfo: "dates",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0,
+         description: {
+           translationKey: "item:datesDescription"
+         },
+         chargeStages: 1,
+         eatable: !0,
+         chargeSound: "eat1",
+         chargeTime: 500,
+ ... (2 more added lines; see GitHub link above)
```

#### 1469. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12182-L12183` → after: `L8263-L8279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8263-L8279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8263-L8279) · [Before (L12182-L12183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12182-L12183)

```diff
-       "Slime Trail|meta|rot3|Decaying": {
-         ...PZ
+       "Date Pudding": {
+         displayName: {
+           translationKey: "item:datePudding"
+         },
+         type: "Chargeable",
+         textureInfo: "date_pudding",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0,
+         description: {
+           translationKey: "item:datePuddingDescription"
+         },
+         chargeStages: 1,
+         eatable: !0,
+         chargeSound: "eat1",
+         chargeTime: 750,
+ ... (1 more added lines; see GitHub link above)
```

#### 1470. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12185-L12186` → after: `L8281-L8293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8281-L8293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8281-L8293) · [Before (L12185-L12186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12185-L12186)

```diff
-       "Slime Trail|meta|rot4|Decaying": {
-         ...PZ
+       Poop: {
+         displayName: {
+           translationKey: "item:poop"
+         },
+         type: "Item",
+         textureInfo: "poop",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0,
+         description: {
+           translationKey: "item:poopDescription"
+         },
+         secondaryDamage: 1
```

#### 1471. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12188-L12202` → after: `L8295-L8305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8295-L8305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8295-L8305) · [Before (L12188-L12202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12188-L12202)

```diff
-       ...(0, MZ.yb)("Iron Guardian"),
-       ...(0, MZ.yb)("Gold Guardian"),
-       ...(0, MZ.yb)("Diamond Guardian"),
-       ...(0, MZ.yb)("Moonstone Guardian"),
-       "Dry Grass Block": {
-         displayName: {
-           translationKey: "item:dryGrassBlock"
-         },
-         ttb: 720,
-         textureInfo: ["dry_grass_block_side", "dry_grass_block", "dirt"],
-         texturePerSide: [0, 0, 1, 2, 0, 0],
-         harvestType: "granule",
-         soundType: {
-           break: "grass",
-           place: "grass"
+       Fertiliser: {
+         displayName: {
+           translationKey: "item:fertiliser"
+         },
+         type: "Item",
+         textureInfo: "fertiliser",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0,
+         description: {
+           translationKey: "item:fertiliserDescription"
```

#### 1472. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12205` → after: `L8308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8308) · [Before (L12205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12205)

```diff
-       "Overgrown Dry Grass Block": {
+       Medkit: {
```

#### 1473. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12207` → after: `L8310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8310) · [Before (L12207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12207)

```diff
-           translationKey: "item:overgrownDryGrassBlock"
+           translationKey: "item:medkit"
```

#### 1474. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12209-L12215` → after: `L8312-L8316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8312-L8316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8312-L8316) · [Before (L12209-L12215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12209-L12215)

```diff
-         ttb: 720,
-         textureInfo: "dry_grass_block",
-         harvestType: "granule",
-         soundType: {
-           break: "grass",
-           place: "grass"
-         }
+         type: "Item",
+         textureInfo: "medkit",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 1475. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12217` → after: `L8318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8318) · [Before (L12217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12217)

```diff
-       "Dead Bush": {
+       "Wood Spear": {
```

#### 1476. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12219` → after: `L8320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8320) · [Before (L12219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12219)

```diff
-           translationKey: "item:deadBush"
+           translationKey: "item:woodSpear"
```

#### 1477. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12221-L12455` → after: `L8322-L8586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8322-L8586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8322-L8586) · [Before (L12221-L12455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12221-L12455)

```diff
-         ttb: 1,
-         textureInfo: "dead_bush",
-         model: "CentreCross",
-         heldItemScale: .5,
-         solid: !1,
-         drops: null,
-         harvestType: "cuttable",
-         specialToolDrop: {
-           tool: "Shears",
-           drops: "Dead Bush"
-         },
-         canBePlacedOver: !0
-       },
-       "Dirt|DryGrassRoots": {
-         ttb: 600,
-         textureInfo: "dirt",
- ... (219 more removed lines; see GitHub link above)
+         type: "Tool",
+         textureInfo: "wood_spear",
+         weight: 1,
+         heldItemScale: 1.1,
+         damage: 12,
+         attackRange: 5,
+         knockbackHorizontalScalar: .2,
+         knockbackVerticalScalar: .2,
+         attackCooldownMs: 563,
+         description: {
+           translationKey: "item:spearDescription"
+         },
+         stackable: !1,
+         harvests: null,
+         multiplier: 2,
+         level: 1,
+ ... (249 more added lines; see GitHub link above)
```

#### 1478. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12457` → after: `L8588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8588) · [Before (L12457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12457)

```diff
-       "Toxic Waste": {
+       "Wood Boomerang": {
```

#### 1479. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12459` → after: `L8590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8590) · [Before (L12459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12459)

```diff
-           translationKey: "item:toxicWaste"
+           translationKey: "item:woodBoomerang"
```

#### 1480. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12461-L12464` → after: `L8592-L8599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8592-L8599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8592-L8599) · [Before (L12461-L12464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12461-L12464)

```diff
-         textureInfo: {
-           colour: [.36, .93, .3, .95],
-           animTextures: ["toxic_waste0", "toxic_waste1", "toxic_waste2", "toxic_waste3", "toxic_waste4", "toxic_waste5", "toxic_waste6", "toxic_waste7"],
-           animationInterval: 800
+         type: "Tool",
+         textureInfo: "wood_boomerang",
+         weight: 1,
+         heldItemScale: 1.1,
+         damage: 11,
+         secondaryDamage: 11,
+         description: {
+           translationKey: "item:boomerangDescription"
```

#### 1481. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12466-L12469` → after: `L8601-L8604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8601-L8604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8601-L8604) · [Before (L12466-L12469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12466-L12469)

```diff
-         iC: !0,
-         drops: null,
-         harvestType: "rock",
-         UH: [6, 14, 4]
+         stackable: !1,
+         harvests: null,
+         multiplier: 2,
+         level: 1
```

#### 1482. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12471` → after: `L8606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8606) · [Before (L12471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12471)

```diff
-       "Ancient Maple Log": {
+       "Stone Boomerang": {
```

#### 1483. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12473` → after: `L8608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8608) · [Before (L12473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12473)

```diff
-           translationKey: "item:ancientMapleLog"
+           translationKey: "item:stoneBoomerang"
```

#### 1484. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12476` → after: `L8617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8617) · [Before (L12476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12476)

```diff
-           translationKey: "item:ancientMapleLogDescription"
+           translationKey: "item:boomerangDescription"
```

#### 1485. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12478-L12480` → after: `L8619-L8622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8619-L8622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8619-L8622) · [Before (L12478-L12480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12478-L12480)

```diff
-         ttb: 2400,
-         textureInfo: "log_ancient_maple",
-         harvestType: "wood"
+         stackable: !1,
+         harvests: null,
+         multiplier: 2,
+         level: 2
```

#### 1486. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12482` → after: `L8624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8624) · [Before (L12482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12482)

```diff
-       "Evil Lucky Block": {
+       "Iron Boomerang": {
```

#### 1487. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12484` → after: `L8626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8626) · [Before (L12484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12484)

```diff
-           translationKey: "item:evilLuckyBlock"
+           translationKey: "item:ironBoomerang"
```

#### 1488. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12486-L12489` → after: `L8628-L8633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8628-L8633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8628-L8633) · [Before (L12486-L12489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12486-L12489)

```diff
-         ttb: 1200,
-         textureInfo: ["evil_lucky_block", "evil_lucky_block_face"],
-         texturePerSide: [1, 1, 0, 0, 0, 0],
-         harvestType: "rock",
+         type: "Tool",
+         textureInfo: "iron_boomerang",
+         weight: 1,
+         heldItemScale: 1.1,
+         damage: 17,
+         secondaryDamage: 17,
```

#### 1489. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12491-L12492` → after: `L8635-L8640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8635-L8640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8635-L8640) · [Before (L12491-L12492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12491-L12492)

```diff
-           translationKey: "item:evilLuckyBlockDescription"
-         }
+           translationKey: "item:boomerangDescription"
+         },
+         stackable: !1,
+         harvests: null,
+         multiplier: 2,
+         level: 3
```

#### 1490. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12494-L12649` → after: `L8642-L8644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8642-L8644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8642-L8644) · [Before (L12494-L12649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12494-L12649)

```diff
-       ...(0, MZ.cc)(DZ),
-       "INTERNAL_MESH_Small Twin Icicle": {
-         ttb: 2e3,
-         harvestType: "rock",
-         blockModel: "Small Twin Icicle",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
-         modelScale: 1,
-         drops: null
-       },
-       "INTERNAL_MESH_Medium Icicle": {
-         ttb: 2e3,
-         harvestType: "rock",
-         blockModel: "Medium Icicle",
-         blockModelItem: !0,
-         twoDBlockItem: !0,
- ... (140 more removed lines; see GitHub link above)
+       "Gold Boomerang": {
+         displayName: {
+           translationKey: "item:goldBoomerang"
```

#### 1491. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12651` → after: `L8646-L8658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8646-L8658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/101.js#L8646-L8658) · [Before (L12651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/101.js#L12651)

```diff
-         UH: [9, 15, 5]
+         type: "Tool",
+         textureInfo: "gold_boomerang",
+         weight: 1,
+         heldItemScale: 1.1,
+         damage: 19,
+         secondaryDamage: 19,
+         description: {
+           translationKey: "item:boomerangDescription"
+         },
+         stackable: !1,
+         harvests: null,
+         multiplier: 2,
+         level: 4
```
