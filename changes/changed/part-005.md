# Changed — Bundle Modifications Report (Part 005 / 123)

- **Updated at**: `2026-12-28T01:01 JST`
- **Part**: `5 / 123` (**307** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 004](part-004.md) · [Part 006 →](part-006.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/101.js` (bh5xp.f7492d1c → vulf6.a745cd61 · continued)

- **File**: `bundles/bloxd.io/chunks/js/101.js` (1314 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8)

#### 622. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7024-L7035` → after: `L8895-L8906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R8895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L8895-L8906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L8895-L8906) · [Before (L7024-L7035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7024-L7035)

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

#### 623. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7037-L7040` → after: `L8908-L8918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R8908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L8908-L8918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L8908-L8918) · [Before (L7037-L7040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7037-L7040)

```diff
-         "Cherry Trapdoor|meta|rot1|open": {
-           ttb: 2800,
-           harvestType: "wood",
-           solid: !1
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

#### 624. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7042-L7044` → after: `L8920-L8929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R8920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L8920-L8929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L8920-L8929) · [Before (L7042-L7044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7042-L7044)

```diff
-         "Cherry Trapdoor|meta|rot2|closed": {
-           ttb: 2800,
-           harvestType: "wood"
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

#### 625. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7046-L7049` → after: `L8931-L8944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R8931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L8931-L8944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L8931-L8944) · [Before (L7046-L7049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7046-L7049)

```diff
-         "Cherry Trapdoor|meta|rot2|open": {
-           ttb: 2800,
-           harvestType: "wood",
-           solid: !1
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

#### 626. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7051-L7053` → after: `L8946-L8951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R8946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L8946-L8951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L8946-L8951) · [Before (L7051-L7053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7051-L7053)

```diff
-         "Cherry Trapdoor|meta|rot3|closed": {
-           ttb: 2800,
-           harvestType: "wood"
+         itemTexture: "jungle_tall_grass_top",
+         canBePlacedOver: !0
+       },
+       Catnip: {
+         displayName: {
+           translationKey: "item:catnip"
```

#### 627. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7055-L7058` → after: `L8953-L8962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R8953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L8953-L8962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L8953-L8962) · [Before (L7055-L7058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7055-L7058)

```diff
-         "Cherry Trapdoor|meta|rot3|open": {
-           ttb: 2800,
-           harvestType: "wood",
-           solid: !1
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

#### 628. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7060-L7062` → after: `L8964-L8968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R8964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L8964-L8968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L8964-L8968) · [Before (L7060-L7062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7060-L7062)

```diff
-         "Cherry Trapdoor|meta|rot4|closed": {
-           ttb: 2800,
-           harvestType: "wood"
+         canBePlacedOver: !0
+       },
+       "Mango Log": {
+         displayName: {
+           translationKey: "item:mangoLog"
```

#### 629. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7064-L7067` → after: `L8970-L8976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R8970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L8970-L8976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L8970-L8976) · [Before (L7064-L7067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7064-L7067)

```diff
-         "Cherry Trapdoor|meta|rot4|open": {
-           ttb: 2800,
-           harvestType: "wood",
-           solid: !1
+         ttb: 2400,
+         textureInfo: "log_mango",
+         harvestType: "wood"
+       },
+       "Barkless Mango Log": {
+         displayName: {
+           translationKey: "item:barklessMangoLog"
```

#### 630. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7069-L7078` → after: `L8978-L8990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R8978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L8978-L8990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L8978-L8990) · [Before (L7069-L7078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7069-L7078)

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

#### 631. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7080-L7084` → after: `L8992-L8998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R8992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L8992-L8998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L8992-L8998) · [Before (L7080-L7084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7080-L7084)

```diff
-         "Cherry Log|TreeBase|Cherry": {
-           ttb: 2400,
-           textureInfo: "log_cherry",
-           harvestType: "wood",
-           drops: "Cherry Log"
+         ttb: 1800,
+         textureInfo: "planks_mango",
+         harvestType: "wood"
+       },
+       "Mango Leaves": {
+         displayName: {
+           translationKey: "item:mangoLeaves"
```

#### 632. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7086-L7090` → after: `L9000-L9006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9000-L9006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9000-L9006) · [Before (L7086-L7090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7086-L7090)

```diff
-         "Cherry Leaves|TreeCanopy": {
-           ttb: 350,
-           textureInfo: "leaves_cherry",
-           harvestType: "cuttable",
-           drops: "Cherry Leaves"
+         ttb: 350,
+         textureInfo: "leaves_mango",
+         harvestType: "cuttable"
+       },
+       "Mango Door": {
+         displayName: {
+           translationKey: "item:mangoDoor"
```

#### 633. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7092-L7126` → after: `L9008-L9091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9008-L9091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9008-L9091) · [Before (L7092-L7126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7092-L7126)

```diff
-         ...(0, mt.Eb)("Cherry Slab", {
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
-         ...(0, mt.Ab)("Cherry Ladder", {
-           displayName: {
-             translationKey: "item:cherryLadder"
-           },
- ... (19 more removed lines; see GitHub link above)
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

#### 634. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7128-L7135` → after: `L9093-L9136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9093-L9136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9093-L9136) · [Before (L7128-L7135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7128-L7135)

```diff
-         "Bouncy Bomb Block": {
-           displayName: {
-             translationKey: "item:bouncyBombBlock"
-           },
-           ttb: 1,
-           textureInfo: "bouncy_bomb_block",
-           harvestType: "rock",
-           unlitStandaloneMesh: !0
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

#### 635. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7137-L7144` → after: `L9138-L9159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9138-L9159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9138-L9159) · [Before (L7137-L7144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7137-L7144)

```diff
-         "Obby Rocket": {
-           displayName: {
-             translationKey: "item:rocket"
-           },
-           ttb: 1,
-           textureInfo: "rocket_block",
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

#### 636. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7146-L7162` → after: `L9161-L9171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9161-L9171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9161-L9171) · [Before (L7146-L7162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7146-L7162)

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

#### 637. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7164-L7180` → after: `L9173-L9186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9173-L9186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9173-L9186) · [Before (L7164-L7180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7164-L7180)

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

#### 638. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7182-L7198` → after: `L9188-L9195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9188-L9195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9188-L9195) · [Before (L7182-L7198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7182-L7198)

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
+         ttb: 600,
+         textureInfo: ["mango_block_side", "mango_block_top", "mango_block_bottom"],
+         texturePerSide: [0, 0, 1, 2, 0, 0],
+         harvestType: "wood"
+       },
+       "Banana Block": {
+         displayName: {
+           translationKey: "item:bananaBlock"
```

#### 639. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7200-L7216` → after: `L9197-L9204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9197-L9204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9197-L9204) · [Before (L7200-L7216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7200-L7216)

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
+         ttb: 1200,
+         textureInfo: ["banana_block_side", "banana_block_top"],
+         texturePerSide: [0, 0, 1, 1, 0, 0],
+         harvestType: "wood"
+       },
+       "Banana Seeds": {
+         displayName: {
+           translationKey: "item:bananaSeeds"
```

#### 640. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7218-L7234` → after: `L9206-L9226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9206-L9226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9206-L9226) · [Before (L7218-L7234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7218-L7234)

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

#### 641. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7236-L7252` → after: `L9228-L9248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9228-L9248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9228-L9248) · [Before (L7236-L7252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7236-L7252)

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

#### 642. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7254-L7261` → after: `L9250-L9259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9250-L9259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9250-L9259) · [Before (L7254-L7261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7254-L7261)

```diff
-         "Corn Block": {
-           displayName: {
-             translationKey: "item:cornBlock"
-           },
-           ttb: 600,
-           textureInfo: ["corn_block_side", "corn_block_top", "corn_block_bottom"],
-           texturePerSide: [0, 0, 1, 2, 0, 0],
-           harvestType: "wood"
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

#### 643. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7263-L7275` → after: `L9261-L9262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9261-L9262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9261-L9262) · [Before (L7263-L7275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7263-L7275)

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
+         description: {
+           translationKey: "item:ceilingClimbableDescription"
```

#### 644. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7277-L7293` → after: `L9264-L9270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9264-L9270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9264-L9270) · [Before (L7277-L7293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7277-L7293)

```diff
-         ...(0, mt.pb)("Corn Seeds", {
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
+         climbableInside: {
+           upForceScalar: .95
+         }
+       },
+       "Dangling Vine": {
+         displayName: {
+           translationKey: "item:danglingVine"
```

#### 645. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7295-L7301` → after: `L9272-L9281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9272-L9281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9272-L9281) · [Before (L7295-L7301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7295-L7301)

```diff
-         "Corn Seeds|Growing": {
-           ttb: 400,
-           textureInfo: "corn_stage2",
-           model: "SquareSided",
-           solid: !1,
-           harvestType: "cuttable",
-           drops: "Corn Seeds"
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

#### 646. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7303-L7322` → after: `L9283-L9284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9283-L9284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9283-L9284) · [Before (L7303-L7322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7303-L7322)

```diff
-         ...(0, mt.pb)("Corn Plant", {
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
+         description: {
+           translationKey: "item:ceilingClimbableDescription"
```

#### 647. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7324-L7331` → after: `L9286-L9294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9286-L9294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9286-L9294) · [Before (L7324-L7331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7324-L7331)

```diff
-         "Corn Plant|FreshlyGrown": {
-           ttb: 400,
-           textureInfo: "corn_stage5",
-           model: "SquareSided",
-           solid: !1,
-           harvestType: "cuttable",
-           drops: "Corn Seeds",
-           onMinedAura: 10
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

#### 648. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7333-L7357` → after: `L9296-L9307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9296-L9307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9296-L9307) · [Before (L7333-L7357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7333-L7357)

```diff
-         ...(0, mt.Db)("Loot Chest", {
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

#### 649. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7359-L7365` → after: `L9309-L9320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9309-L9320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9309-L9320) · [Before (L7359-L7365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7359-L7365)

```diff
-         "Melting Ice|Breaking": {
-           ttb: 200,
-           textureInfo: "melting_ice",
-           harvestType: "rock",
-           harvestLevel: 0,
-           stoodOnSpeedMultiplier: 1.4,
-           drops: null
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

#### 650. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7367-L7780` → after: `L9322-L9333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9322-L9333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9322-L9333) · [Before (L7367-L7780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7367-L7780)

```diff
-         ...(0, mt.D)((tt => `${tt} Paintball Explosive`), {
-           textureInfo: tt => [`explosive_paint_${(0,Ot.nd)(tt)}_side`, `explosive_paint_${(0,Ot.nd)(tt)}_top`],
-           texturePerSide: [0, 0, 1, 1, 0, 0],
-           harvestType: "cuttable",
-           ttb: 50
-         }),
-         ...(0, mt.D)((tt => `${tt} Quick Paintball Explosive`), {
-           textureInfo: tt => `explosive_paint_quick_${(0,Ot.nd)(tt)}`,
-           harvestType: "cuttable",
-           ttb: 50
-         }),
-         ...(0, mt.D)((tt => `${tt} Seeking Paintball Explosive`), {
-           textureInfo: tt => `explosive_paint_seeking_${(0,Ot.nd)(tt)}`,
-           harvestType: "cuttable",
-           ttb: 50
-         }),
- ... (398 more removed lines; see GitHub link above)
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

#### 651. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7782-L7793` → after: `L9335-L9346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9335-L9346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9335-L9346) · [Before (L7782-L7793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7782-L7793)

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

#### 652. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7795-L7807` → after: `L9348-L9359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9348-L9359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9348-L9359) · [Before (L7795-L7807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7795-L7807)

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
-           Mn: !0,
-           drops: null,
-           harvestType: "rock",
-           jF: [14, 8, 2]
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

#### 653. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7809-L7823` → after: `L9361-L9372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9361-L9372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9361-L9372) · [Before (L7809-L7823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7809-L7823)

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

#### 654. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7825-L7839` → after: `L9374-L9387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9374-L9387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9374-L9387) · [Before (L7825-L7839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7825-L7839)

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

#### 655. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7841-L7848` → after: `L9389-L9392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9389-L9392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9389-L9392) · [Before (L7841-L7848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7841-L7848)

```diff
-         "Chili Pepper Block": {
-           displayName: {
-             translationKey: "item:chiliPepperBlock"
-           },
-           ttb: 600,
-           textureInfo: ["chili_pepper_block_side", "chili_pepper_block_top", "chili_pepper_block_bottom"],
-           texturePerSide: [0, 0, 1, 2, 0, 0],
-           harvestType: "wood"
+         textureInfo: {
+           animTextures: ["black_portal0", "black_portal1", "black_portal2", "black_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 656. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7850-L7866` → after: `L9394-L9401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9394-L9401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9394-L9401) · [Before (L7850-L7866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7850-L7866)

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
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Black")
+       },
+       "Blue Portal": {
+         displayName: {
+           translationKey: "item:bluePortal"
```

#### 657. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7868-L7878` → after: `L9403-L9406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9403-L9406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9403-L9406) · [Before (L7868-L7878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7868-L7878)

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
+         textureInfo: {
+           animTextures: ["blue_portal0", "blue_portal1", "blue_portal2", "blue_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 658. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7880-L7890` → after: `L9408-L9415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9408-L9415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9408-L9415) · [Before (L7880-L7890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7880-L7890)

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
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Blue")
+       },
+       "Brown Portal": {
+         displayName: {
+           translationKey: "item:brownPortal"
```

#### 659. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7892-L7902` → after: `L9417-L9420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9417-L9420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9417-L9420) · [Before (L7892-L7902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7892-L7902)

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
+         textureInfo: {
+           animTextures: ["brown_portal0", "brown_portal1", "brown_portal2", "brown_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 660. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7904-L7914` → after: `L9422-L9429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9422-L9429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9422-L9429) · [Before (L7904-L7914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7904-L7914)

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
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Brown")
+       },
+       "Cyan Portal": {
+         displayName: {
+           translationKey: "item:cyanPortal"
```

#### 661. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7916-L7926` → after: `L9431-L9434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9431-L9434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9431-L9434) · [Before (L7916-L7926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7916-L7926)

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
+         textureInfo: {
+           animTextures: ["cyan_portal0", "cyan_portal1", "cyan_portal2", "cyan_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 662. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7928-L7939` → after: `L9436-L9443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9436-L9443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9436-L9443) · [Before (L7928-L7939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7928-L7939)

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
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Cyan")
+       },
+       "Gray Portal": {
+         displayName: {
+           translationKey: "item:grayPortal"
```

#### 663. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7941-L7958` → after: `L9445-L9448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9445-L9448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9445-L9448) · [Before (L7941-L7958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7941-L7958)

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
+         textureInfo: {
+           animTextures: ["gray_portal0", "gray_portal1", "gray_portal2", "gray_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 664. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7960-L7970` → after: `L9450-L9457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9450-L9457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9450-L9457) · [Before (L7960-L7970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7960-L7970)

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
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Gray")
+       },
+       "Green Portal": {
+         displayName: {
+           translationKey: "item:greenPortal"
```

#### 665. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7972-L7982` → after: `L9459-L9462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9459-L9462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9459-L9462) · [Before (L7972-L7982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7972-L7982)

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
+         textureInfo: {
+           animTextures: ["green_portal0", "green_portal1", "green_portal2", "green_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 666. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7984-L7994` → after: `L9464-L9471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9464-L9471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9464-L9471) · [Before (L7984-L7994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7984-L7994)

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
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Green")
+       },
+       "Grey Portal": {
+         displayName: {
+           translationKey: "item:greyPortal"
```

#### 667. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L7996-L8006` → after: `L9473-L9476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9473-L9476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9473-L9476) · [Before (L7996-L8006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L7996-L8006)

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
+         textureInfo: {
+           animTextures: ["grey_portal0", "grey_portal1", "grey_portal2", "grey_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 668. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8008-L8018` → after: `L9478-L9485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9478-L9485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9478-L9485) · [Before (L8008-L8018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8008-L8018)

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
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Grey")
+       },
+       "Light Blue Portal": {
+         displayName: {
+           translationKey: "item:lightbluePortal"
```

#### 669. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8020-L8030` → after: `L9487-L9490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9487-L9490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9487-L9490) · [Before (L8020-L8030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8020-L8030)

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
+         textureInfo: {
+           animTextures: ["lightblue_portal0", "lightblue_portal1", "lightblue_portal2", "lightblue_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 670. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8032-L8043` → after: `L9492-L9499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9492-L9499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9492-L9499) · [Before (L8032-L8043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8032-L8043)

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
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Light Blue")
+       },
+       "Light Gray Portal": {
+         displayName: {
+           translationKey: "item:lightgrayPortal"
```

#### 671. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8045-L8054` → after: `L9501-L9504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9501-L9504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9501-L9504) · [Before (L8045-L8054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8045-L8054)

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
+         textureInfo: {
+           animTextures: ["lightgray_portal0", "lightgray_portal1", "lightgray_portal2", "lightgray_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 672. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8056-L8063` → after: `L9506-L9513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9506-L9513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9506-L9513) · [Before (L8056-L8063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8056-L8063)

```diff
-         "Toxin Ball Block": {
-           displayName: {
-             translationKey: "item:toxinBallBlock"
-           },
-           ttb: 1,
-           textureInfo: "toxin_ball_block",
-           harvestType: "rock",
-           unlitStandaloneMesh: !0
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Light Gray")
+       },
+       "Lime Portal": {
+         displayName: {
+           translationKey: "item:limePortal"
```

#### 673. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8065-L8186` → after: `L9515-L9518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9515-L9518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9515-L9518) · [Before (L8065-L8186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8065-L8186)

```diff
-         ...(0, mt.D)((tt => `Spawn Block (${tt})`), {
-           displayName: tt => ({
-             translationKey: `item:${(0,Ot.md)(tt)}SpawnBlock`
-           }),
-           ttb: 1500,
-           textureInfo: tt => [`${(0,Ot.nd)(tt)}_spawn_block_top[rot[1`, `${(0,Ot.nd)(tt)}_spawn_block_top[rot[2`, `${(0,Ot.nd)(tt)}_spawn_block_top[rot[3`, `${(0,Ot.nd)(tt)}_spawn_block_top[rot[4`, `${(0,Ot.nd)(tt)}_spawn_block_side`],
-           texturePerSide: [4, 4, 2, 4, 4, 4],
-           harvestType: "rock",
-           rootMetaDesc: tt => `Spawn Block (${tt})|meta|rot1`,
-           description: {
-             translationKey: "item:spawnBlockDescription"
-           }
-         }),
-         ...(0, mt.D)((tt => `Spawn Block (${tt})|meta|rot2`), {
-           ttb: 1500,
-           textureInfo: tt => [`${(0,Ot.nd)(tt)}_spawn_block_top[rot[1`, `${(0,Ot.nd)(tt)}_spawn_block_top[rot[2`, `${(0,Ot.nd)(tt)}_spawn_block_top[rot[3`, `${(0,Ot.nd)(tt)}_spawn_block_top[rot[4`, `${(0,Ot.nd)(tt)}_spawn_block_side`],
- ... (106 more removed lines; see GitHub link above)
+         textureInfo: {
+           animTextures: ["lime_portal0", "lime_portal1", "lime_portal2", "lime_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 674. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8188-L8198` → after: `L9520-L9527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9520-L9527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9520-L9527) · [Before (L8188-L8198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8188-L8198)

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
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Lime")
+       },
+       "Magenta Portal": {
+         displayName: {
+           translationKey: "item:magentaPortal"
```

#### 675. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8200-L8210` → after: `L9529-L9532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9529-L9532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9529-L9532) · [Before (L8200-L8210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8200-L8210)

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
+         textureInfo: {
+           animTextures: ["magenta_portal0", "magenta_portal1", "magenta_portal2", "magenta_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 676. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8212-L8222` → after: `L9534-L9541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9534-L9541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9534-L9541) · [Before (L8212-L8222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8212-L8222)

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
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Magenta")
+       },
+       "Orange Portal": {
+         displayName: {
+           translationKey: "item:orangePortal"
```

#### 677. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8224-L8234` → after: `L9543-L9546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9543-L9546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9543-L9546) · [Before (L8224-L8234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8224-L8234)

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
+         textureInfo: {
+           animTextures: ["orange_portal0", "orange_portal1", "orange_portal2", "orange_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 678. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8236-L8245` → after: `L9548-L9555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9548-L9555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9548-L9555) · [Before (L8236-L8245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8236-L8245)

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
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Orange")
+       },
+       "Pink Portal": {
+         displayName: {
+           translationKey: "item:pinkPortal"
```

#### 679. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8247-L8257` → after: `L9557-L9560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9557-L9560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9557-L9560) · [Before (L8247-L8257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8247-L8257)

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
+         textureInfo: {
+           animTextures: ["pink_portal0", "pink_portal1", "pink_portal2", "pink_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 680. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8259-L8268` → after: `L9562-L9569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9562-L9569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9562-L9569) · [Before (L8259-L8268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8259-L8268)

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
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Pink")
+       },
+       "Purple Portal": {
+         displayName: {
+           translationKey: "item:purplePortal"
```

#### 681. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8270-L8279` → after: `L9571-L9574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9571-L9574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9571-L9574) · [Before (L8270-L8279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8270-L8279)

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
+         textureInfo: {
+           animTextures: ["purple_portal0", "purple_portal1", "purple_portal2", "purple_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 682. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8281-L8290` → after: `L9576-L9583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9576-L9583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9576-L9583) · [Before (L8281-L8290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8281-L8290)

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
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Purple")
+       },
+       "Red Portal": {
+         displayName: {
+           translationKey: "item:redPortal"
```

#### 683. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8292-L8299` → after: `L9585-L9588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9585-L9588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9585-L9588) · [Before (L8292-L8299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8292-L8299)

```diff
-         "Bone Block": {
-           displayName: {
-             translationKey: "item:boneBlock"
-           },
-           ttb: 960,
-           textureInfo: ["bone_block_side", "bone_block_top"],
-           texturePerSide: [0, 0, 1, 1, 0, 0],
-           harvestType: "rock"
+         textureInfo: {
+           animTextures: ["red_portal0", "red_portal1", "red_portal2", "red_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 684. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8301-L8326` → after: `L9590-L9597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9590-L9597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9590-L9597) · [Before (L8301-L8326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8301-L8326)

```diff
-         ...(0, mt.ib)("Pig"),
-         ...(0, mt.ib)("Cow"),
-         ...(0, mt.ib)("Sheep"),
-         ...(0, mt.ib)("Cave Golem"),
-         ...(0, mt.ib)("Draugr Zombie"),
-         ...(0, mt.ib)("Draugr Skeleton"),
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
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Red")
+       },
+       "White Portal": {
+         displayName: {
+           translationKey: "item:whitePortal"
```

#### 685. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8328-L8337` → after: `L9599-L9602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9599-L9602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9599-L9602) · [Before (L8328-L8337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8328-L8337)

```diff
-         ...(0, mt.ib)("Frost Golem"),
-         ...(0, mt.ib)("Frost Zombie"),
-         ...(0, mt.ib)("Frost Skeleton"),
-         "Snowy Messy Stone": {
-           displayName: {
-             translationKey: "item:snowyMessyStone"
-           },
-           ttb: 1800,
-           textureInfo: "snowy_messy_stone",
-           harvestType: "rock"
+         textureInfo: {
+           animTextures: ["white_portal0", "white_portal1", "white_portal2", "white_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 686. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8339-L8362` → after: `L9604-L9611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9604-L9611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9604-L9611) · [Before (L8339-L8362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8339-L8362)

```diff
-         ...(0, mt.Eb)("Snowy Stone Slab", {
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
-         ...(0, mt.ib)("Draugr Knight"),
-         "Packed Snow": {
-           displayName: {
-             translationKey: "item:packedSnow"
- ... (8 more removed lines; see GitHub link above)
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("White")
+       },
+       "Yellow Portal": {
+         displayName: {
+           translationKey: "item:yellowPortal"
```

#### 687. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8364-L8370` → after: `L9613-L9616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9613-L9616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9613-L9616) · [Before (L8364-L8370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8364-L8370)

```diff
-         "Carved Messy Stone": {
-           displayName: {
-             translationKey: "item:carvedMessyStone"
-           },
-           ttb: 1800,
-           textureInfo: "carved_messy_stone",
-           harvestType: "rock"
+         textureInfo: {
+           animTextures: ["yellow_portal0", "yellow_portal1", "yellow_portal2", "yellow_portal3"],
+           animationInterval: 500,
+           interpolateFrames: !1
```

#### 688. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8372-L8386` → after: `L9618-L9625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9618-L9625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9618-L9625) · [Before (L8372-L8386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8372-L8386)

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
+         drops: null,
+         harvestType: "rock",
+         solid: !0,
+         UH: (0, MZ.Jb)("Yellow")
+       },
+       "Leather Block": {
+         displayName: {
+           translationKey: "item:leatherBlock"
```

#### 689. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8388-L8394` → after: `L9627-L9639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9627-L9639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9627-L9639) · [Before (L8388-L8394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8388-L8394)

```diff
-         "Spectral Log": {
-           displayName: {
-             translationKey: "item:spectralLog"
-           },
-           ttb: 2400,
-           textureInfo: "log_spectral",
-           harvestType: "wood"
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

#### 690. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8396-L8402` → after: `L9641-L9650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9641-L9650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9641-L9650) · [Before (L8396-L8402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8396-L8402)

```diff
-         "Barkless Spectral Log": {
-           displayName: {
-             translationKey: "item:barklessSpectralLog"
-           },
-           ttb: 2e3,
-           textureInfo: "stripped_spectral_log",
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

#### 691. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8404-L8408` → after: `L9652-L9664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9652-L9664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9652-L9664) · [Before (L8404-L8408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8404-L8408)

```diff
-         "Barkless Spectral Log|TreeBase|Spectral": {
-           ttb: 2e3,
-           textureInfo: "stripped_spectral_log",
-           harvestType: "wood",
-           drops: "Barkless Spectral Log"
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

#### 692. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8410-L8416` → after: `L9666-L9676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9666-L9676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9666-L9676) · [Before (L8410-L8416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8410-L8416)

```diff
-         "Spectral Wood Planks": {
-           displayName: {
-             translationKey: "item:spectralWoodPlanks"
-           },
-           ttb: 1800,
-           textureInfo: "planks_spectral",
-           harvestType: "wood"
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

#### 693. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8418-L8424` → after: `L9678-L9688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9678-L9688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9678-L9688) · [Before (L8418-L8424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8418-L8424)

```diff
-         "Spectral Leaves": {
-           displayName: {
-             translationKey: "item:spectralLeaves"
-           },
-           ttb: 350,
-           textureInfo: "leaves_spectral",
-           harvestType: "cuttable"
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

#### 694. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8426-L8436` → after: `L9690-L9703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9690-L9703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9690-L9703) · [Before (L8426-L8436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8426-L8436)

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

#### 695. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8438-L8440` → after: `L9705-L9717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9705-L9717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9705-L9717) · [Before (L8438-L8440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8438-L8440)

```diff
-         "Spectral Door|meta|rot1|open": {
-           ttb: 3600,
-           harvestType: "wood"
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

#### 696. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8442-L8444` → after: `L9719-L9726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9719-L9726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9719-L9726) · [Before (L8442-L8444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8442-L8444)

```diff
-         "Spectral Door|meta|rot2|closed": {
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

#### 697. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8446-L8448` → after: `L9728-L9732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9728-L9732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9728-L9732) · [Before (L8446-L8448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8446-L8448)

```diff
-         "Spectral Door|meta|rot2|open": {
-           ttb: 3600,
-           harvestType: "wood"
+         onMinedAura: 5
+       },
+       "Potato Plant": {
+         displayName: {
+           translationKey: "item:potatoSeeds"
```

#### 698. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8450-L8452` → after: `L9734-L9747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9734-L9747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9734-L9747) · [Before (L8450-L8452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8450-L8452)

```diff
-         "Spectral Door|meta|rot3|closed": {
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

#### 699. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8454-L8456` → after: `L9749-L9761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9749-L9761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9749-L9761) · [Before (L8454-L8456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8454-L8456)

```diff
-         "Spectral Door|meta|rot3|open": {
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

#### 700. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8458-L8460` → after: `L9763-L9776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9763-L9776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9763-L9776) · [Before (L8458-L8460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8458-L8460)

```diff
-         "Spectral Door|meta|rot4|closed": {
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

#### 701. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8462-L8464` → after: `L9778-L9787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9778-L9787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9778-L9787) · [Before (L8462-L8464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8462-L8464)

```diff
-         "Spectral Door|meta|rot4|open": {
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

#### 702. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8466-L8474` → after: `L9789-L9796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9789-L9796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9789-L9796) · [Before (L8466-L8474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8466-L8474)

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
+         ttb: 400,
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         drops: null
+       }, ["strawberry_bush_stage1", "strawberry_bush_stage2"], {
+         1: {
+           itemTexture: "strawberry_bush_stage1"
```

#### 703. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8476-L8479` → after: `L9798-L9805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9798-L9805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9798-L9805) · [Before (L8476-L8479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8476-L8479)

```diff
-         "_Spectral Door Top|meta|rot1|open": {
-           ttb: 3600,
-           harvestType: "wood",
-           drops: "Spectral Door"
+         2: {
+           itemTexture: "strawberry_bush_stage2",
+           onMinedAura: 5
+         }
+       }),
+       "Sugar Cane Plant": {
+         displayName: {
+           translationKey: "item:sugarCane"
```

#### 704. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8481-L8484` → after: `L9807-L9816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9807-L9816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9807-L9816) · [Before (L8481-L8484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8481-L8484)

```diff
-         "_Spectral Door Top|meta|rot2|closed": {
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

#### 705. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8486-L8489` → after: `L9818-L9830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9818-L9830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9818-L9830) · [Before (L8486-L8489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8486-L8489)

```diff
-         "_Spectral Door Top|meta|rot2|open": {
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

#### 706. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8491-L8494` → after: `L9832-L9842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9832-L9842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9832-L9842) · [Before (L8491-L8494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8491-L8494)

```diff
-         "_Spectral Door Top|meta|rot3|closed": {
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

#### 707. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8496-L8499` → after: `L9844-L9854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9844-L9854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9844-L9854) · [Before (L8496-L8499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8496-L8499)

```diff
-         "_Spectral Door Top|meta|rot3|open": {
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

#### 708. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8501-L8504` → after: `L9856-L9865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9856-L9865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9856-L9865) · [Before (L8501-L8504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8501-L8504)

```diff
-         "_Spectral Door Top|meta|rot4|closed": {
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

#### 709. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8506-L8509` → after: `L9867-L9879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9867-L9879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9867-L9879) · [Before (L8506-L8509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8506-L8509)

```diff
-         "_Spectral Door Top|meta|rot4|open": {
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

#### 710. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8511-L8522` → after: `L9881-L9891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9881-L9891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9881-L9891) · [Before (L8511-L8522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8511-L8522)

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

#### 711. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8524-L8527` → after: `L9893-L9902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9893-L9902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9893-L9902) · [Before (L8524-L8527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8524-L8527)

```diff
-         "Spectral Trapdoor|meta|rot1|open": {
-           ttb: 2800,
-           harvestType: "wood",
-           solid: !1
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

#### 712. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8529-L8531` → after: `L9904-L9916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9904-L9916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9904-L9916) · [Before (L8529-L8531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8529-L8531)

```diff
-         "Spectral Trapdoor|meta|rot2|closed": {
-           ttb: 2800,
-           harvestType: "wood"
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

#### 713. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8533-L8536` → after: `L9918-L9928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9918-L9928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9918-L9928) · [Before (L8533-L8536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8533-L8536)

```diff
-         "Spectral Trapdoor|meta|rot2|open": {
-           ttb: 2800,
-           harvestType: "wood",
-           solid: !1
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

#### 714. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8538-L8540` → after: `L9930-L9939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9930-L9939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9930-L9939) · [Before (L8538-L8540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8538-L8540)

```diff
-         "Spectral Trapdoor|meta|rot3|closed": {
-           ttb: 2800,
-           harvestType: "wood"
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

#### 715. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8542-L8545` → after: `L9941-L9953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9941-L9953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9941-L9953) · [Before (L8542-L8545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8542-L8545)

```diff
-         "Spectral Trapdoor|meta|rot3|open": {
-           ttb: 2800,
-           harvestType: "wood",
-           solid: !1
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

#### 716. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8547-L8549` → after: `L9955-L9965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9955-L9965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9955-L9965) · [Before (L8547-L8549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8547-L8549)

```diff
-         "Spectral Trapdoor|meta|rot4|closed": {
-           ttb: 2800,
-           harvestType: "wood"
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

#### 717. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8551-L8554` → after: `L9967-L9976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9967-L9976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9967-L9976) · [Before (L8551-L8554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8551-L8554)

```diff
-         "Spectral Trapdoor|meta|rot4|open": {
-           ttb: 2800,
-           harvestType: "wood",
-           solid: !1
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

#### 718. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8556-L8565` → after: `L9978-L9990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9978-L9990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9978-L9990) · [Before (L8556-L8565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8556-L8565)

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

#### 719. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8567-L8571` → after: `L9992-L10002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R9992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L9992-L10002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L9992-L10002) · [Before (L8567-L8571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8567-L8571)

```diff
-         "Spectral Log|TreeBase|Spectral": {
-           ttb: 2400,
-           textureInfo: "log_spectral",
-           harvestType: "wood",
-           drops: "Spectral Log"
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

#### 720. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8573-L8577` → after: `L10004-L10013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R10004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L10004-L10013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L10004-L10013) · [Before (L8573-L8577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8573-L8577)

```diff
-         "Spectral Leaves|TreeCanopy": {
-           ttb: 350,
-           textureInfo: "leaves_spectral",
-           harvestType: "cuttable",
-           drops: "Spectral Leaves"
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

#### 721. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8579-L9143` → after: `L10015-L10022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R10015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L10015-L10022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L10015-L10022) · [Before (L8579-L9143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L8579-L9143)

```diff
-         ...(0, mt.Eb)("Spectral Slab", {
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
-         ...(0, mt.Ab)("Spectral Ladder", {
-           displayName: {
-             translationKey: "item:spectralLadder"
-           },
- ... (549 more removed lines; see GitHub link above)
+         ttb: 400,
+         model: "CentreCross",
+         solid: !1,
+         harvestType: "cuttable",
+         drops: null
+       }, ["blueberry_bush_stage1", "blueberry_bush_stage2"], {
+         1: {
+           itemTexture: "blueberry_bush_stage1"
```

#### 722. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L9145-L9149` → after: `L10024-L10031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R10024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L10024-L10031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L10024-L10031) · [Before (L9145-L9149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L9145-L9149)

```diff
-         "Mango Log|TreeBase|Mango": {
-           ttb: 2400,
-           textureInfo: "log_mango",
-           harvestType: "wood",
-           drops: "Mango Log"
+         2: {
+           itemTexture: "blueberry_bush_stage2",
+           onMinedAura: 5
+         }
+       }),
+       "Red Cabbage Plant": {
+         displayName: {
+           translationKey: "item:redCabbage"
```

#### 723. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L9151-L9155` → after: `L10033-L10042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R10033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L10033-L10042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L10033-L10042) · [Before (L9151-L9155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L9151-L9155)

```diff
-         "Mango Leaves|TreeCanopy": {
-           ttb: 350,
-           textureInfo: "leaves_mango",
-           harvestType: "cuttable",
-           drops: "Mango Leaves"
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

#### 724. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L9157-L10651` → after: `L10044-L10056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R10044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L10044-L10056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L10044-L10056) · [Before (L9157-L10651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L9157-L10651)

```diff
-         ...(0, mt.Eb)("Mango Slab", {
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
-         ...(0, mt.Ab)("Mango Ladder", {
-           displayName: {
-             translationKey: "item:mangoLadder"
-           },
- ... (1479 more removed lines; see GitHub link above)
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

#### 725. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L10653-L10659` → after: `L10058-L10068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R10058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L10058-L10068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L10058-L10068) · [Before (L10653-L10659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L10653-L10659)

```diff
-         "Ultra Lucky Block": {
-           displayName: {
-             translationKey: "item:ultraLuckyBlock"
-           },
-           ttb: 1200,
-           textureInfo: "light_blue_lucky_block",
-           harvestType: "rock"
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

#### 726. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L10661-L10755` → after: `L10070-L10425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R10070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L10070-L10425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L10070-L10425) · [Before (L10661-L10755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L10661-L10755)

```diff
-         ...(0, mt.Ab)("Gold Trophy", {
-           displayName: {
-             translationKey: "item:goldTrophy"
-           },
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "rotatable",
-           itemTexture: "gold_trophy",
-           rootMetaDesc: "Gold Trophy|meta|rot1",
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           },
-           blockModel: "Gold Trophy"
-         }),
-         ...(0, mt.Gb)("Magenta"),
- ... (79 more removed lines; see GitHub link above)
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
+         },
+         ttb: 400,
+ ... (340 more added lines; see GitHub link above)
```

#### 727. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L10757-L10768` → after: `L10427-L10435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R10427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L10427-L10435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L10427-L10435) · [Before (L10757-L10768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L10757-L10768)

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

#### 728. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L10770-L10781` → after: `L10437-L10446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R10437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L10437-L10446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L10437-L10446) · [Before (L10770-L10781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L10770-L10781)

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

#### 729. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L10783-L10794` → after: `L10448-L10456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R10448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L10448-L10456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L10448-L10456) · [Before (L10783-L10794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L10783-L10794)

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

#### 730. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L10796-L10807` → after: `L10458-L10467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R10458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L10458-L10467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L10458-L10467) · [Before (L10796-L10807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L10796-L10807)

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

#### 731. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L10809-L10820` → after: `L10469-L10477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R10469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L10469-L10477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L10469-L10477) · [Before (L10809-L10820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L10809-L10820)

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

#### 732. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L10822-L10833` → after: `L10479-L10488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R10479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L10479-L10488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L10479-L10488) · [Before (L10822-L10833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L10822-L10833)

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

#### 733. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L10835-L10846` → after: `L10490-L10498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R10490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L10490-L10498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L10490-L10498) · [Before (L10835-L10846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L10835-L10846)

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

#### 734. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L10848-L10859` → after: `L10500-L10509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R10500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L10500-L10509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L10500-L10509) · [Before (L10848-L10859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L10848-L10859)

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

#### 735. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L10861-L10872` → after: `L10511-L10519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R10511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L10511-L10519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L10511-L10519) · [Before (L10861-L10872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L10861-L10872)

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

#### 736. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L10874-L10885` → after: `L10521-L10530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R10521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L10521-L10530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L10521-L10530) · [Before (L10874-L10885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L10874-L10885)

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

#### 737. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L10887-L10898` → after: `L10532-L10540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R10532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L10532-L10540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L10532-L10540) · [Before (L10887-L10898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L10887-L10898)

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

#### 738. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L10900-L10907` → after: `L10542-L10551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R10542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L10542-L10551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L10542-L10551) · [Before (L10900-L10907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L10900-L10907)

```diff
-         "Weapon Lucky Block": {
-           displayName: {
-             translationKey: "item:weaponLuckyBlock"
-           },
-           ttb: 1200,
-           textureInfo: ["red_lucky_block", "weapon_lucky_block"],
-           texturePerSide: [1, 1, 0, 0, 0, 0],
-           harvestType: "rock"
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

#### 739. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L10909-L10920` → after: `L10553-L10561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R10553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L10553-L10561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L10553-L10561) · [Before (L10909-L10920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L10909-L10920)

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

#### 740. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L10922-L10933` → after: `L10563-L10572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R10563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L10563-L10572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L10563-L10572) · [Before (L10922-L10933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L10922-L10933)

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

#### 741. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L10935-L10946` → after: `L10574-L10582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R10574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L10574-L10582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L10574-L10582) · [Before (L10935-L10946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L10935-L10946)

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

#### 742. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L10948-L10959` → after: `L10584-L10598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R10584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L10584-L10598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L10584-L10598) · [Before (L10948-L10959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L10948-L10959)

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
```

#### 743. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L10961-L10972` → after: `L10600-L10672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R10600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L10600-L10672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L10600-L10672) · [Before (L10961-L10972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L10961-L10972)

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
+         ttb: 600,
+         textureInfo: "fertilised_soil",
+         harvestType: "granule",
+         drops: "Tilled Soil"
+       },
+       ...(0, MZ.wb)("Sheep"),
+       ...(0, MZ.wb)("Cow"),
+       ...(0, MZ.wb)("Pig"),
+       ...(0, MZ.wb)("Horse"),
+       ...(0, MZ.wb)("Wolf"),
+       ...(0, MZ.wb)("Deer"),
+       ...(0, MZ.wb)("Wildcat"),
+       "Hollow Crate": {
+         displayName: {
+           translationKey: "item:hollowCrate"
+         },
+ ... (57 more added lines; see GitHub link above)
```

#### 744. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L10974-L10985` → after: `L10674-L10704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R10674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L10674-L10704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L10674-L10704) · [Before (L10974-L10985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L10974-L10985)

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

#### 745. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L10987-L10998` → after: `L10706-L10714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R10706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L10706-L10714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L10706-L10714) · [Before (L10987-L10998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L10987-L10998)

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

#### 746. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11000-L11021` → after: `L10716-L10725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R10716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L10716-L10725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L10716-L10725) · [Before (L11000-L11021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11000-L11021)

```diff
-         ...(0, mt.Ab)("Wood Trophy", {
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

#### 747. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11023-L11044` → after: `L10727-L10735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R10727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L10727-L10735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L10727-L10735) · [Before (L11023-L11044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11023-L11044)

```diff
-         ...(0, mt.Ab)("Stone Trophy", {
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

#### 748. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11046-L11067` → after: `L10737-L10902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R10737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L10737-L10902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L10737-L10902) · [Before (L11046-L11067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11046-L11067)

```diff
-         ...(0, mt.Ab)("Iron Trophy", {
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

#### 749. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11069-L11090` → after: `L10904-L11002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R10904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L10904-L11002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L10904-L11002) · [Before (L11069-L11090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11069-L11090)

```diff
-         ...(0, mt.Ab)("Diamond Trophy", {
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

#### 750. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11092-L11114` → after: `L11004-L11011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11004-L11011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11004-L11011) · [Before (L11092-L11114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11092-L11114)

```diff
-         ...(0, mt.Ab)("Moonstone Trophy", {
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
-           jF: [5, 6, 8]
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

#### 751. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11116-L11126` → after: `L11013-L11025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11013-L11025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11013-L11025) · [Before (L11116-L11126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11116-L11126)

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

#### 752. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11128-L11138` → after: `L11027-L11034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11027-L11034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11027-L11034) · [Before (L11128-L11138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11128-L11138)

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

#### 753. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11140-L11150` → after: `L11036-L11048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11036-L11048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11036-L11048) · [Before (L11140-L11150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11140-L11150)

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

#### 754. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11152-L11162` → after: `L11050-L11057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11050-L11057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11050-L11057) · [Before (L11152-L11162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11152-L11162)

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

#### 755. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11164-L11174` → after: `L11059-L11071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11059-L11071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11059-L11071) · [Before (L11164-L11174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11164-L11174)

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

#### 756. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11176-L11186` → after: `L11073-L11080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11073-L11080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11073-L11080) · [Before (L11176-L11186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11176-L11186)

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

#### 757. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11188-L11198` → after: `L11082-L11094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11082-L11094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11082-L11094) · [Before (L11188-L11198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11188-L11198)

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

#### 758. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11200-L11210` → after: `L11096-L11103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11096-L11103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11096-L11103) · [Before (L11200-L11210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11200-L11210)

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

#### 759. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11212-L11221` → after: `L11105-L11312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11105-L11312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11105-L11312) · [Before (L11212-L11221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11212-L11221)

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

#### 760. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11224-L11233` → after: `L11315-L11331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11315-L11331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11315-L11331) · [Before (L11224-L11233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11224-L11233)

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

#### 761. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11236-L11245` → after: `L11334-L11350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11334-L11350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11334-L11350) · [Before (L11236-L11245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11236-L11245)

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

#### 762. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11248-L11257` → after: `L11353-L11369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11353-L11369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11353-L11369) · [Before (L11248-L11257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11248-L11257)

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

#### 763. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11260-L11269` → after: `L11372-L11388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11372-L11388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11372-L11388) · [Before (L11260-L11269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11260-L11269)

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

#### 764. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11272-L11281` → after: `L11391-L11407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11391-L11407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11391-L11407) · [Before (L11272-L11281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11272-L11281)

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

#### 765. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11284-L11293` → after: `L11410-L11426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11410-L11426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11410-L11426) · [Before (L11284-L11293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11284-L11293)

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

#### 766. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11296-L11305` → after: `L11429-L11445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11429-L11445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11429-L11445) · [Before (L11296-L11305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11296-L11305)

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

#### 767. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11308-L11476` → after: `L11448-L11464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11448-L11464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11448-L11464) · [Before (L11308-L11476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11308-L11476)

```diff
-         ...(0, mt.Ab)("White Directional Arrow", {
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

#### 768. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11478-L11495` → after: `L11466-L11483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11466-L11483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11466-L11483) · [Before (L11478-L11495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11478-L11495)

```diff
-         }),
-         ...(0, mt.Ab)("Cyan Directional Arrow", {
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

#### 769. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11497-L11514` → after: `L11485-L11502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11485-L11502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11485-L11502) · [Before (L11497-L11514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11497-L11514)

```diff
-         }),
-         ...(0, mt.Ab)("Purple Directional Arrow", {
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

#### 770. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11516-L11533` → after: `L11504-L11521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11504-L11521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11504-L11521) · [Before (L11516-L11533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11516-L11533)

```diff
-         }),
-         ...(0, mt.Ab)("Blue Directional Arrow", {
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

#### 771. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11535-L11552` → after: `L11523-L11540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11523-L11540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11523-L11540) · [Before (L11535-L11552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11535-L11552)

```diff
-         }),
-         ...(0, mt.Ab)("Brown Directional Arrow", {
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

#### 772. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11554-L11571` → after: `L11542-L11559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11542-L11559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11542-L11559) · [Before (L11554-L11571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11554-L11571)

```diff
-         }),
-         ...(0, mt.Ab)("Green Directional Arrow", {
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

#### 773. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11573-L11590` → after: `L11561-L11578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11561-L11578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11561-L11578) · [Before (L11573-L11590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11573-L11590)

```diff
-         }),
-         ...(0, mt.Ab)("Red Directional Arrow", {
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

#### 774. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11592-L11609` → after: `L11580-L11597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11580-L11597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11580-L11597) · [Before (L11592-L11609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11592-L11609)

```diff
-         }),
-         ...(0, mt.Ab)("Black Directional Arrow", {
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

#### 775. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11625-L11647` → after: `L11600-L11739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11600-L11739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11600-L11739) · [Before (L11625-L11647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11625-L11647)

```diff
-         ...(0, mt.Ab)("Vending Machine", {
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
-         ...(0, mt.Ab)("_Vending Machine Top", {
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

#### 776. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11649-L11660` → after: `L11741-L11753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11741-L11753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11741-L11753) · [Before (L11649-L11660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11649-L11660)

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

#### 777. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11662-L11673` → after: `L11755-L11765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11755-L11765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11755-L11765) · [Before (L11662-L11673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11662-L11673)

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

#### 778. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11675-L11686` → after: `L11767-L11778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11767-L11778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11767-L11778) · [Before (L11675-L11686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11675-L11686)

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

#### 779. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11688-L11699` → after: `L11780-L11798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11780-L11798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11780-L11798) · [Before (L11688-L11699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11688-L11699)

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

#### 780. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11701-L11708` → after: `L11800-L11840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11800-L11840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11800-L11840) · [Before (L11701-L11708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11701-L11708)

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

#### 781. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11710-L11784` → after: `L11842-L11846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11842-L11846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11842-L11846) · [Before (L11710-L11784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11710-L11784)

```diff
-         ...(0, mt.kb)("Torch", {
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

#### 782. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11786-L11789` → after: `L11848-L11858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11848-L11858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11848-L11858) · [Before (L11786-L11789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11786-L11789)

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

#### 783. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11791-L11794` → after: `L11860-L11865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11860-L11865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11860-L11865) · [Before (L11791-L11794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11791-L11794)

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

#### 784. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11796-L11803` → after: `L11867-L11882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11867-L11882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11867-L11882) · [Before (L11796-L11803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11796-L11803)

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

#### 785. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11805-L11812` → after: `L11884-L11889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11884-L11889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11884-L11889) · [Before (L11805-L11812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11805-L11812)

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

#### 786. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11814-L11820` → after: `L11891-L11900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11891-L11900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11891-L11900) · [Before (L11814-L11820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11814-L11820)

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

#### 787. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11822-L11828` → after: `L11902-L11912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11902-L11912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11902-L11912) · [Before (L11822-L11828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11822-L11828)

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

#### 788. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11830-L11842` → after: `L11914-L11924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11914-L11924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11914-L11924) · [Before (L11830-L11842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11830-L11842)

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

#### 789. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11844-L11851` → after: `L11926-L11936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11926-L11936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11926-L11936) · [Before (L11844-L11851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11844-L11851)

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

#### 790. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11853-L11920` → after: `L11938-L11979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11938-L11979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11938-L11979) · [Before (L11853-L11920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11853-L11920)

```diff
-         ...(0, mt.kb)("Glowing Mushroom", {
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

#### 791. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11922-L11932` → after: `L11981-L11982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11981-L11982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11981-L11982) · [Before (L11922-L11932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11922-L11932)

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

#### 792. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11934-L11944` → after: `L11984-L11994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11984-L11994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11984-L11994) · [Before (L11934-L11944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11934-L11944)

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

#### 793. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11946-L11956` → after: `L11996-L11997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11996-L11997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11996-L11997) · [Before (L11946-L11956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11946-L11956)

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

#### 794. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11958-L11989` → after: `L11999-L12012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R11999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L11999-L12012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L11999-L12012) · [Before (L11958-L11989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11958-L11989)

```diff
-         ...(0, mt.ob)("Pipe", "pipe", {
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

#### 795. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L11991-L12026` → after: `L12014-L12015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12014-L12015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12014-L12015) · [Before (L11991-L12026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L11991-L12026)

```diff
-         ...(0, mt.wb)(),
-         ...(0, mt.ob)("Extractor Pipe", "extractor_pipe", {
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

#### 796. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12028-L12097` → after: `L12017-L12031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12017-L12031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12017-L12031) · [Before (L12028-L12097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12028-L12097)

```diff
-         ...(0, mt.Ib)(),
-         ...(0, mt.ob)("Wire", "wire", {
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

#### 797. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12099-L12120` → after: `L12033-L12034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12033-L12034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12033-L12034) · [Before (L12099-L12120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12099-L12120)

```diff
-         ...(0, mt.ib)("Stalker"),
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
-             "Golem Pickaxe": jt.q
- ... (6 more removed lines; see GitHub link above)
+         description: {
+           translationKey: "item:wireDescription"
```

#### 798. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12122-L12131` → after: `L12036-L12049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12036-L12049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12036-L12049) · [Before (L12122-L12131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12122-L12131)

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

#### 799. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12133-L12146` → after: `L12051-L12052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12051-L12052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12051-L12052) · [Before (L12133-L12146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12133-L12146)

```diff
-         ...(0, mt.$)(),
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

#### 800. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12148-L12160` → after: `L12054-L12068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12054-L12068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12054-L12068) · [Before (L12148-L12160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12148-L12160)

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

#### 801. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12162-L12172` → after: `L12070-L12071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12070-L12071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12070-L12071) · [Before (L12162-L12172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12162-L12172)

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

#### 802. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12174-L12177` → after: `L12073-L12087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12073-L12087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12073-L12087) · [Before (L12174-L12177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12174-L12177)

```diff
-         ...(0, mt.ib)("Crone"),
-         ...(0, mt.ib)("Slime"),
-         "Slime Trail|meta|rot1|Decaying": {
-           ...Tt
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

#### 803. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12179-L12180` → after: `L12089-L12090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12089-L12090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12089-L12090) · [Before (L12179-L12180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12179-L12180)

```diff
-         "Slime Trail|meta|rot2|Decaying": {
-           ...Tt
+         description: {
+           translationKey: "item:autoHarvesterDescription"
```

#### 804. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12182-L12183` → after: `L12092-L12102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12092-L12102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12092-L12102) · [Before (L12182-L12183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12182-L12183)

```diff
-         "Slime Trail|meta|rot3|Decaying": {
-           ...Tt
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

#### 805. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12185-L12186` → after: `L12104-L12111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12104-L12111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12104-L12111) · [Before (L12185-L12186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12185-L12186)

```diff
-         "Slime Trail|meta|rot4|Decaying": {
-           ...Tt
+         ttb: 5e3,
+         textureInfo: "lunite_ore",
+         harvestType: "rock",
+         harvestLevel: 3,
+         drops: "Lunite",
+         specialToolDrop: {
+           tool: "Moonstone Pickaxe",
+           drops: "Lunite Ore"
```

#### 806. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12188-L12203` → after: `L12113-L12114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12113-L12114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12113-L12114) · [Before (L12188-L12203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12188-L12203)

```diff
-         ...(0, mt.ib)("Iron Guardian"),
-         ...(0, mt.ib)("Gold Guardian"),
-         ...(0, mt.ib)("Diamond Guardian"),
-         ...(0, mt.ib)("Moonstone Guardian"),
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

#### 807. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12205-L12215` → after: `L12116-L12117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12116-L12117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12116-L12117) · [Before (L12205-L12215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12205-L12215)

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

#### 808. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12217-L12232` → after: `L12119-L12124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12119-L12124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12119-L12124) · [Before (L12217-L12232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12217-L12232)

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

#### 809. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12234-L12237` → after: `L12126-L12153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12126-L12153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12126-L12153) · [Before (L12234-L12237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12234-L12237)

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

#### 810. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12239-L12308` → after: `L12155-L12164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12155-L12164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12155-L12164) · [Before (L12239-L12308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12239-L12308)

```diff
-         ...(0, mt.Eb)("Dry Grass Slab", {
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
-         ...(0, mt.kb)("Lantern", {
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

#### 811. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12310-L12314` → after: `L12166-L12194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12166-L12194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12166-L12194) · [Before (L12310-L12314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12310-L12314)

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

#### 812. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12316-L12321` → after: `L12196-L12207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12196-L12207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12196-L12207) · [Before (L12316-L12321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12316-L12321)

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

#### 813. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12323-L12328` → after: `L12209-L12219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12209-L12219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12209-L12219) · [Before (L12323-L12328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12323-L12328)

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

#### 814. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12330-L12335` → after: `L12221-L12230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12221-L12230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12221-L12230) · [Before (L12330-L12335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12330-L12335)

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

#### 815. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12337-L12342` → after: `L12232-L12241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12232-L12241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12232-L12241) · [Before (L12337-L12342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12337-L12342)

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

#### 816. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12344-L12349` → after: `L12243-L12253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12243-L12253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12243-L12253) · [Before (L12344-L12349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12344-L12349)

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

#### 817. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12351-L12356` → after: `L12255-L12259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12255-L12259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12255-L12259) · [Before (L12351-L12356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12351-L12356)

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

#### 818. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12358-L12363` → after: `L12261-L12266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12261-L12266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12261-L12266) · [Before (L12358-L12363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12358-L12363)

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

#### 819. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12365-L12370` → after: `L12268-L12282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12268-L12282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12268-L12282) · [Before (L12365-L12370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12365-L12370)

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

#### 820. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12372-L12377` → after: `L12284-L12298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12284-L12298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12284-L12298) · [Before (L12372-L12377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12372-L12377)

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

#### 821. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12379-L12384` → after: `L12300-L12446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12300-L12446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12300-L12446) · [Before (L12379-L12384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12379-L12384)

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

#### 822. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12386-L12391` → after: `L12448-L12459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12448-L12459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12448-L12459) · [Before (L12386-L12391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12386-L12391)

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

#### 823. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12393-L12398` → after: `L12461-L12464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12461-L12464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12461-L12464) · [Before (L12393-L12398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12393-L12398)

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

#### 824. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12400-L12405` → after: `L12466-L12473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12466-L12473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12466-L12473) · [Before (L12400-L12405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12400-L12405)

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

#### 825. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12407-L12412` → after: `L12475-L12476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12475-L12476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12475-L12476) · [Before (L12407-L12412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12407-L12412)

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

#### 826. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12414-L12419` → after: `L12478-L12484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12478-L12484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12478-L12484) · [Before (L12414-L12419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12414-L12419)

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

#### 827. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12421-L12426` → after: `L12486-L12537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12486-L12537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12486-L12537) · [Before (L12421-L12426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12421-L12426)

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

#### 828. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12428-L12433` → after: `L12539-L12546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12539-L12546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12539-L12546) · [Before (L12428-L12433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12428-L12433)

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

#### 829. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12435-L12441` → after: `L12548-L12549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12548-L12549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12548-L12549) · [Before (L12435-L12441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12435-L12441)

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

#### 830. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12443-L12455` → after: `L12551-L12556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12551-L12556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12551-L12556) · [Before (L12443-L12455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12443-L12455)

```diff
-         ...(0, mt.t)(qt),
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

#### 831. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12457-L12469` → after: `L12558-L12576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12558-L12576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12558-L12576) · [Before (L12457-L12469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12457-L12469)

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
-           Mn: !0,
-           drops: null,
-           harvestType: "rock",
-           jF: [6, 14, 4]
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

#### 832. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12471-L12480` → after: `L12578-L12586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12578-L12586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12578-L12586) · [Before (L12471-L12480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12471-L12480)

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

#### 833. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12482-L12492` → after: `L12588-L12589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12588-L12589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12588-L12589) · [Before (L12482-L12492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12482-L12492)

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

#### 834. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12494-L12502` → after: `L12591-L12596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12591-L12596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12591-L12596) · [Before (L12494-L12502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12494-L12502)

```diff
-         ...(0, mt.Jb)(qt),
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

#### 835. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12504-L12511` → after: `L12598-L12606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12598-L12606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12598-L12606) · [Before (L12504-L12511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12504-L12511)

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

#### 836. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12513-L12520` → after: `L12608-L12609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12608-L12609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12608-L12609) · [Before (L12513-L12520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12513-L12520)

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

#### 837. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12522-L12529` → after: `L12611-L12616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12611-L12616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12611-L12616) · [Before (L12522-L12529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12522-L12529)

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

#### 838. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12531-L12552` → after: `L12618-L12626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12618-L12626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12618-L12626) · [Before (L12531-L12552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12531-L12552)

```diff
-         ...(0, mt.lb)(),
-         ...(0, mt.ib)("Tiki Terror"),
-         ...(0, mt.Pb)(st),
-         ...(0, mt.P)(),
-         "Pure Coal Ore": {
-           displayName: {
-             translationKey: "item:pureCoalOre"
-           },
-           ttb: 27e3,
-           textureInfo: "pure_coal_ore",
-           harvestType: "rock",
-           drops: "Coal",
-           IY: 9,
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

#### 839. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12554-L12572` → after: `L12628-L12629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12628-L12629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12628-L12629) · [Before (L12554-L12572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12554-L12572)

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
-           IY: 9,
-           specialToolDrop: {
-             tool: "Moonstone Pickaxe",
-             drops: "Pure Iron Ore"
-           },
-           specialToolBonusDrops: {
-             "Golem Pickaxe": jt.q
- ... (3 more removed lines; see GitHub link above)
+         specialToolBonusDrops: {
+           "Golem Pickaxe": WZ.j
```

#### 840. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12574-L12592` → after: `L12631-L12642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12631-L12642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12631-L12642) · [Before (L12574-L12592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12574-L12592)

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
-           IY: 9,
-           specialToolDrop: {
-             tool: "Moonstone Pickaxe",
-             drops: "Pure Gold Ore"
-           },
-           specialToolBonusDrops: {
-             "Golem Pickaxe": jt.q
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

#### 841. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12594-L12612` → after: `L12644-L12649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12644-L12649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12644-L12649) · [Before (L12594-L12612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12594-L12612)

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
-           IY: 9,
-           specialToolDrop: {
-             tool: "Moonstone Pickaxe",
-             drops: "Pure Diamond Ore"
-           },
-           specialToolBonusDrops: {
-             "Golem Pickaxe": jt.q
- ... (3 more removed lines; see GitHub link above)
+         ttb: 1500,
+         textureInfo: "crystal_block",
+         harvestType: "rock",
+         soundType: {
+           break: "glass",
+           place: "stone"
```

#### 842. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12614-L12651` → after: `L12651-L12655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12651-L12655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12651-L12655) · [Before (L12614-L12651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12614-L12651)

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
-           IY: 9,
-           specialToolDrop: {
-             tool: "Moonstone Pickaxe",
-             drops: "Pure Moonstone Ore"
-           },
-           specialToolBonusDrops: {
-             "Golem Pickaxe": jt.q
- ... (22 more removed lines; see GitHub link above)
+         UH: [9, 15, 5]
+       },
+       "Rope Block": {
+         displayName: {
+           translationKey: "item:ropeBlock"
```

#### 843. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12653-L12663` → after: `L12657-L12667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12657-L12667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12657-L12667) · [Before (L12653-L12663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12653-L12663)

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

#### 844. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12665-L12675` → after: `L12669-L12680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12669-L12680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12669-L12680) · [Before (L12665-L12675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12665-L12675)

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

#### 845. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12677-L12684` → after: `L12682-L12688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12682-L12688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12682-L12688) · [Before (L12677-L12684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12677-L12684)

```diff
-         ...(0, Nt.l)(),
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

#### 846. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12686-L12692` → after: `L12690-L12696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12690-L12696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12690-L12696) · [Before (L12686-L12692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12686-L12692)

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

#### 847. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12694-L12700` → after: `L12698-L12704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12698-L12704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12698-L12704) · [Before (L12694-L12700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12694-L12700)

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

#### 848. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12702-L12709` → after: `L12706-L12713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12706-L12713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12706-L12713) · [Before (L12702-L12709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12702-L12709)

```diff
-         "Molten Darkstone Bricks": {
-           displayName: {
-             translationKey: "item:moltenDarkstoneBricks"
-           },
-           ttb: 1800,
-           textureInfo: "darkstone_bricks_lava",
-           harvestType: "rock",
-           jF: [9, 3, 1]
+         ttb: 1800,
+         textureInfo: "darkstone_bricks_lava",
+         harvestType: "rock",
+         UH: [9, 3, 1]
+       },
+       "Engraved Darkstone": {
+         displayName: {
+           translationKey: "item:engravedDarkstone"
```

#### 849. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12711-L12717` → after: `L12715-L12721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12715-L12721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12715-L12721) · [Before (L12711-L12717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12711-L12717)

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

#### 850. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12719-L12725` → after: `L12723-L12740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12723-L12740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12723-L12740) · [Before (L12719-L12725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12719-L12725)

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

#### 851. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12727-L12736` → after: `L12742-L12812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12742-L12812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12742-L12812) · [Before (L12727-L12736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12727-L12736)

```diff
-         ...(0, mt.V)(yt.n, zt),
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

#### 852. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12738-L12748` → after: `L12814-L12815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12814-L12815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12814-L12815) · [Before (L12738-L12748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12738-L12748)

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

#### 853. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12750-L12758` → after: `L12817-L12830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12817-L12830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12817-L12830) · [Before (L12750-L12758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12750-L12758)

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

#### 854. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12760-L12768` → after: `L12832-L12833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12832-L12833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12832-L12833) · [Before (L12760-L12768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12760-L12768)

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

#### 855. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12770-L12778` → after: `L12835-L12843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12835-L12843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12835-L12843) · [Before (L12770-L12778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12770-L12778)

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

#### 856. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12780-L12788` → after: `L12845-L12846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12845-L12846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12845-L12846) · [Before (L12780-L12788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12780-L12788)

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

#### 857. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12790-L12798` → after: `L12848-L12857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12848-L12857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12848-L12857) · [Before (L12790-L12798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12790-L12798)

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

#### 858. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12800-L12808` → after: `L12859-L12860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12859-L12860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12859-L12860) · [Before (L12800-L12808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12800-L12808)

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

#### 859. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12810-L12839` → after: `L12862-L12871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12862-L12871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12862-L12871) · [Before (L12810-L12839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12810-L12839)

```diff
-         ...(0, mt.Db)("Trading Terminal", {
-           displayName: {
-             translationKey: "item:tradingTerminal"
-           },
-           description: {
-             translationKey: "item:tradingTerminalDescription"
-           },
-           ttb: 3e3,
-           textureInfo: [{
-             animTextures: [0, 1, 2, 3, 4, 5, 6, 7].map((tt => `trading_terminal_front${tt}`)),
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

#### 860. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12841-L12853` → after: `L12873-L12874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12873-L12874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12873-L12874) · [Before (L12841-L12853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12841-L12853)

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

#### 861. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12855` → after: `L12876-L12889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12876-L12889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12876-L12889) · [Before (L12855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12855)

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

#### 862. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12857-L12860` → after: `L12891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12891) · [Before (L12857-L12860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12857-L12860)

```diff
-             translationKey: "item:carrotHelper"
-           },
-           description: {
-             translationKey: "item:carrotHelperDescription"
+             translationKey: `item:${(0,AZ.td)(QZ)}`
```

#### 863. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12862-L12864` → after: `L12893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12893) · [Before (L12862-L12864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12862-L12864)

```diff
-           ttb: 1500,
-           textureInfo: ["crate", "carrot_block_top"],
-           texturePerSide: [0, 0, 1, 0, 0, 0],
+           ttb: 960,
```

#### 864. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12866-L12871` → after: `L12895-L12917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12895-L12917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12895-L12917) · [Before (L12866-L12871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12866-L12871)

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

#### 865. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12873-L12874` → after: `L12919-L12928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12919-L12928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12919-L12928) · [Before (L12873-L12874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12873-L12874)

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

#### 866. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12876-L12878` → after: `L12930-L12931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12930-L12931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12930-L12931) · [Before (L12876-L12878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12876-L12878)

```diff
-           ttb: 1500,
-           textureInfo: ["crate", "melon_top"],
-           texturePerSide: [0, 0, 1, 0, 0, 0],
+           textureInfo: `${(0,AZ.xd)(fZ)}_top`,
+           ttb: 600,
```

#### 867. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12880-L12955` → after: `L12933-L12955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12933-L12955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12933-L12955) · [Before (L12880-L12955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12880-L12955)

```diff
-           harvestLevel: 0,
-           altActionable: !0
-         },
-         ... function() {
-           const tt = {};
-           for (const {
-               wood: rt,
-               block: Bt
-             }
-             of Ct) tt[Bt] = {
-             displayName: {
-               translationKey: `item:${(0,Ot.md)(Bt)}`
-             },
-             ttb: 960,
-             harvestType: "wood",
-             ..."Maple" === rt ? {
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

#### 868. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12961` → after: `L12961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12961) · [Before (L12961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12961)

```diff
-             jF: [...Xt.f]
+             UH: [...nZ.f]
```

#### 869. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12968-L12970` → after: `L12967-L12968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12967-L12968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12967-L12968) · [Before (L12968-L12970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12968-L12970)

```diff
-       ...(0, Kt.s)(lt, ot),
-       ...(0, Zt.m)(),
-       ...(0, Zt.e)(),
+       ...(0, hZ.B)(FZ),
+       ...(0, hZ.v)(OZ, FZ),
```

#### 870. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12973` → after: `L12973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12973) · [Before (L12973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12973)

```diff
-       ...(0, Kt.v)(lt, ot)
+       ...(0, hZ.z)(OZ, FZ)
```

#### 871. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12982-L12983` → after: `L12982-L12983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12982-L12983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12982-L12983) · [Before (L12982-L12983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12982-L12983)

```diff
-       rr = [(0, ht.m)((() => Object.keys(et)), (tt => {
-         if (vt > 65535) throw new Error(`block ID was ${vt}, which is over 65535 - there is a limit of 65535 block types!`);
+       Zf = [(0, bZ.k)((() => Object.keys(TZ)), (ZZ => {
+         if (mZ > 65535) throw new Error(`block ID was ${mZ}, which is over 65535 - there is a limit of 65535 block types!`);
```

#### 872. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12985-L12986` → after: `L12985-L12986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12985-L12986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12985-L12986) · [Before (L12985-L12986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12985-L12986)

```diff
-         if (rt.id = vt, et[vt] = rt, rt.name = tt, rt.stackable = !0, (0, Pt.g)(et, rt), "door" === et[rt.meta.rootName].model) rt.AJ = (0, mt.S)(rt.meta.rot, rt.meta.open, (0, Ft.g)(rt.meta.metaStr));
-         else if ("trapdoor" === et[rt.meta.rootName].model) rt.AJ = (0, mt.Lb)(rt.meta.rot, rt.meta.open);
+         if (fZ.id = mZ, TZ[mZ] = fZ, fZ.name = ZZ, fZ.stackable = !0, (0, SZ.g)(TZ, fZ), "door" === TZ[fZ.meta.rootName].model) fZ.pY = (0, MZ.cb)(fZ.meta.rot, fZ.meta.open, (0, dZ.k)(fZ.meta.metaStr));
+         else if ("trapdoor" === TZ[fZ.meta.rootName].model) fZ.pY = (0, MZ.gc)(fZ.meta.rot, fZ.meta.open);
```

#### 873. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12988-L12989` → after: `L12988-L12989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12988-L12989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12988-L12989) · [Before (L12988-L12989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12988-L12989)

```diff
-           const tt = (0, Qt.d)(rt, et[rt.meta.rootName]);
-           tt && (rt.AJ = tt)
+           const ZZ = (0, JZ.i)(fZ, TZ[fZ.meta.rootName]);
+           ZZ && (fZ.pY = ZZ)
```

#### 874. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L12998` → after: `L12998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L12998) · [Before (L12998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L12998)

```diff
-             animationInterval: null !== (Bt = rt.textureInfo.animationInterval) && void 0 !== Bt ? Bt : 200
+             animationInterval: null !== (QZ = fZ.textureInfo.animationInterval) && void 0 !== QZ ? QZ : 200
```

#### 875. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13009` → after: `L13009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13009) · [Before (L13009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13009)

```diff
-               animationInterval: null !== (kt = Bt.animationInterval) && void 0 !== kt ? kt : 200
+               animationInterval: null !== (aZ = QZ.animationInterval) && void 0 !== aZ ? aZ : 200
```

#### 876. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13015` → after: `L13015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13015) · [Before (L13015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13015)

```diff
-       })), (0, ht.m)((() => Gt), (tt => {
+       })), (0, bZ.k)((() => xZ), (ZZ => {
```

#### 877. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13022` → after: `L13022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13022) · [Before (L13022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13022)

```diff
-         if (Math.log(St) / Math.log(2) % 1 !== 0) throw new Error(`${rt} has ${St} animation states, which is not a power of 2`);
+         if (Math.log(sZ) / Math.log(2) % 1 !== 0) throw new Error(`${fZ} has ${sZ} animation states, which is not a power of 2`);
```

#### 878. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13024` → after: `L13024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13024) · [Before (L13024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13024)

```diff
-       })), (0, ht.m)((() => Gt), (tt => {
+       })), (0, bZ.k)((() => xZ), (ZZ => {
```

#### 879. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13038` → after: `L13038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13038) · [Before (L13038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13038)

```diff
-             kt = null !== (St = Et[tt]) && void 0 !== St ? St : It++;
+             aZ = null !== (sZ = jZ[ZZ]) && void 0 !== sZ ? sZ : lZ++;
```

#### 880. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13041` → after: `L13041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13041) · [Before (L13041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13041)

```diff
-       })), (0, ht.m)((() => Rt), (tt => {
+       })), (0, bZ.k)((() => wZ), (ZZ => {
```

#### 881. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13057` → after: `L13057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13057) · [Before (L13057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13057)

```diff
-               St = "string" === typeof kt ? kt : kt.animTextures[0];
+               sZ = "string" === typeof aZ ? aZ : aZ.animTextures[0];
```

#### 882. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13065-L13067` → after: `L13065-L13067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13065-L13067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13065-L13067) · [Before (L13065-L13067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13065-L13067)

```diff
-       Sr = [(0, ht.m)((() => Object.values(et)), (tt => {
-         for (const rt of Array.isArray(tt.textureInfo) ? tt.textureInfo : [tt.textureInfo]) "object" === typeof rt && null !== rt && "animTextures" in rt && (0, wt.c)(rt)
-       })), ...rr, (0, ht.m)((() => Object.keys(et)), (tt => {
+       af = [(0, bZ.k)((() => Object.values(TZ)), (ZZ => {
+         for (const fZ of Array.isArray(ZZ.textureInfo) ? ZZ.textureInfo : [ZZ.textureInfo]) "object" === typeof fZ && null !== fZ && "animTextures" in fZ && (0, cZ.e)(fZ)
+       })), ...Zf, (0, bZ.k)((() => Object.keys(TZ)), (ZZ => {
```

#### 883. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13070-L13071` → after: `L13070-L13071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13070-L13071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13070-L13071) · [Before (L13070-L13071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13070-L13071)

```diff
-         Br[tt] = null !== (rt = Br[Bt.id]) && void 0 !== rt ? rt : new jt.c(Bt)
-       })), (0, ht.m)((() => Object.keys(Br)), (tt => {
+         ff[ZZ] = null !== (fZ = ff[QZ.id]) && void 0 !== fZ ? fZ : new WZ.c(QZ)
+       })), (0, bZ.k)((() => Object.keys(ff)), (ZZ => {
```

#### 884. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13075` → after: `L13075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13075) · [Before (L13075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13075)

```diff
-           const kt = null !== (Bt = kr[rt[0]]) && void 0 !== Bt ? Bt : [];
+           const aZ = null !== (QZ = Qf[fZ[0]]) && void 0 !== QZ ? QZ : [];
```

#### 885. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13079` → after: `L13079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13079) · [Before (L13079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13079)

```diff
-         Gx: () => 1,
+         KC: () => 1,
```

#### 886. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13082` → after: `L13082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13082) · [Before (L13082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13082)

```diff
-             if (Br.Unloaded.id !== nr) throw new Error(`Unloaded's id is ${Br.Unloaded.id}, not UNLOADED_ID (${nr}): "Unloaded" must stay the first block in blockInitInfo`);
+             if (ff.Unloaded.id !== If) throw new Error(`Unloaded's id is ${ff.Unloaded.id}, not UNLOADED_ID (${If}): "Unloaded" must stay the first block in blockInitInfo`);
```

#### 887. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13084` → after: `L13084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13084) · [Before (L13084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13084)

```diff
-             if (tt !== Object.keys(Ur).at(-1)) throw new Error(`You have added new blocks. Please add the following to knownMetadataIds:\n"${tt}": ${rt.id},\nRemember that new blocks must come after existing blocks, at the end of blocksAfterDoubleDoors.`);
+             if (ZZ !== Object.keys(Cf).at(-1)) throw new Error(`You have added new blocks. Please add the following to knownMetadataIds:\n"${ZZ}": ${fZ.id},\nRemember that new blocks must come after existing blocks, at the end of blocksAfterDoubleDoors.`);
```

#### 888. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13087` → after: `L13087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13087) · [Before (L13087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13087)

```diff
-               if (Br[rt].id !== Bt) throw new Error(`${rt} id is not ${Bt}. This means you added a block _before_ other blocks. Blocks can only be added at the end of blocksAfterDoubleDoors`)
+               if (ff[fZ].id !== QZ) throw new Error(`${fZ} id is not ${QZ}. This means you added a block _before_ other blocks. Blocks can only be added at the end of blocksAfterDoubleDoors`)
```

#### 889. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13089-L13091` → after: `L13089-L13091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13089-L13091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13089-L13091) · [Before (L13089-L13091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13089-L13091)

```diff
-             for (const kt of ct.k) {
-               const tt = (0, Ot.Nb)(kt);
-               if (!Br[tt]) throw new Error(`Missing Mob Spawner Block for mob type ${kt}: please add '...getMobSpawnerBlock("${kt}"),' to the end of blockInitInfo.ts`)
+             for (const aZ of LZ.o) {
+               const ZZ = (0, AZ.Wb)(aZ);
+               if (!ff[ZZ]) throw new Error(`Missing Mob Spawner Block for mob type ${aZ}: please add '...getMobSpawnerBlock("${aZ}"),' to the end of blockInitInfo.ts`)
```

#### 890. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13093` → after: `L13093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13093) · [Before (L13093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13093)

```diff
-             for (const kt of bt.l) {
+             for (const aZ of eZ.d) {
```

#### 891. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13095-L13097` → after: `L13095-L13097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13095-L13097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13095-L13097) · [Before (L13095-L13097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13095-L13097)

```diff
-               if (null === (Bt = bt.h[kt]) || void 0 === Bt || !Bt.supportsFriendship) continue;
-               const tt = (0, Ot.Jb)(kt);
-               if (!Br[tt]) throw new Error(`Missing Mob Painting Block for mob type ${kt}: please add '...getMobPaintingBlock("${kt}"),' to the end of blockInitInfo`)
+               if (null === (QZ = eZ.c[aZ]) || void 0 === QZ || !QZ.supportsFriendship) continue;
+               const ZZ = (0, AZ.Qb)(aZ);
+               if (!ff[ZZ]) throw new Error(`Missing Mob Painting Block for mob type ${aZ}: please add '...getMobPaintingBlock("${aZ}"),' to the end of blockInitInfo`)
```

#### 892. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13102-L13103` → after: `L13102-L13103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13102-L13103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13102-L13103) · [Before (L13102-L13103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13102-L13103)

```diff
-       Nr = new ht.d(Sr, (() => {
-         Yr = Br, Dr = kr, gr = Et, Lr = tr
+       sf = new bZ.c(af, (() => {
+         yf = ff, rf = Qf, Gf = jZ, pf = BZ, TZ = null, RZ = null, xZ.length = 0, wZ.length = 0
```

#### 893. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13105-L13108` → after: `L13105-L13108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13105-L13108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13105-L13108) · [Before (L13105-L13108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13105-L13108)

```diff
-     let gr = (0, ht.i)(Et, Nr),
-       Lr = (0, ht.i)(tr, Nr),
-       Yr = (0, ht.i)(Br, Nr),
-       Dr = (0, ht.i)(kr, Nr);
+     let Gf = (0, bZ.h)(jZ, sf),
+       pf = (0, bZ.h)(BZ, sf),
+       yf = (0, bZ.h)(ff, sf),
+       rf = (0, bZ.h)(Qf, sf);
```

#### 894. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13111-L13112` → after: `L13111-L13112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13111-L13112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13111-L13112) · [Before (L13111-L13112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13111-L13112)

```diff
-         if (tt === pt.c) return 0;
-         const Bt = (0, St.c)(Yr, tt);
+         if (ZZ === EZ.d) return 0;
+         const QZ = (0, sZ.e)(yf, ZZ);
```

#### 895. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13114` → after: `L13114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13114) · [Before (L13114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13114)

```diff
-         const kt = (0, St.c)(Yr, tt.split("|")[0]);
+         const aZ = (0, sZ.e)(yf, ZZ.split("|")[0]);
```

#### 896. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13116` → after: `L13116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13116) · [Before (L13116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13116)

```diff
-         if (!rt) throw new Error(`Invalid block name. You sent ${tt}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
+         if (!fZ) throw new Error(`Invalid block name. You sent ${ZZ}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
```

#### 897. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13119` → after: `L13119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13119) · [Before (L13119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13119)

```diff
-       xr = tt => 0 === tt ? pt.c : Yr[tt].name;
+       gf = ZZ => 0 === ZZ ? EZ.d : yf[ZZ].name;
```

#### 898. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13379` → after: `L13379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13379) · [Before (L13379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13379)

```diff
-     (0, ht.j)() ? (0, ht.h)(Nr) : Nr.finish()
+     (0, bZ.j)() ? (0, bZ.e)(sf) : sf.finish()
```

#### 899. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13381` → after: `L13381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13381) · [Before (L13381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13381)

```diff
-   10108: (tt, rt, Bt) => {
+   10375: (ZZ, fZ, QZ) => {
```

#### 900. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13383` → after: `L13383-L13384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13383-L13384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13383-L13384) · [Before (L13383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13383)

```diff
-       d: () => gt,
+       c: () => pZ,
+       e: () => gZ,
```

#### 901. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13387` → after: `L13387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13387) · [Before (L13387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13387)

```diff
-       m: () => Lt
+       k: () => yZ
```

#### 902. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13423` → after: `L13423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13423) · [Before (L13423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13423)

```diff
-               this.itemCount = tt.Gx()
+               this.itemCount = ZZ.KC()
```

#### 903. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13440` → after: `L13440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13440) · [Before (L13440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13440)

```diff
-           performance.mark(`${this.markName}:${tt}`)
+           performance.mark(`${this.markName}:${ZZ}`)
```

#### 904. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13448` → after: `L13448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13448) · [Before (L13448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13448)

```diff
-         Gx: () => (Bt = tt(), Bt.length),
+         KC: () => (QZ = ZZ(), QZ.length),
```

#### 905. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13479` → after: `L13479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13479) · [Before (L13479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13479)

```diff
-         Dt = null !== (rt = Yt.nativeRequestIdleCallback) && void 0 !== rt ? rt : Yt.requestIdleCallback,
+         NZ = null !== (fZ = rZ.nativeRequestIdleCallback) && void 0 !== fZ ? fZ : rZ.requestIdleCallback,
```

#### 906. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13481-L13482` → after: `L13481-L13482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13481-L13482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13481-L13482) · [Before (L13481-L13482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13481-L13482)

```diff
-           const kt = void 0 === rt || rt.didTimeout ? Bt : Math.min(rt.timeRemaining(), St),
-             Nt = void 0 === Lt || Lt.done ? tt : Lt;
+           const aZ = void 0 === fZ || fZ.didTimeout ? QZ : Math.min(fZ.timeRemaining(), sZ),
+             GZ = void 0 === yZ || yZ.done ? ZZ : yZ;
```

#### 907. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13497` → after: `L13497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13497) · [Before (L13497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13497)

```diff
-   10017: (tt, rt, Bt) => {
+   10285: (ZZ, fZ, QZ) => {
```

#### 908. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13499-L13500` → after: `L13499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13499) · [Before (L13499-L13500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13499-L13500)

```diff
-       $: () => Br,
-       A: () => it,
+       $b: () => bZ,
```

#### 909. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13503` → after: `L13502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13502) · [Before (L13503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13503)

```diff
-       D: () => fr,
+       Bb: () => FZ,
```

#### 910. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13508` → after: `L13506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13506) · [Before (L13508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13508)

```diff
-       Ib: () => Et,
+       I: () => EZ,
```

#### 911. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13513-L13514` → after: `L13510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13510) · [Before (L13513-L13514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13513-L13514)

```diff
-       Mb: () => Ft,
-       P: () => et,
+       N: () => sf,
```

#### 912. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13516-L13517` → after: `L13512-L13513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13512-L13513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13512-L13513) · [Before (L13516-L13517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13516-L13517)

```diff
-       S: () => Xt,
-       Sb: () => nr,
+       R: () => qf,
+       Tb: () => YZ,
```

#### 913. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13519-L13523` → after: `L13515-L13521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13515-L13521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13515-L13521) · [Before (L13519-L13523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13519-L13523)

```diff
-       Vb: () => Ur,
-       X: () => Jt,
-       Yb: () => jt,
-       _: () => Xr,
-       b: () => Sr,
+       Xb: () => RZ,
+       Y: () => zZ,
+       ab: () => qZ,
+       ac: () => vf,
+       bb: () => TZ,
+       bc: () => jZ,
+       c: () => af,
```

#### 914. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13527-L13528` → after: `L13526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13526) · [Before (L13527-L13528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13527-L13528)

```diff
-       h: () => Lr,
-       hb: () => Gt,
+       gc: () => cZ,
```

#### 915. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13530-L13531` → after: `L13528-L13529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13528-L13529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13528-L13529) · [Before (L13530-L13531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13530-L13531)

```diff
-       k: () => xr,
-       kb: () => Kr,
+       ic: () => dZ,
+       j: () => pf,
```

#### 916. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13533-L13535` → after: `L13531-L13533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13531-L13533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13531-L13533) · [Before (L13533-L13535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13533-L13535)

```diff
-       lb: () => ot,
-       o: () => dr,
-       ob: () => qt,
+       lb: () => of,
+       lc: () => XZ,
+       p: () => rf,
```

#### 917. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13537-L13538` → after: `L13535-L13536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13535-L13536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13535-L13536) · [Before (L13537-L13538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13537-L13538)

```diff
-       q: () => Pt,
-       sb: () => Qr,
+       pc: () => If,
+       sc: () => Cf,
```

#### 918. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13540` → after: `L13538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13538) · [Before (L13540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13540)

```diff
-       v: () => rr,
+       tb: () => vZ,
```

#### 919. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13543` → after: `L13541-L13543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13541-L13543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13541-L13543) · [Before (L13543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13543)

```diff
-       x: () => pt
+       wc: () => WZ,
+       x: () => SZ,
+       yb: () => lZ
```

#### 920. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13545-L13554` → after: `L13545-L13554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13545-L13554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13545-L13554) · [Before (L13545-L13554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13545-L13554)

```diff
-     var kt = Bt(9999),
-       St = Bt(10019),
-       Nt = Bt(10023),
-       gt = Bt(10039),
-       Lt = Bt(10047),
-       Yt = Bt(10049),
-       Dt = Bt(6363),
-       dt = Bt(155),
-       xt = Bt(10033),
-       nt = Bt(463);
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

#### 921. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13564` → after: `L13564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13564) · [Before (L13564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13564)

```diff
-           [`${tt}_stage${Lt+1}`]: Object.assign({
+           [`${ZZ}_stage${yZ+1}`]: Object.assign({
```

#### 922. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13568` → after: `L13568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13568) · [Before (L13568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13568)

```diff
-           }, null !== (gt = null === kt || void 0 === kt ? void 0 : kt[Lt + 1]) && void 0 !== gt ? gt : {})
+           }, null !== (pZ = null === aZ || void 0 === aZ ? void 0 : aZ[yZ + 1]) && void 0 !== pZ ? pZ : {})
```

#### 923. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13599` → after: `L13599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13599) · [Before (L13599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13599)

```diff
-         [`${tt}|meta|rot2|empty`]: {
+         [`${ZZ}|meta|rot2|empty`]: {
```

#### 924. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13602` → after: `L13602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13602) · [Before (L13602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13602)

```diff
-         [`${tt}|meta|rot3|empty`]: {
+         [`${ZZ}|meta|rot3|empty`]: {
```

#### 925. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13605` → after: `L13605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13605) · [Before (L13605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13605)

```diff
-         [`${tt}|meta|rot4|empty`]: {
+         [`${ZZ}|meta|rot4|empty`]: {
```

#### 926. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13608` → after: `L13608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13608) · [Before (L13608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13608)

```diff
-         [`${tt}|meta|rot1|full`]: Object.assign({
+         [`${ZZ}|meta|rot1|full`]: Object.assign({
```

#### 927. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13613` → after: `L13613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13613) · [Before (L13613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13613)

```diff
-         [`${tt}|meta|rot2|full`]: Object.assign({
+         [`${ZZ}|meta|rot2|full`]: Object.assign({
```

#### 928. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13618` → after: `L13618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R13618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L13618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/101.js#L13618) · [Before (L13618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/101.js#L13618)

```diff
-         [`${tt}|meta|rot3|full`]: Object.assign({
+         [`${ZZ}|meta|rot3|full`]: Object.assign({
```
