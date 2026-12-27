# Changed — Bundle Modifications Report (Part 006 / 129)

- **Updated at**: `2026-12-27T20:02 JST`
- **Part**: `6 / 129` (**399** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 005](part-005.md) · [Part 007 →](part-007.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/101.js` (4rici8.5a649d89 → vulf6.a745cd61 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/101.js` (1343 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e)

#### 858. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12421-L12426` → after: `L12486-L12537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12486-L12537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12486-L12537) · [Before (L12421-L12426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12421-L12426)

```diff
-         "Rare Potion Lucky Block": {
-           displayName: "Rare Potion Lucky Block",
-           ttb: 1200,
-           textureInfo: ["lucky_block_pink_question_rare", "potion_lucky_block_rare"],
-           texturePerSide: [1, 1, 0, 0, 0, 0],
-           harvestType: "rock"
+         ttb: 1200,
+         textureInfo: ["evil_lucky_block", "evil_lucky_block_face"],
+         texturePerSide: [1, 1, 0, 0, 0, 0],
+         harvestType: "rock",
+         description: {
+           translationKey: "item:evilLuckyBlockDescription"
+         }
+       },
+       ...(0, MZ.cc)(DZ),
+       "INTERNAL_MESH_Small Twin Icicle": {
+         ttb: 2e3,
+         harvestType: "rock",
+         blockModel: "Small Twin Icicle",
+         blockModelItem: !0,
+         twoDBlockItem: !0,
+         modelScale: 1,
+ ... (36 more added lines; see GitHub link above)
```

#### 859. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12428-L12433` → after: `L12539-L12546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12539-L12546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12539-L12546) · [Before (L12428-L12433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12428-L12433)

```diff
-         "Super Potion Lucky Block": {
-           displayName: "Super Potion Lucky Block",
-           ttb: 1200,
-           textureInfo: ["lucky_block_pink_question_super", "potion_lucky_block_super"],
-           texturePerSide: [1, 1, 0, 0, 0, 0],
-           harvestType: "rock"
+         ttb: 27e3,
+         textureInfo: "pure_coal_ore",
+         harvestType: "rock",
+         drops: "Coal",
+         rg: 9,
+         specialToolDrop: {
+           tool: "Moonstone Pickaxe",
+           drops: "Pure Coal Ore"
```

#### 860. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12435-L12441` → after: `L12548-L12549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12548-L12549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12548-L12549) · [Before (L12435-L12441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12435-L12441)

```diff
-         "Block Destroyer TNT": {
-           displayName: "Block Destroyer TNT",
-           ttb: 50,
-           textureInfo: ["block_destroyer_tnt_side", "block_destroyer_tnt_top"],
-           texturePerSide: [0, 0, 1, 1, 0, 0],
-           harvestType: "cuttable",
-           description: "Place it to start a 30 second fuse. When it goes off, every placed block on the map is removed. Lucky blocks survive."
+         specialToolBonusDrops: {
+           "Golem Pickaxe": WZ.j
```

#### 861. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12443-L12455` → after: `L12551-L12556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12551-L12556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12551-L12556) · [Before (L12443-L12455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12443-L12455)

```diff
-         ...(0, ni.u)(xi),
-         "Toxic Waste Barrel": {
-           displayName: {
-             translationKey: "item:toxicWasteBarrel"
-           },
-           ttb: 4e4,
-           textureInfo: ["toxic_waste_barrel_side", "toxic_waste_barrel_bottom", {
-             animTextures: ["toxic_waste_barrel_top0", "toxic_waste_barrel_top1", "toxic_waste_barrel_top2", "toxic_waste_barrel_top3"],
-             animationInterval: 300
-           }],
-           texturePerSide: [0, 0, 2, 1, 0, 0],
-           harvestType: "rock",
-           harvestLevel: 5
+         onMinedAura: 45,
+         UH: [6, 6, 6]
+       },
+       "Pure Iron Ore": {
+         displayName: {
+           translationKey: "item:pureIronOre"
```

#### 862. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12457-L12469` → after: `L12558-L12576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12558-L12576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12558-L12576) · [Before (L12457-L12469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12457-L12469)

```diff
-         "Toxic Waste": {
-           displayName: {
-             translationKey: "item:toxicWaste"
-           },
-           textureInfo: {
-             colour: [.36, .93, .3, .95],
-             animTextures: ["toxic_waste0", "toxic_waste1", "toxic_waste2", "toxic_waste3", "toxic_waste4", "toxic_waste5", "toxic_waste6", "toxic_waste7"],
-             animationInterval: 800
-           },
-           lP: !0,
-           drops: null,
-           harvestType: "rock",
-           ZH: [6, 14, 4]
+         ttb: 32400,
+         textureInfo: "pure_iron_ore",
+         harvestType: "rock",
+         harvestLevel: 2,
+         drops: "Raw Iron",
+         rg: 9,
+         specialToolDrop: {
+           tool: "Moonstone Pickaxe",
+           drops: "Pure Iron Ore"
+         },
+         specialToolBonusDrops: {
+           "Golem Pickaxe": WZ.j
+         },
+         onMinedAura: 135,
+         UH: [6, 6, 6]
+       },
+ ... (3 more added lines; see GitHub link above)
```

#### 863. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12471-L12480` → after: `L12578-L12586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12578-L12586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12578-L12586) · [Before (L12471-L12480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12471-L12480)

```diff
-         "Ancient Maple Log": {
-           displayName: {
-             translationKey: "item:ancientMapleLog"
-           },
-           description: {
-             translationKey: "item:ancientMapleLogDescription"
-           },
-           ttb: 2400,
-           textureInfo: "log_ancient_maple",
-           harvestType: "wood"
+         ttb: 37800,
+         textureInfo: "pure_gold_ore",
+         harvestType: "rock",
+         harvestLevel: 3,
+         drops: "Raw Gold",
+         rg: 9,
+         specialToolDrop: {
+           tool: "Moonstone Pickaxe",
+           drops: "Pure Gold Ore"
```

#### 864. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12482-L12492` → after: `L12588-L12589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12588-L12589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12588-L12589) · [Before (L12482-L12492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12482-L12492)

```diff
-         "Evil Lucky Block": {
-           displayName: {
-             translationKey: "item:evilLuckyBlock"
-           },
-           ttb: 1200,
-           textureInfo: ["evil_lucky_block", "evil_lucky_block_face"],
-           texturePerSide: [1, 1, 0, 0, 0, 0],
-           harvestType: "rock",
-           description: {
-             translationKey: "item:evilLuckyBlockDescription"
-           }
+         specialToolBonusDrops: {
+           "Golem Pickaxe": WZ.j
```

#### 865. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12494-L12502` → after: `L12591-L12596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12591-L12596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12591-L12596) · [Before (L12494-L12502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12494-L12502)

```diff
-         ...(0, ni.fc)(xi),
-         "INTERNAL_MESH_Small Twin Icicle": {
-           ttb: 2e3,
-           harvestType: "rock",
-           blockModel: "Small Twin Icicle",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           drops: null
+         onMinedAura: 270,
+         UH: [6, 6, 0]
+       },
+       "Pure Diamond Ore": {
+         displayName: {
+           translationKey: "item:pureDiamondOre"
```

#### 866. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12504-L12511` → after: `L12598-L12606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12598-L12606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12598-L12606) · [Before (L12504-L12511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12504-L12511)

```diff
-         "INTERNAL_MESH_Medium Icicle": {
-           ttb: 2e3,
-           harvestType: "rock",
-           blockModel: "Medium Icicle",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           drops: null
+         ttb: 45e3,
+         textureInfo: "pure_diamond_ore",
+         harvestType: "rock",
+         harvestLevel: 3,
+         drops: "Diamond",
+         rg: 9,
+         specialToolDrop: {
+           tool: "Moonstone Pickaxe",
+           drops: "Pure Diamond Ore"
```

#### 867. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12513-L12520` → after: `L12608-L12609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12608-L12609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12608-L12609) · [Before (L12513-L12520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12513-L12520)

```diff
-         "INTERNAL_MESH_Large Icicle": {
-           ttb: 2e3,
-           harvestType: "rock",
-           blockModel: "Large Icicle",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           drops: null
+         specialToolBonusDrops: {
+           "Golem Pickaxe": WZ.j
```

#### 868. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12522-L12529` → after: `L12611-L12616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12611-L12616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12611-L12616) · [Before (L12522-L12529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12522-L12529)

```diff
-         "INTERNAL_MESH_Large Twin Icicle": {
-           ttb: 2e3,
-           harvestType: "rock",
-           blockModel: "Large Twin Icicle",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           drops: null
+         onMinedAura: 360,
+         UH: [2, 6, 6]
+       },
+       "Pure Moonstone Ore": {
+         displayName: {
+           translationKey: "item:pureMoonstoneOre"
```

#### 869. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12531-L12552` → after: `L12618-L12626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12618-L12626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12618-L12626) · [Before (L12531-L12552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12531-L12552)

```diff
-         ...(0, ni.yb)(),
-         ...(0, ni.qb)("Tiki Terror"),
-         ...(0, ni.nc)(fi),
-         ...(0, ni.T)(),
-         "Pure Coal Ore": {
-           displayName: {
-             translationKey: "item:pureCoalOre"
-           },
-           ttb: 27e3,
-           textureInfo: "pure_coal_ore",
-           harvestType: "rock",
-           drops: "Coal",
-           bG: 9,
-           specialToolDrop: {
-             tool: "Moonstone Pickaxe",
-             drops: "Pure Coal Ore"
- ... (6 more removed lines; see GitHub link above)
+         ttb: 45e3,
+         textureInfo: "pure_moonstone_ore",
+         harvestType: "rock",
+         harvestLevel: 3,
+         drops: "Moonstone",
+         rg: 9,
+         specialToolDrop: {
+           tool: "Moonstone Pickaxe",
+           drops: "Pure Moonstone Ore"
```

#### 870. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12554-L12572` → after: `L12628-L12629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12628-L12629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12628-L12629) · [Before (L12554-L12572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12554-L12572)

```diff
-         "Pure Iron Ore": {
-           displayName: {
-             translationKey: "item:pureIronOre"
-           },
-           ttb: 32400,
-           textureInfo: "pure_iron_ore",
-           harvestType: "rock",
-           harvestLevel: 2,
-           drops: "Raw Iron",
-           bG: 9,
-           specialToolDrop: {
-             tool: "Moonstone Pickaxe",
-             drops: "Pure Iron Ore"
-           },
-           specialToolBonusDrops: {
-             "Golem Pickaxe": gi.g
- ... (3 more removed lines; see GitHub link above)
+         specialToolBonusDrops: {
+           "Golem Pickaxe": WZ.j
```

#### 871. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12574-L12592` → after: `L12631-L12642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12631-L12642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12631-L12642) · [Before (L12574-L12592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12574-L12592)

```diff
-         "Pure Gold Ore": {
-           displayName: {
-             translationKey: "item:pureGoldOre"
-           },
-           ttb: 37800,
-           textureInfo: "pure_gold_ore",
-           harvestType: "rock",
-           harvestLevel: 3,
-           drops: "Raw Gold",
-           bG: 9,
-           specialToolDrop: {
-             tool: "Moonstone Pickaxe",
-             drops: "Pure Gold Ore"
-           },
-           specialToolBonusDrops: {
-             "Golem Pickaxe": gi.g
- ... (3 more removed lines; see GitHub link above)
+         onMinedAura: 450,
+         UH: [6, 6, 6]
+       },
+       ...(0, MZ.ic)(tZ),
+       ...(0, MZ.yb)("Iron Goofy Golem"),
+       ...(0, MZ.yb)("Gold Goofy Golem"),
+       ...(0, MZ.yb)("Diamond Goofy Golem"),
+       ...(0, MZ.yb)("Moonstone Goofy Golem"),
+       ...(0, MZ.N)(),
+       "Crystal Block": {
+         displayName: {
+           translationKey: "item:crystalBlock"
```

#### 872. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12594-L12612` → after: `L12644-L12649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12644-L12649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12644-L12649) · [Before (L12594-L12612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12594-L12612)

```diff
-         "Pure Diamond Ore": {
-           displayName: {
-             translationKey: "item:pureDiamondOre"
-           },
-           ttb: 45e3,
-           textureInfo: "pure_diamond_ore",
-           harvestType: "rock",
-           harvestLevel: 3,
-           drops: "Diamond",
-           bG: 9,
-           specialToolDrop: {
-             tool: "Moonstone Pickaxe",
-             drops: "Pure Diamond Ore"
-           },
-           specialToolBonusDrops: {
-             "Golem Pickaxe": gi.g
- ... (3 more removed lines; see GitHub link above)
+         ttb: 1500,
+         textureInfo: "crystal_block",
+         harvestType: "rock",
+         soundType: {
+           break: "glass",
+           place: "stone"
```

#### 873. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12614-L12651` → after: `L12651-L12655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12651-L12655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12651-L12655) · [Before (L12614-L12651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12614-L12651)

```diff
-         "Pure Moonstone Ore": {
-           displayName: {
-             translationKey: "item:pureMoonstoneOre"
-           },
-           ttb: 45e3,
-           textureInfo: "pure_moonstone_ore",
-           harvestType: "rock",
-           harvestLevel: 3,
-           drops: "Moonstone",
-           bG: 9,
-           specialToolDrop: {
-             tool: "Moonstone Pickaxe",
-             drops: "Pure Moonstone Ore"
-           },
-           specialToolBonusDrops: {
-             "Golem Pickaxe": gi.g
- ... (22 more removed lines; see GitHub link above)
+         UH: [9, 15, 5]
+       },
+       "Rope Block": {
+         displayName: {
+           translationKey: "item:ropeBlock"
```

#### 874. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12653-L12663` → after: `L12657-L12667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12657-L12667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12657-L12667) · [Before (L12653-L12663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12653-L12663)

```diff
-         "Rope Block": {
-           displayName: {
-             translationKey: "item:ropeBlock"
-           },
-           ttb: 960,
-           textureInfo: "rope_block",
-           harvestType: "cuttable",
-           soundType: {
-             break: "cloth",
-             place: "cloth"
-           }
+         ttb: 960,
+         textureInfo: "rope_block",
+         harvestType: "cuttable",
+         soundType: {
+           break: "cloth",
+           place: "cloth"
+         }
+       },
+       Ash: {
+         displayName: {
+           translationKey: "item:ash"
```

#### 875. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12665-L12675` → after: `L12669-L12680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12669-L12680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12669-L12680) · [Before (L12665-L12675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12665-L12675)

```diff
-         Ash: {
-           displayName: {
-             translationKey: "item:ash"
-           },
-           ttb: 600,
-           textureInfo: "ash",
-           harvestType: "granule",
-           soundType: {
-             break: "sand",
-             place: "sand"
-           }
+         ttb: 600,
+         textureInfo: "ash",
+         harvestType: "granule",
+         soundType: {
+           break: "sand",
+           place: "sand"
+         }
+       },
+       ...(0, GZ.k)(),
+       Darkstone: {
+         displayName: {
+           translationKey: "item:darkstone"
```

#### 876. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12677-L12684` → after: `L12682-L12688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12682-L12688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12682-L12688) · [Before (L12677-L12684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12677-L12684)

```diff
-         ...(0, Wi.k)(),
-         Darkstone: {
-           displayName: {
-             translationKey: "item:darkstone"
-           },
-           ttb: 1800,
-           textureInfo: "darkstone",
-           harvestType: "rock"
+         ttb: 1800,
+         textureInfo: "darkstone",
+         harvestType: "rock"
+       },
+       "Darkstone Bricks": {
+         displayName: {
+           translationKey: "item:darkstoneBricks"
```

#### 877. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12686-L12692` → after: `L12690-L12696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12690-L12696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12690-L12696) · [Before (L12686-L12692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12686-L12692)

```diff
-         "Darkstone Bricks": {
-           displayName: {
-             translationKey: "item:darkstoneBricks"
-           },
-           ttb: 1800,
-           textureInfo: "darkstone_bricks",
-           harvestType: "rock"
+         ttb: 1800,
+         textureInfo: "darkstone_bricks",
+         harvestType: "rock"
+       },
+       "Cracked Darkstone Bricks": {
+         displayName: {
+           translationKey: "item:crackedDarkstoneBricks"
```

#### 878. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12694-L12700` → after: `L12698-L12704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12698-L12704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12698-L12704) · [Before (L12694-L12700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12694-L12700)

```diff
-         "Cracked Darkstone Bricks": {
-           displayName: {
-             translationKey: "item:crackedDarkstoneBricks"
-           },
-           ttb: 1800,
-           textureInfo: "darkstone_bricks_cracked",
-           harvestType: "rock"
+         ttb: 1800,
+         textureInfo: "darkstone_bricks_cracked",
+         harvestType: "rock"
+       },
+       "Molten Darkstone Bricks": {
+         displayName: {
+           translationKey: "item:moltenDarkstoneBricks"
```

#### 879. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12702-L12709` → after: `L12706-L12713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12706-L12713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12706-L12713) · [Before (L12702-L12709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12702-L12709)

```diff
-         "Molten Darkstone Bricks": {
-           displayName: {
-             translationKey: "item:moltenDarkstoneBricks"
-           },
-           ttb: 1800,
-           textureInfo: "darkstone_bricks_lava",
-           harvestType: "rock",
-           ZH: [9, 3, 1]
+         ttb: 1800,
+         textureInfo: "darkstone_bricks_lava",
+         harvestType: "rock",
+         UH: [9, 3, 1]
+       },
+       "Engraved Darkstone": {
+         displayName: {
+           translationKey: "item:engravedDarkstone"
```

#### 880. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12711-L12717` → after: `L12715-L12721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12715-L12721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12715-L12721) · [Before (L12711-L12717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12711-L12717)

```diff
-         "Engraved Darkstone": {
-           displayName: {
-             translationKey: "item:engravedDarkstone"
-           },
-           ttb: 1800,
-           textureInfo: "darkstone_engraved",
-           harvestType: "rock"
+         ttb: 1800,
+         textureInfo: "darkstone_engraved",
+         harvestType: "rock"
+       },
+       "Smooth Darkstone": {
+         displayName: {
+           translationKey: "item:smoothDarkstone"
```

#### 881. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12719-L12725` → after: `L12723-L12740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12723-L12740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12723-L12740) · [Before (L12719-L12725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12719-L12725)

```diff
-         "Smooth Darkstone": {
-           displayName: {
-             translationKey: "item:smoothDarkstone"
-           },
-           ttb: 1800,
-           textureInfo: "darkstone_smooth",
-           harvestType: "rock"
+         ttb: 1800,
+         textureInfo: "darkstone_smooth",
+         harvestType: "rock"
+       },
+       ...(0, MZ.gb)(XZ.m, YZ),
+       "INTERNAL_MESH_Floor Quarters": {
+         ttb: 2e3,
+         harvestType: "rock",
+         blockModel: "floor_quarters",
+         blockModelItem: !0,
+         twoDBlockItem: !0,
+         modelScale: 1,
+         unlitStandaloneMesh: !0,
+         drops: null
+       },
+       "Scorpion Eggs Block": {
+ ... (2 more added lines; see GitHub link above)
```

#### 882. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12727-L12736` → after: `L12742-L12812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12742-L12812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12742-L12812) · [Before (L12727-L12736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12727-L12736)

```diff
-         ...(0, ni.Z)(Vi.q, ai),
-         "INTERNAL_MESH_Floor Quarters": {
-           ttb: 2e3,
-           harvestType: "rock",
-           blockModel: "floor_quarters",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           unlitStandaloneMesh: !0,
-           drops: null
+         ttb: 600,
+         textureInfo: "scorpion_eggs",
+         harvestType: "cuttable",
+         soundType: {
+           break: "cloth",
+           place: "cloth"
+         }
+       },
+       "INTERNAL_MESH_Boss Target": {
+         ttb: 2e3,
+         harvestType: "rock",
+         blockModel: "boss_target",
+         blockModelItem: !0,
+         twoDBlockItem: !0,
+         modelScale: 1,
+         unlitStandaloneMesh: !0,
+ ... (55 more added lines; see GitHub link above)
```

#### 883. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12738-L12748` → after: `L12814-L12815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12814-L12815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12814-L12815) · [Before (L12738-L12748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12738-L12748)

```diff
-         "Scorpion Eggs Block": {
-           displayName: {
-             translationKey: "item:scorpionEggsBlock"
-           },
-           ttb: 600,
-           textureInfo: "scorpion_eggs",
-           harvestType: "cuttable",
-           soundType: {
-             break: "cloth",
-             place: "cloth"
-           }
+         description: {
+           translationKey: "item:tradingTerminalDescription"
```

#### 884. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12750-L12758` → after: `L12817-L12830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12817-L12830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12817-L12830) · [Before (L12750-L12758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12750-L12758)

```diff
-         "INTERNAL_MESH_Boss Target": {
-           ttb: 2e3,
-           harvestType: "rock",
-           blockModel: "boss_target",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           unlitStandaloneMesh: !0,
-           drops: null
+         ttb: 3e3,
+         textureInfo: [{
+           animTextures: [0, 1, 2, 3, 4, 5, 6, 7].map((ZZ => `trading_terminal_front${ZZ}`)),
+           animationInterval: 400,
+           interpolateFrames: !1
+         }, "trading_terminal_side", "trading_terminal_top"],
+         harvestType: "rock",
+         harvestLevel: 0,
+         altActionable: !0,
+         rootMetaDesc: "Trading Terminal|meta|rot1"
+       }),
+       "Stone Generator": {
+         displayName: {
+           translationKey: "item:stoneGenerator"
```

#### 885. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12760-L12768` → after: `L12832-L12833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12832-L12833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12832-L12833) · [Before (L12760-L12768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12760-L12768)

```diff
-         "INTERNAL_MESH_Rune Sigil": {
-           ttb: 2e3,
-           harvestType: "rock",
-           blockModel: "rune_sigil",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           unlitStandaloneMesh: !0,
-           drops: null
+         description: {
+           translationKey: "item:stoneGeneratorDescription"
```

#### 886. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12770-L12778` → after: `L12835-L12843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12835-L12843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12835-L12843) · [Before (L12770-L12778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12770-L12778)

```diff
-         "INTERNAL_MESH_Eclipse Dial": {
-           ttb: 2e3,
-           harvestType: "rock",
-           blockModel: "eclipse_dial",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           unlitStandaloneMesh: !0,
-           drops: null
+         ttb: 3e3,
+         textureInfo: ["stone_generator_side", "stone_generator_top", "messy_stone"],
+         texturePerSide: [0, 0, 1, 2, 0, 0],
+         harvestType: "rock",
+         harvestLevel: 0
+       },
+       "Wheat Helper": {
+         displayName: {
+           translationKey: "item:wheatHelper"
```

#### 887. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12780-L12788` → after: `L12845-L12846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12845-L12846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12845-L12846) · [Before (L12780-L12788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12780-L12788)

```diff
-         "INTERNAL_MESH_Beam Arm": {
-           ttb: 2e3,
-           harvestType: "rock",
-           blockModel: "beam_arm",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           unlitStandaloneMesh: !0,
-           drops: null
+         description: {
+           translationKey: "item:wheatHelperDescription"
```

#### 888. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12790-L12798` → after: `L12848-L12857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12848-L12857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12848-L12857) · [Before (L12790-L12798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12790-L12798)

```diff
-         "INTERNAL_MESH_Beam Arm Mirrored": {
-           ttb: 2e3,
-           harvestType: "rock",
-           blockModel: "beam_arm_mirrored",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           unlitStandaloneMesh: !0,
-           drops: null
+         ttb: 1500,
+         textureInfo: ["crate", "hay_block_top"],
+         texturePerSide: [0, 0, 1, 0, 0, 0],
+         harvestType: "wood",
+         harvestLevel: 0,
+         altActionable: !0
+       },
+       "Carrot Helper": {
+         displayName: {
+           translationKey: "item:carrotHelper"
```

#### 889. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12800-L12808` → after: `L12859-L12860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12859-L12860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12859-L12860) · [Before (L12800-L12808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12800-L12808)

```diff
-         INTERNAL_MESH_Mortar: {
-           ttb: 2e3,
-           harvestType: "rock",
-           blockModel: "mortar_goblin",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           meshEntityBones: ["Cannon", "LeftArm", "RightArm"],
-           drops: null
+         description: {
+           translationKey: "item:carrotHelperDescription"
```

#### 890. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12810-L12839` → after: `L12862-L12871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12862-L12871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12862-L12871) · [Before (L12810-L12839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12810-L12839)

```diff
-         ...(0, ni.Xb)("Trading Terminal", {
-           displayName: {
-             translationKey: "item:tradingTerminal"
-           },
-           description: {
-             translationKey: "item:tradingTerminalDescription"
-           },
-           ttb: 3e3,
-           textureInfo: [{
-             animTextures: [0, 1, 2, 3, 4, 5, 6, 7].map((ii => `trading_terminal_front${ii}`)),
-             animationInterval: 400,
-             interpolateFrames: !1
-           }, "trading_terminal_side", "trading_terminal_top"],
-           harvestType: "rock",
-           harvestLevel: 0,
-           altActionable: !0,
- ... (14 more removed lines; see GitHub link above)
+         ttb: 1500,
+         textureInfo: ["crate", "carrot_block_top"],
+         texturePerSide: [0, 0, 1, 0, 0, 0],
+         harvestType: "wood",
+         harvestLevel: 0,
+         altActionable: !0
+       },
+       "Melon Helper": {
+         displayName: {
+           translationKey: "item:melonHelper"
```

#### 891. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12841-L12853` → after: `L12873-L12874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12873-L12874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12873-L12874) · [Before (L12841-L12853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12841-L12853)

```diff
-         "Wheat Helper": {
-           displayName: {
-             translationKey: "item:wheatHelper"
-           },
-           description: {
-             translationKey: "item:wheatHelperDescription"
-           },
-           ttb: 1500,
-           textureInfo: ["crate", "hay_block_top"],
-           texturePerSide: [0, 0, 1, 0, 0, 0],
-           harvestType: "wood",
-           harvestLevel: 0,
-           altActionable: !0
+         description: {
+           translationKey: "item:melonHelperDescription"
```

#### 892. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12855` → after: `L12876-L12889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12876-L12889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12876-L12889) · [Before (L12855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12855)

```diff
-         "Carrot Helper": {
+         ttb: 1500,
+         textureInfo: ["crate", "melon_top"],
+         texturePerSide: [0, 0, 1, 0, 0, 0],
+         harvestType: "wood",
+         harvestLevel: 0,
+         altActionable: !0
+       },
+       ... function() {
+         const ZZ = {};
+         for (const {
+             wood: fZ,
+             block: QZ
+           }
+           of iZ) ZZ[QZ] = {
```

#### 893. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12857-L12860` → after: `L12891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12891) · [Before (L12857-L12860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12857-L12860)

```diff
-             translationKey: "item:carrotHelper"
-           },
-           description: {
-             translationKey: "item:carrotHelperDescription"
+             translationKey: `item:${(0,AZ.td)(QZ)}`
```

#### 894. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12862-L12864` → after: `L12893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12893) · [Before (L12862-L12864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12862-L12864)

```diff
-           ttb: 1500,
-           textureInfo: ["crate", "carrot_block_top"],
-           texturePerSide: [0, 0, 1, 0, 0, 0],
+           ttb: 960,
```

#### 895. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12866-L12871` → after: `L12895-L12917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12895-L12917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12895-L12917) · [Before (L12866-L12871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12866-L12871)

```diff
-           harvestLevel: 0,
-           altActionable: !0
-         },
-         "Melon Helper": {
-           displayName: {
-             translationKey: "item:melonHelper"
+           ..."Maple" === fZ ? {
+             showInCreativeInven: !1
+           } : {},
+           ...UZ(QZ, (0, AZ.xd)(QZ), {
+             rotatable: !1
+           })
+         };
+         return ZZ
+       }(),
+       ...(0, pZ.v)(),
+       ... function() {
+         const ZZ = {};
+         for (const fZ of ["White", "Light Grey", "Light Blue", "Cyan", "Green", "Lime", "Yellow", "Orange", "Magenta", "Red"]) ZZ[`INTERNAL_MESH_${fZ} Directional Arrow`] = {
+           ttb: 400,
+           harvestType: "cuttable",
+           model: "rotatable",
+ ... (7 more added lines; see GitHub link above)
```

#### 896. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12873-L12874` → after: `L12919-L12928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12919-L12928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12919-L12928) · [Before (L12873-L12874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12873-L12874)

```diff
-           description: {
-             translationKey: "item:melonHelperDescription"
+           drops: null
+         };
+         return ZZ
+       }(),
+       ...(0, yZ.w)(),
+       ... function() {
+         const ZZ = {};
+         for (const fZ of HZ) ZZ[fZ] = {
+           displayName: {
+             translationKey: `item:${(0,AZ.td)(fZ)}`
```

#### 897. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12876-L12878` → after: `L12930-L12931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12930-L12931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12930-L12931) · [Before (L12876-L12878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12876-L12878)

```diff
-           ttb: 1500,
-           textureInfo: ["crate", "melon_top"],
-           texturePerSide: [0, 0, 1, 0, 0, 0],
+           textureInfo: `${(0,AZ.xd)(fZ)}_top`,
+           ttb: 600,
```

#### 898. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12880-L12955` → after: `L12933-L12955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12933-L12955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12933-L12955) · [Before (L12880-L12955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12880-L12955)

```diff
-           harvestLevel: 0,
-           altActionable: !0
-         },
-         ... function() {
-           const ii = {};
-           for (const {
-               wood: ui,
-               block: Ui
-             }
-             of Ni) ii[Ui] = {
-             displayName: {
-               translationKey: `item:${(0,qi.Bd)(Ui)}`
-             },
-             ttb: 960,
-             harvestType: "wood",
-             ..."Maple" === ui ? {
- ... (60 more removed lines; see GitHub link above)
+           soundType: {
+             break: "cloth",
+             place: "cloth"
+           },
+           ...UZ(fZ, (0, AZ.xd)(fZ), {
+             rotatable: !1
+           })
+         };
+         return ZZ
+       }(),
+       ... function() {
+         const ZZ = {};
+         for (const fZ of rZ) ZZ[KZ(fZ)] = qZ(gZ, "gray_concrete", fZ), ZZ[vZ(fZ)] = qZ(IZ, "white_concrete", fZ);
+         for (const fZ of rZ) ZZ[uZ(fZ)] = qZ(CZ, "yellow_concrete", fZ);
+         for (const fZ of NZ) ZZ[KZ(fZ)] = qZ(gZ, "gray_concrete", fZ), ZZ[vZ(fZ)] = qZ(IZ, "white_concrete", fZ), ZZ[uZ(fZ)] = qZ(CZ, "yellow_concrete", fZ);
+         return ZZ
+ ... (7 more added lines; see GitHub link above)
```

#### 899. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12958` → after: `L12958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12958) · [Before (L12958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12958)

```diff
-         return si.g.forEach((ui => {
+         return nZ.i.forEach((fZ => {
```

#### 900. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12961` → after: `L12961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12961) · [Before (L12961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12961)

```diff
-             ZH: [...si.d]
+             UH: [...nZ.f]
```

#### 901. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12965-L12973` → after: `L12965-L12973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12965-L12973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12965-L12973) · [Before (L12965-L12973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12965-L12973)

```diff
-       ...(0, zi.m)(Ai),
-       ...(0, Yi.x)(Ai),
-       ...(0, Yi.D)(Mi),
-       ...(0, Yi.u)(Ai, Mi),
-       ...(0, di.p)(),
-       ...(0, di.c)(),
-       ...(0, di.n)(),
-       ...(0, di.f)(),
-       ...(0, Yi.A)(Ai, Mi)
+       ...(0, zZ.l)(OZ),
+       ...(0, hZ.y)(OZ),
+       ...(0, hZ.B)(FZ),
+       ...(0, hZ.v)(OZ, FZ),
+       ...(0, oZ.l)(),
+       ...(0, oZ.d)(),
+       ...(0, oZ.j)(),
+       ...(0, oZ.h)(),
+       ...(0, hZ.z)(OZ, FZ)
```

#### 902. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12982-L12983` → after: `L12982-L12983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12982-L12983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12982-L12983) · [Before (L12982-L12983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12982-L12983)

```diff
-       Uu = [(0, Ti.n)((() => Object.keys(bi)), (ii => {
-         if (wi > 65535) throw new Error(`block ID was ${wi}, which is over 65535 - there is a limit of 65535 block types!`);
+       Zf = [(0, bZ.k)((() => Object.keys(TZ)), (ZZ => {
+         if (mZ > 65535) throw new Error(`block ID was ${mZ}, which is over 65535 - there is a limit of 65535 block types!`);
```

#### 903. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12985-L12986` → after: `L12985-L12986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12985-L12986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12985-L12986) · [Before (L12985-L12986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12985-L12986)

```diff
-         if (ui.id = wi, bi[wi] = ui, ui.name = ii, ui.stackable = !0, (0, ri.h)(bi, ui), "door" === bi[ui.meta.rootName].model) ui.dF = (0, ni.V)(ui.meta.rot, ui.meta.open, (0, Hi.e)(ui.meta.metaStr));
-         else if ("trapdoor" === bi[ui.meta.rootName].model) ui.dF = (0, ni.jc)(ui.meta.rot, ui.meta.open);
+         if (fZ.id = mZ, TZ[mZ] = fZ, fZ.name = ZZ, fZ.stackable = !0, (0, SZ.g)(TZ, fZ), "door" === TZ[fZ.meta.rootName].model) fZ.pY = (0, MZ.cb)(fZ.meta.rot, fZ.meta.open, (0, dZ.k)(fZ.meta.metaStr));
+         else if ("trapdoor" === TZ[fZ.meta.rootName].model) fZ.pY = (0, MZ.gc)(fZ.meta.rot, fZ.meta.open);
```

#### 904. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12988-L12989` → after: `L12988-L12989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12988-L12989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12988-L12989) · [Before (L12988-L12989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12988-L12989)

```diff
-           const ii = (0, Oi.g)(ui, bi[ui.meta.rootName]);
-           ii && (ui.dF = ii)
+           const ZZ = (0, JZ.i)(fZ, TZ[fZ.meta.rootName]);
+           ZZ && (fZ.pY = ZZ)
```

#### 905. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L12998` → after: `L12998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR12998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L12998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L12998) · [Before (L12998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L12998)

```diff
-             animationInterval: null !== (Ui = ui.textureInfo.animationInterval) && void 0 !== Ui ? Ui : 200
+             animationInterval: null !== (QZ = fZ.textureInfo.animationInterval) && void 0 !== QZ ? QZ : 200
```

#### 906. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13009` → after: `L13009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13009) · [Before (L13009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13009)

```diff
-               animationInterval: null !== (ei = Ui.animationInterval) && void 0 !== ei ? ei : 200
+               animationInterval: null !== (aZ = QZ.animationInterval) && void 0 !== aZ ? aZ : 200
```

#### 907. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13015` → after: `L13015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13015) · [Before (L13015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13015)

```diff
-       })), (0, Ti.n)((() => Li), (ii => {
+       })), (0, bZ.k)((() => xZ), (ZZ => {
```

#### 908. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13022` → after: `L13022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13022) · [Before (L13022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13022)

```diff
-         if (Math.log(Ri) / Math.log(2) % 1 !== 0) throw new Error(`${ui} has ${Ri} animation states, which is not a power of 2`);
+         if (Math.log(sZ) / Math.log(2) % 1 !== 0) throw new Error(`${fZ} has ${sZ} animation states, which is not a power of 2`);
```

#### 909. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13024` → after: `L13024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13024) · [Before (L13024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13024)

```diff
-       })), (0, Ti.n)((() => Li), (ii => {
+       })), (0, bZ.k)((() => xZ), (ZZ => {
```

#### 910. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13038` → after: `L13038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13038) · [Before (L13038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13038)

```diff
-             ei = null !== (Ri = iu[ii]) && void 0 !== Ri ? Ri : Bi++;
+             aZ = null !== (sZ = jZ[ZZ]) && void 0 !== sZ ? sZ : lZ++;
```

#### 911. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13041` → after: `L13041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13041) · [Before (L13041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13041)

```diff
-       })), (0, Ti.n)((() => Ci), (ii => {
+       })), (0, bZ.k)((() => wZ), (ZZ => {
```

#### 912. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13057` → after: `L13057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13057) · [Before (L13057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13057)

```diff
-               Ri = "string" === typeof ei ? ei : ei.animTextures[0];
+               sZ = "string" === typeof aZ ? aZ : aZ.animTextures[0];
```

#### 913. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13065-L13067` → after: `L13065-L13067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13065-L13067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13065-L13067) · [Before (L13065-L13067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13065-L13067)

```diff
-       Wu = [(0, Ti.n)((() => Object.values(bi)), (ii => {
-         for (const ui of Array.isArray(ii.textureInfo) ? ii.textureInfo : [ii.textureInfo]) "object" === typeof ui && null !== ui && "animTextures" in ui && (0, ti.b)(ui)
-       })), ...Uu, (0, Ti.n)((() => Object.keys(bi)), (ii => {
+       af = [(0, bZ.k)((() => Object.values(TZ)), (ZZ => {
+         for (const fZ of Array.isArray(ZZ.textureInfo) ? ZZ.textureInfo : [ZZ.textureInfo]) "object" === typeof fZ && null !== fZ && "animTextures" in fZ && (0, cZ.e)(fZ)
+       })), ...Zf, (0, bZ.k)((() => Object.keys(TZ)), (ZZ => {
```

#### 914. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13070-L13071` → after: `L13070-L13071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13070-L13071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13070-L13071) · [Before (L13070-L13071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13070-L13071)

```diff
-         eu[ii] = null !== (ui = eu[Ui.id]) && void 0 !== ui ? ui : new gi.c(Ui)
-       })), (0, Ti.n)((() => Object.keys(eu)), (ii => {
+         ff[ZZ] = null !== (fZ = ff[QZ.id]) && void 0 !== fZ ? fZ : new WZ.c(QZ)
+       })), (0, bZ.k)((() => Object.keys(ff)), (ZZ => {
```

#### 915. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13075` → after: `L13075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13075) · [Before (L13075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13075)

```diff
-           const ei = null !== (Ui = Ru[ui[0]]) && void 0 !== Ui ? Ui : [];
+           const aZ = null !== (QZ = Qf[fZ[0]]) && void 0 !== QZ ? QZ : [];
```

#### 916. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13079` → after: `L13079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13079) · [Before (L13079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13079)

```diff
-         NS: () => 1,
+         KC: () => 1,
```

#### 917. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13082` → after: `L13082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13082) · [Before (L13082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13082)

```diff
-             if (eu.Unloaded.id !== Du) throw new Error(`Unloaded's id is ${eu.Unloaded.id}, not UNLOADED_ID (${Du}): "Unloaded" must stay the first block in blockInitInfo`);
+             if (ff.Unloaded.id !== If) throw new Error(`Unloaded's id is ${ff.Unloaded.id}, not UNLOADED_ID (${If}): "Unloaded" must stay the first block in blockInitInfo`);
```

#### 918. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13084` → after: `L13084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13084) · [Before (L13084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13084)

```diff
-             if (ii !== Object.keys(Zu).at(-1)) throw new Error(`You have added new blocks. Please add the following to knownMetadataIds:\n"${ii}": ${ui.id},\nRemember that new blocks must come after existing blocks, at the end of blocksAfterDoubleDoors.`);
+             if (ZZ !== Object.keys(Cf).at(-1)) throw new Error(`You have added new blocks. Please add the following to knownMetadataIds:\n"${ZZ}": ${fZ.id},\nRemember that new blocks must come after existing blocks, at the end of blocksAfterDoubleDoors.`);
```

#### 919. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13087` → after: `L13087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13087) · [Before (L13087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13087)

```diff
-               if (eu[ui].id !== Ui) throw new Error(`${ui} id is not ${Ui}. This means you added a block _before_ other blocks. Blocks can only be added at the end of blocksAfterDoubleDoors`)
+               if (ff[fZ].id !== QZ) throw new Error(`${fZ} id is not ${QZ}. This means you added a block _before_ other blocks. Blocks can only be added at the end of blocksAfterDoubleDoors`)
```

#### 920. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13089` → after: `L13089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13089) · [Before (L13089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13089)

```diff
-             for (const ei of ki.s) {
+             for (const aZ of LZ.o) {
```

#### 921. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13091` → after: `L13091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13091) · [Before (L13091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13091)

```diff
-               if (!eu[ii]) throw new Error(`Missing Mob Spawner Block for mob type ${ei}: please add '...getMobSpawnerBlock("${ei}"),' to the end of blockInitInfo.ts`)
+               if (!ff[ZZ]) throw new Error(`Missing Mob Spawner Block for mob type ${aZ}: please add '...getMobSpawnerBlock("${aZ}"),' to the end of blockInitInfo.ts`)
```

#### 922. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13093` → after: `L13093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13093) · [Before (L13093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13093)

```diff
-             for (const ei of ji.i) {
+             for (const aZ of eZ.d) {
```

#### 923. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13095-L13097` → after: `L13095-L13097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13095-L13097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13095-L13097) · [Before (L13095-L13097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13095-L13097)

```diff
-               if (null === (Ui = ji.g[ei]) || void 0 === Ui || !Ui.supportsFriendship) continue;
-               const ii = (0, qi.Sb)(ei);
-               if (!eu[ii]) throw new Error(`Missing Mob Painting Block for mob type ${ei}: please add '...getMobPaintingBlock("${ei}"),' to the end of blockInitInfo`)
+               if (null === (QZ = eZ.c[aZ]) || void 0 === QZ || !QZ.supportsFriendship) continue;
+               const ZZ = (0, AZ.Qb)(aZ);
+               if (!ff[ZZ]) throw new Error(`Missing Mob Painting Block for mob type ${aZ}: please add '...getMobPaintingBlock("${aZ}"),' to the end of blockInitInfo`)
```

#### 924. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13102-L13103` → after: `L13102-L13103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13102-L13103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13102-L13103) · [Before (L13102-L13103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13102-L13103)

```diff
-       mu = new Ti.e(Wu, (() => {
-         Iu = eu, vu = Ru, lu = iu, Gu = uu
+       sf = new bZ.c(af, (() => {
+         yf = ff, rf = Qf, Gf = jZ, pf = BZ, TZ = null, RZ = null, xZ.length = 0, wZ.length = 0
```

#### 925. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13105-L13108` → after: `L13105-L13108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13105-L13108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13105-L13108) · [Before (L13105-L13108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13105-L13108)

```diff
-     let lu = (0, Ti.k)(iu, mu),
-       Gu = (0, Ti.k)(uu, mu),
-       Iu = (0, Ti.k)(eu, mu),
-       vu = (0, Ti.k)(Ru, mu);
+     let Gf = (0, bZ.h)(jZ, sf),
+       pf = (0, bZ.h)(BZ, sf),
+       yf = (0, bZ.h)(ff, sf),
+       rf = (0, bZ.h)(Qf, sf);
```

#### 926. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13111` → after: `L13111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13111) · [Before (L13111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13111)

```diff
-         if (ii === Ei.e) return 0;
+         if (ZZ === EZ.d) return 0;
```

#### 927. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13116` → after: `L13116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13116) · [Before (L13116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13116)

```diff
-         if (!ui) throw new Error(`Invalid block name. You sent ${ii}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
+         if (!fZ) throw new Error(`Invalid block name. You sent ${ZZ}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
```

#### 928. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13119` → after: `L13119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13119) · [Before (L13119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13119)

```diff
-       Pu = ii => 0 === ii ? Ei.e : Iu[ii].name;
+       gf = ZZ => 0 === ZZ ? EZ.d : yf[ZZ].name;
```

#### 929. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13379` → after: `L13379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13379) · [Before (L13379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13379)

```diff
-     (0, Ti.m)() ? (0, Ti.g)(mu) : mu.finish()
+     (0, bZ.j)() ? (0, bZ.e)(sf) : sf.finish()
```

#### 930. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13381` → after: `L13381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13381) · [Before (L13381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13381)

```diff
-   10127: (ii, ui, Ui) => {
+   10375: (ZZ, fZ, QZ) => {
```

#### 931. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13384-L13387` → after: `L13385-L13387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13385-L13387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13385-L13387) · [Before (L13384-L13387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13384-L13387)

```diff
-       g: () => vi,
-       k: () => Gi,
-       m: () => Ii,
-       n: () => li
+       h: () => rZ,
+       j: () => NZ,
+       k: () => yZ
```

#### 932. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13423` → after: `L13423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13423) · [Before (L13423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13423)

```diff
-               this.itemCount = ii.NS()
+               this.itemCount = ZZ.KC()
```

#### 933. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13440` → after: `L13440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13440) · [Before (L13440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13440)

```diff
-           performance.mark(`${this.markName}:${ii}`)
+           performance.mark(`${this.markName}:${ZZ}`)
```

#### 934. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13448` → after: `L13448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13448) · [Before (L13448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13448)

```diff
-         NS: () => (Ui = ii(), Ui.length),
+         KC: () => (QZ = ZZ(), QZ.length),
```

#### 935. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13479` → after: `L13479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13479) · [Before (L13479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13479)

```diff
-         Ii = null !== (ui = Gi.nativeRequestIdleCallback) && void 0 !== ui ? ui : Gi.requestIdleCallback,
+         NZ = null !== (fZ = rZ.nativeRequestIdleCallback) && void 0 !== fZ ? fZ : rZ.requestIdleCallback,
```

#### 936. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13481-L13482` → after: `L13481-L13482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13481-L13482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13481-L13482) · [Before (L13481-L13482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13481-L13482)

```diff
-           const ei = void 0 === ui || ui.didTimeout ? Ui : Math.min(ui.timeRemaining(), Ri),
-             Wi = void 0 === li || li.done ? ii : li;
+           const aZ = void 0 === fZ || fZ.didTimeout ? QZ : Math.min(fZ.timeRemaining(), sZ),
+             GZ = void 0 === yZ || yZ.done ? ZZ : yZ;
```

#### 937. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13497` → after: `L13497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13497) · [Before (L13497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13497)

```diff
-   10024: (ii, ui, Ui) => {
+   10285: (ZZ, fZ, QZ) => {
```

#### 938. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13499-L13500` → after: `L13499-L13503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13499-L13503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13499-L13503) · [Before (L13499-L13500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13499-L13500)

```diff
-       C: () => Ei,
-       Cb: () => xi,
+       $b: () => bZ,
+       Ab: () => zf,
+       B: () => LZ,
+       Bb: () => FZ,
+       Db: () => DZ,
```

#### 939. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13502-L13503` → after: `L13505-L13506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13505-L13506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13505-L13506) · [Before (L13502-L13503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13502-L13503)

```diff
-       Fb: () => Di,
-       G: () => mu,
+       Gb: () => KZ,
+       I: () => EZ,
```

#### 940. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13506-L13507` → after: `L13509-L13510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13509-L13510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13509-L13510) · [Before (L13506-L13507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13506-L13507)

```diff
-       M: () => su,
-       Nb: () => Ci,
+       Lb: () => wZ,
+       N: () => sf,
```

#### 941. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13515-L13516` → after: `L13516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13516) · [Before (L13515-L13516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13515-L13516)

```diff
-       Z: () => wi,
-       Zb: () => Ti,
+       Y: () => zZ,
```

#### 942. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13520-L13523` → after: `L13521-L13523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13521-L13523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13521-L13523) · [Before (L13520-L13523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13520-L13523)

```diff
-       d: () => Wu,
-       db: () => eu,
-       e: () => fi,
-       ec: () => iu,
+       c: () => af,
+       cb: () => nZ,
+       cc: () => eZ,
```

#### 943. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13527` → after: `L13526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13526) · [Before (L13527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13527)

```diff
-       i: () => Pu,
+       gc: () => cZ,
```

#### 944. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13529` → after: `L13528-L13529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13528-L13529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13528-L13529) · [Before (L13529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13529)

```diff
-       jc: () => ti,
+       ic: () => dZ,
+       j: () => pf,
```

#### 945. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13531-L13533` → after: `L13531-L13532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13531-L13532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13531-L13532) · [Before (L13531-L13533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13531-L13533)

```diff
-       mb: () => Li,
-       mc: () => Hi,
-       nc: () => Vi,
+       lb: () => of,
+       lc: () => XZ,
```

#### 946. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13536-L13537` → after: `L13536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13536) · [Before (L13536-L13537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13536-L13537)

```diff
-       qb: () => Bi,
-       qc: () => Zu,
+       sc: () => Cf,
```

#### 947. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13539-L13542` → after: `L13538-L13542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13538-L13542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13538-L13542) · [Before (L13539-L13542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13539-L13542)

```diff
-       tc: () => gi,
-       u: () => ki,
-       ub: () => du,
-       y: () => Uu,
+       tb: () => vZ,
+       vb: () => VZ,
+       wb: () => xZ,
+       wc: () => WZ,
+       x: () => SZ,
```

#### 948. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13545-L13554` → after: `L13545-L13554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13545-L13554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13545-L13554) · [Before (L13545-L13554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13545-L13554)

```diff
-     var ei = Ui(10006),
-       Ri = Ui(10028),
-       Wi = Ui(10036),
-       mi = Ui(10045),
-       li = Ui(10052),
-       Gi = Ui(10060),
-       Ii = Ui(6528),
-       vi = Ui(171),
-       Si = Ui(10042),
-       Pi = Ui(451);
+     var aZ = QZ(10271),
+       sZ = QZ(10290),
+       GZ = QZ(10297),
+       pZ = QZ(10316),
+       yZ = QZ(10320),
+       rZ = QZ(10324),
+       NZ = QZ(6640),
+       gZ = QZ(167),
+       IZ = QZ(10310),
+       CZ = QZ(467);
```

#### 949. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13564` → after: `L13564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13564) · [Before (L13564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13564)

```diff
-           [`${ii}_stage${li+1}`]: Object.assign({
+           [`${ZZ}_stage${yZ+1}`]: Object.assign({
```

#### 950. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13568` → after: `L13568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13568) · [Before (L13568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13568)

```diff
-           }, null !== (mi = null === ei || void 0 === ei ? void 0 : ei[li + 1]) && void 0 !== mi ? mi : {})
+           }, null !== (pZ = null === aZ || void 0 === aZ ? void 0 : aZ[yZ + 1]) && void 0 !== pZ ? pZ : {})
```

#### 951. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13599` → after: `L13599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13599) · [Before (L13599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13599)

```diff
-         [`${ii}|meta|rot2|empty`]: {
+         [`${ZZ}|meta|rot2|empty`]: {
```

#### 952. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13602` → after: `L13602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13602) · [Before (L13602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13602)

```diff
-         [`${ii}|meta|rot3|empty`]: {
+         [`${ZZ}|meta|rot3|empty`]: {
```

#### 953. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13605` → after: `L13605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13605) · [Before (L13605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13605)

```diff
-         [`${ii}|meta|rot4|empty`]: {
+         [`${ZZ}|meta|rot4|empty`]: {
```

#### 954. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13608` → after: `L13608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13608) · [Before (L13608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13608)

```diff
-         [`${ii}|meta|rot1|full`]: Object.assign({
+         [`${ZZ}|meta|rot1|full`]: Object.assign({
```

#### 955. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13613` → after: `L13613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13613) · [Before (L13613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13613)

```diff
-         [`${ii}|meta|rot2|full`]: Object.assign({
+         [`${ZZ}|meta|rot2|full`]: Object.assign({
```

#### 956. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13618` → after: `L13618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13618) · [Before (L13618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13618)

```diff
-         [`${ii}|meta|rot3|full`]: Object.assign({
+         [`${ZZ}|meta|rot3|full`]: Object.assign({
```

#### 957. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13623` → after: `L13623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13623) · [Before (L13623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13623)

```diff
-         [`${ii}|meta|rot4|full`]: Object.assign({
+         [`${ZZ}|meta|rot4|full`]: Object.assign({
```

#### 958. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13663` → after: `L13663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13663) · [Before (L13663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13663)

```diff
-         [`${ii}|meta|rot2|books6`]: {
+         [`${ZZ}|meta|rot2|books6`]: {
```

#### 959. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13666` → after: `L13666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13666) · [Before (L13666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13666)

```diff
-         [`${ii}|meta|rot3|books6`]: {
+         [`${ZZ}|meta|rot3|books6`]: {
```

#### 960. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13669` → after: `L13669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13669) · [Before (L13669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13669)

```diff
-         [`${ii}|meta|rot4|books6`]: {
+         [`${ZZ}|meta|rot4|books6`]: {
```

#### 961. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13672` → after: `L13672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13672) · [Before (L13672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13672)

```diff
-         [`Empty ${ii}`]: Object.assign({
+         [`Empty ${ZZ}`]: Object.assign({
```

#### 962. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13679` → after: `L13679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13679) · [Before (L13679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13679)

```diff
-           rootMetaDesc: `Empty ${ii}|meta|rot1|books0`
+           rootMetaDesc: `Empty ${ZZ}|meta|rot1|books0`
```

#### 963. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13681` → after: `L13681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13681) · [Before (L13681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13681)

```diff
-         [`Empty ${ii}|meta|rot2|books0`]: Object.assign({
+         [`Empty ${ZZ}|meta|rot2|books0`]: Object.assign({
```

#### 964. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13686` → after: `L13686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13686) · [Before (L13686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13686)

```diff
-         [`Empty ${ii}|meta|rot3|books0`]: Object.assign({
+         [`Empty ${ZZ}|meta|rot3|books0`]: Object.assign({
```

#### 965. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13691` → after: `L13691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13691) · [Before (L13691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13691)

```diff
-         [`Empty ${ii}|meta|rot4|books0`]: Object.assign({
+         [`Empty ${ZZ}|meta|rot4|books0`]: Object.assign({
```

#### 966. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13698` → after: `L13698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13698) · [Before (L13698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13698)

```diff
-         [`${ii}|meta|rot1|books${Gi}`]: Object.assign({
+         [`${ZZ}|meta|rot1|books${rZ}`]: Object.assign({
```

#### 967. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13704` → after: `L13704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13704) · [Before (L13704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13704)

```diff
-         [`${ii}|meta|rot2|books${Gi}`]: Object.assign({
+         [`${ZZ}|meta|rot2|books${rZ}`]: Object.assign({
```

#### 968. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13710` → after: `L13710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13710) · [Before (L13710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13710)

```diff
-         [`${ii}|meta|rot3|books${Gi}`]: Object.assign({
+         [`${ZZ}|meta|rot3|books${rZ}`]: Object.assign({
```

#### 969. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13716` → after: `L13716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13716) · [Before (L13716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13716)

```diff
-         [`${ii}|meta|rot4|books${Gi}`]: Object.assign({
+         [`${ZZ}|meta|rot4|books${rZ}`]: Object.assign({
```

#### 970. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13727-L13729` → after: `L13727-L13729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13727-L13729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13727-L13729) · [Before (L13727-L13729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13727-L13729)

```diff
-       for (const ui of vi.Cc) {
-         const Ui = `${ui.toLowerCase().split(" ").join("_")}_concrete`;
-         Object.assign(ii, Ti(`${ui} Concrete Slab`, {
+       for (const fZ of gZ.zc) {
+         const QZ = `${fZ.toLowerCase().split(" ").join("_")}_concrete`;
+         Object.assign(ZZ, bZ(`${fZ} Concrete Slab`, {
```

#### 971. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13731` → after: `L13731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13731) · [Before (L13731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13731)

```diff
-             translationKey: `item:${(0,vi.Bd)(ui)}ConcreteSlab`
+             translationKey: `item:${(0,gZ.td)(fZ)}ConcreteSlab`
```

#### 972. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13737-L13738` → after: `L13737-L13738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13737-L13738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13737-L13738) · [Before (L13737-L13738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13737-L13738)

```diff
-           slabFullBlock: `${ui} Concrete`,
-           rootMetaDesc: `${ui} Concrete Slab|meta|rot1|bot`
+           slabFullBlock: `${fZ} Concrete`,
+           rootMetaDesc: `${fZ} Concrete Slab|meta|rot1|bot`
```

#### 973. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13746` → after: `L13746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13746) · [Before (L13746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13746)

```diff
-       for (const li of vi.Cc) {
+       for (const yZ of gZ.zc) {
```

#### 974. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13750` → after: `L13750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13750) · [Before (L13750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13750)

```diff
-           textureInfo: Ui.map((ii => ii.replace("$colour$", (0, vi.Cd)(li)))),
+           textureInfo: QZ.map((ZZ => ZZ.replace("$colour$", (0, gZ.xd)(yZ)))),
```

#### 975. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13753` → after: `L13753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13753) · [Before (L13753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13753)

```diff
-           textureInfo: Ui.replace("$colour$", (0, vi.Cd)(li))
+           textureInfo: QZ.replace("$colour$", (0, gZ.xd)(yZ))
```

#### 976. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13758` → after: `L13758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13758) · [Before (L13758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13758)

```diff
-               colour: `$t(colour:${(0,vi.Cd)(li)})`
+               colour: `$t(colour:${(0,gZ.xd)(yZ)})`
```

#### 977. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13764` → after: `L13764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13764) · [Before (L13764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13764)

```diff
-               colour: `$t(colour:${(0,vi.Cd)(li)})`
+               colour: `$t(colour:${(0,gZ.xd)(yZ)})`
```

#### 978. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13770` → after: `L13770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13770) · [Before (L13770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13770)

```diff
-           rootMetaDesc: `${Gi}|meta|rot1|bot`,
+           rootMetaDesc: `${rZ}|meta|rot1|bot`,
```

#### 979. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13777` → after: `L13777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13777) · [Before (L13777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13777)

```diff
-         bot: (0, ei.e)([
+         bot: (0, aZ.b)([
```

#### 980. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13783` → after: `L13783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13783) · [Before (L13783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13783)

```diff
-         top: (0, ei.e)([
+         top: (0, aZ.b)([
```

#### 981. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13789` → after: `L13789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13789) · [Before (L13789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13789)

```diff
-         side1: (0, ei.e)([
+         side1: (0, aZ.b)([
```

#### 982. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13795` → after: `L13795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13795) · [Before (L13795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13795)

```diff
-         side2: (0, ei.e)([
+         side2: (0, aZ.b)([
```

#### 983. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13801` → after: `L13801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13801) · [Before (L13801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13801)

```diff
-         side3: (0, ei.e)([
+         side3: (0, aZ.b)([
```

#### 984. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13807` → after: `L13807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13807) · [Before (L13807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13807)

```diff
-         side4: (0, ei.e)([
+         side4: (0, aZ.b)([
```

#### 985. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13814` → after: `L13814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13814) · [Before (L13814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13814)

```diff
-       di = [(0, ei.e)([
+       oZ = [(0, aZ.b)([
```

#### 986. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13819` → after: `L13819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13819) · [Before (L13819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13819)

```diff
-       ]), (0, ei.e)([
+       ]), (0, aZ.b)([
```

#### 987. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13824` → after: `L13824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13824) · [Before (L13824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13824)

```diff
-       ]), (0, ei.e)([
+       ]), (0, aZ.b)([
```

#### 988. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13829` → after: `L13829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13829) · [Before (L13829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13829)

```diff
-       ]), (0, ei.e)([
+       ]), (0, aZ.b)([
```

#### 989. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13838` → after: `L13838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13838) · [Before (L13838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13838)

```diff
-       return di[((0, Ii.b)(ii, ui, Ui) - 1 + Number(ui)) % 4]
+       return oZ[((0, NZ.e)(ZZ, fZ, QZ) - 1 + Number(fZ)) % 4]
```

#### 990. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13840` → after: `L13840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13840) · [Before (L13840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13840)

```diff
-     const Oi = (0, ei.e)([
+     const JZ = (0, aZ.b)([
```

#### 991. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13859` → after: `L13859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13859) · [Before (L13859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13859)

```diff
-           dF: Yi.bot
+           pY: hZ.bot
```

#### 992. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13861` → after: `L13861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13861) · [Before (L13861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13861)

```diff
-         [`${ii}|meta|rot1|top`]: {
+         [`${ZZ}|meta|rot1|top`]: {
```

#### 993. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13863` → after: `L13863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13863) · [Before (L13863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13863)

```diff
-           dF: Yi.top
+           pY: hZ.top
```

#### 994. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13865` → after: `L13865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13865) · [Before (L13865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13865)

```diff
-         [`${ii}|meta|rot1|side`]: {
+         [`${ZZ}|meta|rot1|side`]: {
```

#### 995. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13867` → after: `L13867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13867) · [Before (L13867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13867)

```diff
-           dF: Yi.side1
+           pY: hZ.side1
```

#### 996. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13869` → after: `L13869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13869) · [Before (L13869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13869)

```diff
-         [`${ii}|meta|rot2|side`]: {
+         [`${ZZ}|meta|rot2|side`]: {
```

#### 997. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13871` → after: `L13871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13871) · [Before (L13871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13871)

```diff
-           dF: Yi.side2
+           pY: hZ.side2
```

#### 998. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13873` → after: `L13873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13873) · [Before (L13873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13873)

```diff
-         [`${ii}|meta|rot3|side`]: {
+         [`${ZZ}|meta|rot3|side`]: {
```

#### 999. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13875` → after: `L13875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13875) · [Before (L13875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13875)

```diff
-           dF: Yi.side3
+           pY: hZ.side3
```

#### 1000. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13877` → after: `L13877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13877) · [Before (L13877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13877)

```diff
-         [`${ii}|meta|rot4|side`]: {
+         [`${ZZ}|meta|rot4|side`]: {
```

#### 1001. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13879` → after: `L13879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13879) · [Before (L13879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13879)

```diff
-           dF: Yi.side4
+           pY: hZ.side4
```

#### 1002. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13892` → after: `L13892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13892) · [Before (L13892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13892)

```diff
-           const mi = Ri.j[Wi][ui - 1];
+           const pZ = sZ.m[GZ][fZ - 1];
```

#### 1003. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13895-L13897` → after: `L13895-L13897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13895-L13897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13895-L13897) · [Before (L13895-L13897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13895-L13897)

```diff
-             rootMetaDesc: `${ii}|meta|rot1|bot`,
-             dF: mi
-           } : ei[`${ii}|meta|rot${ui}|${Wi}`] = {
+             rootMetaDesc: `${ZZ}|meta|rot1|bot`,
+             pY: pZ
+           } : aZ[`${ZZ}|meta|rot${fZ}|${GZ}`] = {
```

#### 1004. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13899` → after: `L13899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13899) · [Before (L13899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13899)

```diff
-             dF: mi
+             pY: pZ
```

#### 1005. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13913` → after: `L13913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13913) · [Before (L13913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13913)

```diff
-       return vi.Cc.map((Ui => gi(`${Ui} ${ii} Stairs`, ui(Ui))))
+       return gZ.zc.map((QZ => WZ(`${QZ} ${ZZ} Stairs`, fZ(QZ))))
```

#### 1006. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13939` → after: `L13939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13939) · [Before (L13939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13939)

```diff
-             for (let mi = 1; mi <= 4; mi++) ui[`${Ui}|meta|rot${mi}|${ei}|${Wi}`] = {
+             for (let pZ = 1; pZ <= 4; pZ++) fZ[`${QZ}|meta|rot${pZ}|${aZ}|${GZ}`] = {
```

#### 1007. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13941` → after: `L13941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13941) · [Before (L13941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13941)

```diff
-               dF: Ri.k[ei][Wi][mi - 1]
+               pY: sZ.o[aZ][GZ][pZ - 1]
```

#### 1008. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13948` → after: `L13948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13948) · [Before (L13948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13948)

```diff
-       const Ui = `_${ii} Top`,
+       const QZ = `_${ZZ} Top`,
```

#### 1009. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13950-L13951` → after: `L13950-L13951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13950-L13951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13950-L13951) · [Before (L13950-L13951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13950-L13951)

```diff
-       for (const Ri of [0, mi.i])
-         for (const Wi of mi.h) ei[(0, mi.l)(ii, Wi | Ri)] = {
+       for (const sZ of [0, pZ.f])
+         for (const GZ of pZ.d) aZ[(0, pZ.h)(ZZ, GZ | sZ)] = {
```

#### 1010. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13954-L13955` → after: `L13954-L13955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13954-L13955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13954-L13955) · [Before (L13954-L13955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13954-L13955)

```diff
-           dF: mi.s[Wi],
-           attachedTop: (0, mi.l)(Ui, Wi)
+           pY: pZ.l[GZ],
+           attachedTop: (0, pZ.h)(QZ, GZ)
```

#### 1011. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13957` → after: `L13957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13957) · [Before (L13957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13957)

```diff
-       for (const Ri of mi.h) ei[(0, mi.l)(Ui, Ri)] = {
+       for (const sZ of pZ.d) aZ[(0, pZ.h)(QZ, sZ)] = {
```

#### 1012. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13960` → after: `L13960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13960) · [Before (L13960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13960)

```diff
-         dF: mi.v[Ri],
+         pY: pZ.m[sZ],
```

#### 1013. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13970` → after: `L13970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13970) · [Before (L13970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13970)

```diff
-         const ii = `${Ui} Fence`;
+         const ZZ = `${QZ} Fence`;
```

#### 1014. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13973` → after: `L13973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13973) · [Before (L13973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13973)

```diff
-             translationKey: `item:${(0,vi.Bd)(ii)}`
+             translationKey: `item:${(0,gZ.td)(ZZ)}`
```

#### 1015. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13976-L13977` → after: `L13976-L13977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13976-L13977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13976-L13977) · [Before (L13976-L13977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13976-L13977)

```diff
-           textureInfo: `planks_${Ui.toLowerCase()}`,
-           itemTexture: `${Ui.toLowerCase()}_fence`,
+           textureInfo: `planks_${QZ.toLowerCase()}`,
+           itemTexture: `${QZ.toLowerCase()}_fence`,
```

#### 1016. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13987-L13988` → after: `L13987-L13988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13987-L13988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13987-L13988) · [Before (L13987-L13988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13987-L13988)

```diff
-         const ii = `${Ui} Fence Gate`,
-           ei = `_${ii} Top`,
+         const ZZ = `${QZ} Fence Gate`,
+           aZ = `_${ZZ} Top`,
```

#### 1017. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13991` → after: `L13991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13991) · [Before (L13991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13991)

```diff
-               translationKey: `item:${(0,vi.Bd)(ii)}`
+               translationKey: `item:${(0,gZ.td)(ZZ)}`
```

#### 1018. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L13994-L13995` → after: `L13994-L13995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR13994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L13994-L13995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L13994-L13995) · [Before (L13994-L13995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L13994-L13995)

```diff
-             textureInfo: `planks_${Ui.toLowerCase()}`,
-             itemTexture: `${Ui.toLowerCase()}_fence_gate`,
+             textureInfo: `planks_${QZ.toLowerCase()}`,
+             itemTexture: `${QZ.toLowerCase()}_fence_gate`,
```

#### 1019. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14003` → after: `L14003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14003) · [Before (L14003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14003)

```diff
-           of li.g) ui[(0, li.h)(ii, Ui, Wi)] = {
+           of yZ.g) fZ[(0, yZ.k)(ZZ, QZ, GZ)] = {
```

#### 1020. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14006` → after: `L14006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14006) · [Before (L14006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14006)

```diff
-             rootMetaDesc: `${ii}|meta|rot1|closed`
+             rootMetaDesc: `${ZZ}|meta|rot1|closed`
```

#### 1021. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14008-L14009` → after: `L14008-L14009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14008-L14009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14008-L14009) · [Before (L14008-L14009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14008-L14009)

```diff
-           dF: (0, li.k)(!1, Ui, Wi),
-           attachedTop: (0, li.h)(ei, Ui, Wi)
+           pY: (0, yZ.m)(!1, QZ, GZ),
+           attachedTop: (0, yZ.k)(aZ, QZ, GZ)
```

#### 1022. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14015` → after: `L14015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14015) · [Before (L14015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14015)

```diff
-           of li.g) ui[(0, li.h)(ei, Ui, Wi)] = {
+           of yZ.g) fZ[(0, yZ.k)(aZ, QZ, GZ)] = {
```

#### 1023. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14018` → after: `L14018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14018) · [Before (L14018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14018)

```diff
-             rootMetaDesc: `${ei}|meta|rot1|closed`
+             rootMetaDesc: `${aZ}|meta|rot1|closed`
```

#### 1024. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14020` → after: `L14020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14020) · [Before (L14020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14020)

```diff
-           dF: (0, li.k)(!0, Ui, Wi),
+           pY: (0, yZ.m)(!0, QZ, GZ),
```

#### 1025. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14036` → after: `L14036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14036) · [Before (L14036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14036)

```diff
-           blockModel: `_${ii} Hanging`
+           blockModel: `_${ZZ} Hanging`
```

#### 1026. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14038` → after: `L14038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14038) · [Before (L14038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14038)

```diff
-         Ri = `_${ii} Flag`,
+         sZ = `_${ZZ} Flag`,
```

#### 1027. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14042-L14043` → after: `L14042-L14043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14042-L14043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14042-L14043) · [Before (L14042-L14043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14042-L14043)

```diff
-           rootMetaDesc: `${Ri}|meta|rot1|top`,
-           blockModel: `${Ri} Hanging`
+           rootMetaDesc: `${sZ}|meta|rot1|top`,
+           blockModel: `${sZ} Hanging`
```

#### 1028. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14055` → after: `L14055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14055) · [Before (L14055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14055)

```diff
-         [`${ii}|meta|rot2|bot`]: {
+         [`${ZZ}|meta|rot2|bot`]: {
```

#### 1029. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14058` → after: `L14058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14058) · [Before (L14058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14058)

```diff
-         [`${ii}|meta|rot3|bot`]: {
+         [`${ZZ}|meta|rot3|bot`]: {
```

#### 1030. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14061` → after: `L14061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14061) · [Before (L14061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14061)

```diff
-         [`${ii}|meta|rot4|bot`]: {
+         [`${ZZ}|meta|rot4|bot`]: {
```

#### 1031. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14065` → after: `L14065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14065) · [Before (L14065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14065)

```diff
-         [`${Ri}|meta|rot2|top`]: {
+         [`${sZ}|meta|rot2|top`]: {
```

#### 1032. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14068` → after: `L14068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14068) · [Before (L14068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14068)

```diff
-         [`${Ri}|meta|rot3|top`]: {
+         [`${sZ}|meta|rot3|top`]: {
```

#### 1033. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14071` → after: `L14071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14071) · [Before (L14071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14071)

```diff
-         [`${Ri}|meta|rot4|top`]: {
+         [`${sZ}|meta|rot4|top`]: {
```

#### 1034. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14074` → after: `L14074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14074) · [Before (L14074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14074)

```diff
-         [`${Ri}|meta|rot1|side`]: {
+         [`${sZ}|meta|rot1|side`]: {
```

#### 1035. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14077` → after: `L14077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14077) · [Before (L14077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14077)

```diff
-         [`${Ri}|meta|rot2|side`]: {
+         [`${sZ}|meta|rot2|side`]: {
```

#### 1036. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14080` → after: `L14080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14080) · [Before (L14080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14080)

```diff
-         [`${Ri}|meta|rot3|side`]: {
+         [`${sZ}|meta|rot3|side`]: {
```

#### 1037. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14083` → after: `L14083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14083) · [Before (L14083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14083)

```diff
-         [`${Ri}|meta|rot4|side`]: {
+         [`${sZ}|meta|rot4|side`]: {
```

#### 1038. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14086` → after: `L14086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14086) · [Before (L14086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14086)

```diff
-         [`${Ri}|meta|rot1|bot`]: {
+         [`${sZ}|meta|rot1|bot`]: {
```

#### 1039. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14089` → after: `L14089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14089) · [Before (L14089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14089)

```diff
-         [`${Ri}|meta|rot2|bot`]: {
+         [`${sZ}|meta|rot2|bot`]: {
```

#### 1040. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14092` → after: `L14092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14092) · [Before (L14092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14092)

```diff
-         [`${Ri}|meta|rot3|bot`]: {
+         [`${sZ}|meta|rot3|bot`]: {
```

#### 1041. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14095` → after: `L14095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14095) · [Before (L14095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14095)

```diff
-         [`${Ri}|meta|rot4|bot`]: {
+         [`${sZ}|meta|rot4|bot`]: {
```

#### 1042. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14098` → after: `L14098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14098) · [Before (L14098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14098)

```diff
-         [`${ii}|meta|rot1|top`]: {
+         [`${ZZ}|meta|rot1|top`]: {
```

#### 1043. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14101` → after: `L14101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14101) · [Before (L14101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14101)

```diff
-         [`${ii}|meta|rot2|top`]: {
+         [`${ZZ}|meta|rot2|top`]: {
```

#### 1044. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14104` → after: `L14104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14104) · [Before (L14104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14104)

```diff
-         [`${ii}|meta|rot3|top`]: {
+         [`${ZZ}|meta|rot3|top`]: {
```

#### 1045. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14107` → after: `L14107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14107) · [Before (L14107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14107)

```diff
-         [`${ii}|meta|rot4|top`]: {
+         [`${ZZ}|meta|rot4|top`]: {
```

#### 1046. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14110` → after: `L14110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14110) · [Before (L14110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14110)

```diff
-         [`${ii}|meta|rot1|side`]: {
+         [`${ZZ}|meta|rot1|side`]: {
```

#### 1047. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14113` → after: `L14113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14113) · [Before (L14113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14113)

```diff
-         [`${ii}|meta|rot2|side`]: {
+         [`${ZZ}|meta|rot2|side`]: {
```

#### 1048. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14116` → after: `L14116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14116) · [Before (L14116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14116)

```diff
-         [`${ii}|meta|rot3|side`]: {
+         [`${ZZ}|meta|rot3|side`]: {
```

#### 1049. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14119` → after: `L14119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14119) · [Before (L14119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14119)

```diff
-         [`${ii}|meta|rot4|side`]: {
+         [`${ZZ}|meta|rot4|side`]: {
```

#### 1050. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14128` → after: `L14128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14128) · [Before (L14128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14128)

```diff
-       return `${Ui}_${ei}`
+       return `${QZ}_${aZ}`
```

#### 1051. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14136` → after: `L14136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14136) · [Before (L14136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14136)

```diff
-       return yi(ui) === yi(Ui) ? `${ii}_straight_${yi(ui)}` : `${ii}_elbow_${Ni(ui,Ui)}`
+       return HZ(fZ) === HZ(QZ) ? `${ZZ}_straight_${HZ(fZ)}` : `${ZZ}_elbow_${iZ(fZ,QZ)}`
```

#### 1052. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14140-L14142` → after: `L14140-L14142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14140-L14142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14140-L14142) · [Before (L14140-L14142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14140-L14142)

```diff
-       const Wi = `meta|${ei}|none`;
-       if (Ri.rootMetaDesc.split("|").slice(1).join("|") !== Wi) throw new Error(`${ii} root hub pipe .rootMetaDesc must be |${Wi}, got "${Ri.rootMetaDesc}"`);
-       if (void 0 !== Ri.blockModel) throw new Error(`${ii} root hub pipe data must NOT set blockModel - the builder fills it per-variant`);
+       const GZ = `meta|${aZ}|none`;
+       if (sZ.rootMetaDesc.split("|").slice(1).join("|") !== GZ) throw new Error(`${ZZ} root hub pipe .rootMetaDesc must be |${GZ}, got "${sZ.rootMetaDesc}"`);
+       if (void 0 !== sZ.blockModel) throw new Error(`${ZZ} root hub pipe data must NOT set blockModel - the builder fills it per-variant`);
```

#### 1053. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14153` → after: `L14153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14153) · [Before (L14153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14153)

```diff
-             blockModel: `${ui}_${ei}_${Ui}`
+             blockModel: `${fZ}_${aZ}_${QZ}`
```

#### 1054. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14156` → after: `L14156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14156) · [Before (L14156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14156)

```diff
-       for (const Gi of fi) Gi !== Ui && (li[`${ii}|meta|${ei}|${Gi}`] = mi(`${ui}_${ei}_${Gi}`));
+       for (const rZ of tZ) rZ !== QZ && (yZ[`${ZZ}|meta|${aZ}|${rZ}`] = pZ(`${fZ}_${aZ}_${rZ}`));
```

#### 1055. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14169` → after: `L14169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14169) · [Before (L14169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14169)

```diff
-       console.assert("meta|conn|none" === Ui.rootMetaDesc.split("|").slice(1).join("|"), `${ii} root pipe .rootMetaDesc must be |meta|conn|none`), console.assert(void 0 === Ui.blockModel, `${ii} root pipe data must NOT set blockModel - the builder fills it per-variant`);
+       console.assert("meta|conn|none" === QZ.rootMetaDesc.split("|").slice(1).join("|"), `${ZZ} root pipe .rootMetaDesc must be |meta|conn|none`), console.assert(void 0 === QZ.blockModel, `${ZZ} root pipe data must NOT set blockModel - the builder fills it per-variant`);
```

#### 1056. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14180` → after: `L14180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14180) · [Before (L14180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14180)

```diff
-             blockModel: `${ui}_isolated`
+             blockModel: `${fZ}_isolated`
```

#### 1057. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14183` → after: `L14183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14183) · [Before (L14183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14183)

```diff
-       for (const Wi of fi) Ri[`${ii}|meta|conn|${Wi}`] = ei(`${ui}_end_${Wi}`);
+       for (const GZ of tZ) sZ[`${ZZ}|meta|conn|${GZ}`] = aZ(`${fZ}_end_${GZ}`);
```

#### 1058. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14187` → after: `L14187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14187) · [Before (L14187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14187)

```diff
-           Ri[`${ii}|meta|conn|${Ni(mi,li)}`] = ei(Ki(ui, mi, li))
+           sZ[`${ZZ}|meta|conn|${iZ(pZ,yZ)}`] = aZ(PZ(fZ, pZ, yZ))
```

#### 1059. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14193` → after: `L14193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14193) · [Before (L14193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14193)

```diff
-       console.assert("meta|rot1" === ui.rootMetaDesc.split("|").slice(1).join("|"), `${ii} root block .rootMetaDesc must be |meta|rot1`);
+       console.assert("meta|rot1" === fZ.rootMetaDesc.split("|").slice(1).join("|"), `${ZZ} root block .rootMetaDesc must be |meta|rot1`);
```

#### 1060. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14199` → after: `L14199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14199) · [Before (L14199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14199)

```diff
-         [`${ii}|meta|rot2`]: {
+         [`${ZZ}|meta|rot2`]: {
```

#### 1061. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14202` → after: `L14202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14202) · [Before (L14202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14202)

```diff
-         [`${ii}|meta|rot3`]: {
+         [`${ZZ}|meta|rot3`]: {
```

#### 1062. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14205` → after: `L14205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14205) · [Before (L14205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14205)

```diff
-         [`${ii}|meta|rot4`]: {
+         [`${ZZ}|meta|rot4`]: {
```

#### 1063. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14228` → after: `L14228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14228) · [Before (L14228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14228)

```diff
-           const ui = `Noticeboard ${Ui}${ei?` ${ei}`:""}`;
+           const fZ = `Noticeboard ${QZ}${aZ?` ${aZ}`:""}`;
```

#### 1064. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14232` → after: `L14232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14232) · [Before (L14232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14232)

```diff
-               translationKey: `item:${(0,vi.Bd)(ui)}`
+               translationKey: `item:${(0,gZ.td)(fZ)}`
```

#### 1065. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14234-L14236` → after: `L14234-L14236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14234-L14236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14234-L14236) · [Before (L14234-L14236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14234-L14236)

```diff
-             rootMetaDesc: `${ui}|meta|rot1`,
-             blockModel: (0, vi.Cd)(ui),
-             itemTexture: (0, vi.Cd)(ui)
+             rootMetaDesc: `${fZ}|meta|rot1`,
+             blockModel: (0, gZ.xd)(fZ),
+             itemTexture: (0, gZ.xd)(fZ)
```

#### 1066. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14248` → after: `L14248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14248) · [Before (L14248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14248)

```diff
-         of Wi.g) {
+         of GZ.n) {
```

#### 1067. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14252` → after: `L14252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14252) · [Before (L14252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14252)

```diff
-             translationKey: `item:${(0,vi.Bd)(Wi.i)}`
+             translationKey: `item:${(0,gZ.td)(GZ.o)}`
```

#### 1068. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14254` → after: `L14254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14254) · [Before (L14254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14254)

```diff
-           drops: Wi.i,
+           drops: GZ.o,
```

#### 1069. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14262-L14264` → after: `L14262-L14264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14262-L14264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14262-L14264) · [Before (L14262-L14264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14262-L14264)

```diff
-           for (const mi of Wi.c) {
-             const li = (0, Wi.d)(ui, Ri, mi),
-               Gi = `${Ui}${Wi.p[mi]}`;
+           for (const pZ of GZ.e) {
+             const yZ = (0, GZ.i)(fZ, sZ, pZ),
+               rZ = `${QZ}${GZ.r[pZ]}`;
```

#### 1070. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14267` → after: `L14267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14267) · [Before (L14267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14267)

```diff
-               rootMetaDesc: `${ui}|meta|rot1`,
+               rootMetaDesc: `${fZ}|meta|rot1`,
```

#### 1071. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14294` → after: `L14294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14294) · [Before (L14294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14294)

```diff
-         [`${ii}|meta|rot2`]: {
+         [`${ZZ}|meta|rot2`]: {
```

#### 1072. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14298` → after: `L14298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14298) · [Before (L14298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14298)

```diff
-         [`${ii}|meta|rot3`]: {
+         [`${ZZ}|meta|rot3`]: {
```

#### 1073. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14302` → after: `L14302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14302) · [Before (L14302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14302)

```diff
-         [`${ii}|meta|rot4`]: {
+         [`${ZZ}|meta|rot4`]: {
```

#### 1074. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14326-L14327` → after: `L14326-L14327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14326-L14327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14326-L14327) · [Before (L14326-L14327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14326-L14327)

```diff
-       for (const Wi of Gi.l)
-         for (let mi = 1; mi <= 4; mi++) Ri[(0, Gi.e)(ii, mi, Wi)] = {
+       for (const GZ of rZ.f)
+         for (let pZ = 1; pZ <= 4; pZ++) sZ[(0, rZ.c)(ZZ, pZ, GZ)] = {
```

#### 1075. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14337` → after: `L14337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14337) · [Before (L14337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14337)

```diff
-         Ui = Pi.w.includes(ii) || Pi.g.includes(ii) ? "passive" : Pi.z.has(ii) ? "hostile" : "neutral";
+         QZ = CZ.r.includes(ZZ) || CZ.d.includes(ZZ) ? "passive" : CZ.s.has(ZZ) ? "hostile" : "neutral";
```

#### 1076. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14341` → after: `L14341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14341) · [Before (L14341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14341)

```diff
-             translationKey: `item:${(0,vi.Bd)(ii)}MobSpawnerBlock`
+             translationKey: `item:${(0,gZ.td)(ZZ)}MobSpawnerBlock`
```

#### 1077. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14344` → after: `L14344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14344) · [Before (L14344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14344)

```diff
-             translationKey: `item:${(0,vi.Bd)(ii)}MobSpawnerBlockDescription`
+             translationKey: `item:${(0,gZ.td)(ZZ)}MobSpawnerBlockDescription`
```

#### 1078. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14346` → after: `L14346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14346) · [Before (L14346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14346)

```diff
-           itemTexture: `${(0,vi.Cd)(ii)}_spawner_block_icon`,
+           itemTexture: `${(0,gZ.xd)(ZZ)}_spawner_block_icon`,
```

#### 1079. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14348` → after: `L14348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14348) · [Before (L14348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14348)

```diff
-           textureInfo: [`mob_spawner_${Ui}_block_side`, "mob_spawner_block_top"],
+           textureInfo: [`mob_spawner_${QZ}_block_side`, "mob_spawner_block_top"],
```

#### 1080. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14366-L14367` → after: `L14366-L14367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14366-L14367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14366-L14367) · [Before (L14366-L14367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14366-L14367)

```diff
-       const Ui = (0, vi.Sb)(ii),
-         ei = `${(0,vi.Cd)(ii)}_painting`,
+       const QZ = (0, gZ.Qb)(ZZ),
+         aZ = `${(0,gZ.xd)(ZZ)}_painting`,
```

#### 1081. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14370` → after: `L14370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14370) · [Before (L14370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14370)

```diff
-         ...ai(`_${Ui} Top Left`, {
+         ...YZ(`_${QZ} Top Left`, {
```

#### 1082. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14375` → after: `L14375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14375) · [Before (L14375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14375)

```diff
-           rootMetaDesc: `_${Ui} Top Left|meta|rot1`,
+           rootMetaDesc: `_${QZ} Top Left|meta|rot1`,
```

#### 1083. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14379` → after: `L14379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14379) · [Before (L14379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14379)

```diff
-           blockModel: `_${Ri} Top Left`,
+           blockModel: `_${sZ} Top Left`,
```

#### 1084. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14383` → after: `L14383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14383) · [Before (L14383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14383)

```diff
-         ...ai(`_${Ui} Top Right`, {
+         ...YZ(`_${QZ} Top Right`, {
```

#### 1085. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14388` → after: `L14388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14388) · [Before (L14388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14388)

```diff
-           rootMetaDesc: `_${Ui} Top Right|meta|rot1`,
+           rootMetaDesc: `_${QZ} Top Right|meta|rot1`,
```

#### 1086. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14392` → after: `L14392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14392) · [Before (L14392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14392)

```diff
-           blockModel: `_${Ri} Top Right`,
+           blockModel: `_${sZ} Top Right`,
```

#### 1087. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14396` → after: `L14396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14396) · [Before (L14396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14396)

```diff
-         ...ai(`${Ui}`, {
+         ...YZ(`${QZ}`, {
```

#### 1088. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14401` → after: `L14401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14401) · [Before (L14401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14401)

```diff
-           rootMetaDesc: `${Ui}|meta|rot1`,
+           rootMetaDesc: `${QZ}|meta|rot1`,
```

#### 1089. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14405` → after: `L14405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14405) · [Before (L14405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14405)

```diff
-           blockModel: `_${Ri} Bottom Left`,
+           blockModel: `_${sZ} Bottom Left`,
```

#### 1090. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14409` → after: `L14409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14409) · [Before (L14409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14409)

```diff
-         ...ai(`_${Ui} Bottom Right`, {
+         ...YZ(`_${QZ} Bottom Right`, {
```

#### 1091. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14414` → after: `L14414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14414) · [Before (L14414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14414)

```diff
-           rootMetaDesc: `_${Ui} Bottom Right|meta|rot1`,
+           rootMetaDesc: `_${QZ} Bottom Right|meta|rot1`,
```

#### 1092. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14418` → after: `L14418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14418) · [Before (L14418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14418)

```diff
-           blockModel: `_${Ri} Bottom Right`,
+           blockModel: `_${sZ} Bottom Right`,
```

#### 1093. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14426-L14427` → after: `L14426-L14427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14426-L14427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14426-L14427) · [Before (L14426-L14427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14426-L14427)

```diff
-       const Wi = `_${ii} Back`,
-         mi = `_${ii} Dish`,
+       const GZ = `_${ZZ} Back`,
+         pZ = `_${ZZ} Dish`,
```

#### 1094. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14434` → after: `L14434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14434) · [Before (L14434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14434)

```diff
-             translationKey: `item:${(0,vi.Bd)(ii)}`
+             translationKey: `item:${(0,gZ.td)(ZZ)}`
```

#### 1095. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14442` → after: `L14442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14442) · [Before (L14442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14442)

```diff
-           rootMetaDesc: `${ii}|meta|rot1`
+           rootMetaDesc: `${ZZ}|meta|rot1`
```

#### 1096. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14455` → after: `L14455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14455) · [Before (L14455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14455)

```diff
-           rootMetaDesc: `${Wi}|meta|rot1`
+           rootMetaDesc: `${GZ}|meta|rot1`
```

#### 1097. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14462` → after: `L14462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14462) · [Before (L14462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14462)

```diff
-           rootMetaDesc: `${mi}|meta|rot1`,
+           rootMetaDesc: `${pZ}|meta|rot1`,
```

#### 1098. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14498` → after: `L14498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14498) · [Before (L14498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14498)

```diff
-           rootMetaDesc: `${Ri}|meta|rot1`,
+           rootMetaDesc: `${sZ}|meta|rot1`,
```

#### 1099. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14535` → after: `L14535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14535) · [Before (L14535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14535)

```diff
-           rootMetaDesc: `${Gi}|meta|rot1`,
+           rootMetaDesc: `${rZ}|meta|rot1`,
```

#### 1100. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14641` → after: `L14641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14641) · [Before (L14641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14641)

```diff
-           rootMetaDesc: `${Ui}|meta|rot1`,
+           rootMetaDesc: `${QZ}|meta|rot1`,
```

#### 1101. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14675` → after: `L14675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14675) · [Before (L14675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14675)

```diff
-       return `_${lu} ${Ui} L${ui}`
+       return `_${Gf} ${QZ} L${fZ}`
```

#### 1102. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14679` → after: `L14679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14679) · [Before (L14679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14679)

```diff
-       return 1 === ii ? lu : `${lu} S${ii}`
+       return 1 === ZZ ? Gf : `${Gf} S${ZZ}`
```

#### 1103. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14695` → after: `L14695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14695) · [Before (L14695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14695)

```diff
-             translationKey: 1 === ui ? "item:rocketShip" : `item:rocketShipS${ui}`
+             translationKey: 1 === fZ ? "item:rocketShip" : `item:rocketShipS${fZ}`
```

#### 1104. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14709` → after: `L14709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14709) · [Before (L14709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14709)

```diff
-           blockModel: `rocket_${ei}_${ui}`,
+           blockModel: `rocket_${aZ}_${fZ}`,
```

#### 1105. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14730` → after: `L14730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14730) · [Before (L14730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14730)

```diff
-           translationKey: `item:small${ii.replaceAll(" ","")}Pod`
+           translationKey: `item:small${ZZ.replaceAll(" ","")}Pod`
```

#### 1106. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14733` → after: `L14733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14733) · [Before (L14733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14733)

```diff
-         itemTexture: `small_pod_${(0,vi.Cd)(ii)}_icon`,
+         itemTexture: `small_pod_${(0,gZ.xd)(ZZ)}_icon`,
```

#### 1107. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14744` → after: `L14744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14744) · [Before (L14744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14744)

```diff
-         [`Small ${ii} Pod`]: {
+         [`Small ${ZZ} Pod`]: {
```

#### 1108. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14746` → after: `L14746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14746) · [Before (L14746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14746)

```diff
-           blockModel: `Small ${ii} Pod`
+           blockModel: `Small ${ZZ} Pod`
```

#### 1109. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14748` → after: `L14748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14748) · [Before (L14748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14748)

```diff
-         [`_Small ${ii} Pod Mid`]: {
+         [`_Small ${ZZ} Pod Mid`]: {
```

#### 1110. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14750` → after: `L14750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14750) · [Before (L14750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14750)

```diff
-           blockModel: `_Small ${ii} Pod Mid`
+           blockModel: `_Small ${ZZ} Pod Mid`
```

#### 1111. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14752` → after: `L14752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14752) · [Before (L14752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14752)

```diff
-         [`_Small ${ii} Pod Top`]: {
+         [`_Small ${ZZ} Pod Top`]: {
```

#### 1112. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14754` → after: `L14754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14754) · [Before (L14754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14754)

```diff
-           blockModel: `_Small ${ii} Pod Top`
+           blockModel: `_Small ${ZZ} Pod Top`
```

#### 1113. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14769` → after: `L14769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14769) · [Before (L14769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14769)

```diff
-       let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vi.Cc;
+       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gZ.zc;
```

#### 1114. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14777` → after: `L14777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14777) · [Before (L14777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14777)

```diff
-       console.assert("meta|rot1|bot" === ui.rootMetaDesc.split("|").slice(1).join("|"), `${ii} root block .rootMetaDesc must be |meta|rot1|bot`), console.assert("string" === typeof ui.blockModel, `${ii} root block .blockModel must be a string`);
+       console.assert("meta|rot1|bot" === fZ.rootMetaDesc.split("|").slice(1).join("|"), `${ZZ} root block .rootMetaDesc must be |meta|rot1|bot`), console.assert("string" === typeof fZ.blockModel, `${ZZ} root block .blockModel must be a string`);
```

#### 1115. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14795` → after: `L14795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14795) · [Before (L14795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14795)

```diff
-           yRotOffset: Math.PI + (null !== Wi && void 0 !== Wi ? Wi : 0),
+           yRotOffset: Math.PI + (null !== GZ && void 0 !== GZ ? GZ : 0),
```

#### 1116. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14804` → after: `L14804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14804) · [Before (L14804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14804)

```diff
-           [`${ii}|meta|rot1|top`]: {
+           [`${ZZ}|meta|rot1|top`]: {
```

#### 1117. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14808` → after: `L14808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14808) · [Before (L14808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14808)

```diff
-         [`${ii}|meta|rot1|side`]: {
+         [`${ZZ}|meta|rot1|side`]: {
```

#### 1118. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14811` → after: `L14811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14811) · [Before (L14811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14811)

```diff
-         [`${ii}|meta|rot2|side`]: {
+         [`${ZZ}|meta|rot2|side`]: {
```

#### 1119. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14814` → after: `L14814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14814) · [Before (L14814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14814)

```diff
-         [`${ii}|meta|rot3|side`]: {
+         [`${ZZ}|meta|rot3|side`]: {
```

#### 1120. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14817` → after: `L14817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14817) · [Before (L14817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14817)

```diff
-         [`${ii}|meta|rot4|side`]: {
+         [`${ZZ}|meta|rot4|side`]: {
```

#### 1121. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14824` → after: `L14824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14824) · [Before (L14824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14824)

```diff
-       let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : vi.Cc;
+       let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : gZ.zc;
```

#### 1122. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14832` → after: `L14832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14832) · [Before (L14832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14832)

```diff
-     function Ou() {
+     function of() {
```

#### 1123. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14906` → after: `L14906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14906) · [Before (L14906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14906)

```diff
-       return vi.y[ui].map((ii => Math.floor(ii / 2) + 2))
+       return gZ.x[fZ].map((ZZ => Math.floor(ZZ / 2) + 2))
```

#### 1124. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14909` → after: `L14909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14909) · [Before (L14909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14909)

```diff
-   10020: (ii, ui, Ui) => {
+   10280: (ZZ, fZ, QZ) => {
```

#### 1125. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14912-L14917` → after: `L14912-L14917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14912-L14917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14912-L14917) · [Before (L14912-L14917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14912-L14917)

```diff
-       f: () => vi,
-       h: () => Si,
-       l: () => Di,
-       m: () => zi,
-       o: () => Zi,
-       p: () => Pi
+       c: () => gZ,
+       g: () => IZ,
+       k: () => KZ,
+       n: () => zZ,
+       p: () => vZ,
+       q: () => CZ
```

#### 1126. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14919-L14923` → after: `L14919-L14923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14919-L14923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14919-L14923) · [Before (L14919-L14923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14919-L14923)

```diff
-     var ei = Ui(10006),
-       Ri = Ui(10024),
-       Wi = Ui(10068),
-       mi = Ui(10077),
-       li = Ui(10080);
+     var aZ = QZ(10271),
+       sZ = QZ(10285),
+       GZ = QZ(10327),
+       pZ = QZ(10332),
+       yZ = QZ(10334);
```

#### 1127. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14925` → after: `L14925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14925) · [Before (L14925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14925)

```diff
-       Ii = (0, ei.e)([
+       NZ = (0, aZ.b)([
```

#### 1128. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14931` → after: `L14931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14931) · [Before (L14931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14931)

```diff
-       vi = 1e3 * mi.g;
+       gZ = 1e3 * pZ.d;
```

#### 1129. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14936` → after: `L14936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14936) · [Before (L14936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14936)

```diff
-           translationKey: `item:${ii}`
+           translationKey: `item:${ZZ}`
```

#### 1130. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14939` → after: `L14939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14939) · [Before (L14939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14939)

```diff
-           translationKey: `item:${ii}Description`
+           translationKey: `item:${ZZ}Description`
```

#### 1131. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14947` → after: `L14947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14947) · [Before (L14947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14947)

```diff
-         dF: Ii,
+         pY: NZ,
```

#### 1132. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14955` → after: `L14955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14955) · [Before (L14955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14955)

```diff
-       const [Ui, ei] = li.g[ii - 1];
+       const [QZ, aZ] = yZ.e[ZZ - 1];
```

#### 1133. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14963` → after: `L14963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14963) · [Before (L14963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14963)

```diff
-         rootMetaDesc: `${ii}|meta|rot1`
+         rootMetaDesc: `${ZZ}|meta|rot1`
```

#### 1134. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14965` → after: `L14965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14965) · [Before (L14965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14965)

```diff
-       for (let Ri = 1; Ri <= 4; Ri++) mi[1 === Ri ? ii : `${ii}|meta|rot${Ri}`].surfaceVelocity = Pi(Ri, Wi);
+       for (let sZ = 1; sZ <= 4; sZ++) pZ[1 === sZ ? ZZ : `${ZZ}|meta|rot${sZ}`].surfaceVelocity = CZ(sZ, GZ);
```

#### 1135. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14972-L14974` → after: `L14972-L14974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14972-L14974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14972-L14974) · [Before (L14972-L14974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14972-L14974)

```diff
-       for (const mi of li.l) {
-         const Ii = `${Ui}_${"turnLeft"===mi?"turn_left":"turn_right"}`;
-         for (let Ui = 1; Ui <= 4; Ui++) Wi[(0, li.Q)(ii, Ui, mi)] = {
+       for (const pZ of yZ.k) {
+         const NZ = `${QZ}_${"turnLeft"===pZ?"turn_left":"turn_right"}`;
+         for (let QZ = 1; QZ <= 4; QZ++) GZ[(0, yZ.R)(ZZ, QZ, pZ)] = {
```

#### 1136. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14988` → after: `L14988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14988) · [Before (L14988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14988)

```diff
-             translationKey: `item:${ui}`
+             translationKey: `item:${fZ}`
```

#### 1137. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14991` → after: `L14991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14991) · [Before (L14991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14991)

```diff
-             translationKey: `item:${ui}Description`
+             translationKey: `item:${fZ}Description`
```

#### 1138. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L14994` → after: `L14994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR14994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L14994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L14994) · [Before (L14994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L14994)

```diff
-           textureInfo: ["belt_tunnel_mouth", "belt_tunnel_side", ...[1, 2, 3, 4].map((ui => `${ii}[rot[${ui}`)), "conveyor_belt_bottom", "belt_tunnel_back"],
+           textureInfo: ["belt_tunnel_mouth", "belt_tunnel_side", ...[1, 2, 3, 4].map((fZ => `${ZZ}[rot[${fZ}`)), "conveyor_belt_bottom", "belt_tunnel_back"],
```

#### 1139. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15001` → after: `L15001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15001) · [Before (L15001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15001)

```diff
-           rootMetaDesc: `${ii}|meta|rot1`
+           rootMetaDesc: `${ZZ}|meta|rot1`
```

#### 1140. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15004` → after: `L15004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15004) · [Before (L15004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15004)

```diff
-         ei[`${ii}|meta|rot${Ri+1}|exit`] = {
+         aZ[`${ZZ}|meta|rot${sZ+1}|exit`] = {
```

#### 1141. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15011` → after: `L15011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15011) · [Before (L15011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15011)

```diff
-   10011: (ii, ui, Ui) => {
+   10274: (ZZ, fZ, QZ) => {
```

#### 1142. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15016` → after: `L15016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15016) · [Before (L15016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15016)

```diff
-       m: () => vi
+       l: () => gZ
```

#### 1143. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15018-L15021` → after: `L15018-L15021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15018-L15021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15018-L15021) · [Before (L15018-L15021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15018-L15021)

```diff
-     var ei = Ui(10086),
-       Ri = Ui(10020),
-       Wi = Ui(10068),
-       mi = Ui(10077);
+     var aZ = QZ(10337),
+       sZ = QZ(10280),
+       GZ = QZ(10327),
+       pZ = QZ(10332);
```

#### 1144. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15042` → after: `L15042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15042) · [Before (L15042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15042)

```diff
-           ZH: [4, 12, 14],
+           UH: [4, 12, 14],
```

#### 1145. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15072-L15079` → after: `L15072-L15079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15072-L15079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15072-L15079) · [Before (L15072-L15079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15072-L15079)

```diff
-         ...(0, Wi.G)("Burner Drill", "burnerDrill", "burner_drill", Wi.c),
-         ...(0, Wi.G)("Crusher", "crusher", "crusher"),
-         ...(0, Wi.G)("Smelter", "smelter", "smelter"),
-         ...(0, Wi.G)("Generator", "generator", "generator", Wi.s),
-         ...(0, Wi.G)("Press", "press", "press"),
-         ...(0, Wi.G)("Wire Mill", "wireMill", "wire_mill"),
-         ...(0, Ri.l)("Conveyor Belt", "conveyorBelt", ["conveyor_belt_top", "conveyor_belt_slab_side", "conveyor_belt_bottom"], Ri.b),
-         ...(0, Ri.l)("Splitter", "splitter", ["splitter_top", "splitter_slab_side", "conveyor_belt_bottom"], Ri.b),
+         ...(0, GZ.D)("Burner Drill", "burnerDrill", "burner_drill", GZ.c),
+         ...(0, GZ.D)("Crusher", "crusher", "crusher"),
+         ...(0, GZ.D)("Smelter", "smelter", "smelter"),
+         ...(0, GZ.D)("Generator", "generator", "generator", GZ.r),
+         ...(0, GZ.D)("Press", "press", "press"),
+         ...(0, GZ.D)("Wire Mill", "wireMill", "wire_mill"),
+         ...(0, sZ.k)("Conveyor Belt", "conveyorBelt", ["conveyor_belt_top", "conveyor_belt_slab_side", "conveyor_belt_bottom"], sZ.b),
+         ...(0, sZ.k)("Splitter", "splitter", ["splitter_top", "splitter_slab_side", "conveyor_belt_bottom"], sZ.b),
```

#### 1146. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15092` → after: `L15092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15092) · [Before (L15092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15092)

```diff
-           ZH: [2, 6, 6],
+           UH: [2, 6, 6],
```

#### 1147. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15095-L15099` → after: `L15095-L15099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15095-L15099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15095-L15099) · [Before (L15095-L15099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15095-L15099)

```diff
-         ...(0, Wi.G)("Alloy Kiln", "alloyKiln", "alloy_kiln"),
-         ...(0, Wi.G)("Electric Drill", "electricDrill", "electric_drill", Wi.n),
-         ...(0, Wi.G)("Assembler", "autoBench", "auto_bench"),
-         ...(0, Ri.l)("Sorting Gate", "sortingGate", ["sorting_gate_top", "sorting_gate_slab_side", "conveyor_belt_bottom"], Ri.b),
-         ...(0, Ri.l)("Belt Loader", "beltLoader", ["belt_loader_top", "conveyor_belt_slab_side", "conveyor_belt_bottom", "belt_loader_slab_front"], [1, 1, 0, 2, 3, 1]),
+         ...(0, GZ.D)("Alloy Kiln", "alloyKiln", "alloy_kiln"),
+         ...(0, GZ.D)("Electric Drill", "electricDrill", "electric_drill", GZ.m),
+         ...(0, GZ.D)("Assembler", "autoBench", "auto_bench"),
+         ...(0, sZ.k)("Sorting Gate", "sortingGate", ["sorting_gate_top", "sorting_gate_slab_side", "conveyor_belt_bottom"], sZ.b),
+         ...(0, sZ.k)("Belt Loader", "beltLoader", ["belt_loader_top", "conveyor_belt_slab_side", "conveyor_belt_bottom", "belt_loader_slab_front"], [1, 1, 0, 2, 3, 1]),
```

#### 1148. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15110-L15120` → after: `L15110-L15120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15110-L15120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15110-L15120) · [Before (L15110-L15120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15110-L15120)

```diff
-         ...(0, Wi.H)("Burner Drill", "burnerDrill", "burner_drill", Wi.E, Wi.c),
-         ...(0, Wi.H)("Crusher", "crusher", "crusher", Wi.E),
-         ...(0, Wi.H)("Smelter", "smelter", "smelter", Wi.E),
-         ...(0, Wi.H)("Generator", "generator", "generator", Wi.E, Wi.s),
-         ...(0, Wi.H)("Press", "press", "press", Wi.f),
-         ...(0, Wi.H)("Wire Mill", "wireMill", "wire_mill", Wi.f),
-         ...(0, Wi.H)("Alloy Kiln", "alloyKiln", "alloy_kiln", Wi.E),
-         ...(0, Wi.H)("Electric Drill", "electricDrill", "electric_drill", Wi.f, Wi.n),
-         ...(0, Wi.H)("Assembler", "autoBench", "auto_bench", Wi.f),
-         ...(0, Wi.G)("Tree Cutter", "treeCutter", "tree_cutter", Wi.A),
-         ...(0, Wi.H)("Tree Cutter", "treeCutter", "tree_cutter", Wi.E, Wi.A),
+         ...(0, GZ.H)("Burner Drill", "burnerDrill", "burner_drill", GZ.z, GZ.c),
+         ...(0, GZ.H)("Crusher", "crusher", "crusher", GZ.z),
+         ...(0, GZ.H)("Smelter", "smelter", "smelter", GZ.z),
+         ...(0, GZ.H)("Generator", "generator", "generator", GZ.z, GZ.r),
+         ...(0, GZ.H)("Press", "press", "press", GZ.e),
+         ...(0, GZ.H)("Wire Mill", "wireMill", "wire_mill", GZ.e),
+         ...(0, GZ.H)("Alloy Kiln", "alloyKiln", "alloy_kiln", GZ.z),
+         ...(0, GZ.H)("Electric Drill", "electricDrill", "electric_drill", GZ.e, GZ.m),
+         ...(0, GZ.H)("Assembler", "autoBench", "auto_bench", GZ.e),
+         ...(0, GZ.D)("Tree Cutter", "treeCutter", "tree_cutter", GZ.x),
+         ...(0, GZ.H)("Tree Cutter", "treeCutter", "tree_cutter", GZ.z, GZ.x),
```

#### 1149. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15122-L15126` → after: `L15122-L15126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15122-L15126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15122-L15126) · [Before (L15122-L15126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15122-L15126)

```diff
-         ...(0, Wi.G)("Volt Engine", "voltEngine", "volt_engine", Wi.s),
-         ...(0, Wi.H)("Volt Engine", "voltEngine", "volt_engine", [2, 6, 8], Wi.s),
-         ...(0, Wi.G)("Deep Drill", "deepDrill", "deep_drill", Wi.m),
-         ...(0, Wi.H)("Deep Drill", "deepDrill", "deep_drill", [6, 4, 2], Wi.m),
-         ...(0, Wi.G)("Shatter Mill", "shatterMill", "shatter_mill"),
+         ...(0, GZ.D)("Volt Engine", "voltEngine", "volt_engine", GZ.r),
+         ...(0, GZ.H)("Volt Engine", "voltEngine", "volt_engine", [2, 6, 8], GZ.r),
+         ...(0, GZ.D)("Deep Drill", "deepDrill", "deep_drill", GZ.l),
+         ...(0, GZ.H)("Deep Drill", "deepDrill", "deep_drill", [6, 4, 2], GZ.l),
+         ...(0, GZ.D)("Shatter Mill", "shatterMill", "shatter_mill"),
```

#### 1150. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15128-L15130` → after: `L15128-L15130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15128-L15130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15128-L15130) · [Before (L15128-L15130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15128-L15130)

```diff
-         ...(0, Wi.G)("Sky Tap", "skyTap", "sky_tap", Wi.w),
-         ...(0, Wi.H)("Sky Tap", "skyTap", "sky_tap", [4, 6, 8], Wi.w),
-         ...(0, Ri.l)("Fast Belt", "fastBelt", ["fast_belt_top", "fast_belt_slab_side", "conveyor_belt_bottom"], Ri.b, 1e3 * mi.g * mi.x),
+         ...(0, GZ.D)("Sky Tap", "skyTap", "sky_tap", GZ.u),
+         ...(0, GZ.H)("Sky Tap", "skyTap", "sky_tap", [4, 6, 8], GZ.u),
+         ...(0, sZ.k)("Fast Belt", "fastBelt", ["fast_belt_top", "fast_belt_slab_side", "conveyor_belt_bottom"], sZ.b, 1e3 * pZ.d * pZ.u),
```

#### 1151. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15132` → after: `L15132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15132) · [Before (L15132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15132)

```diff
-         ...(0, Wi.G)("Crystal Vat", "crystalVat", "crystal_vat"),
+         ...(0, GZ.D)("Crystal Vat", "crystalVat", "crystal_vat"),
```

#### 1152. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15145` → after: `L15145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15145) · [Before (L15145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15145)

```diff
-           ZH: [6, 6, 10],
+           UH: [6, 6, 10],
```

#### 1153. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15161` → after: `L15161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15161) · [Before (L15161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15161)

```diff
-           ZH: [8, 6, 10],
+           UH: [8, 6, 10],
```

#### 1154. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15176` → after: `L15176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15176) · [Before (L15176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15176)

```diff
-           ZH: [12, 10, 14],
+           UH: [12, 10, 14],
```

#### 1155. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15190` → after: `L15190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15190) · [Before (L15190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15190)

```diff
-           ZH: [6, 6, 10],
+           UH: [6, 6, 10],
```

#### 1156. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15193-L15195` → after: `L15193-L15195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15193-L15195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15193-L15195) · [Before (L15193-L15195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15193-L15195)

```diff
-         ...(0, Ri.o)("Conveyor Belt", "conveyorBelt", "conveyor_belt", ["conveyor_belt_slab_side", "conveyor_belt_bottom"]),
-         ...(0, Ri.o)("Fast Belt", "fastBelt", "fast_belt", ["fast_belt_slab_side", "conveyor_belt_bottom"], 1e3 * mi.g * mi.x),
-         ...(0, Wi.G)("Recycler", "recycler", "recycler"),
+         ...(0, sZ.p)("Conveyor Belt", "conveyorBelt", "conveyor_belt", ["conveyor_belt_slab_side", "conveyor_belt_bottom"]),
+         ...(0, sZ.p)("Fast Belt", "fastBelt", "fast_belt", ["fast_belt_slab_side", "conveyor_belt_bottom"], 1e3 * pZ.d * pZ.u),
+         ...(0, GZ.D)("Recycler", "recycler", "recycler"),
```

#### 1157. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15199-L15201` → after: `L15199-L15201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15199-L15201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15199-L15201) · [Before (L15199-L15201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15199-L15201)

```diff
-         ...(0, Wi.G)("Crop Harvester", "cropHarvester", "crop_harvester", Wi.j),
-         ...(0, Wi.H)("Crop Harvester", "cropHarvester", "crop_harvester", Wi.f, Wi.j),
-         ...(0, Ri.m)("Belt Tunnel", "beltTunnel"),
+         ...(0, GZ.D)("Crop Harvester", "cropHarvester", "crop_harvester", GZ.h),
+         ...(0, GZ.H)("Crop Harvester", "cropHarvester", "crop_harvester", GZ.e, GZ.h),
+         ...(0, sZ.n)("Belt Tunnel", "beltTunnel"),
```

#### 1158. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15210` → after: `L15210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15210) · [Before (L15210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15210)

```diff
-           bG: 9,
+           rg: 9,
```

#### 1159. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15216` → after: `L15216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15216) · [Before (L15216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15216)

```diff
-             "Golem Pickaxe": ei.g
+             "Golem Pickaxe": aZ.j
```

#### 1160. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15218` → after: `L15218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15218) · [Before (L15218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15218)

```diff
-           ZH: [6, 6, 6],
+           UH: [6, 6, 6],
```

#### 1161. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15230` → after: `L15230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15230) · [Before (L15230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15230)

```diff
-           bG: 9,
+           rg: 9,
```

#### 1162. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15236` → after: `L15236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15236) · [Before (L15236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15236)

```diff
-             "Golem Pickaxe": ei.g
+             "Golem Pickaxe": aZ.j
```

#### 1163. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15238` → after: `L15238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15238) · [Before (L15238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15238)

```diff
-           ZH: [2, 6, 6],
+           UH: [2, 6, 6],
```

#### 1164. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15247` → after: `L15247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15247) · [Before (L15247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15247)

```diff
-           translationKey: `item:${ui}`
+           translationKey: `item:${fZ}`
```

#### 1165. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15250` → after: `L15250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15250) · [Before (L15250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15250)

```diff
-           translationKey: `item:${ui}Description`
+           translationKey: `item:${fZ}Description`
```

#### 1166. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15253` → after: `L15253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15253) · [Before (L15253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15253)

```diff
-         textureInfo: [`${Ui}_top`, `${Ui}_side`, "conveyor_belt_bottom"],
+         textureInfo: [`${QZ}_top`, `${QZ}_side`, "conveyor_belt_bottom"],
```

#### 1167. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15278` → after: `L15278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15278) · [Before (L15278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15278)

```diff
-         ZH: Ui,
+         UH: QZ,
```

#### 1168. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15286` → after: `L15286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15286) · [Before (L15286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15286)

```diff
-           translationKey: `item:${ui}`
+           translationKey: `item:${fZ}`
```

#### 1169. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15289` → after: `L15289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15289) · [Before (L15289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15289)

```diff
-           translationKey: `item:${ui}Description`
+           translationKey: `item:${fZ}Description`
```

#### 1170. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15292` → after: `L15292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15292) · [Before (L15292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15292)

```diff
-         textureInfo: [`${Ui}_side`, `${Ui}_top`],
+         textureInfo: [`${QZ}_side`, `${QZ}_top`],
```

#### 1171. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15306` → after: `L15306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15306) · [Before (L15306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15306)

```diff
-           translationKey: `item:${ui}`
+           translationKey: `item:${fZ}`
```

#### 1172. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15309` → after: `L15309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15309) · [Before (L15309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15309)

```diff
-           translationKey: `item:${ui}Description`
+           translationKey: `item:${fZ}Description`
```

#### 1173. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15312` → after: `L15312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15312) · [Before (L15312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15312)

```diff
-         textureInfo: [`${Ui}_top`, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : `${Ui}_side`],
+         textureInfo: [`${QZ}_top`, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : `${QZ}_side`],
```

#### 1174. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15327` → after: `L15327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15327) · [Before (L15327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15327)

```diff
-           translationKey: `item:${ui}`
+           translationKey: `item:${fZ}`
```

#### 1175. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15330` → after: `L15330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15330) · [Before (L15330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15330)

```diff
-           translationKey: `item:${ui}Description`
+           translationKey: `item:${fZ}Description`
```

#### 1176. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15339` → after: `L15339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15339) · [Before (L15339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15339)

```diff
-           ZH: ei
+           UH: aZ
```

#### 1177. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15347` → after: `L15347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15347) · [Before (L15347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15347)

```diff
-   10068: (ii, ui, Ui) => {
+   10327: (ZZ, fZ, QZ) => {
```

#### 1178. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15349-L15351` → after: `L15349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15349) · [Before (L15349-L15351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15349-L15351)

```diff
-       A: () => Pi,
-       E: () => li,
-       G: () => si,
+       D: () => nZ,
```

#### 1179. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15354-L15355` → after: `L15352-L15354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15352-L15354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15352-L15354) · [Before (L15354-L15355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15354-L15355)

```diff
-       f: () => Gi,
-       j: () => Di,
+       e: () => rZ,
+       h: () => KZ,
+       l: () => IZ,
```

#### 1180. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15359-L15360` → after: `L15357-L15360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15357-L15360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15357-L15360) · [Before (L15359-L15360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15359-L15360)

```diff
-       s: () => Xi,
-       w: () => Zi
+       r: () => uZ,
+       u: () => vZ,
+       x: () => CZ,
+       z: () => yZ
```

#### 1181. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15362` → after: `L15362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15362) · [Before (L15362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15362)

```diff
-     var ei = Ui(10024);
+     var aZ = QZ(10285);
```

#### 1182. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15460` → after: `L15460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15460) · [Before (L15460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15460)

```diff
-         animTextures: [0, 1, 2, 3].map((ui => `${ii}_running${ui}`)),
+         animTextures: [0, 1, 2, 3].map((fZ => `${ZZ}_running${fZ}`)),
```

#### 1183. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15468-L15469` → after: `L15468-L15469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15468-L15469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15468-L15469) · [Before (L15468-L15469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15468-L15469)

```diff
-       const Gi = Ui ? zi(`${ii}_side`) : `${ii}_side`,
-         Ii = null !== (ei = ui.underside) && void 0 !== ei ? ei : "machine_side";
+       const rZ = QZ ? zZ(`${ZZ}_side`) : `${ZZ}_side`,
+         NZ = null !== (aZ = fZ.underside) && void 0 !== aZ ? aZ : "machine_side";
```

#### 1184. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15471` → after: `L15471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15471) · [Before (L15471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15471)

```diff
-         textureInfo: [Gi, `${ii}_top`, Ii],
+         textureInfo: [rZ, `${ZZ}_top`, NZ],
```

#### 1185. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15474-L15476` → after: `L15474-L15476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15474-L15476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15474-L15476) · [Before (L15474-L15476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15474-L15476)

```diff
-       const vi = Ui && ui.backRuns ? zi(`${ii}_back`) : `${ii}_back`,
-         Si = [1, 2, 3, 4].map((ui => `${ii}_top[rot[${ui}`)),
-         Pi = [null !== (li = ui.front) && void 0 !== li ? li : `${ii}_front`, Gi, ...Si, Ii, vi];
+       const gZ = QZ && fZ.backRuns ? zZ(`${ZZ}_back`) : `${ZZ}_back`,
+         IZ = [1, 2, 3, 4].map((fZ => `${ZZ}_top[rot[${fZ}`)),
+         CZ = [null !== (yZ = fZ.front) && void 0 !== yZ ? yZ : `${ZZ}_front`, rZ, ...IZ, NZ, gZ];
```

#### 1186. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15478` → after: `L15478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15478) · [Before (L15478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15478)

```diff
-         const ui = Ui ? zi(`${ii}_side_flip`) : `${ii}_side_flip`;
+         const fZ = QZ ? zZ(`${ZZ}_side_flip`) : `${ZZ}_side_flip`;
```

#### 1187. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15493` → after: `L15493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15493) · [Before (L15493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15493)

```diff
-           translationKey: `item:${ii}`
+           translationKey: `item:${ZZ}`
```

#### 1188. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15496` → after: `L15496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15496) · [Before (L15496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15496)

```diff
-           translationKey: `item:${ii}Description`
+           translationKey: `item:${ZZ}Description`
```

#### 1189. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15515` → after: `L15515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15515) · [Before (L15515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15515)

```diff
-         rootMetaDesc: `${ii}|meta|rot1`
+         rootMetaDesc: `${ZZ}|meta|rot1`
```

#### 1190. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15526` → after: `L15526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15526) · [Before (L15526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15526)

```diff
-         li[`${ii}|meta|rot${Ri+1}|Running`] = {
+         yZ[`${ZZ}|meta|rot${sZ+1}|Running`] = {
```

#### 1191. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15529` → after: `L15529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15529) · [Before (L15529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15529)

```diff
-           ZH: ei
+           UH: aZ
```

#### 1192. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15534` → after: `L15534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15534) · [Before (L15534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15534)

```diff
-   10088: (ii, ui, Ui) => {
+   10341: (ZZ, fZ, QZ) => {
```

#### 1193. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15536-L15542` → after: `L15536-L15542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15536-L15542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15536-L15542) · [Before (L15536-L15542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15536-L15542)

```diff
-       b: () => Si,
-       e: () => vi,
-       h: () => Yi,
-       i: () => Pi,
-       m: () => Qi,
-       q: () => di,
-       t: () => Su
+       c: () => IZ,
+       f: () => gZ,
+       j: () => hZ,
+       n: () => CZ,
+       r: () => qZ,
+       s: () => oZ,
+       v: () => Nf
```

#### 1194. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15544-L15548` → after: `L15544-L15548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15544-L15548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15544-L15548) · [Before (L15544-L15548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15544-L15548)

```diff
-     var ei = Ui(10024),
-       Ri = Ui(10011),
-       Wi = Ui(10020),
-       mi = Ui(10068),
-       li = Ui(10077);
+     var aZ = QZ(10285),
+       sZ = QZ(10274),
+       GZ = QZ(10280),
+       pZ = QZ(10327),
+       yZ = QZ(10332);
```

#### 1195. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15557` → after: `L15557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15557) · [Before (L15557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15557)

```diff
-         underside: `${ii}_bottom`,
+         underside: `${ZZ}_bottom`,
```

#### 1196. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15574-L15575` → after: `L15574-L15575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15574-L15575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15574-L15575) · [Before (L15574-L15575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15574-L15575)

```diff
-       const ei = "cryo" === ii ? Si : vi;
-       return Ui || 0 !== ui ? `${ei}|meta|conn|${si(ui)}${Ui?`|${Di}`:""}` : ei
+       const aZ = "cryo" === ZZ ? IZ : gZ;
+       return QZ || 0 !== fZ ? `${aZ}|meta|conn|${nZ(fZ)}${QZ?`|${KZ}`:""}` : aZ
```

#### 1197. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15581` → after: `L15581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15581) · [Before (L15581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15581)

```diff
-       return 0 === ii ? zi : `${zi}|meta|rot1|Fill${ii}`
+       return 0 === ZZ ? zZ : `${zZ}|meta|rot1|Fill${ZZ}`
```

#### 1198. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15585` → after: `L15585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15585) · [Before (L15585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15585)

```diff
-       const ui = ei.e.filter(((ui, Ui) => ii >> Ui & 1));
+       const fZ = aZ.f.filter(((fZ, QZ) => ZZ >> QZ & 1));
```

#### 1199. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15592` → after: `L15592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15592) · [Before (L15592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15592)

```diff
-             translationKey: `item:${Ui}`
+             translationKey: `item:${QZ}`
```

#### 1200. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15612` → after: `L15612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15612) · [Before (L15612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15612)

```diff
-           blockModel: `${ei}_${si(mi)}`,
+           blockModel: `${aZ}_${nZ(pZ)}`,
```

#### 1201. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15614` → after: `L15614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15614) · [Before (L15614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15614)

```diff
-             rootMetaDesc: `${Ui}|meta|conn|none`
+             rootMetaDesc: `${QZ}|meta|conn|none`
```

#### 1202. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15636` → after: `L15636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15636) · [Before (L15636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15636)

```diff
-         const Ui = Ni(`fluid_tank_fill${ui}`, 4, "_", ti),
+         const QZ = iZ(`fluid_tank_fill${fZ}`, 4, "_", cZ),
```

#### 1203. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15684` → after: `L15684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15684) · [Before (L15684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15684)

```diff
-         }, ((ui, ei) => `${ii}${Ui}${ei}`)),
+         }, ((fZ, aZ) => `${ZZ}${QZ}${aZ}`)),
```

#### 1204. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15690` → after: `L15690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15690) · [Before (L15690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15690)

```diff
-       return [`${ii}0`, Ni(ii, ui, "")]
+       return [`${ZZ}0`, iZ(ZZ, fZ, "")]
```

#### 1205. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15694` → after: `L15694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15694) · [Before (L15694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15694)

```diff
-       return [1, 2, 3, 4].map((ui => `${ii}[rot[${ui}`))
+       return [1, 2, 3, 4].map((fZ => `${ZZ}[rot[${fZ}`))
```

#### 1206. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15700` → after: `L15700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15700) · [Before (L15700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15700)

```diff
-           translationKey: `item:${ii}`
+           translationKey: `item:${ZZ}`
```

#### 1207. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15703` → after: `L15703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15703) · [Before (L15703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15703)

```diff
-           translationKey: `item:${ii}Description`
+           translationKey: `item:${ZZ}Description`
```

#### 1208. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15732` → after: `L15732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15732) · [Before (L15732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15732)

```diff
-         [`${ii}|meta|rot1|${Ui}`]: {
+         [`${ZZ}|meta|rot1|${QZ}`]: {
```

#### 1209. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15742` → after: `L15742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15742) · [Before (L15742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15742)

```diff
-         rootMetaDesc: `${ii}|meta|rot1`
+         rootMetaDesc: `${ZZ}|meta|rot1`
```

#### 1210. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15749` → after: `L15749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15749) · [Before (L15749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15749)

```diff
-         Ri[`${ii}|meta|rot${Wi+1}|${ui}`] = {
+         sZ[`${ZZ}|meta|rot${GZ+1}|${fZ}`] = {
```

#### 1211. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15758-L15759` → after: `L15758-L15759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15758-L15759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15758-L15759) · [Before (L15758-L15759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15758-L15759)

```diff
-       for (let mi = 1; mi <= 4; mi++) Ri[`${ii}|meta|rot${mi}|${Ui}`] = {
-         ...(0, Wi.h)(ui, ei),
+       for (let pZ = 1; pZ <= 4; pZ++) sZ[`${ZZ}|meta|rot${pZ}|${QZ}`] = {
+         ...(0, GZ.g)(fZ, aZ),
```

#### 1212. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15761` → after: `L15761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15761) · [Before (L15761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15761)

```diff
-         surfaceVelocity: (0, Wi.p)(mi, Wi.f),
+         surfaceVelocity: (0, GZ.q)(pZ, GZ.c),
```

#### 1213. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15773` → after: `L15773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15773) · [Before (L15773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15773)

```diff
-             ZH: ui
+             UH: fZ
```

#### 1214. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15779` → after: `L15779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15779) · [Before (L15779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15779)

```diff
-           animTextures: [`${Wi.texture}0`, `${Wi.texture}1`],
+           animTextures: [`${GZ.texture}0`, `${GZ.texture}1`],
```

#### 1215. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15797` → after: `L15797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15797) · [Before (L15797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15797)

```diff
-           ZH: mi.f
+           UH: pZ.e
```

#### 1216. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15858` → after: `L15858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15858) · [Before (L15858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15858)

```diff
-         ZH: [8, 3, 8]
+         UH: [8, 3, 8]
```

#### 1217. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15866` → after: `L15866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15866) · [Before (L15866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15866)

```diff
-         ZH: [2, 6, 3]
+         UH: [2, 6, 3]
```

#### 1218. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15875` → after: `L15875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15875) · [Before (L15875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15875)

```diff
-         ZH: [6, 10, 2]
+         UH: [6, 10, 2]
```

#### 1219. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15885` → after: `L15885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15885) · [Before (L15885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15885)

```diff
-           ZH: [5, 8, 1]
+           UH: [5, 8, 1]
```

#### 1220. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15896-L15901` → after: `L15896-L15901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15896-L15901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15896-L15901) · [Before (L15896-L15901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15896-L15901)

```diff
-         ...(0, Ri.m)("Atomic Bench", "atomicBench", "atomic_bench"),
-         ...Du((0, mi.G)("Pump", "pump", "pump", Gi)),
-         ...Du((0, mi.H)("Pump", "pump", "pump", mi.f, Gi)),
-         ...(0, mi.G)("Condenser", "condenser", "condenser", Ii("condenser")),
-         ...(0, mi.H)("Condenser", "condenser", "condenser", mi.f, Ii("condenser")),
-         ...(0, mi.G)("Centrifuge", "centrifuge", "centrifuge", Ii("centrifuge")),
+         ...(0, sZ.l)("Atomic Bench", "atomicBench", "atomic_bench"),
+         ...If((0, pZ.D)("Pump", "pump", "pump", rZ)),
+         ...If((0, pZ.H)("Pump", "pump", "pump", pZ.e, rZ)),
+         ...(0, pZ.D)("Condenser", "condenser", "condenser", NZ("condenser")),
+         ...(0, pZ.H)("Condenser", "condenser", "condenser", pZ.e, NZ("condenser")),
+         ...(0, pZ.D)("Centrifuge", "centrifuge", "centrifuge", NZ("centrifuge")),
```

#### 1221. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15903` → after: `L15903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15903) · [Before (L15903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15903)

```diff
-         ...(0, mi.G)("Synthesizer", "synthesizer", "synthesizer", Ii("synthesizer")),
+         ...(0, pZ.D)("Synthesizer", "synthesizer", "synthesizer", NZ("synthesizer")),
```

#### 1222. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15905-L15906` → after: `L15905-L15906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15905-L15906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15905-L15906) · [Before (L15905-L15906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15905-L15906)

```diff
-         ...(0, mi.G)("Mob Farm", "mobFarm", "mob_farm"),
-         ...(0, mi.H)("Mob Farm", "mobFarm", "mob_farm", mi.E),
+         ...(0, pZ.D)("Mob Farm", "mobFarm", "mob_farm"),
+         ...(0, pZ.H)("Mob Farm", "mobFarm", "mob_farm", pZ.z),
```

#### 1223. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15919` → after: `L15919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15919) · [Before (L15919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15919)

```diff
-           ZH: [5, 9, 2]
+           UH: [5, 9, 2]
```

#### 1224. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15928` → after: `L15928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15928) · [Before (L15928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15928)

```diff
-           ZH: [3, 5, 1]
+           UH: [3, 5, 1]
```

#### 1225. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15938` → after: `L15938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15938) · [Before (L15938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15938)

```diff
-           ZH: mi.f
+           UH: pZ.e
```

#### 1226. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15946-L15948` → after: `L15946-L15948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15946-L15948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15946-L15948) · [Before (L15946-L15948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15946-L15948)

```diff
-         ...(0, Wi.l)("Express Belt", "expressBelt", ["express_belt_top", "express_belt_slab_side", "conveyor_belt_bottom"], Wi.b, 1e3 * li.g * li.t),
-         ...(0, Wi.o)("Express Belt", "expressBelt", "express_belt", ["express_belt_slab_side", "conveyor_belt_bottom"], 1e3 * li.g * li.t),
-         ...(0, Wi.l)("Fast Loader", "fastLoader", ["fast_loader_top", "fast_belt_slab_side", "conveyor_belt_bottom", "fast_loader_slab_front"], [1, 1, 0, 2, 3, 1]),
+         ...(0, GZ.k)("Express Belt", "expressBelt", ["express_belt_top", "express_belt_slab_side", "conveyor_belt_bottom"], GZ.b, 1e3 * yZ.d * yZ.s),
+         ...(0, GZ.p)("Express Belt", "expressBelt", "express_belt", ["express_belt_slab_side", "conveyor_belt_bottom"], 1e3 * yZ.d * yZ.s),
+         ...(0, GZ.k)("Fast Loader", "fastLoader", ["fast_loader_top", "fast_belt_slab_side", "conveyor_belt_bottom", "fast_loader_slab_front"], [1, 1, 0, 2, 3, 1]),
```

#### 1227. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15956` → after: `L15956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15956) · [Before (L15956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15956)

```diff
-           ZH: [4, 7, 1]
+           UH: [4, 7, 1]
```

#### 1228. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15961` → after: `L15961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15961) · [Before (L15961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15961)

```diff
-           ZH: [8, 12, 13]
+           UH: [8, 12, 13]
```

#### 1229. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15966` → after: `L15966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15966) · [Before (L15966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15966)

```diff
-           ZH: [5, 9, 2]
+           UH: [5, 9, 2]
```

#### 1230. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15972` → after: `L15972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15972) · [Before (L15972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15972)

```diff
-           ZH: [9, 3, 9]
+           UH: [9, 3, 9]
```

#### 1231. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15976-L15977` → after: `L15976-L15977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15976-L15977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15976-L15977) · [Before (L15976-L15977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15976-L15977)

```diff
-         ...(0, mi.G)("Coolant Mixer", "coolantMixer", "coolant_mixer", Ii("coolant_mixer")),
-         ...(0, mi.H)("Coolant Mixer", "coolantMixer", "coolant_mixer", mi.f, Ii("coolant_mixer")),
+         ...(0, pZ.D)("Coolant Mixer", "coolantMixer", "coolant_mixer", NZ("coolant_mixer")),
+         ...(0, pZ.H)("Coolant Mixer", "coolantMixer", "coolant_mixer", pZ.e, NZ("coolant_mixer")),
```

#### 1232. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L15995` → after: `L15995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR15995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L15995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L15995) · [Before (L15995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L15995)

```diff
-           ZH: [8, 3, 8]
+           UH: [8, 3, 8]
```

#### 1233. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L16023` → after: `L16023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR16023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L16023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L16023) · [Before (L16023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L16023)

```diff
-           ZH: [4, 10, 5]
+           UH: [4, 10, 5]
```

#### 1234. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L16027` → after: `L16027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR16027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L16027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L16027) · [Before (L16027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L16027)

```diff
-           ZH: [5, 9, 2]
+           UH: [5, 9, 2]
```

#### 1235. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L16033` → after: `L16033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR16033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L16033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L16033) · [Before (L16033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L16033)

```diff
-           bG: 9,
+           rg: 9,
```

#### 1236. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L16038` → after: `L16038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR16038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L16038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L16038) · [Before (L16038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L16038)

```diff
-           ZH: [6, 10, 2]
+           UH: [6, 10, 2]
```

#### 1237. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L16045` → after: `L16045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR16045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L16045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L16045) · [Before (L16045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L16045)

```diff
-           ZH: [2, 6, 6]
+           UH: [2, 6, 6]
```

#### 1238. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L16052` → after: `L16052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR16052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L16052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L16052) · [Before (L16052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L16052)

```diff
-       return ci(ii, [`${ui}_side`, `${ui}_top`], {
+       return UZ(ZZ, [`${fZ}_side`, `${fZ}_top`], {
```

#### 1239. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L16064` → after: `L16064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR16064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L16064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L16064) · [Before (L16064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L16064)

```diff
-   10103: (ii, ui, Ui) => {
+   10352: (ZZ, fZ, QZ) => {
```

#### 1240. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L16066-L16067` → after: `L16066-L16067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR16066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L16066-L16067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L16066-L16067) · [Before (L16066-L16067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L16066-L16067)

```diff
-       b: () => Wi,
-       f: () => ei,
+       e: () => GZ,
+       i: () => aZ,
```

#### 1241. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L16069-L16073` → after: `L16069-L16073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR16069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L16069-L16073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L16069-L16073) · [Before (L16069-L16073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L16069-L16073)

```diff
-       m: () => Pi,
-       o: () => Si,
-       q: () => mi,
-       s: () => Ii,
-       t: () => Gi
+       l: () => CZ,
+       p: () => IZ,
+       t: () => pZ,
+       v: () => NZ,
+       w: () => rZ
```

#### 1242. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L16091` → after: `L16091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR16091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L16091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L16091) · [Before (L16091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L16091)

```diff
-       return `${ii}|meta|single`
+       return `${ZZ}|meta|single`
```

#### 1243. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L16101` → after: `L16101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR16101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L16101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L16101) · [Before (L16101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L16101)

```diff
-       return `${ii}|meta|conn|${ei.filter(((ii,Ui)=>ui>>Ui&1)).join("_")}`
+       return `${ZZ}|meta|conn|${aZ.filter(((ZZ,QZ)=>fZ>>QZ&1)).join("_")}`
```

#### 1244. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L16124` → after: `L16124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR16124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L16124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L16124) · [Before (L16124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L16124)

```diff
-   10036: (ii, ui, Ui) => {
+   10297: (ZZ, fZ, QZ) => {
```

#### 1245. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L16126-L16129` → after: `L16126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR16126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L16126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L16126) · [Before (L16126-L16129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L16126-L16129)

```diff
-       c: () => Zi,
-       d: () => zi,
-       f: () => li,
-       g: () => mi,
+       e: () => vZ,
```

#### 1246. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L16133` → after: `L16132-L16133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR16132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L16132-L16133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L16132-L16133) · [Before (L16133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L16133)

```diff
-       r: () => Qi
+       r: () => uZ,
+       t: () => qZ
```

#### 1247. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L16135` → after: `L16135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR16135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L16135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L16135) · [Before (L16135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L16135)

```diff
-     var ei = Ui(10038);
+     var aZ = QZ(10305);
```

#### 1248. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L16177` → after: `L16177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR16177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L16177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L16177) · [Before (L16177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L16177)

```diff
-       Qi = (Object.fromEntries(Object.entries(ei.d).map((ii => {
+       qZ = (Object.fromEntries(Object.entries(aZ.e).map((ZZ => {
```

#### 1249. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L16180` → after: `L16180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR16180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L16180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L16180) · [Before (L16180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L16180)

```diff
-       }))), Object.fromEntries(Object.entries(ei.d).map((ii => {
+       }))), Object.fromEntries(Object.entries(aZ.e).map((ZZ => {
```

#### 1250. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L16192` → after: `L16192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR16192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L16192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L16192) · [Before (L16192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L16192)

```diff
-       return "" === ei ? 1 === ui ? ii : `${ii}|meta|rot${ui}` : `${ii}|meta|rot${ui}|${ei}`
+       return "" === aZ ? 1 === fZ ? ZZ : `${ZZ}|meta|rot${fZ}` : `${ZZ}|meta|rot${fZ}|${aZ}`
```

#### 1251. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L16197` → after: `L16197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR16197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L16197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L16197) · [Before (L16197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L16197)

```diff
-       const Ui = null !== (ui = ii.split("|")[2]) && void 0 !== ui ? ui : "";
+       const QZ = null !== (fZ = ZZ.split("|")[2]) && void 0 !== fZ ? fZ : "";
```

#### 1252. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L16204` → after: `L16204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR16204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L16204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L16204) · [Before (L16204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L16204)

```diff
-   10045: (ii, ui, Ui) => {
+   10316: (ZZ, fZ, QZ) => {
```

#### 1253. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L16206` → after: `L16206-L16208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR16206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L16206-L16208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L16206-L16208) · [Before (L16206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L16206)

```diff
-       e: () => Wi,
+       b: () => GZ,
+       d: () => yZ,
+       f: () => rZ,
```

#### 1254. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L16210-L16213` → after: `L16212-L16213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR16212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L16212-L16213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L16212-L16213) · [Before (L16210-L16213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L16210-L16213)

```diff
-       o: () => Ri,
-       s: () => Di,
-       v: () => Zi,
-       w: () => mi
+       m: () => vZ,
+       q: () => pZ
```

#### 1255. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L16215` → after: `L16215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR16215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L16215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L16215) · [Before (L16215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L16215)

```diff
-     var ei = Ui(10006);
+     var aZ = QZ(10271);
```

#### 1256. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L16258-L16259` → after: `L16258-L16259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR16258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L16258-L16259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/101.js#L16258-L16259) · [Before (L16258-L16259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/101.js#L16258-L16259)

```diff
-       const Ui = [vi(ui), ui & Gi ? Ii : ""].filter(Boolean);
-       return Ui.length ? `${ii}|meta|${Ui.join("|")}` : ii
+       const QZ = [gZ(fZ), fZ & rZ ? NZ : ""].filter(Boolean);
+       return QZ.length ? `${ZZ}|meta|${QZ.join("|")}` : ZZ
```
