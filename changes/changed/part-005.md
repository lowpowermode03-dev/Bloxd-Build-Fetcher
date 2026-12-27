# Changed — Bundle Modifications Report (Part 005 / 129)

- **Updated at**: `2026-12-27T20:02 JST`
- **Part**: `5 / 129` (**279** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 004](part-004.md) · [Part 006 →](part-006.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/101.js` (4rici8.5a649d89 → vulf6.a745cd61 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/101.js` (1343 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e)

#### 579. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6506-L6521` → after: `L8314-L8323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8314-L8323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8314-L8323) · [Before (L6506-L6521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6506-L6521)

```diff
-         "Orange Carpet": {
-           displayName: {
-             translationKey: "item:orangeCarpet"
-           },
-           ttb: 300,
-           itemTexture: "carpet_orange_icon",
-           model: "CustomModel",
-           harvestType: "cuttable",
-           solid: !1,
-           dF: Fi,
-           blockModel: "carpet_orange_model",
-           modelScale: 10,
-           customModelInfo: {
-             yOffset: -.4375
-           },
-           particlesIgnoreBlack: !0
+         itemTexture: "empty_spawner_block_icon",
+         ttb: 5e3,
+         textureInfo: ["mob_spawner_block_empty_side", "mob_spawner_block_top"],
+         texturePerSide: [0, 0, 1, 1, 0, 0],
+         transTex: !0,
+         harvestType: "rock",
+         drops: null,
+         specialToolDrop: {
+           tool: "Moonstone Pickaxe",
+           drops: "Empty Spawner Block"
```

#### 580. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6523-L6538` → after: `L8325-L8333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8325-L8333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8325-L8333) · [Before (L6523-L6538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6523-L6538)

```diff
-         "Pink Carpet": {
-           displayName: {
-             translationKey: "item:pinkCarpet"
-           },
-           ttb: 300,
-           itemTexture: "carpet_pink_icon",
-           model: "CustomModel",
-           harvestType: "cuttable",
-           solid: !1,
-           dF: Fi,
-           blockModel: "carpet_pink_model",
-           modelScale: 10,
-           customModelInfo: {
-             yOffset: -.4375
-           },
-           particlesIgnoreBlack: !0
+         particlesIgnoreBlack: !0,
+         twoDBlockItem: !0
+       },
+       ...(0, MZ.yb)("Frost Golem"),
+       ...(0, MZ.yb)("Frost Zombie"),
+       ...(0, MZ.yb)("Frost Skeleton"),
+       "Snowy Messy Stone": {
+         displayName: {
+           translationKey: "item:snowyMessyStone"
```

#### 581. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6540-L6555` → after: `L8335-L8341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8335-L8341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8335-L8341) · [Before (L6540-L6555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6540-L6555)

```diff
-         "Purple Carpet": {
-           displayName: {
-             translationKey: "item:purpleCarpet"
-           },
-           ttb: 300,
-           itemTexture: "carpet_purple_icon",
-           model: "CustomModel",
-           harvestType: "cuttable",
-           solid: !1,
-           dF: Fi,
-           blockModel: "carpet_purple_model",
-           modelScale: 10,
-           customModelInfo: {
-             yOffset: -.4375
-           },
-           particlesIgnoreBlack: !0
+         ttb: 1800,
+         textureInfo: "snowy_messy_stone",
+         harvestType: "rock"
+       },
+       ...(0, MZ.$b)("Snowy Stone Slab", {
+         displayName: {
+           translationKey: "item:snowyStoneSlab"
```

#### 582. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6557-L6572` → after: `L8343-L8354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8343-L8354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8343-L8354) · [Before (L6557-L6572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6557-L6572)

```diff
-         "Red Carpet": {
-           displayName: {
-             translationKey: "item:redCarpet"
-           },
-           ttb: 300,
-           itemTexture: "carpet_red_icon",
-           model: "CustomModel",
-           harvestType: "cuttable",
-           solid: !1,
-           dF: Fi,
-           blockModel: "carpet_red_model",
-           modelScale: 10,
-           customModelInfo: {
-             yOffset: -.4375
-           },
-           particlesIgnoreBlack: !0
+         ttb: 1200,
+         textureInfo: ["snowy_messy_stone_side", "snowy_messy_stone"],
+         texturePerSide: [0, 0, 1, 1, 0, 0],
+         model: "Slab",
+         harvestType: "rock",
+         slabFullBlock: "Snowy Messy Stone",
+         rootMetaDesc: "Snowy Stone Slab|meta|rot1|bot"
+       }),
+       ...(0, MZ.yb)("Draugr Knight"),
+       "Packed Snow": {
+         displayName: {
+           translationKey: "item:packedSnow"
```

#### 583. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6574-L6589` → after: `L8356-L8366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8356-L8366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8356-L8366) · [Before (L6574-L6589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6574-L6589)

```diff
-         "White Carpet": {
-           displayName: {
-             translationKey: "item:whiteCarpet"
-           },
-           ttb: 300,
-           itemTexture: "carpet_white_icon",
-           model: "CustomModel",
-           harvestType: "cuttable",
-           solid: !1,
-           dF: Fi,
-           blockModel: "carpet_white_model",
-           modelScale: 10,
-           customModelInfo: {
-             yOffset: -.4375
-           },
-           particlesIgnoreBlack: !0
+         ttb: 1800,
+         textureInfo: "packed_snow",
+         harvestType: "granule",
+         soundType: {
+           break: "snow",
+           place: "snow"
+         }
+       },
+       "Carved Messy Stone": {
+         displayName: {
+           translationKey: "item:carvedMessyStone"
```

#### 584. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6591-L6644` → after: `L8368-L8374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8368-L8374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8368-L8374) · [Before (L6591-L6644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6591-L6644)

```diff
-         "Yellow Carpet": {
-           displayName: {
-             translationKey: "item:yellowCarpet"
-           },
-           ttb: 300,
-           itemTexture: "carpet_yellow_icon",
-           model: "CustomModel",
-           harvestType: "cuttable",
-           solid: !1,
-           dF: Fi,
-           blockModel: "carpet_yellow_model",
-           modelScale: 10,
-           customModelInfo: {
-             yOffset: -.4375
-           },
-           particlesIgnoreBlack: !0
- ... (38 more removed lines; see GitHub link above)
+         ttb: 1800,
+         textureInfo: "carved_messy_stone",
+         harvestType: "rock"
+       },
+       "Spectral Grass": {
+         displayName: {
+           translationKey: "item:spectralGrass"
```

#### 585. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6646-L6662` → after: `L8376-L8384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8376-L8384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8376-L8384) · [Before (L6646-L6662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6646-L6662)

```diff
-         ...(0, ni.Fb)("Rice", {
-           displayName: {
-             translationKey: "item:rice"
-           },
-           ttb: 400,
-           model: "SquareSided",
-           solid: !1,
-           harvestType: "cuttable",
-           drops: "Rice"
-         }, ["rice_stage2", "rice_stage3", "rice_stage4", "rice_stage5", "rice_stage6"]),
-         "Rice|FreshlyGrown": {
-           ttb: 400,
-           textureInfo: "rice_stage7",
-           model: "SquareSided",
-           solid: !1,
-           harvestType: "cuttable",
- ... (1 more removed lines; see GitHub link above)
+         ttb: 1,
+         textureInfo: "spectral_grass",
+         model: "CentreCross",
+         solid: !1,
+         drops: null,
+         harvestType: "cuttable",
+         specialToolDrop: {
+           tool: "Shears",
+           drops: "Spectral Grass"
```

#### 586. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6664-L6676` → after: `L8386-L8390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8386-L8390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8386-L8390) · [Before (L6664-L6676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6664-L6676)

```diff
-         Cranberries: {
-           displayName: {
-             translationKey: "item:cranberries"
-           },
-           ttb: 400,
-           textureInfo: "berry_bush_stage0",
-           model: "CentreCross",
-           solid: !1,
-           harvestType: "cuttable",
-           itemTexture: "cranberries",
-           description: {
-             translationKey: "item:cranberriesDescription"
-           }
+         canBePlacedOver: !0
+       },
+       "Spectral Log": {
+         displayName: {
+           translationKey: "item:spectralLog"
```

#### 587. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6678-L6698` → after: `L8392-L8398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8392-L8398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8392-L8398) · [Before (L6678-L6698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6678-L6698)

```diff
-         ...(0, ni.Fb)("Cranberries", {
-           ttb: 400,
-           model: "CentreCross",
-           solid: !1,
-           harvestType: "cuttable",
-           drops: "Cranberries"
-         }, ["berry_bush_stage1", "berry_bush_stage2"], {
-           2: {
-             onMinedAura: 5
-           }
-         }),
-         "Red Mushroom": {
-           displayName: {
-             translationKey: "item:redMushroom"
-           },
-           ttb: 400,
- ... (5 more removed lines; see GitHub link above)
+         ttb: 2400,
+         textureInfo: "log_spectral",
+         harvestType: "wood"
+       },
+       "Barkless Spectral Log": {
+         displayName: {
+           translationKey: "item:barklessSpectralLog"
```

#### 588. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6700-L6709` → after: `L8400-L8412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8400-L8412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8400-L8412) · [Before (L6700-L6709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6700-L6709)

```diff
-         "Brown Mushroom": {
-           displayName: {
-             translationKey: "item:brownMushroom"
-           },
-           ttb: 400,
-           textureInfo: "brown_mushroom",
-           model: "CentreCross",
-           solid: !1,
-           harvestType: "cuttable",
-           itemTexture: "brown_mushroom"
+         ttb: 2e3,
+         textureInfo: "stripped_spectral_log",
+         harvestType: "wood"
+       },
+       "Barkless Spectral Log|TreeBase|Spectral": {
+         ttb: 2e3,
+         textureInfo: "stripped_spectral_log",
+         harvestType: "wood",
+         drops: "Barkless Spectral Log"
+       },
+       "Spectral Wood Planks": {
+         displayName: {
+           translationKey: "item:spectralWoodPlanks"
```

#### 589. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6711-L6723` → after: `L8414-L8420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8414-L8420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8414-L8420) · [Before (L6711-L6723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6711-L6723)

```diff
-         "Cotton Seeds": {
-           displayName: {
-             translationKey: "item:cottonSeeds"
-           },
-           ttb: 400,
-           textureInfo: "cotton_plant_stage0",
-           model: "CentreCross",
-           solid: !1,
-           harvestType: "cuttable",
-           itemTexture: "cotton_seeds",
-           description: {
-             translationKey: "item:cottonSeedsDescription"
-           }
+         ttb: 1800,
+         textureInfo: "planks_spectral",
+         harvestType: "wood"
+       },
+       "Spectral Leaves": {
+         displayName: {
+           translationKey: "item:spectralLeaves"
```

#### 590. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6725-L6748` → after: `L8422-L8428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8422-L8428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8422-L8428) · [Before (L6725-L6748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6725-L6748)

```diff
-         ...(0, ni.Fb)("Cotton", {
-           displayName: {
-             translationKey: "item:cotton"
-           },
-           ttb: 400,
-           model: "CentreCross",
-           solid: !1,
-           harvestType: "cuttable",
-           drops: "Cotton Seeds"
-         }, ["cotton_plant_stage1", "cotton_plant_stage2", "cotton_plant_stage3"], {
-           3: {
-             onMinedAura: 5
-           }
-         }),
-         "Tribe Protector": {
-           displayName: {
- ... (8 more removed lines; see GitHub link above)
+         ttb: 350,
+         textureInfo: "leaves_spectral",
+         harvestType: "cuttable"
+       },
+       "Spectral Door": {
+         displayName: {
+           translationKey: "item:spectralDoor"
```

#### 591. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6750-L6781` → after: `L8430-L8513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8430-L8513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8430-L8513) · [Before (L6750-L6781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6750-L6781)

```diff
-         "Tall Grass": {
-           displayName: {
-             translationKey: "item:tallGrass"
-           },
-           ttb: 1,
-           textureInfo: "tall_grass_bottom",
-           model: "CentreCross",
-           heldItemScale: .5,
-           solid: !1,
-           harvestType: "cuttable",
-           drops: null,
-           specialToolDrop: {
-             tool: "Shears",
-             drops: "Tall Grass"
-           },
-           itemTexture: "tall_grass_bottom",
- ... (16 more removed lines; see GitHub link above)
+         ttb: 3600,
+         itemTexture: "spectral_door",
+         model: "door",
+         harvestType: "wood",
+         rootMetaDesc: "Spectral Door|meta|rot1|closed",
+         particlesIgnoreBlack: !0,
+         blockModel: "Spectral Door"
+       },
+       "Spectral Door|meta|rot1|open": {
+         ttb: 3600,
+         harvestType: "wood"
+       },
+       "Spectral Door|meta|rot2|closed": {
+         ttb: 3600,
+         harvestType: "wood"
+       },
+ ... (68 more added lines; see GitHub link above)
```

#### 592. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6783-L6787` → after: `L8515-L8558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8515-L8558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8515-L8558) · [Before (L6783-L6787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6783-L6787)

```diff
-         "Faction Protector": {
-           ttb: 5e3,
-           textureInfo: "protector_faction",
-           harvestType: "rock",
-           description: "Prevents other factions from changing blocks and\nopening chests in the placed chunk"
+         ttb: 2800,
+         itemTexture: "spectral_trapdoor",
+         model: "trapdoor",
+         harvestType: "wood",
+         rootMetaDesc: "Spectral Trapdoor|meta|rot1|closed",
+         blockModel: "Spectral Trapdoor",
+         heldItemScale: .5,
+         blockModelItem: !0
+       },
+       "Spectral Trapdoor|meta|rot1|open": {
+         ttb: 2800,
+         harvestType: "wood",
+         solid: !1
+       },
+       "Spectral Trapdoor|meta|rot2|closed": {
+         ttb: 2800,
+ ... (28 more added lines; see GitHub link above)
```

#### 593. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6789-L6795` → after: `L8560-L8581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8560-L8581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8560-L8581) · [Before (L6789-L6795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6789-L6795)

```diff
-         "Barkless Palm Log": {
-           displayName: {
-             translationKey: "item:barklessPalmLog"
-           },
-           ttb: 2e3,
-           textureInfo: "stripped_palm_log",
-           harvestType: "wood"
+         ttb: 1,
+         textureInfo: "spectral_sapling",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         itemTexture: "spectral_sapling"
+       },
+       "Spectral Log|TreeBase|Spectral": {
+         ttb: 2400,
+         textureInfo: "log_spectral",
+         harvestType: "wood",
+         drops: "Spectral Log"
+       },
+       "Spectral Leaves|TreeCanopy": {
+         ttb: 350,
+         textureInfo: "leaves_spectral",
+ ... (6 more added lines; see GitHub link above)
```

#### 594. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6797-L6803` → after: `L8583-L8593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8583-L8593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8583-L8593) · [Before (L6797-L6803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6797-L6803)

```diff
-         "Barkless Pear Log": {
-           displayName: {
-             translationKey: "item:barklessPearLog"
-           },
-           ttb: 2e3,
-           textureInfo: "stripped_pear_log",
-           harvestType: "wood"
+         ttb: 1200,
+         textureInfo: ["slab_spectral_side", "planks_spectral"],
+         texturePerSide: [0, 0, 1, 1, 0, 0],
+         model: "Slab",
+         harvestType: "wood",
+         slabFullBlock: "Spectral Wood Planks",
+         rootMetaDesc: "Spectral Slab|meta|rot1|bot"
+       }),
+       ...(0, MZ.Tb)("Spectral Ladder", {
+         displayName: {
+           translationKey: "item:spectralLadder"
```

#### 595. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6805-L6809` → after: `L8595-L8608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8595-L8608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8595-L8608) · [Before (L6805-L6809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6805-L6809)

```diff
-         "Barkless Maple Log|TreeBase|Maple": {
-           ttb: 2e3,
-           textureInfo: "stripped_maple_log",
-           harvestType: "wood",
-           drops: "Barkless Maple Log"
+         ttb: 1e3,
+         itemTexture: "ladder_spectral",
+         model: "rotatableOffset",
+         harvestType: "wood",
+         rootMetaDesc: "Spectral Ladder|meta|rot1",
+         modelScale: 1,
+         solid: !1,
+         blockModel: "Spectral Ladder",
+         heldItemScale: 1,
+         blockModelItem: !0
+       }),
+       ...(0, MZ.Tb)("Wood Enchanting Table", {
+         displayName: {
+           translationKey: "item:woodEnchantingTable"
```

#### 596. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6811-L6815` → after: `L8610-L8618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8610-L8618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8610-L8618) · [Before (L6811-L6815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6811-L6815)

```diff
-         "Barkless Plum Log|TreeBase|Plum": {
-           ttb: 2e3,
-           textureInfo: "stripped_plum_log",
-           harvestType: "wood",
-           drops: "Barkless Plum Log"
+         ttb: 800,
+         harvestType: "wood",
+         model: "rotatable",
+         itemTexture: "wood_enchanting_table",
+         rootMetaDesc: "Wood Enchanting Table|meta|rot1",
+         modelScale: 10,
+         blockModel: "Wood Enchanting Table",
+         description: {
+           translationKey: "item:enchantingTableDescription"
```

#### 597. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6817-L6821` → after: `L8620-L8624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8620-L8624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8620-L8624) · [Before (L6817-L6821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6817-L6821)

```diff
-         "Barkless Cedar Log|TreeBase|Cedar": {
-           ttb: 2e3,
-           textureInfo: "stripped_cedar_log",
-           harvestType: "wood",
-           drops: "Barkless Cedar Log"
+         UH: [2, 0, 2]
+       }),
+       ...(0, MZ.Tb)("Stone Enchanting Table", {
+         displayName: {
+           translationKey: "item:stoneEnchantingTable"
```

#### 598. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6823-L6827` → after: `L8626-L8634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8626-L8634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8626-L8634) · [Before (L6823-L6827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6823-L6827)

```diff
-         "Barkless Aspen Log|TreeBase|Aspen": {
-           ttb: 2e3,
-           textureInfo: "stripped_aspen_log",
-           harvestType: "wood",
-           drops: "Barkless Aspen Log"
+         ttb: 1e3,
+         harvestType: "wood",
+         model: "rotatable",
+         itemTexture: "stone_enchanting_table",
+         rootMetaDesc: "Stone Enchanting Table|meta|rot1",
+         modelScale: 10,
+         blockModel: "Stone Enchanting Table",
+         description: {
+           translationKey: "item:enchantingTableDescription"
```

#### 599. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6829-L6833` → after: `L8636-L8640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8636-L8640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8636-L8640) · [Before (L6829-L6833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6829-L6833)

```diff
-         "Barkless Jungle Log|TreeBase|Jungle": {
-           ttb: 2e3,
-           textureInfo: "stripped_jungle_log",
-           harvestType: "wood",
-           drops: "Barkless Jungle Log"
+         UH: [4, 0, 4]
+       }),
+       ...(0, MZ.Tb)("Iron Enchanting Table", {
+         displayName: {
+           translationKey: "item:ironEnchantingTable"
```

#### 600. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6835-L6839` → after: `L8642-L8650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8642-L8650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8642-L8650) · [Before (L6835-L6839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6835-L6839)

```diff
-         "Barkless Pine Log|TreeBase|Pine": {
-           ttb: 2e3,
-           textureInfo: "stripped_pine_log",
-           harvestType: "wood",
-           drops: "Barkless Pine Log"
+         ttb: 1200,
+         harvestType: "wood",
+         model: "rotatable",
+         itemTexture: "iron_enchanting_table",
+         rootMetaDesc: "Iron Enchanting Table|meta|rot1",
+         modelScale: 10,
+         blockModel: "Iron Enchanting Table",
+         description: {
+           translationKey: "item:enchantingTableDescription"
```

#### 601. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6841-L6845` → after: `L8652-L8656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8652-L8656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8652-L8656) · [Before (L6841-L6845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6841-L6845)

```diff
-         "Barkless Palm Log|TreeBase|Palm": {
-           ttb: 2e3,
-           textureInfo: "stripped_palm_log",
-           harvestType: "wood",
-           drops: "Barkless Palm Log"
+         UH: [6, 0, 6]
+       }),
+       ...(0, MZ.Tb)("Gold Enchanting Table", {
+         displayName: {
+           translationKey: "item:goldEnchantingTable"
```

#### 602. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6847-L6851` → after: `L8658-L8666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8658-L8666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8658-L8666) · [Before (L6847-L6851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6847-L6851)

```diff
-         "Barkless Pear Log|TreeBase|Pear": {
-           ttb: 2e3,
-           textureInfo: "stripped_pear_log",
-           harvestType: "wood",
-           drops: "Barkless Pear Log"
+         ttb: 1500,
+         harvestType: "wood",
+         model: "rotatable",
+         itemTexture: "gold_enchanting_table",
+         rootMetaDesc: "Gold Enchanting Table|meta|rot1",
+         modelScale: 10,
+         blockModel: "Gold Enchanting Table",
+         description: {
+           translationKey: "item:enchantingTableDescription"
```

#### 603. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6853-L6859` → after: `L8668-L8672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8668-L8672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8668-L8672) · [Before (L6853-L6859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6853-L6859)

```diff
-         "Mystery Block": {
-           displayName: {
-             translationKey: "item:mysteryBlock"
-           },
-           ttb: 1200,
-           textureInfo: "mystery_block",
-           harvestType: "rock"
+         UH: [8, 0, 8]
+       }),
+       ...(0, MZ.Tb)("Diamond Enchanting Table", {
+         displayName: {
+           translationKey: "item:diamondEnchantingTable"
```

#### 604. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6861-L6868` → after: `L8674-L8682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8674-L8682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8674-L8682) · [Before (L6861-L6868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6861-L6868)

```diff
-         Rocket: {
-           displayName: {
-             translationKey: "item:rocket"
-           },
-           ttb: 1,
-           textureInfo: "rocket_block",
-           harvestType: "rock",
-           unlitStandaloneMesh: !0
+         ttb: 2e3,
+         harvestType: "wood",
+         model: "rotatable",
+         itemTexture: "diamond_enchanting_table",
+         rootMetaDesc: "Diamond Enchanting Table|meta|rot1",
+         modelScale: 10,
+         blockModel: "Diamond Enchanting Table",
+         description: {
+           translationKey: "item:enchantingTableDescription"
```

#### 605. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6870-L6909` → after: `L8684-L8688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8684-L8688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8684-L8688) · [Before (L6870-L6909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6870-L6909)

```diff
-         "Super Rocket": {
-           displayName: {
-             translationKey: "item:superRocket"
-           },
-           ttb: 1,
-           textureInfo: "super_rocket_block",
-           harvestType: "rock",
-           unlitStandaloneMesh: !0
-         },
-         ...(0, ni.R)(),
-         Grenade: {
-           displayName: {
-             translationKey: "item:grenade"
-           },
-           ttb: 1,
-           textureInfo: "grenade_block",
- ... (24 more removed lines; see GitHub link above)
+         UH: [10, 0, 10]
+       }),
+       "Pine Grass Block": {
+         displayName: {
+           translationKey: "item:pineGrassBlock"
```

#### 606. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6911-L6917` → after: `L8690-L8701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8690-L8701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8690-L8701) · [Before (L6911-L6917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6911-L6917)

```diff
-         "Cherry Wood Planks": {
-           displayName: {
-             translationKey: "item:cherryWoodPlanks"
-           },
-           ttb: 1800,
-           textureInfo: "planks_cherry",
-           harvestType: "wood"
+         ttb: 720,
+         textureInfo: ["pine_grass_block_side", "pine_grass_block", "dirt"],
+         texturePerSide: [0, 0, 1, 2, 0, 0],
+         harvestType: "granule",
+         soundType: {
+           break: "grass",
+           place: "grass"
+         }
+       },
+       ...(0, MZ.$b)("Pine Grass Slab", {
+         displayName: {
+           translationKey: "item:pineGrassSlab"
```

#### 607. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6919-L6925` → after: `L8703-L8713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8703-L8713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8703-L8713) · [Before (L6919-L6925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6919-L6925)

```diff
-         "Cherry Leaves": {
-           displayName: {
-             translationKey: "item:cherryLeaves"
-           },
-           ttb: 350,
-           textureInfo: "leaves_cherry",
-           harvestType: "cuttable"
+         ttb: 1200,
+         textureInfo: ["slab_pine_grass_top_side", "pine_grass_block"],
+         texturePerSide: [0, 0, 1, 1, 0, 0],
+         model: "Slab",
+         harvestType: "granule",
+         slabFullBlock: "Pine Grass Block",
+         rootMetaDesc: "Pine Grass Slab|meta|rot1|bot"
+       }),
+       "Pine Grass": {
+         displayName: {
+           translationKey: "item:pineGrass"
```

#### 608. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6927-L6949` → after: `L8715-L8723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8715-L8723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8715-L8723) · [Before (L6927-L6949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6927-L6949)

```diff
-         ...(0, ni.Zb)("Fallen Cherry Leaves", {
-           displayName: {
-             translationKey: "item:fallenCherryLeaves"
-           },
-           ttb: 350,
-           textureInfo: ["fallen_cherry_leaves_side", "leaves_cherry"],
-           texturePerSide: [0, 0, 1, 1, 0, 0],
-           model: "Slab",
-           solid: !1,
-           harvestType: "cuttable",
-           rootMetaDesc: "Fallen Cherry Leaves|meta|rot1|bot"
-         }),
-         "Cherry Door": {
-           displayName: {
-             translationKey: "item:cherryDoor"
-           },
- ... (7 more removed lines; see GitHub link above)
+         ttb: 1,
+         textureInfo: "pine_grass",
+         model: "CentreCross",
+         solid: !1,
+         drops: null,
+         harvestType: "cuttable",
+         specialToolDrop: {
+           tool: "Shears",
+           drops: "Pine Grass"
```

#### 609. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6951-L6953` → after: `L8725-L8729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8725-L8729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8725-L8729) · [Before (L6951-L6953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6951-L6953)

```diff
-         "Cherry Door|meta|rot1|open": {
-           ttb: 3600,
-           harvestType: "wood"
+         canBePlacedOver: !0
+       },
+       "Pine Fern": {
+         displayName: {
+           translationKey: "item:pineFern"
```

#### 610. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6955-L6957` → after: `L8731-L8739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8731-L8739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8731-L8739) · [Before (L6955-L6957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6955-L6957)

```diff
-         "Cherry Door|meta|rot2|closed": {
-           ttb: 3600,
-           harvestType: "wood"
+         ttb: 1,
+         textureInfo: "pine_fern",
+         model: "CentreCross",
+         solid: !1,
+         drops: null,
+         harvestType: "cuttable",
+         specialToolDrop: {
+           tool: "Shears",
+           drops: "Pine Fern"
```

#### 611. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6959-L6961` → after: `L8741-L8745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8741-L8745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8741-L8745) · [Before (L6959-L6961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6959-L6961)

```diff
-         "Cherry Door|meta|rot2|open": {
-           ttb: 3600,
-           harvestType: "wood"
+         canBePlacedOver: !0
+       },
+       "Fallen Pine Cone": {
+         displayName: {
+           translationKey: "item:fallenPineCone"
```

#### 612. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6963-L6965` → after: `L8747-L8755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8747-L8755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8747-L8755) · [Before (L6963-L6965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6963-L6965)

```diff
-         "Cherry Door|meta|rot3|closed": {
-           ttb: 3600,
-           harvestType: "wood"
+         ttb: 1,
+         textureInfo: "fallen_pine_cone",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable"
+       },
+       "Pine Cone Block": {
+         displayName: {
+           translationKey: "item:pineConeBlock"
```

#### 613. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6967-L6969` → after: `L8757-L8768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8757-L8768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8757-L8768) · [Before (L6967-L6969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6967-L6969)

```diff
-         "Cherry Door|meta|rot3|open": {
-           ttb: 3600,
-           harvestType: "wood"
+         ttb: 600,
+         textureInfo: ["pine_cone_block_side", "pine_cone_block_top"],
+         texturePerSide: [0, 0, 1, 1, 0, 0],
+         harvestType: "wood"
+       },
+       ...(0, MZ.yb)("Wolf"),
+       ...(0, MZ.yb)("Bear"),
+       ...(0, MZ.yb)("Deer"),
+       ...(0, MZ.yb)("Stag"),
+       ...(0, MZ.Tb)("Bone Antlers", {
+         displayName: {
+           translationKey: "item:boneAntlers"
```

#### 614. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6971-L6973` → after: `L8770-L8771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8770-L8771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8770-L8771) · [Before (L6971-L6973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6971-L6973)

```diff
-         "Cherry Door|meta|rot4|closed": {
-           ttb: 3600,
-           harvestType: "wood"
+         description: {
+           translationKey: "item:antlersDescription"
```

#### 615. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6975-L6977` → after: `L8773-L8785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8773-L8785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8773-L8785) · [Before (L6975-L6977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6975-L6977)

```diff
-         "Cherry Door|meta|rot4|open": {
-           ttb: 3600,
-           harvestType: "wood"
+         ttb: 1500,
+         itemTexture: "bone_antlers_icon",
+         model: "rotatableOffset",
+         harvestType: "rock",
+         rootMetaDesc: "Bone Antlers|meta|rot1",
+         solid: !1,
+         blockModel: "bone_antlers_model",
+         modelScale: 10,
+         particlesIgnoreBlack: !0
+       }),
+       ...(0, MZ.Tb)("Gold Antlers", {
+         displayName: {
+           translationKey: "item:goldAntlers"
```

#### 616. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6979-L6987` → after: `L8787-L8788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8787-L8788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8787-L8788) · [Before (L6979-L6987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6979-L6987)

```diff
-         "_Cherry Door Top": {
-           ttb: 3600,
-           itemTexture: "cherry_door",
-           harvestType: "wood",
-           model: "door",
-           drops: "Cherry Door",
-           rootMetaDesc: "_Cherry Door Top|meta|rot1|closed",
-           particlesIgnoreBlack: !0,
-           blockModel: "_Cherry Door Top"
+         description: {
+           translationKey: "item:antlersDescription"
```

#### 617. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6989-L6992` → after: `L8790-L8804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8790-L8804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8790-L8804) · [Before (L6989-L6992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6989-L6992)

```diff
-         "_Cherry Door Top|meta|rot1|open": {
-           ttb: 3600,
-           harvestType: "wood",
-           drops: "Cherry Door"
+         ttb: 1500,
+         itemTexture: "gold_antlers_icon",
+         model: "rotatableOffset",
+         harvestType: "rock",
+         rootMetaDesc: "Gold Antlers|meta|rot1",
+         solid: !1,
+         blockModel: "gold_antlers_model",
+         modelScale: 10,
+         particlesIgnoreBlack: !0,
+         UH: [7, 7, 2]
+       }),
+       ...(0, MZ.yb)("Gold Watermelon Stag"),
+       ...(0, MZ.Tb)("Salvaging Table", {
+         displayName: {
+           translationKey: "item:salvagingTable"
```

#### 618. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6994-L6997` → after: `L8806-L8810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8806-L8810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8806-L8810) · [Before (L6994-L6997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6994-L6997)

```diff
-         "_Cherry Door Top|meta|rot2|closed": {
-           ttb: 3600,
-           harvestType: "wood",
-           drops: "Cherry Door"
+         ttb: 1200,
+         harvestType: "wood",
+         rootMetaDesc: "Salvaging Table|meta|rot1",
+         description: {
+           translationKey: "item:salvagingTableDescription"
```

#### 619. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6999-L7002` → after: `L8812-L8816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8812-L8816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8812-L8816) · [Before (L6999-L7002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L6999-L7002)

```diff
-         "_Cherry Door Top|meta|rot2|open": {
-           ttb: 3600,
-           harvestType: "wood",
-           drops: "Cherry Door"
+         ...UZ("Salvaging Table", "salvaging_table")
+       }),
+       Chalk: {
+         displayName: {
+           translationKey: "item:chalk"
```

#### 620. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7004-L7007` → after: `L8818-L8819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8818-L8819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8818-L8819) · [Before (L7004-L7007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7004-L7007)

```diff
-         "_Cherry Door Top|meta|rot3|closed": {
-           ttb: 3600,
-           harvestType: "wood",
-           drops: "Cherry Door"
+         description: {
+           translationKey: "item:chalkDescription"
```

#### 621. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7009-L7012` → after: `L8821-L8869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8821-L8869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8821-L8869) · [Before (L7009-L7012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7009-L7012)

```diff
-         "_Cherry Door Top|meta|rot3|open": {
-           ttb: 3600,
-           harvestType: "wood",
-           drops: "Cherry Door"
+         ttb: 850,
+         textureInfo: "chalk",
+         harvestType: "rock"
+       },
+       ...(0, MZ.R)((ZZ => `${ZZ} Chalk`), {
+         displayName: ZZ => ({
+           translationKey: "item:colouredChalk",
+           params: {
+             colour: `$t(colour:${(0,AZ.xd)(ZZ)})`
+           }
+         }),
+         description: ZZ => ({
+           translationKey: "item:colouredChalkDescription",
+           params: {
+             colour: `$t(colour:${(0,AZ.xd)(ZZ)})`
+           }
+ ... (33 more added lines; see GitHub link above)
```

#### 622. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7014-L7017` → after: `L8871-L8893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8871-L8893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8871-L8893) · [Before (L7014-L7017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7014-L7017)

```diff
-         "_Cherry Door Top|meta|rot4|closed": {
-           ttb: 3600,
-           harvestType: "wood",
-           drops: "Cherry Door"
+         ttb: 240,
+         itemTexture: "leaf_bed",
+         model: "rotatable",
+         harvestType: "wood",
+         rootMetaDesc: "Leaf Bed|meta|rot1",
+         particlesIgnoreBlack: !0,
+         modelScale: 5,
+         blockModel: "Leaf Bed"
+       }),
+       ...(0, MZ.Tb)("_Leaf Bed Head", {
+         ttb: 240,
+         itemTexture: "leaf_bed",
+         model: "rotatable",
+         harvestType: "wood",
+         drops: "Leaf Bed",
+         rootMetaDesc: "_Leaf Bed Head|meta|rot1",
+ ... (7 more added lines; see GitHub link above)
```

#### 623. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7019-L7022` → after: `L8895-L8906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8895-L8906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8895-L8906) · [Before (L7019-L7022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7019-L7022)

```diff
-         "_Cherry Door Top|meta|rot4|open": {
-           ttb: 3600,
-           harvestType: "wood",
-           drops: "Cherry Door"
+         ttb: 720,
+         textureInfo: ["jungle_grass_block_side", "jungle_grass_block", "dirt"],
+         texturePerSide: [0, 0, 1, 2, 0, 0],
+         harvestType: "granule",
+         soundType: {
+           break: "grass",
+           place: "grass"
+         }
+       },
+       ...(0, MZ.$b)("Jungle Grass Slab", {
+         displayName: {
+           translationKey: "item:jungleGrassSlab"
```

#### 624. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7024-L7035` → after: `L8908-L8918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8908-L8918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8908-L8918) · [Before (L7024-L7035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7024-L7035)

```diff
-         "Cherry Trapdoor": {
-           displayName: {
-             translationKey: "item:cherryTrapdoor"
-           },
-           ttb: 2800,
-           itemTexture: "cherry_trapdoor",
-           model: "trapdoor",
-           harvestType: "wood",
-           rootMetaDesc: "Cherry Trapdoor|meta|rot1|closed",
-           blockModel: "Cherry Trapdoor",
-           heldItemScale: .5,
-           blockModelItem: !0
+         ttb: 1200,
+         textureInfo: ["slab_jungle_grass_top_side", "jungle_grass_block"],
+         texturePerSide: [0, 0, 1, 1, 0, 0],
+         model: "Slab",
+         harvestType: "granule",
+         slabFullBlock: "Jungle Grass Block",
+         rootMetaDesc: "Jungle Grass Slab|meta|rot1|bot"
+       }),
+       "Jungle Tall Grass": {
+         displayName: {
+           translationKey: "item:jungleTallGrass"
```

#### 625. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7037-L7040` → after: `L8920-L8929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8920-L8929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8920-L8929) · [Before (L7037-L7040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7037-L7040)

```diff
-         "Cherry Trapdoor|meta|rot1|open": {
-           ttb: 2800,
-           harvestType: "wood",
-           solid: !1
+         ttb: 1,
+         textureInfo: "jungle_tall_grass_bottom",
+         model: "CentreCross",
+         heldItemScale: .5,
+         solid: !1,
+         harvestType: "cuttable",
+         drops: null,
+         specialToolDrop: {
+           tool: "Shears",
+           drops: "Jungle Tall Grass"
```

#### 626. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7042-L7044` → after: `L8931-L8944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8931-L8944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8931-L8944) · [Before (L7042-L7044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7042-L7044)

```diff
-         "Cherry Trapdoor|meta|rot2|closed": {
-           ttb: 2800,
-           harvestType: "wood"
+         itemTexture: "jungle_tall_grass_bottom",
+         canBePlacedOver: !0
+       },
+       "Jungle Tall Grass|Top": {
+         ttb: 1,
+         textureInfo: "jungle_tall_grass_top",
+         model: "CentreCross",
+         heldItemScale: .5,
+         solid: !1,
+         harvestType: "cuttable",
+         drops: null,
+         specialToolDrop: {
+           tool: "Shears",
+           drops: "Jungle Tall Grass"
```

#### 627. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7046-L7049` → after: `L8946-L8951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8946-L8951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8946-L8951) · [Before (L7046-L7049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7046-L7049)

```diff
-         "Cherry Trapdoor|meta|rot2|open": {
-           ttb: 2800,
-           harvestType: "wood",
-           solid: !1
+         itemTexture: "jungle_tall_grass_top",
+         canBePlacedOver: !0
+       },
+       Catnip: {
+         displayName: {
+           translationKey: "item:catnip"
```

#### 628. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7051-L7053` → after: `L8953-L8962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8953-L8962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8953-L8962) · [Before (L7051-L7053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7051-L7053)

```diff
-         "Cherry Trapdoor|meta|rot3|closed": {
-           ttb: 2800,
-           harvestType: "wood"
+         ttb: 1,
+         textureInfo: "catnip",
+         model: "CentreCross",
+         heldItemScale: .5,
+         solid: !1,
+         drops: null,
+         harvestType: "cuttable",
+         specialToolDrop: {
+           tool: "Shears",
+           drops: "Catnip"
```

#### 629. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7055-L7058` → after: `L8964-L8968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8964-L8968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8964-L8968) · [Before (L7055-L7058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7055-L7058)

```diff
-         "Cherry Trapdoor|meta|rot3|open": {
-           ttb: 2800,
-           harvestType: "wood",
-           solid: !1
+         canBePlacedOver: !0
+       },
+       "Mango Log": {
+         displayName: {
+           translationKey: "item:mangoLog"
```

#### 630. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7060-L7062` → after: `L8970-L8976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8970-L8976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8970-L8976) · [Before (L7060-L7062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7060-L7062)

```diff
-         "Cherry Trapdoor|meta|rot4|closed": {
-           ttb: 2800,
-           harvestType: "wood"
+         ttb: 2400,
+         textureInfo: "log_mango",
+         harvestType: "wood"
+       },
+       "Barkless Mango Log": {
+         displayName: {
+           translationKey: "item:barklessMangoLog"
```

#### 631. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7064-L7067` → after: `L8978-L8990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8978-L8990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8978-L8990) · [Before (L7064-L7067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7064-L7067)

```diff
-         "Cherry Trapdoor|meta|rot4|open": {
-           ttb: 2800,
-           harvestType: "wood",
-           solid: !1
+         ttb: 2e3,
+         textureInfo: "stripped_mango_log",
+         harvestType: "wood"
+       },
+       "Barkless Mango Log|TreeBase|Mango": {
+         ttb: 2e3,
+         textureInfo: "stripped_mango_log",
+         harvestType: "wood",
+         drops: "Barkless Mango Log"
+       },
+       "Mango Wood Planks": {
+         displayName: {
+           translationKey: "item:mangoWoodPlanks"
```

#### 632. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7069-L7078` → after: `L8992-L8998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR8992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L8992-L8998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L8992-L8998) · [Before (L7069-L7078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7069-L7078)

```diff
-         "Cherry Sapling": {
-           displayName: {
-             translationKey: "item:cherrySapling"
-           },
-           ttb: 1,
-           textureInfo: "cherry_sapling",
-           model: "CentreCross",
-           solid: !1,
-           harvestType: "cuttable",
-           itemTexture: "cherry_sapling"
+         ttb: 1800,
+         textureInfo: "planks_mango",
+         harvestType: "wood"
+       },
+       "Mango Leaves": {
+         displayName: {
+           translationKey: "item:mangoLeaves"
```

#### 633. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7080-L7084` → after: `L9000-L9006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9000-L9006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9000-L9006) · [Before (L7080-L7084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7080-L7084)

```diff
-         "Cherry Log|TreeBase|Cherry": {
-           ttb: 2400,
-           textureInfo: "log_cherry",
-           harvestType: "wood",
-           drops: "Cherry Log"
+         ttb: 350,
+         textureInfo: "leaves_mango",
+         harvestType: "cuttable"
+       },
+       "Mango Door": {
+         displayName: {
+           translationKey: "item:mangoDoor"
```

#### 634. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7086-L7090` → after: `L9008-L9091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9008-L9091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9008-L9091) · [Before (L7086-L7090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7086-L7090)

```diff
-         "Cherry Leaves|TreeCanopy": {
-           ttb: 350,
-           textureInfo: "leaves_cherry",
-           harvestType: "cuttable",
-           drops: "Cherry Leaves"
+         ttb: 3600,
+         itemTexture: "mango_door",
+         model: "door",
+         harvestType: "wood",
+         rootMetaDesc: "Mango Door|meta|rot1|closed",
+         particlesIgnoreBlack: !0,
+         blockModel: "Mango Door"
+       },
+       "Mango Door|meta|rot1|open": {
+         ttb: 3600,
+         harvestType: "wood"
+       },
+       "Mango Door|meta|rot2|closed": {
+         ttb: 3600,
+         harvestType: "wood"
+       },
+ ... (68 more added lines; see GitHub link above)
```

#### 635. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7092-L7126` → after: `L9093-L9136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9093-L9136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9093-L9136) · [Before (L7092-L7126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7092-L7126)

```diff
-         ...(0, ni.Zb)("Cherry Slab", {
-           displayName: {
-             translationKey: "item:cherrySlab"
-           },
-           ttb: 1200,
-           textureInfo: ["slab_cherry_side", "planks_cherry"],
-           texturePerSide: [0, 0, 1, 1, 0, 0],
-           model: "Slab",
-           harvestType: "wood",
-           slabFullBlock: "Cherry Wood Planks",
-           rootMetaDesc: "Cherry Slab|meta|rot1|bot"
-         }),
-         ...(0, ni.Tb)("Cherry Ladder", {
-           displayName: {
-             translationKey: "item:cherryLadder"
-           },
- ... (19 more removed lines; see GitHub link above)
+         ttb: 2800,
+         itemTexture: "mango_trapdoor",
+         model: "trapdoor",
+         harvestType: "wood",
+         rootMetaDesc: "Mango Trapdoor|meta|rot1|closed",
+         blockModel: "Mango Trapdoor",
+         heldItemScale: .5,
+         blockModelItem: !0
+       },
+       "Mango Trapdoor|meta|rot1|open": {
+         ttb: 2800,
+         harvestType: "wood",
+         solid: !1
+       },
+       "Mango Trapdoor|meta|rot2|closed": {
+         ttb: 2800,
+ ... (28 more added lines; see GitHub link above)
```

#### 636. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7128-L7135` → after: `L9138-L9159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9138-L9159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9138-L9159) · [Before (L7128-L7135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7128-L7135)

```diff
-         "Bouncy Bomb Block": {
-           displayName: {
-             translationKey: "item:bouncyBombBlock"
-           },
-           ttb: 1,
-           textureInfo: "bouncy_bomb_block",
-           harvestType: "rock",
-           unlitStandaloneMesh: !0
+         ttb: 1,
+         textureInfo: "mango_sapling",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         itemTexture: "mango_sapling"
+       },
+       "Mango Log|TreeBase|Mango": {
+         ttb: 2400,
+         textureInfo: "log_mango",
+         harvestType: "wood",
+         drops: "Mango Log"
+       },
+       "Mango Leaves|TreeCanopy": {
+         ttb: 350,
+         textureInfo: "leaves_mango",
+ ... (6 more added lines; see GitHub link above)
```

#### 637. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7137-L7144` → after: `L9161-L9171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9161-L9171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9161-L9171) · [Before (L7137-L7144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7137-L7144)

```diff
-         "Obby Rocket": {
-           displayName: {
-             translationKey: "item:rocket"
-           },
-           ttb: 1,
-           textureInfo: "rocket_block",
-           harvestType: "rock",
-           unlitStandaloneMesh: !0
+         ttb: 1200,
+         textureInfo: ["slab_mango_side", "planks_mango"],
+         texturePerSide: [0, 0, 1, 1, 0, 0],
+         model: "Slab",
+         harvestType: "wood",
+         slabFullBlock: "Mango Wood Planks",
+         rootMetaDesc: "Mango Slab|meta|rot1|bot"
+       }),
+       ...(0, MZ.Tb)("Mango Ladder", {
+         displayName: {
+           translationKey: "item:mangoLadder"
```

#### 638. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7146-L7162` → after: `L9173-L9186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9173-L9186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9173-L9186) · [Before (L7146-L7162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7146-L7162)

```diff
-         "Wood Spikes": {
-           displayName: {
-             translationKey: "item:woodSpikes"
-           },
-           ttb: 1200,
-           harvestType: "wood",
-           model: "CustomModel",
-           customModelInfo: {
-             yOffset: -2 / 16
-           },
-           itemTexture: "spikes_wood",
-           solid: !1,
-           modelScale: 10,
-           blockModel: "Spikes_Wood",
-           description: {
-             translationKey: "item:spikesDescription"
- ... (1 more removed lines; see GitHub link above)
+         ttb: 1e3,
+         itemTexture: "ladder_mango",
+         model: "rotatableOffset",
+         harvestType: "wood",
+         rootMetaDesc: "Mango Ladder|meta|rot1",
+         modelScale: 1,
+         solid: !1,
+         blockModel: "Mango Ladder",
+         heldItemScale: 1,
+         blockModelItem: !0
+       }),
+       "Mango Block": {
+         displayName: {
+           translationKey: "item:mangoBlock"
```

#### 639. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7164-L7180` → after: `L9188-L9195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9188-L9195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9188-L9195) · [Before (L7164-L7180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7164-L7180)

```diff
-         "Stone Spikes": {
-           displayName: {
-             translationKey: "item:stoneSpikes"
-           },
-           ttb: 1200,
-           harvestType: "rock",
-           model: "CustomModel",
-           customModelInfo: {
-             yOffset: -2 / 16
-           },
-           itemTexture: "spikes_stone",
-           solid: !1,
-           modelScale: 10,
-           blockModel: "Spikes_Stone",
-           description: {
-             translationKey: "item:spikesDescription"
- ... (1 more removed lines; see GitHub link above)
+         ttb: 600,
+         textureInfo: ["mango_block_side", "mango_block_top", "mango_block_bottom"],
+         texturePerSide: [0, 0, 1, 2, 0, 0],
+         harvestType: "wood"
+       },
+       "Banana Block": {
+         displayName: {
+           translationKey: "item:bananaBlock"
```

#### 640. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7182-L7198` → after: `L9197-L9204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9197-L9204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9197-L9204) · [Before (L7182-L7198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7182-L7198)

```diff
-         "Iron Spikes": {
-           displayName: {
-             translationKey: "item:ironSpikes"
-           },
-           ttb: 1200,
-           harvestType: "rock",
-           model: "CustomModel",
-           customModelInfo: {
-             yOffset: -2 / 16
-           },
-           itemTexture: "spikes_iron",
-           solid: !1,
-           modelScale: 10,
-           blockModel: "Spikes_Iron",
-           description: {
-             translationKey: "item:spikesDescription"
- ... (1 more removed lines; see GitHub link above)
+         ttb: 1200,
+         textureInfo: ["banana_block_side", "banana_block_top"],
+         texturePerSide: [0, 0, 1, 1, 0, 0],
+         harvestType: "wood"
+       },
+       "Banana Seeds": {
+         displayName: {
+           translationKey: "item:bananaSeeds"
```

#### 641. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7200-L7216` → after: `L9206-L9226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9206-L9226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9206-L9226) · [Before (L7200-L7216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7200-L7216)

```diff
-         "Gold Spikes": {
-           displayName: {
-             translationKey: "item:goldSpikes"
-           },
-           ttb: 1200,
-           harvestType: "rock",
-           model: "CustomModel",
-           customModelInfo: {
-             yOffset: -2 / 16
-           },
-           itemTexture: "spikes_gold",
-           solid: !1,
-           modelScale: 10,
-           blockModel: "Spikes_Gold",
-           description: {
-             translationKey: "item:spikesDescription"
- ... (1 more removed lines; see GitHub link above)
+         ttb: 400,
+         textureInfo: "banana_stem",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         itemTexture: "banana_seeds",
+         description: {
+           translationKey: "item:bananaSeedsDescription"
+         }
+       },
+       "Banana Seeds|Growing": {
+         ttb: 400,
+         textureInfo: "banana_stem",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+ ... (5 more added lines; see GitHub link above)
```

#### 642. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7218-L7234` → after: `L9228-L9248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9228-L9248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9228-L9248) · [Before (L7218-L7234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7218-L7234)

```diff
-         "Diamond Spikes": {
-           displayName: {
-             translationKey: "item:diamondSpikes"
-           },
-           ttb: 1200,
-           harvestType: "rock",
-           model: "CustomModel",
-           customModelInfo: {
-             yOffset: -2 / 16
-           },
-           itemTexture: "spikes_diamond",
-           solid: !1,
-           modelScale: 10,
-           blockModel: "Spikes_Diamond",
-           description: {
-             translationKey: "item:spikesDescription"
- ... (1 more removed lines; see GitHub link above)
+         ttb: 400,
+         textureInfo: ["attached_banana_stem_wrapper", "attached_banana_stem"],
+         model: "CustomPlanes|rotatable",
+         solid: !1,
+         harvestType: "cuttable",
+         drops: "Banana Seeds",
+         rootMetaDesc: "Attached Banana Stem|meta|rot1",
+         customPlanesInfo: [{
+           textureIdx: 0,
+           yRot: Math.PI / 4
+         }, {
+           textureIdx: 0,
+           yRot: 3 * Math.PI / 4
+         }, {
+           textureIdx: 1,
+           yRot: 3 * Math.PI / 2
+ ... (5 more added lines; see GitHub link above)
```

#### 643. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7236-L7252` → after: `L9250-L9259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9250-L9259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9250-L9259) · [Before (L7236-L7252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7236-L7252)

```diff
-         "Kill Spikes": {
-           displayName: {
-             translationKey: "item:killSpikes"
-           },
-           ttb: 1200,
-           harvestType: "rock",
-           model: "CustomModel",
-           customModelInfo: {
-             yOffset: -2 / 16
-           },
-           itemTexture: "spikes_kill",
-           solid: !1,
-           modelScale: 10,
-           blockModel: "Spikes_Kill",
-           description: {
-             translationKey: "item:killSpikesDescription"
- ... (1 more removed lines; see GitHub link above)
+         ttb: 225,
+         itemTexture: "dangling_rope",
+         model: "CustomModel",
+         harvestType: "cuttable",
+         solid: !1,
+         blockModel: "Dangling Rope",
+         modelScale: 10,
+         customModelInfo: {
+           yOffset: -.4375,
+           backFaceCulling: !0
```

#### 644. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7254-L7261` → after: `L9261-L9262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9261-L9262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9261-L9262) · [Before (L7254-L7261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7254-L7261)

```diff
-         "Corn Block": {
-           displayName: {
-             translationKey: "item:cornBlock"
-           },
-           ttb: 600,
-           textureInfo: ["corn_block_side", "corn_block_top", "corn_block_bottom"],
-           texturePerSide: [0, 0, 1, 2, 0, 0],
-           harvestType: "wood"
+         description: {
+           translationKey: "item:ceilingClimbableDescription"
```

#### 645. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7263-L7275` → after: `L9264-L9270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9264-L9270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9264-L9270) · [Before (L7263-L7275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7263-L7275)

```diff
-         "Corn Seeds": {
-           displayName: {
-             translationKey: "item:cornSeeds"
-           },
-           ttb: 400,
-           textureInfo: "corn_stage0",
-           model: "SquareSided",
-           solid: !1,
-           harvestType: "cuttable",
-           itemTexture: "corn_seeds",
-           description: {
-             translationKey: "item:cornSeedsDescription"
-           }
+         climbableInside: {
+           upForceScalar: .95
+         }
+       },
+       "Dangling Vine": {
+         displayName: {
+           translationKey: "item:danglingVine"
```

#### 646. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7277-L7293` → after: `L9272-L9281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9272-L9281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9272-L9281) · [Before (L7277-L7293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7277-L7293)

```diff
-         ...(0, ni.Fb)("Corn Seeds", {
-           displayName: {
-             translationKey: "item:cornSeeds"
-           },
-           ttb: 400,
-           model: "SquareSided",
-           solid: !1,
-           harvestType: "cuttable",
-           drops: "Corn Seeds"
-         }, ["corn_stage1"]),
-         "Corn Seeds|FreshlyGrown": {
-           ttb: 400,
-           textureInfo: "corn_stage2",
-           model: "SquareSided",
-           solid: !1,
-           harvestType: "cuttable",
- ... (1 more removed lines; see GitHub link above)
+         ttb: 225,
+         itemTexture: "dangling_vine",
+         model: "CustomModel",
+         harvestType: "cuttable",
+         solid: !1,
+         blockModel: "Dangling Vine",
+         modelScale: 10,
+         customModelInfo: {
+           yOffset: -.4375,
+           backFaceCulling: !0
```

#### 647. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7295-L7301` → after: `L9283-L9284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9283-L9284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9283-L9284) · [Before (L7295-L7301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7295-L7301)

```diff
-         "Corn Seeds|Growing": {
-           ttb: 400,
-           textureInfo: "corn_stage2",
-           model: "SquareSided",
-           solid: !1,
-           harvestType: "cuttable",
-           drops: "Corn Seeds"
+         description: {
+           translationKey: "item:ceilingClimbableDescription"
```

#### 648. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7303-L7322` → after: `L9286-L9294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9286-L9294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9286-L9294) · [Before (L7303-L7322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7303-L7322)

```diff
-         ...(0, ni.Fb)("Corn Plant", {
-           displayName: {
-             translationKey: "item:corn"
-           },
-           ttb: 400,
-           model: "SquareSided",
-           solid: !1,
-           harvestType: "cuttable",
-           drops: "Corn Seeds"
-         }, ["corn_stage0", "corn_stage1", "corn_stage2", "corn_stage3", "corn_stage4"]),
-         "Corn Plant": {
-           displayName: {
-             translationKey: "item:corn"
-           },
-           ttb: 400,
-           textureInfo: "corn_stage5",
- ... (4 more removed lines; see GitHub link above)
+         climbableInside: {
+           upForceScalar: .95
+         }
+       },
+       ...(0, MZ.yb)("Gorilla"),
+       ...(0, MZ.yb)("Wildcat"),
+       "Fruity Maple Leaves": {
+         displayName: {
+           translationKey: "item:fruityMapleLeaves"
```

#### 649. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7324-L7331` → after: `L9296-L9307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9296-L9307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9296-L9307) · [Before (L7324-L7331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7324-L7331)

```diff
-         "Corn Plant|FreshlyGrown": {
-           ttb: 400,
-           textureInfo: "corn_stage5",
-           model: "SquareSided",
-           solid: !1,
-           harvestType: "cuttable",
-           drops: "Corn Seeds",
-           onMinedAura: 10
+         ttb: 350,
+         textureInfo: "leaves_maple_fruity",
+         harvestType: "cuttable",
+         drops: null,
+         specialToolDrop: {
+           tool: "Shears",
+           drops: "Fruity Maple Leaves"
+         }
+       },
+       "Pine Cone Leaves": {
+         displayName: {
+           translationKey: "item:pineConeLeaves"
```

#### 650. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7333-L7357` → after: `L9309-L9320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9309-L9320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9309-L9320) · [Before (L7333-L7357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7333-L7357)

```diff
-         ...(0, ni.Xb)("Loot Chest", {
-           displayName: {
-             translationKey: "item:chest"
-           },
-           ttb: 3e3,
-           textureInfo: ["chest_front", "chest_side", "chest_top[rot[1", "chest_top[rot[2", "chest_top[rot[3", "chest_top[rot[4", "chest_back"],
-           harvestType: "wood",
-           rootMetaDesc: "Loot Chest|meta|rot1",
-           drops: "Chest"
-         }, [
-           [1, 1, 2, 2, 0, 6],
-           [0, 6, 3, 3, 1, 1],
-           [1, 1, 4, 4, 6, 0],
-           [6, 0, 5, 5, 1, 1]
-         ]),
-         "Melting Ice": {
- ... (9 more removed lines; see GitHub link above)
+         ttb: 350,
+         textureInfo: "leaves_pine_cone",
+         harvestType: "cuttable",
+         drops: null,
+         specialToolDrop: {
+           tool: "Shears",
+           drops: "Pine Cone Leaves"
+         }
+       },
+       "Fruity Plum Leaves": {
+         displayName: {
+           translationKey: "item:fruityPlumLeaves"
```

#### 651. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7359-L7365` → after: `L9322-L9333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9322-L9333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9322-L9333) · [Before (L7359-L7365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7359-L7365)

```diff
-         "Melting Ice|Breaking": {
-           ttb: 200,
-           textureInfo: "melting_ice",
-           harvestType: "rock",
-           harvestLevel: 0,
-           stoodOnSpeedMultiplier: 1.4,
-           drops: null
+         ttb: 350,
+         textureInfo: "leaves_plum_fruity",
+         harvestType: "cuttable",
+         drops: null,
+         specialToolDrop: {
+           tool: "Shears",
+           drops: "Fruity Plum Leaves"
+         }
+       },
+       "Fruity Palm Leaves": {
+         displayName: {
+           translationKey: "item:fruityPalmLeaves"
```

#### 652. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7367-L7780` → after: `L9335-L9346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9335-L9346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9335-L9346) · [Before (L7367-L7780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7367-L7780)

```diff
-         ...(0, ni.J)((ii => `${ii} Paintball Explosive`), {
-           textureInfo: ii => [`explosive_paint_${(0,qi.Cd)(ii)}_side`, `explosive_paint_${(0,qi.Cd)(ii)}_top`],
-           texturePerSide: [0, 0, 1, 1, 0, 0],
-           harvestType: "cuttable",
-           ttb: 50
-         }),
-         ...(0, ni.J)((ii => `${ii} Quick Paintball Explosive`), {
-           textureInfo: ii => `explosive_paint_quick_${(0,qi.Cd)(ii)}`,
-           harvestType: "cuttable",
-           ttb: 50
-         }),
-         ...(0, ni.J)((ii => `${ii} Seeking Paintball Explosive`), {
-           textureInfo: ii => `explosive_paint_seeking_${(0,qi.Cd)(ii)}`,
-           harvestType: "cuttable",
-           ttb: 50
-         }),
- ... (398 more removed lines; see GitHub link above)
+         ttb: 350,
+         textureInfo: "leaves_palm_fruity",
+         harvestType: "cuttable",
+         drops: null,
+         specialToolDrop: {
+           tool: "Shears",
+           drops: "Fruity Palm Leaves"
+         }
+       },
+       "Fruity Pear Leaves": {
+         displayName: {
+           translationKey: "item:fruityPearLeaves"
```

#### 653. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7782-L7793` → after: `L9348-L9359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9348-L9359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9348-L9359) · [Before (L7782-L7793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7782-L7793)

```diff
-         "Timed Spike Bomb Block|Flashing": {
-           ttb: 3e4,
-           itemTexture: "timed_spike_bomb",
-           harvestType: "rock",
-           drops: null,
-           modelScale: 10,
-           model: "CustomModel",
-           blockModel: "Timed Spike Bomb Block",
-           solid: !1,
-           customModelInfo: {
-             emissiveColor: [255, 255, 255]
-           }
+         ttb: 350,
+         textureInfo: "leaves_pear_fruity",
+         harvestType: "cuttable",
+         drops: null,
+         specialToolDrop: {
+           tool: "Shears",
+           drops: "Fruity Pear Leaves"
+         }
+       },
+       "Fruity Cherry Leaves": {
+         displayName: {
+           translationKey: "item:fruityCherryLeaves"
```

#### 654. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7795-L7807` → after: `L9361-L9372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9361-L9372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9361-L9372) · [Before (L7795-L7807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7795-L7807)

```diff
-         Lava: {
-           displayName: {
-             translationKey: "item:lava"
-           },
-           textureInfo: {
-             colour: [.95, .4, .05, .95],
-             animTextures: ["lava0", "lava1", "lava2", "lava3", "lava4", "lava5", "lava6", "lava7"],
-             animationInterval: 800
-           },
-           lP: !0,
-           drops: null,
-           harvestType: "rock",
-           ZH: [14, 8, 2]
+         ttb: 350,
+         textureInfo: "leaves_cherry_fruity",
+         harvestType: "cuttable",
+         drops: null,
+         specialToolDrop: {
+           tool: "Shears",
+           drops: "Fruity Cherry Leaves"
+         }
+       },
+       "Fruity Mango Leaves": {
+         displayName: {
+           translationKey: "item:fruityMangoLeaves"
```

#### 655. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7809-L7823` → after: `L9374-L9387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9374-L9387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9374-L9387) · [Before (L7809-L7823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7809-L7823)

```diff
-         "Fat Brown Mushroom": {
-           displayName: {
-             translationKey: "item:fatBrownMushroom"
-           },
-           ttb: 1200,
-           itemTexture: "fatBrownMushroom",
-           harvestType: "cuttable",
-           blockModel: "Fat Brown Mushroom",
-           blockModelItem: !0,
-           model: "CustomModel",
-           modelScale: 10,
-           heldItemScale: 10,
-           description: {
-             translationKey: "item:fatMushroomDescription"
-           }
+         ttb: 350,
+         textureInfo: "leaves_mango_fruity",
+         harvestType: "cuttable",
+         drops: null,
+         specialToolDrop: {
+           tool: "Shears",
+           drops: "Fruity Mango Leaves"
+         }
+       },
+       ...(0, MZ.yb)("Draugr Huntress"),
+       ...(0, MZ.yb)("Magma Golem"),
+       "Black Portal": {
+         displayName: {
+           translationKey: "item:blackPortal"
```

#### 656. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7825-L7839` → after: `L9389-L9392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9389-L9392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9389-L9392) · [Before (L7825-L7839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7825-L7839)

```diff
-         "Fat Red Mushroom": {
-           displayName: {
-             translationKey: "item:fatRedMushroom"
-           },
-           ttb: 1200,
-           itemTexture: "fatRedMushroom",
-           harvestType: "cuttable",
-           blockModel: "Fat Red Mushroom",
-           blockModelItem: !0,
-           model: "CustomModel",
-           modelScale: 10,
-           heldItemScale: 10,
-           description: {
-             translationKey: "item:fatMushroomDescription"
-           }
+         textureInfo: {
+           animTextures: ["black_portal0", "black_portal1", "black_portal2", "black_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 657. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7841-L7848` → after: `L9394-L9401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9394-L9401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9394-L9401) · [Before (L7841-L7848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7841-L7848)

```diff
-         "Chili Pepper Block": {
-           displayName: {
-             translationKey: "item:chiliPepperBlock"
-           },
-           ttb: 600,
-           textureInfo: ["chili_pepper_block_side", "chili_pepper_block_top", "chili_pepper_block_bottom"],
-           texturePerSide: [0, 0, 1, 2, 0, 0],
-           harvestType: "wood"
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Black")
+       },
+       "Blue Portal": {
+         displayName: {
+           translationKey: "item:bluePortal"
```

#### 658. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7850-L7866` → after: `L9403-L9406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9403-L9406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9403-L9406) · [Before (L7850-L7866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7850-L7866)

```diff
-         "Chili Pepper Seeds": {
-           displayName: {
-             translationKey: "item:chiliPepperSeeds"
-           },
-           ttb: 400,
-           itemTexture: "chili_pepper_seeds",
-           model: "CustomModel",
-           modelScale: 10,
-           customModelInfo: {
-             yOffset: -.4375
-           },
-           harvestType: "cuttable",
-           solid: !1,
-           blockModel: "chili_pepper_stage0_model",
-           description: {
-             translationKey: "item:chiliPepperSeedsDescription"
- ... (1 more removed lines; see GitHub link above)
+         textureInfo: {
+           animTextures: ["blue_portal0", "blue_portal1", "blue_portal2", "blue_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 659. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7868-L7878` → after: `L9408-L9415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9408-L9415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9408-L9415) · [Before (L7868-L7878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7868-L7878)

```diff
-         "Chili Pepper Plant_stage1": {
-           ttb: 400,
-           model: "CustomModel",
-           modelScale: 10,
-           customModelInfo: {
-             yOffset: -.4375
-           },
-           harvestType: "cuttable",
-           solid: !1,
-           blockModel: "chili_pepper_stage1_model",
-           drops: "Chili Pepper Seeds"
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Blue")
+       },
+       "Brown Portal": {
+         displayName: {
+           translationKey: "item:brownPortal"
```

#### 660. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7880-L7890` → after: `L9417-L9420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9417-L9420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9417-L9420) · [Before (L7880-L7890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7880-L7890)

```diff
-         "Chili Pepper Plant_stage2": {
-           ttb: 400,
-           model: "CustomModel",
-           modelScale: 10,
-           customModelInfo: {
-             yOffset: -.4375
-           },
-           harvestType: "cuttable",
-           solid: !1,
-           blockModel: "chili_pepper_stage2_model",
-           drops: "Chili Pepper Seeds"
+         textureInfo: {
+           animTextures: ["brown_portal0", "brown_portal1", "brown_portal2", "brown_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 661. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7892-L7902` → after: `L9422-L9429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9422-L9429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9422-L9429) · [Before (L7892-L7902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7892-L7902)

```diff
-         "Chili Pepper Plant_stage3": {
-           ttb: 400,
-           model: "CustomModel",
-           modelScale: 10,
-           customModelInfo: {
-             yOffset: -.4375
-           },
-           harvestType: "cuttable",
-           solid: !1,
-           blockModel: "chili_pepper_stage3_model",
-           drops: "Chili Pepper Seeds"
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Brown")
+       },
+       "Cyan Portal": {
+         displayName: {
+           translationKey: "item:cyanPortal"
```

#### 662. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7904-L7914` → after: `L9431-L9434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9431-L9434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9431-L9434) · [Before (L7904-L7914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7904-L7914)

```diff
-         "Chili Pepper Plant_stage4": {
-           ttb: 400,
-           model: "CustomModel",
-           modelScale: 10,
-           customModelInfo: {
-             yOffset: -.4375
-           },
-           harvestType: "cuttable",
-           solid: !1,
-           blockModel: "chili_pepper_stage4_model",
-           drops: "Chili Pepper Seeds"
+         textureInfo: {
+           animTextures: ["cyan_portal0", "cyan_portal1", "cyan_portal2", "cyan_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 663. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7916-L7926` → after: `L9436-L9443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9436-L9443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9436-L9443) · [Before (L7916-L7926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7916-L7926)

```diff
-         "Chili Pepper Plant": {
-           ttb: 400,
-           model: "CustomModel",
-           modelScale: 10,
-           customModelInfo: {
-             yOffset: -.4375
-           },
-           harvestType: "cuttable",
-           solid: !1,
-           blockModel: "chili_pepper_stage5_model",
-           drops: "Chili Pepper Seeds"
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Cyan")
+       },
+       "Gray Portal": {
+         displayName: {
+           translationKey: "item:grayPortal"
```

#### 664. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7928-L7939` → after: `L9445-L9448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9445-L9448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9445-L9448) · [Before (L7928-L7939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7928-L7939)

```diff
-         "Chili Pepper Plant|FreshlyGrown": {
-           ttb: 400,
-           model: "CustomModel",
-           modelScale: 10,
-           customModelInfo: {
-             yOffset: -.4375
-           },
-           harvestType: "cuttable",
-           solid: !1,
-           blockModel: "chili_pepper_stage5_model",
-           drops: "Chili Pepper Seeds",
-           onMinedAura: 10
+         textureInfo: {
+           animTextures: ["gray_portal0", "gray_portal1", "gray_portal2", "gray_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 665. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7941-L7958` → after: `L9450-L9457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9450-L9457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9450-L9457) · [Before (L7941-L7958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7941-L7958)

```diff
-         "Chili Pepper Seeds|Lava": {
-           displayName: {
-             translationKey: "item:chiliPepperSeeds"
-           },
-           ttb: 400,
-           itemTexture: "chili_pepper_seeds",
-           model: "CustomModel",
-           modelScale: 10,
-           customModelInfo: {
-             yOffset: -.4375
-           },
-           harvestType: "cuttable",
-           solid: !1,
-           blockModel: "chili_pepper_stage0_lava_model",
-           description: {
-             translationKey: "item:chiliPepperSeedsDescription"
- ... (2 more removed lines; see GitHub link above)
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Gray")
+       },
+       "Green Portal": {
+         displayName: {
+           translationKey: "item:greenPortal"
```

#### 666. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7960-L7970` → after: `L9459-L9462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9459-L9462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9459-L9462) · [Before (L7960-L7970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7960-L7970)

```diff
-         "Chili Pepper Plant_stage1|Lava": {
-           ttb: 400,
-           model: "CustomModel",
-           modelScale: 10,
-           customModelInfo: {
-             yOffset: -.4375
-           },
-           harvestType: "cuttable",
-           solid: !1,
-           blockModel: "chili_pepper_stage1_lava_model",
-           drops: "Chili Pepper Seeds"
+         textureInfo: {
+           animTextures: ["green_portal0", "green_portal1", "green_portal2", "green_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 667. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7972-L7982` → after: `L9464-L9471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9464-L9471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9464-L9471) · [Before (L7972-L7982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7972-L7982)

```diff
-         "Chili Pepper Plant_stage2|Lava": {
-           ttb: 400,
-           model: "CustomModel",
-           modelScale: 10,
-           customModelInfo: {
-             yOffset: -.4375
-           },
-           harvestType: "cuttable",
-           solid: !1,
-           blockModel: "chili_pepper_stage2_lava_model",
-           drops: "Chili Pepper Seeds"
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Green")
+       },
+       "Grey Portal": {
+         displayName: {
+           translationKey: "item:greyPortal"
```

#### 668. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7984-L7994` → after: `L9473-L9476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9473-L9476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9473-L9476) · [Before (L7984-L7994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7984-L7994)

```diff
-         "Chili Pepper Plant_stage3|Lava": {
-           ttb: 400,
-           model: "CustomModel",
-           modelScale: 10,
-           customModelInfo: {
-             yOffset: -.4375
-           },
-           harvestType: "cuttable",
-           solid: !1,
-           blockModel: "chili_pepper_stage3_lava_model",
-           drops: "Chili Pepper Seeds"
+         textureInfo: {
+           animTextures: ["grey_portal0", "grey_portal1", "grey_portal2", "grey_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 669. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L7996-L8006` → after: `L9478-L9485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9478-L9485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9478-L9485) · [Before (L7996-L8006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L7996-L8006)

```diff
-         "Chili Pepper Plant_stage4|Lava": {
-           ttb: 400,
-           model: "CustomModel",
-           modelScale: 10,
-           customModelInfo: {
-             yOffset: -.4375
-           },
-           harvestType: "cuttable",
-           solid: !1,
-           blockModel: "chili_pepper_stage4_lava_model",
-           drops: "Chili Pepper Seeds"
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Grey")
+       },
+       "Light Blue Portal": {
+         displayName: {
+           translationKey: "item:lightbluePortal"
```

#### 670. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8008-L8018` → after: `L9487-L9490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9487-L9490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9487-L9490) · [Before (L8008-L8018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8008-L8018)

```diff
-         "Chili Pepper Plant_stage5": {
-           ttb: 400,
-           model: "CustomModel",
-           modelScale: 10,
-           customModelInfo: {
-             yOffset: -.4375
-           },
-           harvestType: "cuttable",
-           solid: !1,
-           blockModel: "chili_pepper_stage5_model",
-           drops: "Chili Pepper Seeds"
+         textureInfo: {
+           animTextures: ["lightblue_portal0", "lightblue_portal1", "lightblue_portal2", "lightblue_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 671. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8020-L8030` → after: `L9492-L9499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9492-L9499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9492-L9499) · [Before (L8020-L8030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8020-L8030)

```diff
-         "Chili Pepper Plant_stage5|Lava": {
-           ttb: 400,
-           model: "CustomModel",
-           modelScale: 10,
-           customModelInfo: {
-             yOffset: -.4375
-           },
-           harvestType: "cuttable",
-           solid: !1,
-           blockModel: "chili_pepper_stage5_lava_model",
-           drops: "Chili Pepper Seeds"
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Light Blue")
+       },
+       "Light Gray Portal": {
+         displayName: {
+           translationKey: "item:lightgrayPortal"
```

#### 672. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8032-L8043` → after: `L9501-L9504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9501-L9504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9501-L9504) · [Before (L8032-L8043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8032-L8043)

```diff
-         "Chili Pepper Plant|Lava|FreshlyGrown": {
-           ttb: 400,
-           model: "CustomModel",
-           modelScale: 10,
-           customModelInfo: {
-             yOffset: -.4375
-           },
-           harvestType: "cuttable",
-           solid: !1,
-           blockModel: "chili_pepper_stage6_lava_model",
-           drops: "Chili Pepper Seeds",
-           onMinedAura: 20
+         textureInfo: {
+           animTextures: ["lightgray_portal0", "lightgray_portal1", "lightgray_portal2", "lightgray_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 673. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8045-L8054` → after: `L9506-L9513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9506-L9513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9506-L9513) · [Before (L8045-L8054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8045-L8054)

```diff
-         "Code Block": {
-           displayName: {
-             translationKey: "item:codeBlock"
-           },
-           ttb: 5e11,
-           textureInfo: "code_block",
-           soundType: {
-             break: "stone",
-             place: "stone"
-           }
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Light Gray")
+       },
+       "Lime Portal": {
+         displayName: {
+           translationKey: "item:limePortal"
```

#### 674. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8056-L8063` → after: `L9515-L9518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9515-L9518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9515-L9518) · [Before (L8056-L8063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8056-L8063)

```diff
-         "Toxin Ball Block": {
-           displayName: {
-             translationKey: "item:toxinBallBlock"
-           },
-           ttb: 1,
-           textureInfo: "toxin_ball_block",
-           harvestType: "rock",
-           unlitStandaloneMesh: !0
+         textureInfo: {
+           animTextures: ["lime_portal0", "lime_portal1", "lime_portal2", "lime_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 675. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8065-L8186` → after: `L9520-L9527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9520-L9527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9520-L9527) · [Before (L8065-L8186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8065-L8186)

```diff
-         ...(0, ni.J)((ii => `Spawn Block (${ii})`), {
-           displayName: ii => ({
-             translationKey: `item:${(0,qi.Bd)(ii)}SpawnBlock`
-           }),
-           ttb: 1500,
-           textureInfo: ii => [`${(0,qi.Cd)(ii)}_spawn_block_top[rot[1`, `${(0,qi.Cd)(ii)}_spawn_block_top[rot[2`, `${(0,qi.Cd)(ii)}_spawn_block_top[rot[3`, `${(0,qi.Cd)(ii)}_spawn_block_top[rot[4`, `${(0,qi.Cd)(ii)}_spawn_block_side`],
-           texturePerSide: [4, 4, 2, 4, 4, 4],
-           harvestType: "rock",
-           rootMetaDesc: ii => `Spawn Block (${ii})|meta|rot1`,
-           description: {
-             translationKey: "item:spawnBlockDescription"
-           }
-         }),
-         ...(0, ni.J)((ii => `Spawn Block (${ii})|meta|rot2`), {
-           ttb: 1500,
-           textureInfo: ii => [`${(0,qi.Cd)(ii)}_spawn_block_top[rot[1`, `${(0,qi.Cd)(ii)}_spawn_block_top[rot[2`, `${(0,qi.Cd)(ii)}_spawn_block_top[rot[3`, `${(0,qi.Cd)(ii)}_spawn_block_top[rot[4`, `${(0,qi.Cd)(ii)}_spawn_block_side`],
- ... (106 more removed lines; see GitHub link above)
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Lime")
+       },
+       "Magenta Portal": {
+         displayName: {
+           translationKey: "item:magentaPortal"
```

#### 676. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8188-L8198` → after: `L9529-L9532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9529-L9532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9529-L9532) · [Before (L8188-L8198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8188-L8198)

```diff
-         "Generator Spawn Block (Moonstone)": {
-           displayName: {
-             translationKey: "item:moonstoneGeneratorSpawnBlock"
-           },
-           ttb: 1500,
-           textureInfo: ["moonstone_gen_spawn_top", "moonstone_gen_spawn_side"],
-           texturePerSide: [1, 1, 0, 0, 1, 1],
-           harvestType: "rock",
-           description: {
-             translationKey: "item:moonstoneGeneratorSpawnBlockDescription"
-           }
+         textureInfo: {
+           animTextures: ["magenta_portal0", "magenta_portal1", "magenta_portal2", "magenta_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 677. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8200-L8210` → after: `L9534-L9541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9534-L9541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9534-L9541) · [Before (L8200-L8210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8200-L8210)

```diff
-         "Generator Spawn Block (Ore)": {
-           displayName: {
-             translationKey: "item:oreGeneratorSpawnBlock"
-           },
-           ttb: 1500,
-           textureInfo: ["ore_gen_spawn_top", "ore_gen_spawn_side"],
-           texturePerSide: [1, 1, 0, 0, 1, 1],
-           harvestType: "rock",
-           description: {
-             translationKey: "item:oreGeneratorSpawnBlockDescription"
-           }
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Magenta")
+       },
+       "Orange Portal": {
+         displayName: {
+           translationKey: "item:orangePortal"
```

#### 678. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8212-L8222` → after: `L9543-L9546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9543-L9546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9543-L9546) · [Before (L8212-L8222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8212-L8222)

```diff
-         "Goal Block (Red)": {
-           displayName: {
-             translationKey: "item:redGoalBlock"
-           },
-           ttb: 1500,
-           textureInfo: ["explosive_paint_red_top", "red_spawn_block_top[rot[3"],
-           texturePerSide: [1, 1, 0, 0, 1, 1],
-           harvestType: "rock",
-           description: {
-             translationKey: "item:goalBlockDescription"
-           }
+         textureInfo: {
+           animTextures: ["orange_portal0", "orange_portal1", "orange_portal2", "orange_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 679. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8224-L8234` → after: `L9548-L9555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9548-L9555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9548-L9555) · [Before (L8224-L8234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8224-L8234)

```diff
-         "Goal Block (Blue)": {
-           displayName: {
-             translationKey: "item:blueGoalBlock"
-           },
-           ttb: 1500,
-           textureInfo: ["explosive_paint_blue_top", "blue_spawn_block_top[rot[3"],
-           texturePerSide: [1, 1, 0, 0, 1, 1],
-           harvestType: "rock",
-           description: {
-             translationKey: "item:goalBlockDescription"
-           }
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Orange")
+       },
+       "Pink Portal": {
+         displayName: {
+           translationKey: "item:pinkPortal"
```

#### 680. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8236-L8245` → after: `L9557-L9560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9557-L9560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9557-L9560) · [Before (L8236-L8245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8236-L8245)

```diff
-         "Finish Block": {
-           displayName: {
-             translationKey: "item:finishBlock"
-           },
-           ttb: 1500,
-           textureInfo: "finish_block",
-           harvestType: "rock",
-           description: {
-             translationKey: "item:finishBlockDescription"
-           }
+         textureInfo: {
+           animTextures: ["pink_portal0", "pink_portal1", "pink_portal2", "pink_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 681. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8247-L8257` → after: `L9562-L9569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9562-L9569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9562-L9569) · [Before (L8247-L8257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8247-L8257)

```diff
-         "Drop Location Block": {
-           displayName: {
-             translationKey: "item:dropLocationBlock"
-           },
-           ttb: 1500,
-           textureInfo: ["drop_location_block_top", "drop_location_block_side"],
-           texturePerSide: [1, 1, 0, 0, 1, 1],
-           harvestType: "rock",
-           description: {
-             translationKey: "item:dropLocationBlockDescription"
-           }
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Pink")
+       },
+       "Purple Portal": {
+         displayName: {
+           translationKey: "item:purplePortal"
```

#### 682. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8259-L8268` → after: `L9571-L9574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9571-L9574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9571-L9574) · [Before (L8259-L8268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8259-L8268)

```diff
-         "Obby Death Block": {
-           displayName: {
-             translationKey: "item:obbyDeathBlock"
-           },
-           ttb: 1500,
-           textureInfo: "obby_death_block",
-           harvestType: "rock",
-           description: {
-             translationKey: "item:obbyDeathBlockDescription"
-           }
+         textureInfo: {
+           animTextures: ["purple_portal0", "purple_portal1", "purple_portal2", "purple_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 683. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8270-L8279` → after: `L9576-L9583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9576-L9583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9576-L9583) · [Before (L8270-L8279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8270-L8279)

```diff
-         "Obby Absorb Block": {
-           displayName: {
-             translationKey: "item:obbyAbsorbBlock"
-           },
-           ttb: 1500,
-           textureInfo: "obby_absorb_block",
-           harvestType: "rock",
-           description: {
-             translationKey: "item:obbyAbsorbBlockDescription"
-           }
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Purple")
+       },
+       "Red Portal": {
+         displayName: {
+           translationKey: "item:redPortal"
```

#### 684. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8281-L8290` → after: `L9585-L9588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9585-L9588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9585-L9588) · [Before (L8281-L8290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8281-L8290)

```diff
-         "Obby Absorb Death Block": {
-           displayName: {
-             translationKey: "item:obbyAbsorbDeathBlock"
-           },
-           ttb: 1500,
-           textureInfo: "obby_absorb_death_block",
-           harvestType: "rock",
-           description: {
-             translationKey: "item:obbyAbsorbDeathBlockDescription"
-           }
+         textureInfo: {
+           animTextures: ["red_portal0", "red_portal1", "red_portal2", "red_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 685. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8292-L8299` → after: `L9590-L9597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9590-L9597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9590-L9597) · [Before (L8292-L8299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8292-L8299)

```diff
-         "Bone Block": {
-           displayName: {
-             translationKey: "item:boneBlock"
-           },
-           ttb: 960,
-           textureInfo: ["bone_block_side", "bone_block_top"],
-           texturePerSide: [0, 0, 1, 1, 0, 0],
-           harvestType: "rock"
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Red")
+       },
+       "White Portal": {
+         displayName: {
+           translationKey: "item:whitePortal"
```

#### 686. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8301-L8326` → after: `L9599-L9602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9599-L9602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9599-L9602) · [Before (L8301-L8326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8301-L8326)

```diff
-         ...(0, ni.qb)("Pig"),
-         ...(0, ni.qb)("Cow"),
-         ...(0, ni.qb)("Sheep"),
-         ...(0, ni.qb)("Cave Golem"),
-         ...(0, ni.qb)("Draugr Zombie"),
-         ...(0, ni.qb)("Draugr Skeleton"),
-         "Empty Spawner Block": {
-           displayName: {
-             translationKey: "item:emptyMobSpawnerBlock"
-           },
-           description: {
-             translationKey: "item:emptyMobSpawnerBlockDescription"
-           },
-           itemTexture: "empty_spawner_block_icon",
-           ttb: 5e3,
-           textureInfo: ["mob_spawner_block_empty_side", "mob_spawner_block_top"],
- ... (10 more removed lines; see GitHub link above)
+         textureInfo: {
+           animTextures: ["white_portal0", "white_portal1", "white_portal2", "white_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 687. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8328-L8337` → after: `L9604-L9611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9604-L9611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9604-L9611) · [Before (L8328-L8337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8328-L8337)

```diff
-         ...(0, ni.qb)("Frost Golem"),
-         ...(0, ni.qb)("Frost Zombie"),
-         ...(0, ni.qb)("Frost Skeleton"),
-         "Snowy Messy Stone": {
-           displayName: {
-             translationKey: "item:snowyMessyStone"
-           },
-           ttb: 1800,
-           textureInfo: "snowy_messy_stone",
-           harvestType: "rock"
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("White")
+       },
+       "Yellow Portal": {
+         displayName: {
+           translationKey: "item:yellowPortal"
```

#### 688. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8339-L8362` → after: `L9613-L9616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9613-L9616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9613-L9616) · [Before (L8339-L8362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8339-L8362)

```diff
-         ...(0, ni.Zb)("Snowy Stone Slab", {
-           displayName: {
-             translationKey: "item:snowyStoneSlab"
-           },
-           ttb: 1200,
-           textureInfo: ["snowy_messy_stone_side", "snowy_messy_stone"],
-           texturePerSide: [0, 0, 1, 1, 0, 0],
-           model: "Slab",
-           harvestType: "rock",
-           slabFullBlock: "Snowy Messy Stone",
-           rootMetaDesc: "Snowy Stone Slab|meta|rot1|bot"
-         }),
-         ...(0, ni.qb)("Draugr Knight"),
-         "Packed Snow": {
-           displayName: {
-             translationKey: "item:packedSnow"
- ... (8 more removed lines; see GitHub link above)
+         textureInfo: {
+           animTextures: ["yellow_portal0", "yellow_portal1", "yellow_portal2", "yellow_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 689. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8364-L8370` → after: `L9618-L9625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9618-L9625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9618-L9625) · [Before (L8364-L8370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8364-L8370)

```diff
-         "Carved Messy Stone": {
-           displayName: {
-             translationKey: "item:carvedMessyStone"
-           },
-           ttb: 1800,
-           textureInfo: "carved_messy_stone",
-           harvestType: "rock"
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Yellow")
+       },
+       "Leather Block": {
+         displayName: {
+           translationKey: "item:leatherBlock"
```

#### 690. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8372-L8386` → after: `L9627-L9639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9627-L9639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9627-L9639) · [Before (L8372-L8386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8372-L8386)

```diff
-         "Spectral Grass": {
-           displayName: {
-             translationKey: "item:spectralGrass"
-           },
-           ttb: 1,
-           textureInfo: "spectral_grass",
-           model: "CentreCross",
-           solid: !1,
-           drops: null,
-           harvestType: "cuttable",
-           specialToolDrop: {
-             tool: "Shears",
-             drops: "Spectral Grass"
-           },
-           canBePlacedOver: !0
+         ttb: 960,
+         textureInfo: ["leather_block_side", "leather_block_top"],
+         texturePerSide: [0, 0, 1, 1, 0, 0],
+         harvestType: "cuttable",
+         soundType: {
+           break: "cloth",
+           place: "cloth"
+         }
+       },
+       ...(0, MZ.yb)("Horse"),
+       "Tomato Plant": {
+         displayName: {
+           translationKey: "item:tomato"
```

#### 691. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8388-L8394` → after: `L9641-L9650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9641-L9650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9641-L9650) · [Before (L8388-L8394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8388-L8394)

```diff
-         "Spectral Log": {
-           displayName: {
-             translationKey: "item:spectralLog"
-           },
-           ttb: 2400,
-           textureInfo: "log_spectral",
-           harvestType: "wood"
+         ttb: 400,
+         textureInfo: "tomato_plant_stage0",
+         itemTexture: "tomato_plant_stage0",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable"
+       },
+       ...(0, MZ.Gb)("Tomato Plant", {
+         displayName: {
+           translationKey: "item:tomato"
```

#### 692. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8396-L8402` → after: `L9652-L9664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9652-L9664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9652-L9664) · [Before (L8396-L8402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8396-L8402)

```diff
-         "Barkless Spectral Log": {
-           displayName: {
-             translationKey: "item:barklessSpectralLog"
-           },
-           ttb: 2e3,
-           textureInfo: "stripped_spectral_log",
-           harvestType: "wood"
+         ttb: 400,
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         drops: null
+       }, ["tomato_plant_stage1"], {
+         1: {
+           itemTexture: "tomato_plant_stage1"
+         }
+       }),
+       "Tomato Plant|FreshlyGrown": {
+         displayName: {
+           translationKey: "item:tomato"
```

#### 693. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8404-L8408` → after: `L9666-L9676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9666-L9676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9666-L9676) · [Before (L8404-L8408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8404-L8408)

```diff
-         "Barkless Spectral Log|TreeBase|Spectral": {
-           ttb: 2e3,
-           textureInfo: "stripped_spectral_log",
-           harvestType: "wood",
-           drops: "Barkless Spectral Log"
+         ttb: 400,
+         textureInfo: "tomato_plant_stage2",
+         itemTexture: "tomato_plant_stage2",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         onMinedAura: 5
+       },
+       "Tomato Plant|Top|FreshlyGrown": {
+         displayName: {
+           translationKey: "item:tomato"
```

#### 694. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8410-L8416` → after: `L9678-L9688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9678-L9688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9678-L9688) · [Before (L8410-L8416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8410-L8416)

```diff
-         "Spectral Wood Planks": {
-           displayName: {
-             translationKey: "item:spectralWoodPlanks"
-           },
-           ttb: 1800,
-           textureInfo: "planks_spectral",
-           harvestType: "wood"
+         ttb: 400,
+         textureInfo: "tomato_plant_stage2_top",
+         itemTexture: "tomato_plant_stage2_top",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         onMinedAura: 5
+       },
+       "Carrot Plant": {
+         displayName: {
+           translationKey: "item:carrotSeeds"
```

#### 695. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8418-L8424` → after: `L9690-L9703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9690-L9703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9690-L9703) · [Before (L8418-L8424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8418-L8424)

```diff
-         "Spectral Leaves": {
-           displayName: {
-             translationKey: "item:spectralLeaves"
-           },
-           ttb: 350,
-           textureInfo: "leaves_spectral",
-           harvestType: "cuttable"
+         ttb: 400,
+         textureInfo: "carrot_plant_stage0",
+         itemTexture: "carrot_seeds",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         drops: "Carrot Seeds",
+         description: {
+           translationKey: "item:carrotSeedsDescription"
+         }
+       },
+       ...(0, MZ.Gb)("Carrot Plant", {
+         displayName: {
+           translationKey: "item:carrotSeeds"
```

#### 696. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8426-L8436` → after: `L9705-L9717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9705-L9717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9705-L9717) · [Before (L8426-L8436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8426-L8436)

```diff
-         "Spectral Door": {
-           displayName: {
-             translationKey: "item:spectralDoor"
-           },
-           ttb: 3600,
-           itemTexture: "spectral_door",
-           model: "door",
-           harvestType: "wood",
-           rootMetaDesc: "Spectral Door|meta|rot1|closed",
-           particlesIgnoreBlack: !0,
-           blockModel: "Spectral Door"
+         ttb: 400,
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         itemTexture: "carrot_seeds",
+         drops: "Carrot Seeds",
+         description: {
+           translationKey: "item:carrotSeedsDescription"
+         }
+       }, ["carrot_plant_stage1"]),
+       "Carrot Plant|FreshlyGrown": {
+         displayName: {
+           translationKey: "item:carrotSeeds"
```

#### 697. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8438-L8440` → after: `L9719-L9726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9719-L9726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9719-L9726) · [Before (L8438-L8440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8438-L8440)

```diff
-         "Spectral Door|meta|rot1|open": {
-           ttb: 3600,
-           harvestType: "wood"
+         ttb: 400,
+         textureInfo: "carrot_plant_stage2",
+         itemTexture: "carrot_seeds",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         description: {
+           translationKey: "item:carrotSeedsDescription"
```

#### 698. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8442-L8444` → after: `L9728-L9732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9728-L9732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9728-L9732) · [Before (L8442-L8444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8442-L8444)

```diff
-         "Spectral Door|meta|rot2|closed": {
-           ttb: 3600,
-           harvestType: "wood"
+         onMinedAura: 5
+       },
+       "Potato Plant": {
+         displayName: {
+           translationKey: "item:potatoSeeds"
```

#### 699. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8446-L8448` → after: `L9734-L9747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9734-L9747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9734-L9747) · [Before (L8446-L8448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8446-L8448)

```diff
-         "Spectral Door|meta|rot2|open": {
-           ttb: 3600,
-           harvestType: "wood"
+         ttb: 400,
+         textureInfo: "potato_plant_stage0",
+         itemTexture: "potato_seeds",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         drops: "Potato Seeds",
+         description: {
+           translationKey: "item:potatoSeedsDescription"
+         }
+       },
+       ...(0, MZ.Gb)("Potato Plant", {
+         displayName: {
+           translationKey: "item:potatoSeeds"
```

#### 700. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8450-L8452` → after: `L9749-L9761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9749-L9761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9749-L9761) · [Before (L8450-L8452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8450-L8452)

```diff
-         "Spectral Door|meta|rot3|closed": {
-           ttb: 3600,
-           harvestType: "wood"
+         ttb: 400,
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         itemTexture: "potato_seeds",
+         drops: "Potato Seeds",
+         description: {
+           translationKey: "item:potatoSeedsDescription"
+         }
+       }, ["potato_plant_stage1"]),
+       "Potato Plant|FreshlyGrown": {
+         displayName: {
+           translationKey: "item:potatoSeeds"
```

#### 701. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8454-L8456` → after: `L9763-L9776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9763-L9776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9763-L9776) · [Before (L8454-L8456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8454-L8456)

```diff
-         "Spectral Door|meta|rot3|open": {
-           ttb: 3600,
-           harvestType: "wood"
+         ttb: 400,
+         textureInfo: "potato_plant_stage2",
+         itemTexture: "potato_seeds",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         onMinedAura: 5,
+         description: {
+           translationKey: "item:potatoSeedsDescription"
+         }
+       },
+       "Strawberry Bush": {
+         displayName: {
+           translationKey: "item:strawberries"
```

#### 702. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8458-L8460` → after: `L9778-L9787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9778-L9787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9778-L9787) · [Before (L8458-L8460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8458-L8460)

```diff
-         "Spectral Door|meta|rot4|closed": {
-           ttb: 3600,
-           harvestType: "wood"
+         ttb: 400,
+         textureInfo: "strawberry_bush_stage0",
+         itemTexture: "strawberry_bush_stage0",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable"
+       },
+       ...(0, MZ.Gb)("Strawberry Bush", {
+         displayName: {
+           translationKey: "item:strawberries"
```

#### 703. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8462-L8464` → after: `L9789-L9796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9789-L9796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9789-L9796) · [Before (L8462-L8464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8462-L8464)

```diff
-         "Spectral Door|meta|rot4|open": {
-           ttb: 3600,
-           harvestType: "wood"
+         ttb: 400,
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         drops: null
+       }, ["strawberry_bush_stage1", "strawberry_bush_stage2"], {
+         1: {
+           itemTexture: "strawberry_bush_stage1"
```

#### 704. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8466-L8474` → after: `L9798-L9805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9798-L9805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9798-L9805) · [Before (L8466-L8474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8466-L8474)

```diff
-         "_Spectral Door Top": {
-           ttb: 3600,
-           itemTexture: "spectral_door",
-           harvestType: "wood",
-           model: "door",
-           drops: "Spectral Door",
-           rootMetaDesc: "_Spectral Door Top|meta|rot1|closed",
-           particlesIgnoreBlack: !0,
-           blockModel: "_Spectral Door Top"
+         2: {
+           itemTexture: "strawberry_bush_stage2",
+           onMinedAura: 5
+         }
+       }),
+       "Sugar Cane Plant": {
+         displayName: {
+           translationKey: "item:sugarCane"
```

#### 705. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8476-L8479` → after: `L9807-L9816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9807-L9816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9807-L9816) · [Before (L8476-L8479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8476-L8479)

```diff
-         "_Spectral Door Top|meta|rot1|open": {
-           ttb: 3600,
-           harvestType: "wood",
-           drops: "Spectral Door"
+         ttb: 400,
+         textureInfo: "sugar_cane_plant_stage0",
+         itemTexture: "sugar_cane_plant_stage0",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable"
+       },
+       ...(0, MZ.Gb)("Sugar Cane Plant", {
+         displayName: {
+           translationKey: "item:sugarCane"
```

#### 706. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8481-L8484` → after: `L9818-L9830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9818-L9830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9818-L9830) · [Before (L8481-L8484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8481-L8484)

```diff
-         "_Spectral Door Top|meta|rot2|closed": {
-           ttb: 3600,
-           harvestType: "wood",
-           drops: "Spectral Door"
+         ttb: 400,
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         drops: null
+       }, ["sugar_cane_plant_stage1"], {
+         1: {
+           itemTexture: "sugar_cane_plant_stage1"
+         }
+       }),
+       "Sugar Cane Plant|FreshlyGrown": {
+         displayName: {
+           translationKey: "item:sugarCane"
```

#### 707. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8486-L8489` → after: `L9832-L9842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9832-L9842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9832-L9842) · [Before (L8486-L8489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8486-L8489)

```diff
-         "_Spectral Door Top|meta|rot2|open": {
-           ttb: 3600,
-           harvestType: "wood",
-           drops: "Spectral Door"
+         ttb: 400,
+         textureInfo: "sugar_cane_plant_stage2",
+         itemTexture: "sugar_cane_plant_stage2",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         onMinedAura: 5
+       },
+       "Sugar Cane Plant|Top|FreshlyGrown": {
+         displayName: {
+           translationKey: "item:sugarCane"
```

#### 708. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8491-L8494` → after: `L9844-L9854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9844-L9854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9844-L9854) · [Before (L8491-L8494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8491-L8494)

```diff
-         "_Spectral Door Top|meta|rot3|closed": {
-           ttb: 3600,
-           harvestType: "wood",
-           drops: "Spectral Door"
+         ttb: 400,
+         textureInfo: "sugar_cane_plant_stage2_top",
+         itemTexture: "sugar_cane_plant_stage2_top",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         onMinedAura: 5
+       },
+       "Lettuce Plant": {
+         displayName: {
+           translationKey: "item:lettuce"
```

#### 709. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8496-L8499` → after: `L9856-L9865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9856-L9865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9856-L9865) · [Before (L8496-L8499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8496-L8499)

```diff
-         "_Spectral Door Top|meta|rot3|open": {
-           ttb: 3600,
-           harvestType: "wood",
-           drops: "Spectral Door"
+         ttb: 400,
+         textureInfo: "lettuce_plant_stage0",
+         itemTexture: "lettuce_plant_stage0",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable"
+       },
+       ...(0, MZ.Gb)("Lettuce Plant", {
+         displayName: {
+           translationKey: "item:lettuce"
```

#### 710. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8501-L8504` → after: `L9867-L9879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9867-L9879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9867-L9879) · [Before (L8501-L8504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8501-L8504)

```diff
-         "_Spectral Door Top|meta|rot4|closed": {
-           ttb: 3600,
-           harvestType: "wood",
-           drops: "Spectral Door"
+         ttb: 400,
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         drops: null
+       }, ["lettuce_plant_stage1"], {
+         1: {
+           itemTexture: "lettuce_plant_stage1"
+         }
+       }),
+       "Lettuce Plant|FreshlyGrown": {
+         displayName: {
+           translationKey: "item:lettuce"
```

#### 711. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8506-L8509` → after: `L9881-L9891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9881-L9891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9881-L9891) · [Before (L8506-L8509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8506-L8509)

```diff
-         "_Spectral Door Top|meta|rot4|open": {
-           ttb: 3600,
-           harvestType: "wood",
-           drops: "Spectral Door"
+         ttb: 400,
+         textureInfo: "lettuce_plant_stage2",
+         itemTexture: "lettuce_plant_stage2",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         onMinedAura: 5
+       },
+       "Coffee Plant": {
+         displayName: {
+           translationKey: "item:coffeeBean"
```

#### 712. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8511-L8522` → after: `L9893-L9902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9893-L9902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9893-L9902) · [Before (L8511-L8522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8511-L8522)

```diff
-         "Spectral Trapdoor": {
-           displayName: {
-             translationKey: "item:spectralTrapdoor"
-           },
-           ttb: 2800,
-           itemTexture: "spectral_trapdoor",
-           model: "trapdoor",
-           harvestType: "wood",
-           rootMetaDesc: "Spectral Trapdoor|meta|rot1|closed",
-           blockModel: "Spectral Trapdoor",
-           heldItemScale: .5,
-           blockModelItem: !0
+         ttb: 400,
+         textureInfo: "coffee_plant_stage0",
+         itemTexture: "coffee_plant_stage0",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable"
+       },
+       ...(0, MZ.Gb)("Coffee Plant", {
+         displayName: {
+           translationKey: "item:coffeeBean"
```

#### 713. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8524-L8527` → after: `L9904-L9916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9904-L9916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9904-L9916) · [Before (L8524-L8527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8524-L8527)

```diff
-         "Spectral Trapdoor|meta|rot1|open": {
-           ttb: 2800,
-           harvestType: "wood",
-           solid: !1
+         ttb: 400,
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         drops: null
+       }, ["coffee_plant_stage1"], {
+         1: {
+           itemTexture: "coffee_plant_stage1"
+         }
+       }),
+       "Coffee Plant|FreshlyGrown": {
+         displayName: {
+           translationKey: "item:coffeeBean"
```

#### 714. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8529-L8531` → after: `L9918-L9928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9918-L9928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9918-L9928) · [Before (L8529-L8531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8529-L8531)

```diff
-         "Spectral Trapdoor|meta|rot2|closed": {
-           ttb: 2800,
-           harvestType: "wood"
+         ttb: 400,
+         textureInfo: "coffee_plant_stage2",
+         itemTexture: "coffee_plant_stage2",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         onMinedAura: 5
+       },
+       "Cauliflower Plant": {
+         displayName: {
+           translationKey: "item:cauliflower"
```

#### 715. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8533-L8536` → after: `L9930-L9939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9930-L9939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9930-L9939) · [Before (L8533-L8536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8533-L8536)

```diff
-         "Spectral Trapdoor|meta|rot2|open": {
-           ttb: 2800,
-           harvestType: "wood",
-           solid: !1
+         ttb: 400,
+         textureInfo: "cauliflower_plant_stage0",
+         itemTexture: "cauliflower_plant_stage0",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable"
+       },
+       ...(0, MZ.Gb)("Cauliflower Plant", {
+         displayName: {
+           translationKey: "item:cauliflower"
```

#### 716. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8538-L8540` → after: `L9941-L9953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9941-L9953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9941-L9953) · [Before (L8538-L8540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8538-L8540)

```diff
-         "Spectral Trapdoor|meta|rot3|closed": {
-           ttb: 2800,
-           harvestType: "wood"
+         ttb: 400,
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         drops: null
+       }, ["cauliflower_plant_stage1"], {
+         1: {
+           itemTexture: "cauliflower_plant_stage1"
+         }
+       }),
+       "Cauliflower Plant|FreshlyGrown": {
+         displayName: {
+           translationKey: "item:cauliflower"
```

#### 717. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8542-L8545` → after: `L9955-L9965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9955-L9965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9955-L9965) · [Before (L8542-L8545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8542-L8545)

```diff
-         "Spectral Trapdoor|meta|rot3|open": {
-           ttb: 2800,
-           harvestType: "wood",
-           solid: !1
+         ttb: 400,
+         textureInfo: "cauliflower_plant_stage2",
+         itemTexture: "cauliflower_plant_stage2",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         onMinedAura: 5
+       },
+       "Parsnip Plant": {
+         displayName: {
+           translationKey: "item:parsnip"
```

#### 718. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8547-L8549` → after: `L9967-L9976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9967-L9976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9967-L9976) · [Before (L8547-L8549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8547-L8549)

```diff
-         "Spectral Trapdoor|meta|rot4|closed": {
-           ttb: 2800,
-           harvestType: "wood"
+         ttb: 400,
+         textureInfo: "parsnip_plant_stage0",
+         itemTexture: "parsnip_plant_stage0",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable"
+       },
+       ...(0, MZ.Gb)("Parsnip Plant", {
+         displayName: {
+           translationKey: "item:parsnip"
```

#### 719. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8551-L8554` → after: `L9978-L9990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9978-L9990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9978-L9990) · [Before (L8551-L8554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8551-L8554)

```diff
-         "Spectral Trapdoor|meta|rot4|open": {
-           ttb: 2800,
-           harvestType: "wood",
-           solid: !1
+         ttb: 400,
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         drops: null
+       }, ["parsnip_plant_stage1"], {
+         1: {
+           itemTexture: "parsnip_plant_stage1"
+         }
+       }),
+       "Parsnip Plant|FreshlyGrown": {
+         displayName: {
+           translationKey: "item:parsnip"
```

#### 720. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8556-L8565` → after: `L9992-L10002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9992-L10002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L9992-L10002) · [Before (L8556-L8565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8556-L8565)

```diff
-         "Spectral Sapling": {
-           displayName: {
-             translationKey: "item:spectralSapling"
-           },
-           ttb: 1,
-           textureInfo: "spectral_sapling",
-           model: "CentreCross",
-           solid: !1,
-           harvestType: "cuttable",
-           itemTexture: "spectral_sapling"
+         ttb: 400,
+         textureInfo: "parsnip_plant_stage2",
+         itemTexture: "parsnip_plant_stage2",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         onMinedAura: 5
+       },
+       "Blueberry Bush": {
+         displayName: {
+           translationKey: "item:blueberries"
```

#### 721. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8567-L8571` → after: `L10004-L10013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10004-L10013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10004-L10013) · [Before (L8567-L8571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8567-L8571)

```diff
-         "Spectral Log|TreeBase|Spectral": {
-           ttb: 2400,
-           textureInfo: "log_spectral",
-           harvestType: "wood",
-           drops: "Spectral Log"
+         ttb: 400,
+         textureInfo: "blueberry_bush_stage0",
+         itemTexture: "blueberry_bush_stage0",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable"
+       },
+       ...(0, MZ.Gb)("Blueberry Bush", {
+         displayName: {
+           translationKey: "item:blueberries"
```

#### 722. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8573-L8577` → after: `L10015-L10022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10015-L10022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10015-L10022) · [Before (L8573-L8577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8573-L8577)

```diff
-         "Spectral Leaves|TreeCanopy": {
-           ttb: 350,
-           textureInfo: "leaves_spectral",
-           harvestType: "cuttable",
-           drops: "Spectral Leaves"
+         ttb: 400,
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         drops: null
+       }, ["blueberry_bush_stage1", "blueberry_bush_stage2"], {
+         1: {
+           itemTexture: "blueberry_bush_stage1"
```

#### 723. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8579-L8697` → after: `L10024-L10031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10024-L10031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10024-L10031) · [Before (L8579-L8697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8579-L8697)

```diff
-         ...(0, ni.Zb)("Spectral Slab", {
-           displayName: {
-             translationKey: "item:spectralSlab"
-           },
-           ttb: 1200,
-           textureInfo: ["slab_spectral_side", "planks_spectral"],
-           texturePerSide: [0, 0, 1, 1, 0, 0],
-           model: "Slab",
-           harvestType: "wood",
-           slabFullBlock: "Spectral Wood Planks",
-           rootMetaDesc: "Spectral Slab|meta|rot1|bot"
-         }),
-         ...(0, ni.Tb)("Spectral Ladder", {
-           displayName: {
-             translationKey: "item:spectralLadder"
-           },
- ... (103 more removed lines; see GitHub link above)
+         2: {
+           itemTexture: "blueberry_bush_stage2",
+           onMinedAura: 5
+         }
+       }),
+       "Red Cabbage Plant": {
+         displayName: {
+           translationKey: "item:redCabbage"
```

#### 724. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8699-L8725` → after: `L10033-L10042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10033-L10042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10033-L10042) · [Before (L8699-L8725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8699-L8725)

```diff
-         ...(0, ni.Zb)("Pine Grass Slab", {
-           displayName: {
-             translationKey: "item:pineGrassSlab"
-           },
-           ttb: 1200,
-           textureInfo: ["slab_pine_grass_top_side", "pine_grass_block"],
-           texturePerSide: [0, 0, 1, 1, 0, 0],
-           model: "Slab",
-           harvestType: "granule",
-           slabFullBlock: "Pine Grass Block",
-           rootMetaDesc: "Pine Grass Slab|meta|rot1|bot"
-         }),
-         "Pine Grass": {
-           displayName: {
-             translationKey: "item:pineGrass"
-           },
- ... (11 more removed lines; see GitHub link above)
+         ttb: 400,
+         textureInfo: "red_cabbage_stage0",
+         itemTexture: "red_cabbage_stage0",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable"
+       },
+       ...(0, MZ.Gb)("Red Cabbage Plant", {
+         displayName: {
+           translationKey: "item:redCabbage"
```

#### 725. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8727-L8741` → after: `L10044-L10056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10044-L10056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10044-L10056) · [Before (L8727-L8741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8727-L8741)

```diff
-         "Pine Fern": {
-           displayName: {
-             translationKey: "item:pineFern"
-           },
-           ttb: 1,
-           textureInfo: "pine_fern",
-           model: "CentreCross",
-           solid: !1,
-           drops: null,
-           harvestType: "cuttable",
-           specialToolDrop: {
-             tool: "Shears",
-             drops: "Pine Fern"
-           },
-           canBePlacedOver: !0
+         ttb: 400,
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         drops: null
+       }, ["red_cabbage_stage1"], {
+         1: {
+           itemTexture: "red_cabbage_stage1"
+         }
+       }),
+       "Red Cabbage Plant|FreshlyGrown": {
+         displayName: {
+           translationKey: "item:redCabbage"
```

#### 726. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8743-L8751` → after: `L10058-L10068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10058-L10068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10058-L10068) · [Before (L8743-L8751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8743-L8751)

```diff
-         "Fallen Pine Cone": {
-           displayName: {
-             translationKey: "item:fallenPineCone"
-           },
-           ttb: 1,
-           textureInfo: "fallen_pine_cone",
-           model: "CentreCross",
-           solid: !1,
-           harvestType: "cuttable"
+         ttb: 400,
+         textureInfo: "red_cabbage_stage2",
+         itemTexture: "red_cabbage_stage2",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         onMinedAura: 5
+       },
+       "Beetroot Plant": {
+         displayName: {
+           translationKey: "item:beetrootSeeds"
```

#### 727. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8753-L8760` → after: `L10070-L10083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10070-L10083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10070-L10083) · [Before (L8753-L8760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8753-L8760)

```diff
-         "Pine Cone Block": {
-           displayName: {
-             translationKey: "item:pineConeBlock"
-           },
-           ttb: 600,
-           textureInfo: ["pine_cone_block_side", "pine_cone_block_top"],
-           texturePerSide: [0, 0, 1, 1, 0, 0],
-           harvestType: "wood"
+         ttb: 400,
+         textureInfo: "beetroot_plant_stage0",
+         itemTexture: "beetroot_seeds",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         drops: "Beetroot Seeds",
+         description: {
+           translationKey: "item:beetrootSeedsDescription"
+         }
+       },
+       ...(0, MZ.Gb)("Beetroot Plant", {
+         displayName: {
+           translationKey: "item:beetrootSeeds"
```

#### 728. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8762-L8823` → after: `L10085-L10097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10085-L10097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10085-L10097) · [Before (L8762-L8823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8762-L8823)

```diff
-         ...(0, ni.qb)("Wolf"),
-         ...(0, ni.qb)("Bear"),
-         ...(0, ni.qb)("Deer"),
-         ...(0, ni.qb)("Stag"),
-         ...(0, ni.Tb)("Bone Antlers", {
-           displayName: {
-             translationKey: "item:boneAntlers"
-           },
-           description: {
-             translationKey: "item:antlersDescription"
-           },
-           ttb: 1500,
-           itemTexture: "bone_antlers_icon",
-           model: "rotatableOffset",
-           harvestType: "rock",
-           rootMetaDesc: "Bone Antlers|meta|rot1",
- ... (46 more removed lines; see GitHub link above)
+         ttb: 400,
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         itemTexture: "beetroot_seeds",
+         drops: "Beetroot Seeds",
+         description: {
+           translationKey: "item:beetrootSeedsDescription"
+         }
+       }, ["beetroot_plant_stage1"]),
+       "Beetroot Plant|FreshlyGrown": {
+         displayName: {
+           translationKey: "item:beetrootSeeds"
```

#### 729. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8825-L8902` → after: `L10099-L10112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10099-L10112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10099-L10112) · [Before (L8825-L8902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8825-L8902)

```diff
-         ...(0, ni.J)((ii => `${ii} Chalk`), {
-           displayName: ii => ({
-             translationKey: "item:colouredChalk",
-             params: {
-               colour: `$t(colour:${(0,qi.Cd)(ii)})`
-             }
-           }),
-           description: ii => ({
-             translationKey: "item:colouredChalkDescription",
-             params: {
-               colour: `$t(colour:${(0,qi.Cd)(ii)})`
-             }
-           }),
-           ttb: 850,
-           textureInfo: ii => `chalk_${(0,qi.Cd)(ii)}`,
-           harvestType: "rock"
- ... (62 more removed lines; see GitHub link above)
+         ttb: 400,
+         textureInfo: "beetroot_plant_stage2",
+         itemTexture: "beetroot_seeds",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         onMinedAura: 5,
+         description: {
+           translationKey: "item:beetrootSeedsDescription"
+         }
+       },
+       "Autumn Aspen Leaves": {
+         displayName: {
+           translationKey: "item:autumnAspenLeaves"
```

#### 730. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8904-L8947` → after: `L10114-L10126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10114-L10126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10114-L10126) · [Before (L8904-L8947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8904-L8947)

```diff
-         ...(0, ni.Zb)("Jungle Grass Slab", {
-           displayName: {
-             translationKey: "item:jungleGrassSlab"
-           },
-           ttb: 1200,
-           textureInfo: ["slab_jungle_grass_top_side", "jungle_grass_block"],
-           texturePerSide: [0, 0, 1, 1, 0, 0],
-           model: "Slab",
-           harvestType: "granule",
-           slabFullBlock: "Jungle Grass Block",
-           rootMetaDesc: "Jungle Grass Slab|meta|rot1|bot"
-         }),
-         "Jungle Tall Grass": {
-           displayName: {
-             translationKey: "item:jungleTallGrass"
-           },
- ... (28 more removed lines; see GitHub link above)
+         ttb: 350,
+         textureInfo: "leaves_aspen_autumn",
+         harvestType: "cuttable"
+       },
+       "Autumn Aspen Leaves|TreeCanopy": {
+         ttb: 350,
+         textureInfo: "leaves_aspen_autumn",
+         harvestType: "cuttable",
+         drops: "Autumn Aspen Leaves"
+       },
+       "Autumn Fern": {
+         displayName: {
+           translationKey: "item:autumnFern"
```

#### 731. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8949-L8964` → after: `L10128-L10137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10128-L10137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10128-L10137) · [Before (L8949-L8964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8949-L8964)

```diff
-         Catnip: {
-           displayName: {
-             translationKey: "item:catnip"
-           },
-           ttb: 1,
-           textureInfo: "catnip",
-           model: "CentreCross",
-           heldItemScale: .5,
-           solid: !1,
-           drops: null,
-           harvestType: "cuttable",
-           specialToolDrop: {
-             tool: "Shears",
-             drops: "Catnip"
-           },
-           canBePlacedOver: !0
+         ttb: 1,
+         textureInfo: "autumn_fern",
+         model: "CentreCross",
+         heldItemScale: .5,
+         solid: !1,
+         drops: null,
+         harvestType: "cuttable",
+         specialToolDrop: {
+           tool: "Shears",
+           drops: "Autumn Fern"
```

#### 732. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8966-L8972` → after: `L10139-L10143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10139-L10143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10139-L10143) · [Before (L8966-L8972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8966-L8972)

```diff
-         "Mango Log": {
-           displayName: {
-             translationKey: "item:mangoLog"
-           },
-           ttb: 2400,
-           textureInfo: "log_mango",
-           harvestType: "wood"
+         canBePlacedOver: !0
+       },
+       ...(0, MZ.Xb)("Iron Chest", {
+         displayName: {
+           translationKey: "item:ironChest"
```

#### 733. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8974-L8980` → after: `L10145-L10160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10145-L10160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10145-L10160) · [Before (L8974-L8980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8974-L8980)

```diff
-         "Barkless Mango Log": {
-           displayName: {
-             translationKey: "item:barklessMangoLog"
-           },
-           ttb: 2e3,
-           textureInfo: "stripped_mango_log",
-           harvestType: "wood"
+         ttb: 7200,
+         textureInfo: ["iron_chest_front", "iron_chest_side", "iron_chest_top[rot[1", "iron_chest_top[rot[2", "iron_chest_top[rot[3", "iron_chest_top[rot[4", "iron_chest_back"],
+         harvestType: "rock",
+         rootMetaDesc: "Iron Chest|meta|rot1",
+         description: {
+           translationKey: "item:ironChestDescription"
+         }
+       }, [
+         [1, 1, 2, 2, 0, 6],
+         [0, 6, 3, 3, 1, 1],
+         [1, 1, 4, 4, 6, 0],
+         [6, 0, 5, 5, 1, 1]
+       ]),
+       Crate: {
+         displayName: {
+           translationKey: "item:crate"
```

#### 734. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8982-L8986` → after: `L10162-L10168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10162-L10168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10162-L10168) · [Before (L8982-L8986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8982-L8986)

```diff
-         "Barkless Mango Log|TreeBase|Mango": {
-           ttb: 2e3,
-           textureInfo: "stripped_mango_log",
-           harvestType: "wood",
-           drops: "Barkless Mango Log"
+         ttb: 600,
+         textureInfo: "crate",
+         harvestType: "wood"
+       },
+       "Carrot Block": {
+         displayName: {
+           translationKey: "item:carrotBlock"
```

#### 735. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8988-L8994` → after: `L10170-L10177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10170-L10177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10170-L10177) · [Before (L8988-L8994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8988-L8994)

```diff
-         "Mango Wood Planks": {
-           displayName: {
-             translationKey: "item:mangoWoodPlanks"
-           },
-           ttb: 1800,
-           textureInfo: "planks_mango",
-           harvestType: "wood"
+         ttb: 600,
+         textureInfo: ["carrot_block_side", "carrot_block_top", "carrot_block_bottom"],
+         texturePerSide: [0, 0, 1, 2, 0, 0],
+         harvestType: "wood"
+       },
+       "Carrot Seeds": {
+         displayName: {
+           translationKey: "item:carrotSeeds"
```

#### 736. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L8996-L9002` → after: `L10179-L10191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10179-L10191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10179-L10191) · [Before (L8996-L9002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L8996-L9002)

```diff
-         "Mango Leaves": {
-           displayName: {
-             translationKey: "item:mangoLeaves"
-           },
-           ttb: 350,
-           textureInfo: "leaves_mango",
-           harvestType: "cuttable"
+         ttb: 400,
+         textureInfo: "carrot_plant_stage0",
+         itemTexture: "carrot_seeds",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         description: {
+           translationKey: "item:carrotSeedsDescription"
+         }
+       },
+       "Potato Block": {
+         displayName: {
+           translationKey: "item:potatoBlock"
```

#### 737. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9004-L9014` → after: `L10193-L10199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10193-L10199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10193-L10199) · [Before (L9004-L9014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L9004-L9014)

```diff
-         "Mango Door": {
-           displayName: {
-             translationKey: "item:mangoDoor"
-           },
-           ttb: 3600,
-           itemTexture: "mango_door",
-           model: "door",
-           harvestType: "wood",
-           rootMetaDesc: "Mango Door|meta|rot1|closed",
-           particlesIgnoreBlack: !0,
-           blockModel: "Mango Door"
+         ttb: 600,
+         textureInfo: "potato_block",
+         harvestType: "wood"
+       },
+       "Potato Seeds": {
+         displayName: {
+           translationKey: "item:potatoSeeds"
```

#### 738. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9016-L9018` → after: `L10201-L10213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10201-L10213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10201-L10213) · [Before (L9016-L9018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L9016-L9018)

```diff
-         "Mango Door|meta|rot1|open": {
-           ttb: 3600,
-           harvestType: "wood"
+         ttb: 400,
+         textureInfo: "potato_plant_stage0",
+         itemTexture: "potato_seeds",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         description: {
+           translationKey: "item:potatoSeedsDescription"
+         }
+       },
+       "Beetroot Block": {
+         displayName: {
+           translationKey: "item:beetrootBlock"
```

#### 739. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9020-L9022` → after: `L10215-L10222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10215-L10222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10215-L10222) · [Before (L9020-L9022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L9020-L9022)

```diff
-         "Mango Door|meta|rot2|closed": {
-           ttb: 3600,
-           harvestType: "wood"
+         ttb: 600,
+         textureInfo: ["beetroot_block_side", "beetroot_block_top", "beetroot_block_bottom"],
+         texturePerSide: [0, 0, 1, 2, 0, 0],
+         harvestType: "wood"
+       },
+       "Beetroot Seeds": {
+         displayName: {
+           translationKey: "item:beetrootSeeds"
```

#### 740. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9024-L9026` → after: `L10224-L10236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10224-L10236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10224-L10236) · [Before (L9024-L9026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L9024-L9026)

```diff
-         "Mango Door|meta|rot2|open": {
-           ttb: 3600,
-           harvestType: "wood"
+         ttb: 400,
+         textureInfo: "beetroot_plant_stage0",
+         itemTexture: "beetroot_seeds",
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         description: {
+           translationKey: "item:beetrootSeedsDescription"
+         }
+       },
+       ...(0, MZ.I)("White Banner", {
+         displayName: {
+           translationKey: "item:whiteBanner"
```

#### 741. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9028-L9143` → after: `L10238-L10246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10238-L10246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10238-L10246) · [Before (L9028-L9143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L9028-L9143)

```diff
-         "Mango Door|meta|rot3|closed": {
-           ttb: 3600,
-           harvestType: "wood"
-         },
-         "Mango Door|meta|rot3|open": {
-           ttb: 3600,
-           harvestType: "wood"
-         },
-         "Mango Door|meta|rot4|closed": {
-           ttb: 3600,
-           harvestType: "wood"
-         },
-         "Mango Door|meta|rot4|open": {
-           ttb: 3600,
-           harvestType: "wood"
-         },
- ... (100 more removed lines; see GitHub link above)
+         ttb: 240,
+         itemTexture: "banner_white",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "White Banner|meta|rot1|bot",
+         particlesIgnoreBlack: !0,
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
```

#### 742. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9145-L9149` → after: `L10248-L10257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10248-L10257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10248-L10257) · [Before (L9145-L9149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L9145-L9149)

```diff
-         "Mango Log|TreeBase|Mango": {
-           ttb: 2400,
-           textureInfo: "log_mango",
-           harvestType: "wood",
-           drops: "Mango Log"
+         solid: !1,
+         blockModel: "White Banner",
+         soundType: {
+           break: "cloth",
+           place: "cloth"
+         }
+       }),
+       ...(0, MZ.I)("Orange Banner", {
+         displayName: {
+           translationKey: "item:orangeBanner"
```

#### 743. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9151-L9155` → after: `L10259-L10267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10259-L10267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10259-L10267) · [Before (L9151-L9155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L9151-L9155)

```diff
-         "Mango Leaves|TreeCanopy": {
-           ttb: 350,
-           textureInfo: "leaves_mango",
-           harvestType: "cuttable",
-           drops: "Mango Leaves"
+         ttb: 240,
+         itemTexture: "banner_orange",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Orange Banner|meta|rot1|bot",
+         particlesIgnoreBlack: !0,
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
```

#### 744. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9157-L9191` → after: `L10269-L10278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10269-L10278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10269-L10278) · [Before (L9157-L9191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L9157-L9191)

```diff
-         ...(0, ni.Zb)("Mango Slab", {
-           displayName: {
-             translationKey: "item:mangoSlab"
-           },
-           ttb: 1200,
-           textureInfo: ["slab_mango_side", "planks_mango"],
-           texturePerSide: [0, 0, 1, 1, 0, 0],
-           model: "Slab",
-           harvestType: "wood",
-           slabFullBlock: "Mango Wood Planks",
-           rootMetaDesc: "Mango Slab|meta|rot1|bot"
-         }),
-         ...(0, ni.Tb)("Mango Ladder", {
-           displayName: {
-             translationKey: "item:mangoLadder"
-           },
- ... (19 more removed lines; see GitHub link above)
+         solid: !1,
+         blockModel: "Orange Banner",
+         soundType: {
+           break: "cloth",
+           place: "cloth"
+         }
+       }),
+       ...(0, MZ.I)("Magenta Banner", {
+         displayName: {
+           translationKey: "item:magentaBanner"
```

#### 745. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9193-L9200` → after: `L10280-L10288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10280-L10288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10280-L10288) · [Before (L9193-L9200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L9193-L9200)

```diff
-         "Banana Block": {
-           displayName: {
-             translationKey: "item:bananaBlock"
-           },
-           ttb: 1200,
-           textureInfo: ["banana_block_side", "banana_block_top"],
-           texturePerSide: [0, 0, 1, 1, 0, 0],
-           harvestType: "wood"
+         ttb: 240,
+         itemTexture: "banner_magenta",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Magenta Banner|meta|rot1|bot",
+         particlesIgnoreBlack: !0,
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
```

#### 746. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9202-L9214` → after: `L10290-L10299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10290-L10299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10290-L10299) · [Before (L9202-L9214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L9202-L9214)

```diff
-         "Banana Seeds": {
-           displayName: {
-             translationKey: "item:bananaSeeds"
-           },
-           ttb: 400,
-           textureInfo: "banana_stem",
-           model: "CentreCross",
-           solid: !1,
-           harvestType: "cuttable",
-           itemTexture: "banana_seeds",
-           description: {
-             translationKey: "item:bananaSeedsDescription"
-           }
+         solid: !1,
+         blockModel: "Magenta Banner",
+         soundType: {
+           break: "cloth",
+           place: "cloth"
+         }
+       }),
+       ...(0, MZ.I)("Light Blue Banner", {
+         displayName: {
+           translationKey: "item:lightBlueBanner"
```

#### 747. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9216-L9222` → after: `L10301-L10309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10301-L10309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10301-L10309) · [Before (L9216-L9222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L9216-L9222)

```diff
-         "Banana Seeds|Growing": {
-           ttb: 400,
-           textureInfo: "banana_stem",
-           model: "CentreCross",
-           solid: !1,
-           harvestType: "cuttable",
-           drops: "Banana Seeds"
+         ttb: 240,
+         itemTexture: "banner_light_blue",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Light Blue Banner|meta|rot1|bot",
+         particlesIgnoreBlack: !0,
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
```

#### 748. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9224-L9266` → after: `L10311-L10320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10311-L10320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10311-L10320) · [Before (L9224-L9266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L9224-L9266)

```diff
-         ...(0, ni.Tb)("Attached Banana Stem", {
-           displayName: {
-             translationKey: "item:attachedBananaStem"
-           },
-           ttb: 400,
-           textureInfo: ["attached_banana_stem_wrapper", "attached_banana_stem"],
-           model: "CustomPlanes|rotatable",
-           solid: !1,
-           harvestType: "cuttable",
-           drops: "Banana Seeds",
-           rootMetaDesc: "Attached Banana Stem|meta|rot1",
-           customPlanesInfo: [{
-             textureIdx: 0,
-             yRot: Math.PI / 4
-           }, {
-             textureIdx: 0,
- ... (27 more removed lines; see GitHub link above)
+         solid: !1,
+         blockModel: "Light Blue Banner",
+         soundType: {
+           break: "cloth",
+           place: "cloth"
+         }
+       }),
+       ...(0, MZ.I)("Yellow Banner", {
+         displayName: {
+           translationKey: "item:yellowBanner"
```

#### 749. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9268-L9288` → after: `L10322-L10330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10322-L10330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10322-L10330) · [Before (L9268-L9288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L9268-L9288)

```diff
-         "Dangling Vine": {
-           displayName: {
-             translationKey: "item:danglingVine"
-           },
-           ttb: 225,
-           itemTexture: "dangling_vine",
-           model: "CustomModel",
-           harvestType: "cuttable",
-           solid: !1,
-           blockModel: "Dangling Vine",
-           modelScale: 10,
-           customModelInfo: {
-             yOffset: -.4375,
-             backFaceCulling: !0
-           },
-           description: {
- ... (5 more removed lines; see GitHub link above)
+         ttb: 240,
+         itemTexture: "banner_yellow",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Yellow Banner|meta|rot1|bot",
+         particlesIgnoreBlack: !0,
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
```

#### 750. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9290-L9303` → after: `L10332-L10341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10332-L10341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10332-L10341) · [Before (L9290-L9303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L9290-L9303)

```diff
-         ...(0, ni.qb)("Gorilla"),
-         ...(0, ni.qb)("Wildcat"),
-         "Fruity Maple Leaves": {
-           displayName: {
-             translationKey: "item:fruityMapleLeaves"
-           },
-           ttb: 350,
-           textureInfo: "leaves_maple_fruity",
-           harvestType: "cuttable",
-           drops: null,
-           specialToolDrop: {
-             tool: "Shears",
-             drops: "Fruity Maple Leaves"
-           }
+         solid: !1,
+         blockModel: "Yellow Banner",
+         soundType: {
+           break: "cloth",
+           place: "cloth"
+         }
+       }),
+       ...(0, MZ.I)("Lime Banner", {
+         displayName: {
+           translationKey: "item:limeBanner"
```

#### 751. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9305-L9316` → after: `L10343-L10351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10343-L10351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10343-L10351) · [Before (L9305-L9316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L9305-L9316)

```diff
-         "Pine Cone Leaves": {
-           displayName: {
-             translationKey: "item:pineConeLeaves"
-           },
-           ttb: 350,
-           textureInfo: "leaves_pine_cone",
-           harvestType: "cuttable",
-           drops: null,
-           specialToolDrop: {
-             tool: "Shears",
-             drops: "Pine Cone Leaves"
-           }
+         ttb: 240,
+         itemTexture: "banner_lime",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Lime Banner|meta|rot1|bot",
+         particlesIgnoreBlack: !0,
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
```

#### 752. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9318-L9329` → after: `L10353-L10362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10353-L10362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10353-L10362) · [Before (L9318-L9329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L9318-L9329)

```diff
-         "Fruity Plum Leaves": {
-           displayName: {
-             translationKey: "item:fruityPlumLeaves"
-           },
-           ttb: 350,
-           textureInfo: "leaves_plum_fruity",
-           harvestType: "cuttable",
-           drops: null,
-           specialToolDrop: {
-             tool: "Shears",
-             drops: "Fruity Plum Leaves"
-           }
+         solid: !1,
+         blockModel: "Lime Banner",
+         soundType: {
+           break: "cloth",
+           place: "cloth"
+         }
+       }),
+       ...(0, MZ.I)("Pink Banner", {
+         displayName: {
+           translationKey: "item:pinkBanner"
```

#### 753. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9331-L9342` → after: `L10364-L10372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10364-L10372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10364-L10372) · [Before (L9331-L9342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L9331-L9342)

```diff
-         "Fruity Palm Leaves": {
-           displayName: {
-             translationKey: "item:fruityPalmLeaves"
-           },
-           ttb: 350,
-           textureInfo: "leaves_palm_fruity",
-           harvestType: "cuttable",
-           drops: null,
-           specialToolDrop: {
-             tool: "Shears",
-             drops: "Fruity Palm Leaves"
-           }
+         ttb: 240,
+         itemTexture: "banner_pink",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Pink Banner|meta|rot1|bot",
+         particlesIgnoreBlack: !0,
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
```

#### 754. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9344-L9355` → after: `L10374-L10383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10374-L10383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10374-L10383) · [Before (L9344-L9355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L9344-L9355)

```diff
-         "Fruity Pear Leaves": {
-           displayName: {
-             translationKey: "item:fruityPearLeaves"
-           },
-           ttb: 350,
-           textureInfo: "leaves_pear_fruity",
-           harvestType: "cuttable",
-           drops: null,
-           specialToolDrop: {
-             tool: "Shears",
-             drops: "Fruity Pear Leaves"
-           }
+         solid: !1,
+         blockModel: "Pink Banner",
+         soundType: {
+           break: "cloth",
+           place: "cloth"
+         }
+       }),
+       ...(0, MZ.I)("Gray Banner", {
+         displayName: {
+           translationKey: "item:grayBanner"
```

#### 755. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9357-L9368` → after: `L10385-L10393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10385-L10393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10385-L10393) · [Before (L9357-L9368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L9357-L9368)

```diff
-         "Fruity Cherry Leaves": {
-           displayName: {
-             translationKey: "item:fruityCherryLeaves"
-           },
-           ttb: 350,
-           textureInfo: "leaves_cherry_fruity",
-           harvestType: "cuttable",
-           drops: null,
-           specialToolDrop: {
-             tool: "Shears",
-             drops: "Fruity Cherry Leaves"
-           }
+         ttb: 240,
+         itemTexture: "banner_gray",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Gray Banner|meta|rot1|bot",
+         particlesIgnoreBlack: !0,
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
```

#### 756. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9370-L9381` → after: `L10395-L10404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10395-L10404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10395-L10404) · [Before (L9370-L9381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L9370-L9381)

```diff
-         "Fruity Mango Leaves": {
-           displayName: {
-             translationKey: "item:fruityMangoLeaves"
-           },
-           ttb: 350,
-           textureInfo: "leaves_mango_fruity",
-           harvestType: "cuttable",
-           drops: null,
-           specialToolDrop: {
-             tool: "Shears",
-             drops: "Fruity Mango Leaves"
-           }
+         solid: !1,
+         blockModel: "Gray Banner",
+         soundType: {
+           break: "cloth",
+           place: "cloth"
+         }
+       }),
+       ...(0, MZ.I)("Light Gray Banner", {
+         displayName: {
+           translationKey: "item:lightGrayBanner"
```

#### 757. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9383-L10755` → after: `L10406-L10414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10406-L10414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10406-L10414) · [Before (L9383-L10755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L9383-L10755)

```diff
-         ...(0, ni.qb)("Draugr Huntress"),
-         ...(0, ni.qb)("Magma Golem"),
-         "Black Portal": {
-           displayName: {
-             translationKey: "item:blackPortal"
-           },
-           textureInfo: {
-             animTextures: ["black_portal0", "black_portal1", "black_portal2", "black_portal3"],
-             animationInterval: 500,
-             interpolateFrames: !1
-           },
-           drops: null,
-           harvestType: "rock",
-           solid: !0,
-           ZH: (0, ni.Jb)("Black")
-         },
- ... (1357 more removed lines; see GitHub link above)
+         ttb: 240,
+         itemTexture: "banner_light_gray",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Light Gray Banner|meta|rot1|bot",
+         particlesIgnoreBlack: !0,
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
```

#### 758. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10757-L10768` → after: `L10416-L10425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10416-L10425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10416-L10425) · [Before (L10757-L10768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L10757-L10768)

```diff
-         "Bebek Bebek Bebek Statue": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "bebek_bebek_bebek",
-           blockModel: "bebek_bebek_bebek",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 3,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         solid: !1,
+         blockModel: "Light Gray Banner",
+         soundType: {
+           break: "cloth",
+           place: "cloth"
+         }
+       }),
+       ...(0, MZ.I)("Cyan Banner", {
+         displayName: {
+           translationKey: "item:cyanBanner"
```

#### 759. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10770-L10781` → after: `L10427-L10435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10427-L10435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10427-L10435) · [Before (L10770-L10781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L10770-L10781)

```diff
-         "Bobino Musculino Statue": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "bobino_musculino",
-           blockModel: "bobino_musculino",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 3,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         ttb: 240,
+         itemTexture: "banner_cyan",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Cyan Banner|meta|rot1|bot",
+         particlesIgnoreBlack: !0,
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
```

#### 760. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10783-L10794` → after: `L10437-L10446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10437-L10446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10437-L10446) · [Before (L10783-L10794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L10783-L10794)

```diff
-         "Bobzilla Statue": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "bobzilla",
-           blockModel: "bobzilla",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 3,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         solid: !1,
+         blockModel: "Cyan Banner",
+         soundType: {
+           break: "cloth",
+           place: "cloth"
+         }
+       }),
+       ...(0, MZ.I)("Purple Banner", {
+         displayName: {
+           translationKey: "item:purpleBanner"
```

#### 761. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10796-L10807` → after: `L10448-L10456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10448-L10456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10448-L10456) · [Before (L10796-L10807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L10796-L10807)

```diff
-         "Brra Brra Pachim Statue": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "brra_brra_pachim",
-           blockModel: "brra_brra_pachim",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 2.5,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         ttb: 240,
+         itemTexture: "banner_purple",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Purple Banner|meta|rot1|bot",
+         particlesIgnoreBlack: !0,
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
```

#### 762. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10809-L10820` → after: `L10458-L10467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10458-L10467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10458-L10467) · [Before (L10809-L10820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L10809-L10820)

```diff
-         "Capitano Explovissimo Statue": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "capitano_explovissimo",
-           blockModel: "capitano_explovissimo",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 3,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         solid: !1,
+         blockModel: "Purple Banner",
+         soundType: {
+           break: "cloth",
+           place: "cloth"
+         }
+       }),
+       ...(0, MZ.I)("Blue Banner", {
+         displayName: {
+           translationKey: "item:blueBanner"
```

#### 763. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10822-L10833` → after: `L10469-L10477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10469-L10477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10469-L10477) · [Before (L10822-L10833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L10822-L10833)

```diff
-         "Cappuccino Ninjino Statue": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "cappuccino_ninjino",
-           blockModel: "cappuccino_ninjino",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 3,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         ttb: 240,
+         itemTexture: "banner_blue",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Blue Banner|meta|rot1|bot",
+         particlesIgnoreBlack: !0,
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
```

#### 764. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10835-L10846` → after: `L10479-L10488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10479-L10488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10479-L10488) · [Before (L10835-L10846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L10835-L10846)

```diff
-         "Chimpanzano Bananano Statue": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "chimpanzano_bananano",
-           blockModel: "chimpanzano_bananano",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 3,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         solid: !1,
+         blockModel: "Blue Banner",
+         soundType: {
+           break: "cloth",
+           place: "cloth"
+         }
+       }),
+       ...(0, MZ.I)("Brown Banner", {
+         displayName: {
+           translationKey: "item:brownBanner"
```

#### 765. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10848-L10859` → after: `L10490-L10498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10490-L10498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10490-L10498) · [Before (L10848-L10859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L10848-L10859)

```diff
-         "Il Wizardini Del Porko Statue": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "il_wizardini_del_porko",
-           blockModel: "il_wizardini_del_porko",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 3,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         ttb: 240,
+         itemTexture: "banner_brown",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Brown Banner|meta|rot1|bot",
+         particlesIgnoreBlack: !0,
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
```

#### 766. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10861-L10872` → after: `L10500-L10509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10500-L10509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10500-L10509) · [Before (L10861-L10872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L10861-L10872)

```diff
-         "Lucchia Blocchi Statue": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "lucchia_blocchi",
-           blockModel: "lucchia_blocchi",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 3,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         solid: !1,
+         blockModel: "Brown Banner",
+         soundType: {
+           break: "cloth",
+           place: "cloth"
+         }
+       }),
+       ...(0, MZ.I)("Green Banner", {
+         displayName: {
+           translationKey: "item:greenBanner"
```

#### 767. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10874-L10885` → after: `L10511-L10519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10511-L10519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10511-L10519) · [Before (L10874-L10885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L10874-L10885)

```diff
-         "Monsieur Bedwar Statue": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "monsieur_bedwar",
-           blockModel: "monsieur_bedwar",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 3,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         ttb: 240,
+         itemTexture: "banner_green",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Green Banner|meta|rot1|bot",
+         particlesIgnoreBlack: !0,
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
```

#### 768. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10887-L10898` → after: `L10521-L10530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10521-L10530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10521-L10530) · [Before (L10887-L10898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L10887-L10898)

```diff
-         "Twirlina Cappucina Statue": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "twirlina_cappucina",
-           blockModel: "twirlina_cappucina",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 3,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         solid: !1,
+         blockModel: "Green Banner",
+         soundType: {
+           break: "cloth",
+           place: "cloth"
+         }
+       }),
+       ...(0, MZ.I)("Red Banner", {
+         displayName: {
+           translationKey: "item:redBanner"
```

#### 769. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10900-L10907` → after: `L10532-L10540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10532-L10540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10532-L10540) · [Before (L10900-L10907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L10900-L10907)

```diff
-         "Weapon Lucky Block": {
-           displayName: {
-             translationKey: "item:weaponLuckyBlock"
-           },
-           ttb: 1200,
-           textureInfo: ["red_lucky_block", "weapon_lucky_block"],
-           texturePerSide: [1, 1, 0, 0, 0, 0],
-           harvestType: "rock"
+         ttb: 240,
+         itemTexture: "banner_red",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Red Banner|meta|rot1|bot",
+         particlesIgnoreBlack: !0,
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
```

#### 770. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10909-L10920` → after: `L10542-L10551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10542-L10551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10542-L10551) · [Before (L10909-L10920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L10909-L10920)

```diff
-         "Boiling Pot": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "boiling_pot",
-           blockModel: "boiling_pot",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         solid: !1,
+         blockModel: "Red Banner",
+         soundType: {
+           break: "cloth",
+           place: "cloth"
+         }
+       }),
+       ...(0, MZ.I)("Black Banner", {
+         displayName: {
+           translationKey: "item:blackBanner"
```

#### 771. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10922-L10933` → after: `L10553-L10561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10553-L10561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10553-L10561) · [Before (L10922-L10933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L10922-L10933)

```diff
-         "Chopping Board": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "chopping_board",
-           blockModel: "chopping_board",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         ttb: 240,
+         itemTexture: "banner_black",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Black Banner|meta|rot1|bot",
+         particlesIgnoreBlack: !0,
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
```

#### 772. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10935-L10946` → after: `L10563-L10572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10563-L10572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10563-L10572) · [Before (L10935-L10946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L10935-L10946)

```diff
-         "Frying Pan": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "frying_pan",
-           blockModel: "frying_pan",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         solid: !1,
+         blockModel: "Black Banner",
+         soundType: {
+           break: "cloth",
+           place: "cloth"
+         }
+       }),
+       ...(0, MZ.I)("Draugr Banner", {
+         displayName: {
+           translationKey: "item:draugrBanner"
```

#### 773. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10948-L10959` → after: `L10574-L10582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10574-L10582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10574-L10582) · [Before (L10948-L10959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L10948-L10959)

```diff
-         "Hob Boiling": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "hob_boiling",
-           blockModel: "hob_boiling",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         ttb: 240,
+         itemTexture: "banner_draugr",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Draugr Banner|meta|rot1|bot",
+         particlesIgnoreBlack: !0,
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
```

#### 774. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10961-L10972` → after: `L10584-L10672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10584-L10672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10584-L10672) · [Before (L10961-L10972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L10961-L10972)

```diff
-         "Hob Frying": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "hob_frying",
-           blockModel: "hob_frying",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         solid: !1,
+         blockModel: "Draugr Banner",
+         soundType: {
+           break: "cloth",
+           place: "cloth"
+         }
+       }),
+       ...(0, MZ.yb)("Spirit Golem"),
+       ...(0, MZ.yb)("Spirit Wolf"),
+       ...(0, MZ.yb)("Spirit Bear"),
+       ...(0, MZ.yb)("Spirit Stag"),
+       ...(0, MZ.yb)("Spirit Gorilla"),
+       "Fertilised Soil": {
+         displayName: {
+           translationKey: "item:fertilisedSoil"
+         },
+ ... (73 more added lines; see GitHub link above)
```

#### 775. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10974-L10985` → after: `L10674-L10704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10674-L10704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10674-L10704) · [Before (L10974-L10985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L10974-L10985)

```diff
-         "Kitchen Worktop": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "kitchen_worktop",
-           blockModel: "kitchen_worktop",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         blockModel: "Gold Trophy"
+       }),
+       ...(0, MZ.ac)("Magenta"),
+       ...(0, MZ.ac)("Light Gray"),
+       ...(0, MZ.ac)("Red"),
+       "INTERNAL_MESH_Gold Trophy": {
+         ttb: 2e3,
+         harvestType: "rock",
+         blockModel: "Gold Trophy",
+         blockModelItem: !0,
+         twoDBlockItem: !0,
+         modelScale: 1
+       },
+       ...(0, MZ.yb)("Frost Wraith"),
+       ...(0, MZ.yb)("Draugr Reaver"),
+       ...(0, MZ.ac)("White"),
+ ... (15 more added lines; see GitHub link above)
```

#### 776. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10987-L10998` → after: `L10706-L10714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10706-L10714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10706-L10714) · [Before (L10987-L10998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L10987-L10998)

```diff
-         "Slicing Board": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "slicing_board",
-           blockModel: "slicing_board",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         ttb: 240,
+         itemTexture: "banner_skull",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Skull Banner|meta|rot1|bot",
+         particlesIgnoreBlack: !0,
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
```

#### 777. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11000-L11021` → after: `L10716-L10725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10716-L10725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10716-L10725) · [Before (L11000-L11021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11000-L11021)

```diff
-         ...(0, ni.Tb)("Wood Trophy", {
-           displayName: {
-             translationKey: "item:woodTrophy"
-           },
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "rotatable",
-           itemTexture: "wood_trophy",
-           rootMetaDesc: "Wood Trophy|meta|rot1",
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           },
-           blockModel: "Wood Trophy"
-         }),
-         "INTERNAL_MESH_Wood Trophy": {
- ... (6 more removed lines; see GitHub link above)
+         solid: !1,
+         blockModel: "Skull Banner",
+         soundType: {
+           break: "cloth",
+           place: "cloth"
+         }
+       }),
+       ...(0, MZ.I)("Rainbow Banner", {
+         displayName: {
+           translationKey: "item:rainbowBanner"
```

#### 778. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11023-L11044` → after: `L10727-L10735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10727-L10735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10727-L10735) · [Before (L11023-L11044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11023-L11044)

```diff
-         ...(0, ni.Tb)("Stone Trophy", {
-           displayName: {
-             translationKey: "item:stoneTrophy"
-           },
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "rotatable",
-           itemTexture: "stone_trophy",
-           rootMetaDesc: "Stone Trophy|meta|rot1",
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           },
-           blockModel: "Stone Trophy"
-         }),
-         "INTERNAL_MESH_Stone Trophy": {
- ... (6 more removed lines; see GitHub link above)
+         ttb: 240,
+         itemTexture: "banner_rainbow",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Rainbow Banner|meta|rot1|bot",
+         particlesIgnoreBlack: !0,
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
```

#### 779. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11046-L11067` → after: `L10737-L10902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10737-L10902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10737-L10902) · [Before (L11046-L11067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11046-L11067)

```diff
-         ...(0, ni.Tb)("Iron Trophy", {
-           displayName: {
-             translationKey: "item:ironTrophy"
-           },
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "rotatable",
-           itemTexture: "iron_trophy",
-           rootMetaDesc: "Iron Trophy|meta|rot1",
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           },
-           blockModel: "Iron Trophy"
-         }),
-         "INTERNAL_MESH_Iron Trophy": {
- ... (6 more removed lines; see GitHub link above)
+         solid: !1,
+         blockModel: "Rainbow Banner",
+         soundType: {
+           break: "cloth",
+           place: "cloth"
+         }
+       }),
+       "Duo Blocchino Statue": {
+         ttb: 2e3,
+         harvestType: "rock",
+         model: "CustomModel",
+         itemTexture: "2_block",
+         blockModel: "2_block",
+         blockModelItem: !0,
+         twoDBlockItem: !0,
+         modelScale: 3,
+ ... (150 more added lines; see GitHub link above)
```

#### 780. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11069-L11090` → after: `L10904-L11002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10904-L11002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L10904-L11002) · [Before (L11069-L11090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11069-L11090)

```diff
-         ...(0, ni.Tb)("Diamond Trophy", {
-           displayName: {
-             translationKey: "item:diamondTrophy"
-           },
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "rotatable",
-           itemTexture: "diamond_trophy",
-           rootMetaDesc: "Diamond Trophy|meta|rot1",
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           },
-           blockModel: "Diamond Trophy"
-         }),
-         "INTERNAL_MESH_Diamond Trophy": {
- ... (6 more removed lines; see GitHub link above)
+         ttb: 1200,
+         textureInfo: ["red_lucky_block", "weapon_lucky_block"],
+         texturePerSide: [1, 1, 0, 0, 0, 0],
+         harvestType: "rock"
+       },
+       "Boiling Pot": {
+         ttb: 2e3,
+         harvestType: "rock",
+         model: "CustomModel",
+         itemTexture: "boiling_pot",
+         blockModel: "boiling_pot",
+         blockModelItem: !0,
+         twoDBlockItem: !0,
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
+ ... (83 more added lines; see GitHub link above)
```

#### 781. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11092-L11114` → after: `L11004-L11011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11004-L11011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11004-L11011) · [Before (L11092-L11114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11092-L11114)

```diff
-         ...(0, ni.Tb)("Moonstone Trophy", {
-           displayName: {
-             translationKey: "item:moonstoneTrophy"
-           },
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "rotatable",
-           itemTexture: "moonstone_trophy",
-           rootMetaDesc: "Moonstone Trophy|meta|rot1",
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           },
-           blockModel: "Moonstone Trophy",
-           ZH: [5, 6, 8]
-         }),
- ... (7 more removed lines; see GitHub link above)
+         ttb: 2e3,
+         harvestType: "rock",
+         model: "rotatable",
+         itemTexture: "wood_trophy",
+         rootMetaDesc: "Wood Trophy|meta|rot1",
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
```

#### 782. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11116-L11126` → after: `L11013-L11025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11013-L11025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11013-L11025) · [Before (L11116-L11126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11116-L11126)

```diff
-         "Black Wave": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           blockModel: "wave_black",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         blockModel: "Wood Trophy"
+       }),
+       "INTERNAL_MESH_Wood Trophy": {
+         ttb: 2e3,
+         harvestType: "wood",
+         blockModel: "Wood Trophy",
+         blockModelItem: !0,
+         twoDBlockItem: !0,
+         modelScale: 1
+       },
+       ...(0, MZ.Tb)("Stone Trophy", {
+         displayName: {
+           translationKey: "item:stoneTrophy"
```

#### 783. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11128-L11138` → after: `L11027-L11034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11027-L11034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11027-L11034) · [Before (L11128-L11138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11128-L11138)

```diff
-         "Blue Wave": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           blockModel: "wave_blue",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         ttb: 2e3,
+         harvestType: "rock",
+         model: "rotatable",
+         itemTexture: "stone_trophy",
+         rootMetaDesc: "Stone Trophy|meta|rot1",
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
```

#### 784. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11140-L11150` → after: `L11036-L11048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11036-L11048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11036-L11048) · [Before (L11140-L11150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11140-L11150)

```diff
-         "Brown Wave": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           blockModel: "wave_brown",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         blockModel: "Stone Trophy"
+       }),
+       "INTERNAL_MESH_Stone Trophy": {
+         ttb: 2e3,
+         harvestType: "rock",
+         blockModel: "Stone Trophy",
+         blockModelItem: !0,
+         twoDBlockItem: !0,
+         modelScale: 1
+       },
+       ...(0, MZ.Tb)("Iron Trophy", {
+         displayName: {
+           translationKey: "item:ironTrophy"
```

#### 785. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11152-L11162` → after: `L11050-L11057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11050-L11057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11050-L11057) · [Before (L11152-L11162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11152-L11162)

```diff
-         "Cyan Wave": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           blockModel: "wave_cyan",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         ttb: 2e3,
+         harvestType: "rock",
+         model: "rotatable",
+         itemTexture: "iron_trophy",
+         rootMetaDesc: "Iron Trophy|meta|rot1",
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
```

#### 786. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11164-L11174` → after: `L11059-L11071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11059-L11071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11059-L11071) · [Before (L11164-L11174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11164-L11174)

```diff
-         "Green Wave": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           blockModel: "wave_green",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         blockModel: "Iron Trophy"
+       }),
+       "INTERNAL_MESH_Iron Trophy": {
+         ttb: 2e3,
+         harvestType: "rock",
+         blockModel: "Iron Trophy",
+         blockModelItem: !0,
+         twoDBlockItem: !0,
+         modelScale: 1
+       },
+       ...(0, MZ.Tb)("Diamond Trophy", {
+         displayName: {
+           translationKey: "item:diamondTrophy"
```

#### 787. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11176-L11186` → after: `L11073-L11080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11073-L11080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11073-L11080) · [Before (L11176-L11186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11176-L11186)

```diff
-         "Grey Wave": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           blockModel: "wave_grey",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         ttb: 2e3,
+         harvestType: "rock",
+         model: "rotatable",
+         itemTexture: "diamond_trophy",
+         rootMetaDesc: "Diamond Trophy|meta|rot1",
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
```

#### 788. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11188-L11198` → after: `L11082-L11094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11082-L11094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11082-L11094) · [Before (L11188-L11198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11188-L11198)

```diff
-         "Light Blue Wave": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           blockModel: "wave_light_blue",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         blockModel: "Diamond Trophy"
+       }),
+       "INTERNAL_MESH_Diamond Trophy": {
+         ttb: 2e3,
+         harvestType: "rock",
+         blockModel: "Diamond Trophy",
+         blockModelItem: !0,
+         twoDBlockItem: !0,
+         modelScale: 1
+       },
+       ...(0, MZ.Tb)("Moonstone Trophy", {
+         displayName: {
+           translationKey: "item:moonstoneTrophy"
```

#### 789. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11200-L11210` → after: `L11096-L11103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11096-L11103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11096-L11103) · [Before (L11200-L11210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11200-L11210)

```diff
-         "Light Grey Wave": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           blockModel: "wave_light_grey",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         ttb: 2e3,
+         harvestType: "rock",
+         model: "rotatable",
+         itemTexture: "moonstone_trophy",
+         rootMetaDesc: "Moonstone Trophy|meta|rot1",
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
```

#### 790. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11212-L11221` → after: `L11105-L11312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11105-L11312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11105-L11312) · [Before (L11212-L11221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11212-L11221)

```diff
-         "Lime Wave": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           blockModel: "wave_lime",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           customModelInfo: {
-             yOffset: -.5
+         blockModel: "Moonstone Trophy",
+         UH: [5, 6, 8]
+       }),
+       "INTERNAL_MESH_Moonstone Trophy": {
+         ttb: 2e3,
+         harvestType: "rock",
+         blockModel: "Moonstone Trophy",
+         blockModelItem: !0,
+         twoDBlockItem: !0,
+         modelScale: 1
+       },
+       "Black Wave": {
+         ttb: 2e3,
+         harvestType: "rock",
+         model: "CustomModel",
+         blockModel: "wave_black",
+ ... (192 more added lines; see GitHub link above)
```

#### 791. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11224-L11233` → after: `L11315-L11331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11315-L11331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11315-L11331) · [Before (L11224-L11233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11224-L11233)

```diff
-         "Magenta Wave": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           blockModel: "wave_magenta",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           customModelInfo: {
-             yOffset: -.5
+         ttb: 400,
+         itemTexture: "white_directional_arrow",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "White Directional Arrow|meta|rot1",
+         solid: !1,
+         blockModel: "White Directional Arrow",
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
+         }
+       }),
+       ...(0, MZ.Tb)("Orange Directional Arrow", {
+         displayName: {
+           translationKey: "item:directionalArrow",
+           params: {
+ ... (1 more added lines; see GitHub link above)
```

#### 792. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11236-L11245` → after: `L11334-L11350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11334-L11350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11334-L11350) · [Before (L11236-L11245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11236-L11245)

```diff
-         "Orange Wave": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           blockModel: "wave_orange",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           customModelInfo: {
-             yOffset: -.5
+         ttb: 400,
+         itemTexture: "orange_directional_arrow",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Orange Directional Arrow|meta|rot1",
+         solid: !1,
+         blockModel: "Orange Directional Arrow",
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
+         }
+       }),
+       ...(0, MZ.Tb)("Magenta Directional Arrow", {
+         displayName: {
+           translationKey: "item:directionalArrow",
+           params: {
+ ... (1 more added lines; see GitHub link above)
```

#### 793. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11248-L11257` → after: `L11353-L11369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11353-L11369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11353-L11369) · [Before (L11248-L11257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11248-L11257)

```diff
-         "Pink Wave": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           blockModel: "wave_pink",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           customModelInfo: {
-             yOffset: -.5
+         ttb: 400,
+         itemTexture: "magenta_directional_arrow",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Magenta Directional Arrow|meta|rot1",
+         solid: !1,
+         blockModel: "Magenta Directional Arrow",
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
+         }
+       }),
+       ...(0, MZ.Tb)("Light Blue Directional Arrow", {
+         displayName: {
+           translationKey: "item:directionalArrow",
+           params: {
+ ... (1 more added lines; see GitHub link above)
```

#### 794. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11260-L11269` → after: `L11372-L11388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11372-L11388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11372-L11388) · [Before (L11260-L11269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11260-L11269)

```diff
-         "Purple Wave": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           blockModel: "wave_purple",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           customModelInfo: {
-             yOffset: -.5
+         ttb: 400,
+         itemTexture: "light_blue_directional_arrow",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Light Blue Directional Arrow|meta|rot1",
+         solid: !1,
+         blockModel: "Light Blue Directional Arrow",
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
+         }
+       }),
+       ...(0, MZ.Tb)("Yellow Directional Arrow", {
+         displayName: {
+           translationKey: "item:directionalArrow",
+           params: {
+ ... (1 more added lines; see GitHub link above)
```

#### 795. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11272-L11281` → after: `L11391-L11407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11391-L11407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11391-L11407) · [Before (L11272-L11281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11272-L11281)

```diff
-         "Red Wave": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           blockModel: "wave_red",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           customModelInfo: {
-             yOffset: -.5
+         ttb: 400,
+         itemTexture: "yellow_directional_arrow",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Yellow Directional Arrow|meta|rot1",
+         solid: !1,
+         blockModel: "Yellow Directional Arrow",
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
+         }
+       }),
+       ...(0, MZ.Tb)("Lime Directional Arrow", {
+         displayName: {
+           translationKey: "item:directionalArrow",
+           params: {
+ ... (1 more added lines; see GitHub link above)
```

#### 796. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11284-L11293` → after: `L11410-L11426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11410-L11426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11410-L11426) · [Before (L11284-L11293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11284-L11293)

```diff
-         "White Wave": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           blockModel: "wave_white",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           customModelInfo: {
-             yOffset: -.5
+         ttb: 400,
+         itemTexture: "lime_directional_arrow",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Lime Directional Arrow|meta|rot1",
+         solid: !1,
+         blockModel: "Lime Directional Arrow",
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
+         }
+       }),
+       ...(0, MZ.Tb)("Pink Directional Arrow", {
+         displayName: {
+           translationKey: "item:directionalArrow",
+           params: {
+ ... (1 more added lines; see GitHub link above)
```

#### 797. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11296-L11305` → after: `L11429-L11445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11429-L11445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11429-L11445) · [Before (L11296-L11305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11296-L11305)

```diff
-         "Yellow Wave": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           blockModel: "wave_yellow",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           customModelInfo: {
-             yOffset: -.5
+         ttb: 400,
+         itemTexture: "pink_directional_arrow",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Pink Directional Arrow|meta|rot1",
+         solid: !1,
+         blockModel: "Pink Directional Arrow",
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
+         }
+       }),
+       ...(0, MZ.Tb)("Grey Directional Arrow", {
+         displayName: {
+           translationKey: "item:directionalArrow",
+           params: {
+ ... (1 more added lines; see GitHub link above)
```

#### 798. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11308-L11476` → after: `L11448-L11464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11448-L11464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11448-L11464) · [Before (L11308-L11476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11308-L11476)

```diff
-         ...(0, ni.Tb)("White Directional Arrow", {
-           displayName: {
-             translationKey: "item:directionalArrow",
-             params: {
-               colour: "$t(colour:white)"
-             }
-           },
-           ttb: 400,
-           itemTexture: "white_directional_arrow",
-           model: "rotatable",
-           harvestType: "cuttable",
-           rootMetaDesc: "White Directional Arrow|meta|rot1",
-           solid: !1,
-           blockModel: "White Directional Arrow",
-           modelScale: 8,
-           customModelInfo: {
- ... (153 more removed lines; see GitHub link above)
+         ttb: 400,
+         itemTexture: "grey_directional_arrow",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Grey Directional Arrow|meta|rot1",
+         solid: !1,
+         blockModel: "Grey Directional Arrow",
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
+         }
+       }),
+       ...(0, MZ.Tb)("Light Grey Directional Arrow", {
+         displayName: {
+           translationKey: "item:directionalArrow",
+           params: {
+ ... (1 more added lines; see GitHub link above)
```

#### 799. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11478-L11495` → after: `L11466-L11483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11466-L11483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11466-L11483) · [Before (L11478-L11495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11478-L11495)

```diff
-         }),
-         ...(0, ni.Tb)("Cyan Directional Arrow", {
-           displayName: {
-             translationKey: "item:directionalArrow",
-             params: {
-               colour: "$t(colour:cyan)"
-             }
-           },
-           ttb: 400,
-           itemTexture: "cyan_directional_arrow",
-           model: "rotatable",
-           harvestType: "cuttable",
-           rootMetaDesc: "Cyan Directional Arrow|meta|rot1",
-           solid: !1,
-           blockModel: "Cyan Directional Arrow",
-           modelScale: 8,
- ... (2 more removed lines; see GitHub link above)
+         },
+         ttb: 400,
+         itemTexture: "light_grey_directional_arrow",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Light Grey Directional Arrow|meta|rot1",
+         solid: !1,
+         blockModel: "Light Grey Directional Arrow",
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
+         }
+       }),
+       ...(0, MZ.Tb)("Cyan Directional Arrow", {
+         displayName: {
+           translationKey: "item:directionalArrow",
+ ... (2 more added lines; see GitHub link above)
```

#### 800. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11497-L11514` → after: `L11485-L11502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11485-L11502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11485-L11502) · [Before (L11497-L11514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11497-L11514)

```diff
-         }),
-         ...(0, ni.Tb)("Purple Directional Arrow", {
-           displayName: {
-             translationKey: "item:directionalArrow",
-             params: {
-               colour: "$t(colour:purple)"
-             }
-           },
-           ttb: 400,
-           itemTexture: "purple_directional_arrow",
-           model: "rotatable",
-           harvestType: "cuttable",
-           rootMetaDesc: "Purple Directional Arrow|meta|rot1",
-           solid: !1,
-           blockModel: "Purple Directional Arrow",
-           modelScale: 8,
- ... (2 more removed lines; see GitHub link above)
+         },
+         ttb: 400,
+         itemTexture: "cyan_directional_arrow",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Cyan Directional Arrow|meta|rot1",
+         solid: !1,
+         blockModel: "Cyan Directional Arrow",
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
+         }
+       }),
+       ...(0, MZ.Tb)("Purple Directional Arrow", {
+         displayName: {
+           translationKey: "item:directionalArrow",
+ ... (2 more added lines; see GitHub link above)
```

#### 801. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11516-L11533` → after: `L11504-L11521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11504-L11521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11504-L11521) · [Before (L11516-L11533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11516-L11533)

```diff
-         }),
-         ...(0, ni.Tb)("Blue Directional Arrow", {
-           displayName: {
-             translationKey: "item:directionalArrow",
-             params: {
-               colour: "$t(colour:blue)"
-             }
-           },
-           ttb: 400,
-           itemTexture: "blue_directional_arrow",
-           model: "rotatable",
-           harvestType: "cuttable",
-           rootMetaDesc: "Blue Directional Arrow|meta|rot1",
-           solid: !1,
-           blockModel: "Blue Directional Arrow",
-           modelScale: 8,
- ... (2 more removed lines; see GitHub link above)
+         },
+         ttb: 400,
+         itemTexture: "purple_directional_arrow",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Purple Directional Arrow|meta|rot1",
+         solid: !1,
+         blockModel: "Purple Directional Arrow",
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
+         }
+       }),
+       ...(0, MZ.Tb)("Blue Directional Arrow", {
+         displayName: {
+           translationKey: "item:directionalArrow",
+ ... (2 more added lines; see GitHub link above)
```

#### 802. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11535-L11552` → after: `L11523-L11540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11523-L11540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11523-L11540) · [Before (L11535-L11552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11535-L11552)

```diff
-         }),
-         ...(0, ni.Tb)("Brown Directional Arrow", {
-           displayName: {
-             translationKey: "item:directionalArrow",
-             params: {
-               colour: "$t(colour:brown)"
-             }
-           },
-           ttb: 400,
-           itemTexture: "brown_directional_arrow",
-           model: "rotatable",
-           harvestType: "cuttable",
-           rootMetaDesc: "Brown Directional Arrow|meta|rot1",
-           solid: !1,
-           blockModel: "Brown Directional Arrow",
-           modelScale: 8,
- ... (2 more removed lines; see GitHub link above)
+         },
+         ttb: 400,
+         itemTexture: "blue_directional_arrow",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Blue Directional Arrow|meta|rot1",
+         solid: !1,
+         blockModel: "Blue Directional Arrow",
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
+         }
+       }),
+       ...(0, MZ.Tb)("Brown Directional Arrow", {
+         displayName: {
+           translationKey: "item:directionalArrow",
+ ... (2 more added lines; see GitHub link above)
```

#### 803. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11554-L11571` → after: `L11542-L11559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11542-L11559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11542-L11559) · [Before (L11554-L11571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11554-L11571)

```diff
-         }),
-         ...(0, ni.Tb)("Green Directional Arrow", {
-           displayName: {
-             translationKey: "item:directionalArrow",
-             params: {
-               colour: "$t(colour:green)"
-             }
-           },
-           ttb: 400,
-           itemTexture: "green_directional_arrow",
-           model: "rotatable",
-           harvestType: "cuttable",
-           rootMetaDesc: "Green Directional Arrow|meta|rot1",
-           solid: !1,
-           blockModel: "Green Directional Arrow",
-           modelScale: 8,
- ... (2 more removed lines; see GitHub link above)
+         },
+         ttb: 400,
+         itemTexture: "brown_directional_arrow",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Brown Directional Arrow|meta|rot1",
+         solid: !1,
+         blockModel: "Brown Directional Arrow",
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
+         }
+       }),
+       ...(0, MZ.Tb)("Green Directional Arrow", {
+         displayName: {
+           translationKey: "item:directionalArrow",
+ ... (2 more added lines; see GitHub link above)
```

#### 804. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11573-L11590` → after: `L11561-L11578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11561-L11578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11561-L11578) · [Before (L11573-L11590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11573-L11590)

```diff
-         }),
-         ...(0, ni.Tb)("Red Directional Arrow", {
-           displayName: {
-             translationKey: "item:directionalArrow",
-             params: {
-               colour: "$t(colour:red)"
-             }
-           },
-           ttb: 400,
-           itemTexture: "red_directional_arrow",
-           model: "rotatable",
-           harvestType: "cuttable",
-           rootMetaDesc: "Red Directional Arrow|meta|rot1",
-           solid: !1,
-           blockModel: "Red Directional Arrow",
-           modelScale: 8,
- ... (2 more removed lines; see GitHub link above)
+         },
+         ttb: 400,
+         itemTexture: "green_directional_arrow",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Green Directional Arrow|meta|rot1",
+         solid: !1,
+         blockModel: "Green Directional Arrow",
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
+         }
+       }),
+       ...(0, MZ.Tb)("Red Directional Arrow", {
+         displayName: {
+           translationKey: "item:directionalArrow",
+ ... (2 more added lines; see GitHub link above)
```

#### 805. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11592-L11609` → after: `L11580-L11597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11580-L11597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11580-L11597) · [Before (L11592-L11609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11592-L11609)

```diff
-         }),
-         ...(0, ni.Tb)("Black Directional Arrow", {
-           displayName: {
-             translationKey: "item:directionalArrow",
-             params: {
-               colour: "$t(colour:black)"
-             }
-           },
-           ttb: 400,
-           itemTexture: "black_directional_arrow",
-           model: "rotatable",
-           harvestType: "cuttable",
-           rootMetaDesc: "Black Directional Arrow|meta|rot1",
-           solid: !1,
-           blockModel: "Black Directional Arrow",
-           modelScale: 8,
- ... (2 more removed lines; see GitHub link above)
+         },
+         ttb: 400,
+         itemTexture: "red_directional_arrow",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Red Directional Arrow|meta|rot1",
+         solid: !1,
+         blockModel: "Red Directional Arrow",
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
+         }
+       }),
+       ...(0, MZ.Tb)("Black Directional Arrow", {
+         displayName: {
+           translationKey: "item:directionalArrow",
+ ... (2 more added lines; see GitHub link above)
```

#### 806. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11625-L11647` → after: `L11600-L11739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11600-L11739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11600-L11739) · [Before (L11625-L11647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11625-L11647)

```diff
-         ...(0, ni.Tb)("Vending Machine", {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "rotatable",
-           itemTexture: "vending_machine",
-           blockModel: "vending_machine_bottom",
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           },
-           rootMetaDesc: "Vending Machine|meta|rot1"
-         }),
-         ...(0, ni.Tb)("_Vending Machine Top", {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "rotatable",
- ... (7 more removed lines; see GitHub link above)
+         ttb: 400,
+         itemTexture: "black_directional_arrow",
+         model: "rotatable",
+         harvestType: "cuttable",
+         rootMetaDesc: "Black Directional Arrow|meta|rot1",
+         solid: !1,
+         blockModel: "Black Directional Arrow",
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5
+         }
+       }),
+       Bin: {
+         ttb: 2e3,
+         harvestType: "rock",
+         model: "CustomModel",
+ ... (124 more added lines; see GitHub link above)
```

#### 807. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11649-L11660` → after: `L11741-L11753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11741-L11753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11741-L11753) · [Before (L11649-L11660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11649-L11660)

```diff
-         "Job Application Statue": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "job_application",
-           blockModel: "job_application",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 3,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         blockModel: ZZ => `torch_${(0,AZ.xd)(ZZ)}`,
+         blockModelItem: !0,
+         heldItemScale: 8,
+         unlitStandaloneMesh: !0,
+         rootMetaDesc: ZZ => `${ZZ} Torch|meta|rot1|bot`,
+         UH: ZZ => AZ.x[ZZ]
+       }, (ZZ => `torch_wall_${(0,AZ.xd)(ZZ)}`)),
+       ...(0, MZ.R)((ZZ => `${ZZ} Neon`), {
+         ttb: 200,
+         harvestType: "granule",
+         soundType: {
+           break: "glass",
+           place: "stone"
```

#### 808. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11662-L11673` → after: `L11755-L11765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11755-L11765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11755-L11765) · [Before (L11662-L11673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11662-L11673)

```diff
-         "John Beef Statue": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "john_beef",
-           blockModel: "john_beef",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 3,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         textureInfo: ZZ => `neon_${(0,AZ.xd)(ZZ)}`,
+         unlitStandaloneMesh: !0,
+         UH: ZZ => AZ.x[ZZ]
+       }),
+       ...(0, MZ.lb)(),
+       ...(0, MZ.R)((ZZ => `Invisible ${ZZ} Light`), {
+         ttb: 3e3,
+         harvestType: "rock",
+         soundType: {
+           break: "glass",
+           place: "stone"
```

#### 809. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11675-L11686` → after: `L11767-L11778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11767-L11778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11767-L11778) · [Before (L11675-L11686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11675-L11686)

```diff
-         "67 Statue": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "67",
-           blockModel: "67",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 3,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         textureInfo: "invisible_solid",
+         transTex: !0,
+         solid: !1,
+         UH: ZZ => AZ.x[ZZ],
+         drops: null
+       }),
+       "Invisible Sky Light": {
+         ttb: 3e3,
+         harvestType: "rock",
+         soundType: {
+           break: "glass",
+           place: "stone"
```

#### 810. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11688-L11699` → after: `L11780-L11798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11780-L11798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11780-L11798) · [Before (L11688-L11699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11688-L11699)

```diff
-         "Coloured Wheel": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "wheel",
-           blockModel: "wheel",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 4,
-           customModelInfo: {
-             yOffset: 0
-           }
+         textureInfo: "invisible_solid",
+         transTex: !0,
+         solid: !1,
+         rY: 15,
+         drops: null
+       },
+       "Dirt|PineGrassRoots": {
+         ttb: 600,
+         textureInfo: "dirt",
+         harvestType: "granule"
+       },
+       "Dirt|JungleGrassRoots": {
+         ttb: 600,
+         textureInfo: "dirt",
+         harvestType: "granule"
+       },
+ ... (3 more added lines; see GitHub link above)
```

#### 811. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11701-L11708` → after: `L11800-L11840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11800-L11840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11800-L11840) · [Before (L11701-L11708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11701-L11708)

```diff
-         UFO: {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           blockModel: "ufo",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1
+         ttb: 1200,
+         textureInfo: ["red_lucky_block", "gun_lucky_block"],
+         texturePerSide: [1, 1, 0, 0, 0, 0],
+         harvestType: "rock"
+       },
+       "Ghost Chest": {
+         ttb: 1,
+         textureInfo: ["ghost_chest_front", "ghost_chest_side", "ghost_chest_top", "ghost_chest_back"],
+         texturePerSide: [1, 1, 2, 2, 0, 3],
+         harvestType: "wood",
+         transTex: !0,
+         solid: !1,
+         drops: null
+       },
+       "Ghost Lucky Block": {
+         ttb: 1,
+ ... (25 more added lines; see GitHub link above)
```

#### 812. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11710-L11784` → after: `L11842-L11846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11842-L11846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11842-L11846) · [Before (L11710-L11784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11710-L11784)

```diff
-         ...(0, ni.ub)("Torch", {
-           ttb: 300,
-           harvestType: "cuttable",
-           itemTexture: "torch",
-           solid: !1,
-           model: "CustomModel",
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5,
-             unlit: !0
-           },
-           blockModel: "torch",
-           blockModelItem: !0,
-           heldItemScale: 8,
-           unlitStandaloneMesh: !0,
-           rootMetaDesc: "Torch|meta|rot1|bot",
- ... (59 more removed lines; see GitHub link above)
+         heldItemScale: 7
+       },
+       "Pet Lucky Block": {
+         displayName: {
+           translationKey: "item:petLuckyBlock"
```

#### 813. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11786-L11789` → after: `L11848-L11858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11848-L11858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11848-L11858) · [Before (L11786-L11789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11786-L11789)

```diff
-         "Dirt|PineGrassRoots": {
-           ttb: 600,
-           textureInfo: "dirt",
-           harvestType: "granule"
+         ttb: 1200,
+         textureInfo: ["lucky_block_pink_question", "pet_lucky_block"],
+         texturePerSide: [1, 1, 0, 0, 0, 0],
+         harvestType: "rock"
+       },
+       ...(0, MZ.Ab)("Glowing Mushroom", {
+         ttb: 240,
+         harvestType: "cuttable",
+         soundType: {
+           break: "cloth",
+           place: "cloth"
```

#### 814. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11791-L11794` → after: `L11860-L11865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11860-L11865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11860-L11865) · [Before (L11791-L11794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11791-L11794)

```diff
-         "Dirt|JungleGrassRoots": {
-           ttb: 600,
-           textureInfo: "dirt",
-           harvestType: "granule"
+         itemTexture: "glowing_mushroom",
+         model: "CustomModel",
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5,
+           unlit: !0
```

#### 815. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11796-L11803` → after: `L11867-L11882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11867-L11882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11867-L11882) · [Before (L11796-L11803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11796-L11803)

```diff
-         "Gun Lucky Block": {
-           displayName: {
-             translationKey: "item:gunLuckyBlock"
-           },
-           ttb: 1200,
-           textureInfo: ["red_lucky_block", "gun_lucky_block"],
-           texturePerSide: [1, 1, 0, 0, 0, 0],
-           harvestType: "rock"
+         blockModel: "glowing_mushroom",
+         blockModelItem: !0,
+         heldItemScale: 6,
+         unlitStandaloneMesh: !0,
+         rootMetaDesc: "Glowing Mushroom|meta|rot1|bot",
+         UH: [8, 15, 15]
+       }, {
+         wallBlockModel: "glowing_mushroom_wall",
+         yRotOffset: Math.PI / 2
+       }),
+       ...(0, MZ.Ab)("Crystal", {
+         ttb: 600,
+         harvestType: "rock",
+         soundType: {
+           break: "glass",
+           place: "stone"
```

#### 816. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11805-L11812` → after: `L11884-L11889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11884-L11889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11884-L11889) · [Before (L11805-L11812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11805-L11812)

```diff
-         "Ghost Chest": {
-           ttb: 1,
-           textureInfo: ["ghost_chest_front", "ghost_chest_side", "ghost_chest_top", "ghost_chest_back"],
-           texturePerSide: [1, 1, 2, 2, 0, 3],
-           harvestType: "wood",
-           transTex: !0,
-           solid: !1,
-           drops: null
+         itemTexture: "crystal",
+         model: "CustomModel",
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5,
+           unlit: !0
```

#### 817. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11814-L11820` → after: `L11891-L11900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11891-L11900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11891-L11900) · [Before (L11814-L11820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11814-L11820)

```diff
-         "Ghost Lucky Block": {
-           ttb: 1,
-           textureInfo: "ghost_lucky_block",
-           harvestType: "rock",
-           transTex: !0,
-           solid: !1,
-           drops: null
+         blockModel: "crystal",
+         blockModelItem: !0,
+         heldItemScale: 6,
+         unlitStandaloneMesh: !0,
+         rootMetaDesc: "Crystal|meta|rot1|bot",
+         UH: [8, 15, 7],
+         drops: null,
+         specialToolDrop: {
+           tool: "Moonstone Pickaxe",
+           drops: "Crystal"
```

#### 818. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11822-L11828` → after: `L11902-L11912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11902-L11912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11902-L11912) · [Before (L11822-L11828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11822-L11828)

```diff
-         "Ghost Mystery Block": {
-           ttb: 1,
-           textureInfo: "ghost_mystery_block",
-           harvestType: "rock",
-           transTex: !0,
-           solid: !1,
-           drops: null
+         onMinedAura: 50
+       }, {
+         xRotOffset: -Math.PI / 2
+       }),
+       ...(0, MZ.Tb)("Slime Trail", {
+         ...PZ,
+         rootMetaDesc: "Slime Trail|meta|rot1"
+       }),
+       "Overgrown Grass Block": {
+         displayName: {
+           translationKey: "item:overgrownGrassBlock"
```

#### 819. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11830-L11842` → after: `L11914-L11924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11914-L11924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11914-L11924) · [Before (L11830-L11842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11830-L11842)

```diff
-         Football: {
-           textureInfo: "football_block",
-           harvestType: "rock",
-           ttb: 600,
-           model: "CustomModel",
-           itemTexture: "football",
-           blockModel: "football",
-           blockModelItem: !0,
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           },
-           heldItemScale: 7
+         ttb: 720,
+         textureInfo: "grass_top",
+         harvestType: "granule",
+         soundType: {
+           break: "grass",
+           place: "grass"
+         }
+       },
+       "Overgrown Pine Grass Block": {
+         displayName: {
+           translationKey: "item:overgrownPineGrassBlock"
```

#### 820. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11844-L11851` → after: `L11926-L11936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11926-L11936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11926-L11936) · [Before (L11844-L11851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11844-L11851)

```diff
-         "Pet Lucky Block": {
-           displayName: {
-             translationKey: "item:petLuckyBlock"
-           },
-           ttb: 1200,
-           textureInfo: ["lucky_block_pink_question", "pet_lucky_block"],
-           texturePerSide: [1, 1, 0, 0, 0, 0],
-           harvestType: "rock"
+         ttb: 720,
+         textureInfo: "pine_grass_block",
+         harvestType: "granule",
+         soundType: {
+           break: "grass",
+           place: "grass"
+         }
+       },
+       "Overgrown Jungle Grass Block": {
+         displayName: {
+           translationKey: "item:overgrownJungleGrassBlock"
```

#### 821. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11853-L11920` → after: `L11938-L11979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11938-L11979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11938-L11979) · [Before (L11853-L11920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11853-L11920)

```diff
-         ...(0, ni.ub)("Glowing Mushroom", {
-           ttb: 240,
-           harvestType: "cuttable",
-           soundType: {
-             break: "cloth",
-             place: "cloth"
-           },
-           itemTexture: "glowing_mushroom",
-           model: "CustomModel",
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5,
-             unlit: !0
-           },
-           blockModel: "glowing_mushroom",
-           blockModelItem: !0,
- ... (52 more removed lines; see GitHub link above)
+         ttb: 720,
+         textureInfo: "jungle_grass_block",
+         harvestType: "granule",
+         soundType: {
+           break: "grass",
+           place: "grass"
+         }
+       },
+       "Smoke Block": {
+         displayName: "Smoke Block",
+         ttb: 100,
+         textureInfo: {
+           animTextures: ["smoke0", "smoke1", "smoke2", "smoke3"],
+           animationInterval: 400
+         },
+         transTex: !0,
+ ... (26 more added lines; see GitHub link above)
```

#### 822. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11922-L11932` → after: `L11981-L11982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11981-L11982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11981-L11982) · [Before (L11922-L11932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11922-L11932)

```diff
-         "Overgrown Pine Grass Block": {
-           displayName: {
-             translationKey: "item:overgrownPineGrassBlock"
-           },
-           ttb: 720,
-           textureInfo: "pine_grass_block",
-           harvestType: "granule",
-           soundType: {
-             break: "grass",
-             place: "grass"
-           }
+         description: {
+           translationKey: "item:autoCrafterDescription"
```

#### 823. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11934-L11944` → after: `L11984-L11994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11984-L11994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11984-L11994) · [Before (L11934-L11944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11934-L11944)

```diff
-         "Overgrown Jungle Grass Block": {
-           displayName: {
-             translationKey: "item:overgrownJungleGrassBlock"
-           },
-           ttb: 720,
-           textureInfo: "jungle_grass_block",
-           harvestType: "granule",
-           soundType: {
-             break: "grass",
-             place: "grass"
-           }
+         ttb: 3600,
+         textureInfo: ["autocrafter_side", "crafting_table_top", "autocrafter_bottom"],
+         texturePerSide: [0, 0, 1, 2, 0, 0],
+         harvestType: "rock",
+         particlesIgnoreBlack: !0,
+         altActionable: !0
+       },
+       ...(0, MZ.Pb)(),
+       ...(0, MZ.Db)("Extractor Pipe", "extractor_pipe", {
+         displayName: {
+           translationKey: "item:extractorPipe"
```

#### 824. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11946-L11956` → after: `L11996-L11997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11996-L11997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11996-L11997) · [Before (L11946-L11956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11946-L11956)

```diff
-         "Smoke Block": {
-           displayName: "Smoke Block",
-           ttb: 100,
-           textureInfo: {
-             animTextures: ["smoke0", "smoke1", "smoke2", "smoke3"],
-             animationInterval: 400
-           },
-           transTex: !0,
-           solid: !1,
-           drops: null,
-           harvestType: "cuttable"
+         description: {
+           translationKey: "item:extractorPipeDescription"
```

#### 825. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11958-L11989` → after: `L11999-L12012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR11999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L11999-L12012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L11999-L12012) · [Before (L11958-L11989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11958-L11989)

```diff
-         ...(0, ni.Cb)("Pipe", "pipe", {
-           displayName: {
-             translationKey: "item:pipe"
-           },
-           description: {
-             translationKey: "item:pipeDescription"
-           },
-           ttb: 600,
-           itemTexture: "pipe",
-           model: "CustomModel",
-           harvestType: "rock",
-           solid: !1,
-           blockModelItem: !0,
-           modelScale: 8,
-           heldItemScale: 6,
-           particlesIgnoreBlack: !0,
- ... (16 more removed lines; see GitHub link above)
+         ttb: 600,
+         itemTexture: "extractor_pipe",
+         model: "CustomModel",
+         harvestType: "rock",
+         solid: !1,
+         modelScale: 8,
+         heldItemScale: 6,
+         blockModelItem: !0,
+         particlesIgnoreBlack: !0,
+         rootMetaDesc: "Extractor Pipe|meta|conn|none"
+       }),
+       "Splitter Pipe": {
+         displayName: {
+           translationKey: "item:splitterPipe"
```

#### 826. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L11991-L12026` → after: `L12014-L12015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12014-L12015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12014-L12015) · [Before (L11991-L12026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L11991-L12026)

```diff
-         ...(0, ni.Pb)(),
-         ...(0, ni.Cb)("Extractor Pipe", "extractor_pipe", {
-           displayName: {
-             translationKey: "item:extractorPipe"
-           },
-           description: {
-             translationKey: "item:extractorPipeDescription"
-           },
-           ttb: 600,
-           itemTexture: "extractor_pipe",
-           model: "CustomModel",
-           harvestType: "rock",
-           solid: !1,
-           modelScale: 8,
-           heldItemScale: 6,
-           blockModelItem: !0,
- ... (20 more removed lines; see GitHub link above)
+         description: {
+           translationKey: "item:splitterPipeDescription"
```

#### 827. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12028-L12097` → after: `L12017-L12031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12017-L12031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12017-L12031) · [Before (L12028-L12097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12028-L12097)

```diff
-         ...(0, ni.ec)(),
-         ...(0, ni.Cb)("Wire", "wire", {
-           displayName: {
-             translationKey: "item:wire"
-           },
-           description: {
-             translationKey: "item:wireDescription"
-           },
-           ttb: 400,
-           itemTexture: "wire",
-           model: "CustomModel",
-           harvestType: "rock",
-           solid: !1,
-           modelScale: 8,
-           heldItemScale: 6,
-           blockModelItem: !0,
- ... (54 more removed lines; see GitHub link above)
+         ttb: 600,
+         itemTexture: "splitter_pipe",
+         model: "CustomModel",
+         blockModel: "splitter_pipe",
+         blockModelItem: !0,
+         harvestType: "rock",
+         solid: !1,
+         modelScale: 8,
+         heldItemScale: 6,
+         particlesIgnoreBlack: !0
+       },
+       ...(0, MZ.bc)(),
+       ...(0, MZ.Db)("Wire", "wire", {
+         displayName: {
+           translationKey: "item:wire"
```

#### 828. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12099-L12120` → after: `L12033-L12034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12033-L12034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12033-L12034) · [Before (L12099-L12120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12099-L12120)

```diff
-         ...(0, ni.qb)("Stalker"),
-         "Lunite Ore": {
-           displayName: {
-             translationKey: "item:luniteOre"
-           },
-           ttb: 5e3,
-           textureInfo: "lunite_ore",
-           harvestType: "rock",
-           harvestLevel: 3,
-           drops: "Lunite",
-           specialToolDrop: {
-             tool: "Moonstone Pickaxe",
-             drops: "Lunite Ore"
-           },
-           specialToolBonusDrops: {
-             "Golem Pickaxe": gi.g
- ... (6 more removed lines; see GitHub link above)
+         description: {
+           translationKey: "item:wireDescription"
```

#### 829. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12122-L12131` → after: `L12036-L12049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12036-L12049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12036-L12049) · [Before (L12122-L12131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12122-L12131)

```diff
-         "Block of Lunite": {
-           displayName: {
-             translationKey: "item:blockOfLunite"
-           },
-           description: {
-             translationKey: "item:blockOfLuniteDescription"
-           },
-           ttb: 6750,
-           textureInfo: "lunite_block",
-           harvestType: "rock"
+         ttb: 400,
+         itemTexture: "wire",
+         model: "CustomModel",
+         harvestType: "rock",
+         solid: !1,
+         modelScale: 8,
+         heldItemScale: 6,
+         blockModelItem: !0,
+         particlesIgnoreBlack: !0,
+         rootMetaDesc: "Wire|meta|conn|none"
+       }),
+       ...(0, MZ.ib)("Filter Pipe", "filter_pipe", "pz", {
+         displayName: {
+           translationKey: "item:filterPipe"
```

#### 830. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12133-L12146` → after: `L12051-L12052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12051-L12052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12051-L12052) · [Before (L12133-L12146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12133-L12146)

```diff
-         ...(0, ni.db)(),
-         "Lunite Auto Crafter": {
-           displayName: {
-             translationKey: "item:luniteAutoCrafter"
-           },
-           description: {
-             translationKey: "item:luniteAutoCrafterDescription"
-           },
-           ttb: 3600,
-           textureInfo: ["autocrafter_lunite_side", "crafting_table_top", "autocrafter_lunite_bottom"],
-           texturePerSide: [0, 0, 1, 2, 0, 0],
-           harvestType: "rock",
-           particlesIgnoreBlack: !0,
-           altActionable: !0
+         description: {
+           translationKey: "item:filterPipeDescription"
```

#### 831. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12148-L12160` → after: `L12054-L12068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12054-L12068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12054-L12068) · [Before (L12148-L12160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12148-L12160)

```diff
-         "Lunite Auto Harvester": {
-           displayName: {
-             translationKey: "item:luniteAutoHarvester"
-           },
-           description: {
-             translationKey: "item:luniteAutoHarvesterDescription"
-           },
-           ttb: 3600,
-           textureInfo: ["harvester_lunite_side_0", "harvester_lunite_side_1", "harvester_lunite_top", "harvester_lunite_bottom"],
-           texturePerSide: [0, 1, 2, 3, 0, 1],
-           harvestType: "rock",
-           particlesIgnoreBlack: !0,
-           altActionable: !0
+         ttb: 600,
+         itemTexture: "filter_pipe",
+         model: "CustomModel",
+         harvestType: "rock",
+         solid: !1,
+         modelScale: 8,
+         heldItemScale: 6,
+         blockModelItem: !0,
+         particlesIgnoreBlack: !0,
+         altActionable: !0,
+         rootMetaDesc: "Filter Pipe|meta|input|none"
+       }),
+       ...(0, MZ.vb)("Merger Pipe", "merger_pipe", "pz", {
+         displayName: {
+           translationKey: "item:mergerPipe"
```

#### 832. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12162-L12172` → after: `L12070-L12071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12070-L12071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12070-L12071) · [Before (L12162-L12172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12162-L12172)

```diff
-         "Bowling Alley Floor": {
-           displayName: {
-             translationKey: "item:bowlingAlleyFloor"
-           },
-           ttb: 960,
-           textureInfo: "bowling_alley_floor",
-           harvestType: "cuttable",
-           soundType: {
-             break: "cloth",
-             place: "cloth"
-           }
+         description: {
+           translationKey: "item:mergerPipeDescription"
```

#### 833. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12174-L12177` → after: `L12073-L12087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12073-L12087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12073-L12087) · [Before (L12174-L12177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12174-L12177)

```diff
-         ...(0, ni.qb)("Crone"),
-         ...(0, ni.qb)("Slime"),
-         "Slime Trail|meta|rot1|Decaying": {
-           ...Ki
+         ttb: 600,
+         itemTexture: "merger_pipe",
+         model: "CustomModel",
+         harvestType: "rock",
+         solid: !1,
+         modelScale: 8,
+         heldItemScale: 6,
+         blockModelItem: !0,
+         particlesIgnoreBlack: !0,
+         altActionable: !0,
+         rootMetaDesc: "Merger Pipe|meta|output|none"
+       }),
+       "Auto Harvester": {
+         displayName: {
+           translationKey: "item:autoHarvester"
```

#### 834. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12179-L12180` → after: `L12089-L12090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12089-L12090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12089-L12090) · [Before (L12179-L12180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12179-L12180)

```diff
-         "Slime Trail|meta|rot2|Decaying": {
-           ...Ki
+         description: {
+           translationKey: "item:autoHarvesterDescription"
```

#### 835. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12182-L12183` → after: `L12092-L12102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12092-L12102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12092-L12102) · [Before (L12182-L12183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12182-L12183)

```diff
-         "Slime Trail|meta|rot3|Decaying": {
-           ...Ki
+         ttb: 3600,
+         textureInfo: ["harvester_side0", "harvester_side1", "harvester_top", "harvester_bottom"],
+         texturePerSide: [0, 1, 2, 3, 0, 1],
+         harvestType: "rock",
+         particlesIgnoreBlack: !0,
+         altActionable: !0
+       },
+       ...(0, MZ.yb)("Stalker"),
+       "Lunite Ore": {
+         displayName: {
+           translationKey: "item:luniteOre"
```

#### 836. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12185-L12186` → after: `L12104-L12111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12104-L12111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12104-L12111) · [Before (L12185-L12186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12185-L12186)

```diff
-         "Slime Trail|meta|rot4|Decaying": {
-           ...Ki
+         ttb: 5e3,
+         textureInfo: "lunite_ore",
+         harvestType: "rock",
+         harvestLevel: 3,
+         drops: "Lunite",
+         specialToolDrop: {
+           tool: "Moonstone Pickaxe",
+           drops: "Lunite Ore"
```

#### 837. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12188-L12203` → after: `L12113-L12114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12113-L12114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12113-L12114) · [Before (L12188-L12203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12188-L12203)

```diff
-         ...(0, ni.qb)("Iron Guardian"),
-         ...(0, ni.qb)("Gold Guardian"),
-         ...(0, ni.qb)("Diamond Guardian"),
-         ...(0, ni.qb)("Moonstone Guardian"),
-         "Dry Grass Block": {
-           displayName: {
-             translationKey: "item:dryGrassBlock"
-           },
-           ttb: 720,
-           textureInfo: ["dry_grass_block_side", "dry_grass_block", "dirt"],
-           texturePerSide: [0, 0, 1, 2, 0, 0],
-           harvestType: "granule",
-           soundType: {
-             break: "grass",
-             place: "grass"
-           }
+         specialToolBonusDrops: {
+           "Golem Pickaxe": WZ.j
```

#### 838. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12205-L12215` → after: `L12116-L12117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12116-L12117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12116-L12117) · [Before (L12205-L12215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12205-L12215)

```diff
-         "Overgrown Dry Grass Block": {
-           displayName: {
-             translationKey: "item:overgrownDryGrassBlock"
-           },
-           ttb: 720,
-           textureInfo: "dry_grass_block",
-           harvestType: "granule",
-           soundType: {
-             break: "grass",
-             place: "grass"
-           }
+         description: {
+           translationKey: "item:luniteOreDescription"
```

#### 839. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12217-L12232` → after: `L12119-L12124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12119-L12124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12119-L12124) · [Before (L12217-L12232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12217-L12232)

```diff
-         "Dead Bush": {
-           displayName: {
-             translationKey: "item:deadBush"
-           },
-           ttb: 1,
-           textureInfo: "dead_bush",
-           model: "CentreCross",
-           heldItemScale: .5,
-           solid: !1,
-           drops: null,
-           harvestType: "cuttable",
-           specialToolDrop: {
-             tool: "Shears",
-             drops: "Dead Bush"
-           },
-           canBePlacedOver: !0
+         onMinedAura: 40,
+         UH: [10, 3, 12]
+       },
+       "Block of Lunite": {
+         displayName: {
+           translationKey: "item:blockOfLunite"
```

#### 840. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12234-L12237` → after: `L12126-L12153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12126-L12153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12126-L12153) · [Before (L12234-L12237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12234-L12237)

```diff
-         "Dirt|DryGrassRoots": {
-           ttb: 600,
-           textureInfo: "dirt",
-           harvestType: "granule"
+         description: {
+           translationKey: "item:blockOfLuniteDescription"
+         },
+         ttb: 6750,
+         textureInfo: "lunite_block",
+         harvestType: "rock"
+       },
+       ...(0, MZ.pb)(),
+       "Lunite Auto Crafter": {
+         displayName: {
+           translationKey: "item:luniteAutoCrafter"
+         },
+         description: {
+           translationKey: "item:luniteAutoCrafterDescription"
+         },
+         ttb: 3600,
+ ... (12 more added lines; see GitHub link above)
```

#### 841. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12239-L12308` → after: `L12155-L12164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12155-L12164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12155-L12164) · [Before (L12239-L12308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12239-L12308)

```diff
-         ...(0, ni.Zb)("Dry Grass Slab", {
-           displayName: {
-             translationKey: "item:dryGrassSlab"
-           },
-           ttb: 1200,
-           textureInfo: ["slab_dry_grass_top_side", "dry_grass_block"],
-           texturePerSide: [0, 0, 1, 1, 0, 0],
-           model: "Slab",
-           harvestType: "granule",
-           slabFullBlock: "Dry Grass Block",
-           rootMetaDesc: "Dry Grass Slab|meta|rot1|bot"
-         }),
-         ...(0, ni.ub)("Lantern", {
-           displayName: {
-             translationKey: "item:lantern"
-           },
- ... (54 more removed lines; see GitHub link above)
+         ttb: 3600,
+         textureInfo: ["harvester_lunite_side_0", "harvester_lunite_side_1", "harvester_lunite_top", "harvester_lunite_bottom"],
+         texturePerSide: [0, 1, 2, 3, 0, 1],
+         harvestType: "rock",
+         particlesIgnoreBlack: !0,
+         altActionable: !0
+       },
+       "Bowling Alley Floor": {
+         displayName: {
+           translationKey: "item:bowlingAlleyFloor"
```

#### 842. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12310-L12314` → after: `L12166-L12194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12166-L12194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12166-L12194) · [Before (L12310-L12314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12310-L12314)

```diff
-         "Super Lucky Block": {
-           displayName: "Super Lucky Block",
-           ttb: 1200,
-           textureInfo: "yellow_lucky_block_super",
-           harvestType: "rock"
+         ttb: 960,
+         textureInfo: "bowling_alley_floor",
+         harvestType: "cuttable",
+         soundType: {
+           break: "cloth",
+           place: "cloth"
+         }
+       },
+       ...(0, MZ.yb)("Crone"),
+       ...(0, MZ.yb)("Slime"),
+       "Slime Trail|meta|rot1|Decaying": {
+         ...PZ
+       },
+       "Slime Trail|meta|rot2|Decaying": {
+         ...PZ
+       },
+ ... (13 more added lines; see GitHub link above)
```

#### 843. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12316-L12321` → after: `L12196-L12207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12196-L12207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12196-L12207) · [Before (L12316-L12321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12316-L12321)

```diff
-         "Rare Weapon Lucky Block": {
-           displayName: "Rare Weapon Lucky Block",
-           ttb: 1200,
-           textureInfo: ["red_lucky_block_rare", "weapon_lucky_block_rare"],
-           texturePerSide: [1, 1, 0, 0, 0, 0],
-           harvestType: "rock"
+         ttb: 720,
+         textureInfo: ["dry_grass_block_side", "dry_grass_block", "dirt"],
+         texturePerSide: [0, 0, 1, 2, 0, 0],
+         harvestType: "granule",
+         soundType: {
+           break: "grass",
+           place: "grass"
+         }
+       },
+       "Overgrown Dry Grass Block": {
+         displayName: {
+           translationKey: "item:overgrownDryGrassBlock"
```

#### 844. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12323-L12328` → after: `L12209-L12219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12209-L12219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12209-L12219) · [Before (L12323-L12328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12323-L12328)

```diff
-         "Super Weapon Lucky Block": {
-           displayName: "Super Weapon Lucky Block",
-           ttb: 1200,
-           textureInfo: ["red_lucky_block_super", "weapon_lucky_block_super"],
-           texturePerSide: [1, 1, 0, 0, 0, 0],
-           harvestType: "rock"
+         ttb: 720,
+         textureInfo: "dry_grass_block",
+         harvestType: "granule",
+         soundType: {
+           break: "grass",
+           place: "grass"
+         }
+       },
+       "Dead Bush": {
+         displayName: {
+           translationKey: "item:deadBush"
```

#### 845. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12330-L12335` → after: `L12221-L12230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12221-L12230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12221-L12230) · [Before (L12330-L12335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12330-L12335)

```diff
-         "Building Lucky Block": {
-           displayName: "Building Lucky Block",
-           ttb: 1200,
-           textureInfo: ["purple_lucky_block", "building_lucky_block"],
-           texturePerSide: [1, 1, 0, 0, 0, 0],
-           harvestType: "rock"
+         ttb: 1,
+         textureInfo: "dead_bush",
+         model: "CentreCross",
+         heldItemScale: .5,
+         solid: !1,
+         drops: null,
+         harvestType: "cuttable",
+         specialToolDrop: {
+           tool: "Shears",
+           drops: "Dead Bush"
```

#### 846. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12337-L12342` → after: `L12232-L12241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12232-L12241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12232-L12241) · [Before (L12337-L12342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12337-L12342)

```diff
-         "Rare Building Lucky Block": {
-           displayName: "Rare Building Lucky Block",
-           ttb: 1200,
-           textureInfo: ["purple_lucky_block_rare", "building_lucky_block_rare"],
-           texturePerSide: [1, 1, 0, 0, 0, 0],
-           harvestType: "rock"
+         canBePlacedOver: !0
+       },
+       "Dirt|DryGrassRoots": {
+         ttb: 600,
+         textureInfo: "dirt",
+         harvestType: "granule"
+       },
+       ...(0, MZ.$b)("Dry Grass Slab", {
+         displayName: {
+           translationKey: "item:dryGrassSlab"
```

#### 847. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12344-L12349` → after: `L12243-L12253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12243-L12253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12243-L12253) · [Before (L12344-L12349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12344-L12349)

```diff
-         "Super Building Lucky Block": {
-           displayName: "Super Building Lucky Block",
-           ttb: 1200,
-           textureInfo: ["purple_lucky_block_super", "building_lucky_block_super"],
-           texturePerSide: [1, 1, 0, 0, 0, 0],
-           harvestType: "rock"
+         ttb: 1200,
+         textureInfo: ["slab_dry_grass_top_side", "dry_grass_block"],
+         texturePerSide: [0, 0, 1, 1, 0, 0],
+         model: "Slab",
+         harvestType: "granule",
+         slabFullBlock: "Dry Grass Block",
+         rootMetaDesc: "Dry Grass Slab|meta|rot1|bot"
+       }),
+       ...(0, MZ.Ab)("Lantern", {
+         displayName: {
+           translationKey: "item:lantern"
```

#### 848. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12351-L12356` → after: `L12255-L12259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12255-L12259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12255-L12259) · [Before (L12351-L12356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12351-L12356)

```diff
-         "Armour Lucky Block": {
-           displayName: "Armour Lucky Block",
-           ttb: 1200,
-           textureInfo: ["blue_lucky_block", "armour_lucky_block"],
-           texturePerSide: [1, 1, 0, 0, 0, 0],
-           harvestType: "rock"
+         ttb: 2500,
+         harvestType: "rock",
+         soundType: {
+           break: "glass",
+           place: "stone"
```

#### 849. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12358-L12363` → after: `L12261-L12266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12261-L12266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12261-L12266) · [Before (L12358-L12363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12358-L12363)

```diff
-         "Rare Armour Lucky Block": {
-           displayName: "Rare Armour Lucky Block",
-           ttb: 1200,
-           textureInfo: ["blue_lucky_block_rare", "armour_lucky_block_rare"],
-           texturePerSide: [1, 1, 0, 0, 0, 0],
-           harvestType: "rock"
+         itemTexture: "lantern",
+         model: "CustomModel",
+         modelScale: 8,
+         customModelInfo: {
+           yOffset: -.5,
+           unlit: !0
```

#### 850. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12365-L12370` → after: `L12268-L12282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12268-L12282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12268-L12282) · [Before (L12365-L12370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12365-L12370)

```diff
-         "Super Armour Lucky Block": {
-           displayName: "Super Armour Lucky Block",
-           ttb: 1200,
-           textureInfo: ["blue_lucky_block_super", "armour_lucky_block_super"],
-           texturePerSide: [1, 1, 0, 0, 0, 0],
-           harvestType: "rock"
+         blockModel: "lantern",
+         blockModelItem: !0,
+         heldItemScale: 8,
+         unlitStandaloneMesh: !0,
+         rootMetaDesc: "Lantern|meta|rot1|bot",
+         UH: [15, 15, 13]
+       }, {
+         wallBlockModel: "lantern_wall",
+         yRotOffset: -Math.PI,
+         noCeilingVariant: !0
+       }),
+       ...(0, MZ.Tb)("Lily Pad", {
+         rootMetaDesc: "Lily Pad|meta|rot1",
+         displayName: {
+           translationKey: "item:lilyPad"
```

#### 851. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12372-L12377` → after: `L12284-L12298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12284-L12298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12284-L12298) · [Before (L12372-L12377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12372-L12377)

```diff
-         "Tools Lucky Block": {
-           displayName: "Tools Lucky Block",
-           ttb: 1200,
-           textureInfo: ["orange_lucky_block", "tools_lucky_block"],
-           texturePerSide: [1, 1, 0, 0, 0, 0],
-           harvestType: "rock"
+         ttb: 300,
+         itemTexture: "lily_pad",
+         model: "rotatable",
+         harvestType: "cuttable",
+         solid: !0,
+         pY: (0, aZ.b)([
+           [
+             [0, 0, 0],
+             [8, 1, 8]
+           ]
+         ]),
+         blockModel: "lily_pad_model",
+         modelScale: 7.5,
+         customModelInfo: {
+           yOffset: -.4375
```

#### 852. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12379-L12384` → after: `L12300-L12446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12300-L12446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12300-L12446) · [Before (L12379-L12384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12379-L12384)

```diff
-         "Rare Tools Lucky Block": {
-           displayName: "Rare Tools Lucky Block",
-           ttb: 1200,
-           textureInfo: ["orange_lucky_block_rare", "tools_lucky_block_rare"],
-           texturePerSide: [1, 1, 0, 0, 0, 0],
-           harvestType: "rock"
+         particlesIgnoreBlack: !0
+       }),
+       ...(0, MZ.yb)("Camel"),
+       ...(0, MZ.wb)("Camel", 8),
+       "Rare Lucky Block": {
+         displayName: "Rare Lucky Block",
+         ttb: 1200,
+         textureInfo: "yellow_lucky_block_rare",
+         harvestType: "rock"
+       },
+       "Super Lucky Block": {
+         displayName: "Super Lucky Block",
+         ttb: 1200,
+         textureInfo: "yellow_lucky_block_super",
+         harvestType: "rock"
+       },
+ ... (131 more added lines; see GitHub link above)
```

#### 853. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12386-L12391` → after: `L12448-L12459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12448-L12459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12448-L12459) · [Before (L12386-L12391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12386-L12391)

```diff
-         "Super Tools Lucky Block": {
-           displayName: "Super Tools Lucky Block",
-           ttb: 1200,
-           textureInfo: ["orange_lucky_block_super", "tools_lucky_block_super"],
-           texturePerSide: [1, 1, 0, 0, 0, 0],
-           harvestType: "rock"
+         ttb: 4e4,
+         textureInfo: ["toxic_waste_barrel_side", "toxic_waste_barrel_bottom", {
+           animTextures: ["toxic_waste_barrel_top0", "toxic_waste_barrel_top1", "toxic_waste_barrel_top2", "toxic_waste_barrel_top3"],
+           animationInterval: 300
+         }],
+         texturePerSide: [0, 0, 2, 1, 0, 0],
+         harvestType: "rock",
+         harvestLevel: 5
+       },
+       "Toxic Waste": {
+         displayName: {
+           translationKey: "item:toxicWaste"
```

#### 854. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12393-L12398` → after: `L12461-L12464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12461-L12464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12461-L12464) · [Before (L12393-L12398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12393-L12398)

```diff
-         "Food Lucky Block": {
-           displayName: "Food Lucky Block",
-           ttb: 1200,
-           textureInfo: ["green_lucky_block", "food_lucky_block"],
-           texturePerSide: [1, 1, 0, 0, 0, 0],
-           harvestType: "rock"
+         textureInfo: {
+           colour: [.36, .93, .3, .95],
+           animTextures: ["toxic_waste0", "toxic_waste1", "toxic_waste2", "toxic_waste3", "toxic_waste4", "toxic_waste5", "toxic_waste6", "toxic_waste7"],
+           animationInterval: 800
```

#### 855. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12400-L12405` → after: `L12466-L12473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12466-L12473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12466-L12473) · [Before (L12400-L12405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12400-L12405)

```diff
-         "Rare Food Lucky Block": {
-           displayName: "Rare Food Lucky Block",
-           ttb: 1200,
-           textureInfo: ["green_lucky_block_rare", "food_lucky_block_rare"],
-           texturePerSide: [1, 1, 0, 0, 0, 0],
-           harvestType: "rock"
+         iC: !0,
+         drops: null,
+         harvestType: "rock",
+         UH: [6, 14, 4]
+       },
+       "Ancient Maple Log": {
+         displayName: {
+           translationKey: "item:ancientMapleLog"
```

#### 856. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12407-L12412` → after: `L12475-L12476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12475-L12476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12475-L12476) · [Before (L12407-L12412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12407-L12412)

```diff
-         "Super Food Lucky Block": {
-           displayName: "Super Food Lucky Block",
-           ttb: 1200,
-           textureInfo: ["green_lucky_block_super", "food_lucky_block_super"],
-           texturePerSide: [1, 1, 0, 0, 0, 0],
-           harvestType: "rock"
+         description: {
+           translationKey: "item:ancientMapleLogDescription"
```

#### 857. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12414-L12419` → after: `L12478-L12484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12478-L12484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12478-L12484) · [Before (L12414-L12419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12414-L12419)

```diff
-         "Potion Lucky Block": {
-           displayName: "Potion Lucky Block",
-           ttb: 1200,
-           textureInfo: ["lucky_block_pink_question", "potion_lucky_block"],
-           texturePerSide: [1, 1, 0, 0, 0, 0],
-           harvestType: "rock"
+         ttb: 2400,
+         textureInfo: "log_ancient_maple",
+         harvestType: "wood"
+       },
+       "Evil Lucky Block": {
+         displayName: {
+           translationKey: "item:evilLuckyBlock"
```
