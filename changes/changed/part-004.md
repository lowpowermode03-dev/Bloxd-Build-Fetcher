# Changed — Bundle Modifications Report (Part 004 / 097)

- **Updated at**: `2026-12-30T02:01 JST`
- **Part**: `4 / 97` (**418** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 003](part-003.md) · [Part 005 →](part-005.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/101.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/chunks/js/101.js` (1559 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8)

#### 20. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L319-L328` → after: `L718-L723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L718-L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L718-L723) · [Before (L319-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L319-L328)

```diff
-         ...UZ("Furnace", "furnace")
-       }
-     }
-     const VZ = (0, aZ.b)([
-         [
-           [0, 0, 0],
-           [8, 1, 8]
-         ]
-       ]),
-       DZ = [(0, MZ.wc)("Maple Stairs", {
+         stackable: !1,
+         harvests: "rock",
+         multiplier: 2,
+         level: 1
+       },
+       "Stone Pickaxe": {
```

#### 21. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L330` → after: `L725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L725) · [Before (L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L330)

```diff
-           translationKey: "item:mapleStairs"
+           translationKey: "item:stonePickaxe"
```

#### 22. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L332-L337` → after: `L727-L733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L727-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L727-L733) · [Before (L332-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L332-L337)

```diff
-         ttb: 1800,
-         textureInfo: "planks_maple",
-         harvestType: "wood"
-       }), (0, MZ.wc)("Pine Stairs", {
-         displayName: {
-           translationKey: "item:pineStairs"
+         type: "Tool",
+         textureInfo: "stone_pickaxe",
+         weight: 1,
+         heldItemScale: 1,
+         damage: 22,
+         description: {
+           translationKey: "item:pickaxeDescription"
```

#### 23. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L339-L342` → after: `L735-L740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L735-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L735-L740) · [Before (L339-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L339-L342)

```diff
-         ttb: 1800,
-         textureInfo: "planks_pine",
-         harvestType: "wood"
-       }), (0, MZ.wc)("Plum Stairs", {
+         stackable: !1,
+         harvests: "rock",
+         multiplier: 3.5,
+         level: 2
+       },
+       "Iron Pickaxe": {
```

#### 24. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L344` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L742) · [Before (L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L344)

```diff
-           translationKey: "item:plumStairs"
+           translationKey: "item:ironPickaxe"
```

#### 25. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L346-L351` → after: `L744-L750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L744-L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L744-L750) · [Before (L346-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L346-L351)

```diff
-         ttb: 1800,
-         textureInfo: "planks_plum",
-         harvestType: "wood"
-       }), (0, MZ.wc)("Cedar Stairs", {
-         displayName: {
-           translationKey: "item:cedarStairs"
+         type: "Tool",
+         textureInfo: "iron_pickaxe",
+         weight: 1,
+         heldItemScale: 1,
+         damage: 27,
+         description: {
+           translationKey: "item:pickaxeDescription"
```

#### 26. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L353-L356` → after: `L752-L757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L752-L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L752-L757) · [Before (L353-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L353-L356)

```diff
-         ttb: 1800,
-         textureInfo: "planks_cedar",
-         harvestType: "wood"
-       }), (0, MZ.wc)("Aspen Stairs", {
+         stackable: !1,
+         harvests: "rock",
+         multiplier: 6,
+         level: 3
+       },
+       "Gold Pickaxe": {
```

#### 27. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L358` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L759) · [Before (L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L358)

```diff
-           translationKey: "item:aspenStairs"
+           translationKey: "item:goldPickaxe"
```

#### 28. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L360-L365` → after: `L761-L767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L761-L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L761-L767) · [Before (L360-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L360-L365)

```diff
-         ttb: 1800,
-         textureInfo: "planks_aspen",
-         harvestType: "wood"
-       }), (0, MZ.wc)("Jungle Stairs", {
-         displayName: {
-           translationKey: "item:jungleStairs"
+         type: "Tool",
+         textureInfo: "golden_pickaxe",
+         weight: 1,
+         heldItemScale: 1,
+         damage: 30,
+         description: {
+           translationKey: "item:pickaxeDescription"
```

#### 29. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L367-L370` → after: `L769-L774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L769-L774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L769-L774) · [Before (L367-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L367-L370)

```diff
-         ttb: 1800,
-         textureInfo: "planks_jungle",
-         harvestType: "wood"
-       }), (0, MZ.wc)("Palm Stairs", {
+         stackable: !1,
+         harvests: "rock",
+         multiplier: 7,
+         level: 4
+       },
+       "Diamond Pickaxe": {
```

#### 30. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L372` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L776) · [Before (L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L372)

```diff
-           translationKey: "item:palmStairs"
+           translationKey: "item:diamondPickaxe"
```

#### 31. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L374-L379` → after: `L778-L784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L778-L784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L778-L784) · [Before (L374-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L374-L379)

```diff
-         ttb: 1800,
-         textureInfo: "planks_palm",
-         harvestType: "wood"
-       }), (0, MZ.wc)("Pear Stairs", {
-         displayName: {
-           translationKey: "item:pearStairs"
+         type: "Tool",
+         textureInfo: "diamond_pickaxe",
+         weight: 1,
+         heldItemScale: 1,
+         damage: 32,
+         description: {
+           translationKey: "item:pickaxeDescription"
```

#### 32. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L381-L384` → after: `L786-L791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L786-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L786-L791) · [Before (L381-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L381-L384)

```diff
-         ttb: 1800,
-         textureInfo: "planks_pear",
-         harvestType: "wood"
-       }), (0, MZ.wc)("Cherry Stairs", {
+         stackable: !1,
+         harvests: "rock",
+         multiplier: 8,
+         level: 5
+       },
+       "Moonstone Pickaxe": {
```

#### 33. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L386` → after: `L793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L793) · [Before (L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L386)

```diff
-           translationKey: "item:cherryStairs"
+           translationKey: "item:moonstonePickaxe"
```

#### 34. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L388-L393` → after: `L795-L801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L795-L801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L795-L801) · [Before (L388-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L388-L393)

```diff
-         ttb: 1800,
-         textureInfo: "planks_cherry",
-         harvestType: "wood"
-       }), (0, MZ.wc)("Spectral Stairs", {
-         displayName: {
-           translationKey: "item:spectralStairs"
+         type: "Tool",
+         textureInfo: "moonstone_pickaxe",
+         weight: 1,
+         heldItemScale: 1,
+         damage: 32,
+         description: {
+           translationKey: "item:moonstonePickaxeDescription"
```

#### 35. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L395-L398` → after: `L803-L808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L803-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L803-L808) · [Before (L395-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L395-L398)

```diff
-         ttb: 1800,
-         textureInfo: "planks_spectral",
-         harvestType: "wood"
-       }), (0, MZ.wc)("Mango Stairs", {
+         stackable: !1,
+         harvests: "rock",
+         multiplier: 9,
+         level: 5
+       },
+       "Golem Pickaxe": {
```

#### 36. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L400` → after: `L810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L810) · [Before (L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L400)

```diff
-           translationKey: "item:mangoStairs"
+           translationKey: "item:golemPickaxe"
```

#### 37. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L402-L407` → after: `L812-L818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L812-L818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L812-L818) · [Before (L402-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L402-L407)

```diff
-         ttb: 1800,
-         textureInfo: "planks_mango",
-         harvestType: "wood"
-       }), (0, MZ.wc)("Messy Stone Stairs", {
-         displayName: {
-           translationKey: "item:messyStoneStairs"
+         type: "Tool",
+         textureInfo: "golem_pickaxe",
+         weight: 1,
+         heldItemScale: 1,
+         damage: 32,
+         description: {
+           translationKey: "item:golemPickaxeDescription"
```

#### 38. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L409-L412` → after: `L820-L825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L820-L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L820-L825) · [Before (L409-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L409-L412)

```diff
-         ttb: 1800,
-         textureInfo: "messy_stone",
-         harvestType: "rock"
-       }), (0, MZ.wc)("Stone Stairs", {
+         stackable: !1,
+         harvests: "rock",
+         multiplier: 8,
+         level: 5
+       },
+       "Wood Axe": {
```

#### 39. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L414` → after: `L827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L827) · [Before (L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L414)

```diff
-           translationKey: "item:stoneStairs"
+           translationKey: "item:woodAxe"
```

#### 40. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L416-L421` → after: `L829-L835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L829-L835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L829-L835) · [Before (L416-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L416-L421)

```diff
-         ttb: 1800,
-         textureInfo: "stone",
-         harvestType: "rock"
-       }), (0, MZ.wc)("Smooth Stone Stairs", {
-         displayName: {
-           translationKey: "item:smoothStoneStairs"
+         type: "Tool",
+         textureInfo: "wooden_axe",
+         weight: 1,
+         heldItemScale: 1,
+         damage: 20,
+         description: {
+           translationKey: "item:axeDescription"
```

#### 41. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L423-L426` → after: `L837-L842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L837-L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L837-L842) · [Before (L423-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L423-L426)

```diff
-         ttb: 1800,
-         textureInfo: "smooth_stone",
-         harvestType: "rock"
-       }), (0, MZ.wc)("Engraved Stone Stairs", {
+         stackable: !1,
+         harvests: "wood",
+         multiplier: 2,
+         level: 1
+       },
+       "Stone Axe": {
```

#### 42. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L428` → after: `L844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L844) · [Before (L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L428)

```diff
-           translationKey: "item:engravedStoneStairs"
+           translationKey: "item:stoneAxe"
```

#### 43. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L430-L435` → after: `L846-L852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L846-L852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L846-L852) · [Before (L430-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L430-L435)

```diff
-         ttb: 1800,
-         textureInfo: "stonebrick_carved",
-         harvestType: "rock"
-       }), (0, MZ.wc)("Stone Bricks Stairs", {
-         displayName: {
-           translationKey: "item:stoneBricksStairs"
+         type: "Tool",
+         textureInfo: "stone_axe",
+         weight: 1,
+         heldItemScale: 1,
+         damage: 24,
+         description: {
+           translationKey: "item:axeDescription"
```

#### 44. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L437-L440` → after: `L854-L859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L854-L859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L854-L859) · [Before (L437-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L437-L440)

```diff
-         ttb: 1800,
-         textureInfo: "stonebrick",
-         harvestType: "rock"
-       }), (0, MZ.wc)("Mossy Stone Stairs", {
+         stackable: !1,
+         harvests: "wood",
+         multiplier: 3.5,
+         level: 2
+       },
+       "Iron Axe": {
```

#### 45. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L442` → after: `L861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L861) · [Before (L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L442)

```diff
-           translationKey: "item:mossyStoneStairs"
+           translationKey: "item:ironAxe"
```

#### 46. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L444-L449` → after: `L863-L869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L863-L869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L863-L869) · [Before (L444-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L444-L449)

```diff
-         ttb: 1800,
-         textureInfo: "mossy_cobblestone",
-         harvestType: "rock"
-       }), (0, MZ.wc)("Mossy Stone Bricks Stairs", {
-         displayName: {
-           translationKey: "item:mossyStoneBricksStairs"
+         type: "Tool",
+         textureInfo: "iron_axe",
+         weight: 1,
+         heldItemScale: 1,
+         damage: 31,
+         description: {
+           translationKey: "item:axeDescription"
```

#### 47. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L451-L454` → after: `L871-L876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L871-L876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L871-L876) · [Before (L451-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L451-L454)

```diff
-         ttb: 1800,
-         textureInfo: "stonebrick_mossy",
-         harvestType: "rock"
-       }), (0, MZ.wc)("Andesite Stairs", {
+         stackable: !1,
+         harvests: "wood",
+         multiplier: 6,
+         level: 3
+       },
+       "Gold Axe": {
```

#### 48. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L456` → after: `L878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L878) · [Before (L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L456)

```diff
-           translationKey: "item:andesiteStairs"
+           translationKey: "item:goldAxe"
```

#### 49. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L458-L463` → after: `L880-L886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L880-L886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L880-L886) · [Before (L458-L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L458-L463)

```diff
-         ttb: 1800,
-         textureInfo: "stone_andesite",
-         harvestType: "rock"
-       }), (0, MZ.wc)("Smooth Andesite Stairs", {
-         displayName: {
-           translationKey: "item:smoothAndesiteStairs"
+         type: "Tool",
+         textureInfo: "golden_axe",
+         weight: 1,
+         heldItemScale: 1,
+         damage: 33,
+         description: {
+           translationKey: "item:axeDescription"
```

#### 50. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L465-L468` → after: `L888-L893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L888-L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L888-L893) · [Before (L465-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L465-L468)

```diff
-         ttb: 1800,
-         textureInfo: "stone_andesite_smooth",
-         harvestType: "rock"
-       }), (0, MZ.wc)("Engraved Andesite Stairs", {
+         stackable: !1,
+         harvests: "wood",
+         multiplier: 7,
+         level: 4
+       },
+       "Diamond Axe": {
```

#### 51. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L470` → after: `L895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L895) · [Before (L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L470)

```diff
-           translationKey: "item:engravedAndesiteStairs"
+           translationKey: "item:diamondAxe"
```

#### 52. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L472-L477` → after: `L897-L903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L897-L903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L897-L903) · [Before (L472-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L472-L477)

```diff
-         ttb: 1800,
-         textureInfo: "engraved_andesite",
-         harvestType: "rock"
-       }), (0, MZ.wc)("Andesite Bricks Stairs", {
-         displayName: {
-           translationKey: "item:andesiteBricksStairs"
+         type: "Tool",
+         textureInfo: "diamond_axe",
+         weight: 1,
+         heldItemScale: 1,
+         damage: 36,
+         description: {
+           translationKey: "item:axeDescription"
```

#### 53. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L479-L482` → after: `L905-L910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L905-L910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L905-L910) · [Before (L479-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L479-L482)

```diff
-         ttb: 1800,
-         textureInfo: "andesite_brick",
-         harvestType: "rock"
-       }), (0, MZ.wc)("Diorite Stairs", {
+         stackable: !1,
+         harvests: "wood",
+         multiplier: 8,
+         level: 5
+       },
+       "Moonstone Axe": {
```

#### 54. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L484` → after: `L912-L936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L912-L936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L912-L936) · [Before (L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L484)

```diff
-           translationKey: "item:dioriteStairs"
+           translationKey: "item:moonstoneAxe"
+         },
+         type: "Tool",
+         textureInfo: "moonstone_axe",
+         weight: 1,
+         heldItemScale: 1,
+         damage: 36,
+         description: {
+           translationKey: "item:moonstoneAxeDescription"
+         },
+         stackable: !1,
+         harvests: "wood",
+         multiplier: 9,
+         level: 5,
+         lumberjackHeight: 6
+       },
+ ... (9 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L486-L489` → after: `L938-L943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L938-L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L938-L943) · [Before (L486-L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L486-L489)

```diff
-         ttb: 1800,
-         textureInfo: "stone_diorite",
-         harvestType: "rock"
-       }), (0, MZ.wc)("Smooth Diorite Stairs", {
+         stackable: !1,
+         harvests: "wood",
+         multiplier: 6,
+         level: 3
+       },
+       "Wood Spade": {
```

#### 56. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L491` → after: `L945-L953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L945-L953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L945-L953) · [Before (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L491)

```diff
-           translationKey: "item:smoothDioriteStairs"
+           translationKey: "item:woodSpade"
+         },
+         type: "Tool",
+         textureInfo: "wooden_shovel",
+         weight: 1,
+         heldItemScale: 1,
+         damage: 15,
+         description: {
+           translationKey: "item:spadeDescription"
```

#### 57. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L493-L496` → after: `L955-L960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L955-L960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L955-L960) · [Before (L493-L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L493-L496)

```diff
-         ttb: 1800,
-         textureInfo: "stone_diorite_smooth",
-         harvestType: "rock"
-       }), (0, MZ.wc)("Engraved Diorite Stairs", {
+         stackable: !1,
+         harvests: "granule",
+         multiplier: 2,
+         level: 1
+       },
+       "Stone Spade": {
```

#### 58. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L498` → after: `L962-L970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L962-L970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L962-L970) · [Before (L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L498)

```diff
-           translationKey: "item:engravedDioriteStairs"
+           translationKey: "item:stoneSpade"
+         },
+         type: "Tool",
+         textureInfo: "stone_shovel",
+         weight: 1,
+         heldItemScale: 1,
+         damage: 19,
+         description: {
+           translationKey: "item:spadeDescription"
```

#### 59. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L500-L503` → after: `L972-L977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L972-L977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L972-L977) · [Before (L500-L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L500-L503)

```diff
-         ttb: 1800,
-         textureInfo: "engraved_diorite",
-         harvestType: "rock"
-       }), (0, MZ.wc)("Diorite Bricks Stairs", {
+         stackable: !1,
+         harvests: "granule",
+         multiplier: 3.5,
+         level: 2
+       },
+       "Iron Spade": {
```

#### 60. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L505` → after: `L979-L987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L979-L987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L979-L987) · [Before (L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L505)

```diff
-           translationKey: "item:dioriteBricksStairs"
+           translationKey: "item:ironSpade"
+         },
+         type: "Tool",
+         textureInfo: "iron_shovel",
+         weight: 1,
+         heldItemScale: 1,
+         damage: 24,
+         description: {
+           translationKey: "item:spadeDescription"
```

#### 61. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L507-L510` → after: `L989-L994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L989-L994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L989-L994) · [Before (L507-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L507-L510)

```diff
-         ttb: 1800,
-         textureInfo: "diorite_brick",
-         harvestType: "rock"
-       }), (0, MZ.wc)("Granite Stairs", {
+         stackable: !1,
+         harvests: "granule",
+         multiplier: 6,
+         level: 3
+       },
+       "Gold Spade": {
```

#### 62. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L512` → after: `L996-L1004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L996-L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L996-L1004) · [Before (L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L512)

```diff
-           translationKey: "item:graniteStairs"
+           translationKey: "item:goldSpade"
+         },
+         type: "Tool",
+         textureInfo: "golden_shovel",
+         weight: 1,
+         heldItemScale: 1,
+         damage: 26,
+         description: {
+           translationKey: "item:spadeDescription"
```

#### 63. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L514-L517` → after: `L1006-L1011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1006-L1011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1006-L1011) · [Before (L514-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L514-L517)

```diff
-         ttb: 1800,
-         textureInfo: "stone_granite",
-         harvestType: "rock"
-       }), (0, MZ.wc)("Smooth Granite Stairs", {
+         stackable: !1,
+         harvests: "granule",
+         multiplier: 7,
+         level: 4
+       },
+       "Diamond Spade": {
```

#### 64. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L519` → after: `L1013-L1021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1013-L1021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1013-L1021) · [Before (L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L519)

```diff
-           translationKey: "item:smoothGraniteStairs"
+           translationKey: "item:diamondSpade"
+         },
+         type: "Tool",
+         textureInfo: "diamond_shovel",
+         weight: 1,
+         heldItemScale: 1,
+         damage: 28,
+         description: {
+           translationKey: "item:spadeDescription"
```

#### 65. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L521-L524` → after: `L1023-L1028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1023-L1028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1023-L1028) · [Before (L521-L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L521-L524)

```diff
-         ttb: 1800,
-         textureInfo: "stone_granite_smooth",
-         harvestType: "rock"
-       }), (0, MZ.wc)("Engraved Granite Stairs", {
+         stackable: !1,
+         harvests: "granule",
+         multiplier: 8,
+         level: 5
+       },
+       "Wood Sword": {
```

#### 66. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L526` → after: `L1030-L1038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1030-L1038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1030-L1038) · [Before (L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L526)

```diff
-           translationKey: "item:engravedGraniteStairs"
+           translationKey: "item:woodSword"
+         },
+         type: "Tool",
+         textureInfo: "wooden_sword",
+         weight: 1,
+         heldItemScale: 1.1,
+         damage: 22,
+         description: {
+           translationKey: "item:swordDescription"
```

#### 67. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L528-L531` → after: `L1040-L1045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1040-L1045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1040-L1045) · [Before (L528-L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L528-L531)

```diff
-         ttb: 1800,
-         textureInfo: "engraved_granite",
-         harvestType: "rock"
-       }), (0, MZ.wc)("Granite Bricks Stairs", {
+         stackable: !1,
+         harvests: null,
+         multiplier: 2,
+         level: 1
+       },
+       "Stone Sword": {
```

#### 68. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L533` → after: `L1047-L1055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1047-L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1047-L1055) · [Before (L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L533)

```diff
-           translationKey: "item:graniteBricksStairs"
+           translationKey: "item:stoneSword"
+         },
+         type: "Tool",
+         textureInfo: "stone_sword",
+         weight: 1,
+         heldItemScale: 1.1,
+         damage: 27,
+         description: {
+           translationKey: "item:swordDescription"
```

#### 69. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L535-L538` → after: `L1057-L1062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1057-L1062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1057-L1062) · [Before (L535-L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L535-L538)

```diff
-         ttb: 1800,
-         textureInfo: "granite_brick",
-         harvestType: "rock"
-       }), (0, MZ.wc)("Sandstone Stairs", {
+         stackable: !1,
+         harvests: null,
+         multiplier: 2,
+         level: 2
+       },
+       "Iron Sword": {
```

#### 70. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L540` → after: `L1064-L1072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1064-L1072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1064-L1072) · [Before (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L540)

```diff
-           translationKey: "item:sandstoneStairs"
+           translationKey: "item:ironSword"
+         },
+         type: "Tool",
+         textureInfo: "iron_sword",
+         weight: 1,
+         heldItemScale: 1.1,
+         damage: 34,
+         description: {
+           translationKey: "item:swordDescription"
```

#### 71. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L542-L545` → after: `L1074-L1079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1074-L1079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1074-L1079) · [Before (L542-L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L542-L545)

```diff
-         ttb: 960,
-         textureInfo: "sandstone_normal",
-         harvestType: "rock"
-       }), (0, MZ.wc)("Smooth Sandstone Stairs", {
+         stackable: !1,
+         harvests: null,
+         multiplier: 2,
+         level: 3
+       },
+       "Gold Sword": {
```

#### 72. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L547` → after: `L1081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1081) · [Before (L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L547)

```diff
-           translationKey: "item:smoothSandstoneStairs"
+           translationKey: "item:goldSword"
```

#### 73. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L549-L552` → after: `L1083-L1096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1083-L1096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1083-L1096) · [Before (L549-L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L549-L552)

```diff
-         ttb: 960,
-         textureInfo: "sandstone_top",
-         harvestType: "rock"
-       }), (0, MZ.wc)("Engraved Sandstone Stairs", {
+         type: "Tool",
+         textureInfo: "golden_sword",
+         weight: 1,
+         heldItemScale: 1.1,
+         damage: 37,
+         description: {
+           translationKey: "item:swordDescription"
+         },
+         stackable: !1,
+         harvests: null,
+         multiplier: 2,
+         level: 4
+       },
+       "Diamond Sword": {
```

#### 74. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L554` → after: `L1098-L1106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1098-L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1098-L1106) · [Before (L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L554)

```diff
-           translationKey: "item:engravedSandstoneStairs"
+           translationKey: "item:diamondSword"
+         },
+         type: "Tool",
+         textureInfo: "diamond_sword",
+         weight: 1,
+         heldItemScale: 1.1,
+         damage: 40,
+         description: {
+           translationKey: "item:swordDescription"
```

#### 75. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L556-L559` → after: `L1108-L1113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1108-L1113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1108-L1113) · [Before (L556-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L556-L559)

```diff
-         ttb: 960,
-         textureInfo: "chiseled_sandstone",
-         harvestType: "rock"
-       }), (0, MZ.wc)("Marked Sandstone Stairs", {
+         stackable: !1,
+         harvests: null,
+         multiplier: 2,
+         level: 5
+       },
+       "Knight Sword": {
```

#### 76. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L561` → after: `L1115-L1124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1115-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1115-L1124) · [Before (L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L561)

```diff
-           translationKey: "item:markedSandstoneStairs"
+           translationKey: "item:knightSword"
+         },
+         type: "Tool",
+         textureInfo: "knight_sword",
+         weight: 1,
+         heldItemScale: 1.1,
+         damage: 43,
+         knockbackHorizontalScalar: 1.7,
+         description: {
+           translationKey: "item:knightSwordDescription"
```

#### 77. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L563-L566` → after: `L1126-L1131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1126-L1131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1126-L1131) · [Before (L563-L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L563-L566)

```diff
-         ttb: 960,
-         textureInfo: "cut_sandstone",
-         harvestType: "rock"
-       }), (0, MZ.wc)("Sandstone Bricks Stairs", {
+         stackable: !1,
+         harvests: null,
+         multiplier: 2,
+         level: 5
+       },
+       "Wood Hoe": {
```

#### 78. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L568` → after: `L1133-L1141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1133-L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1133-L1141) · [Before (L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L568)

```diff
-           translationKey: "item:sandstoneBricksStairs"
+           translationKey: "item:woodHoe"
+         },
+         type: "Tool",
+         textureInfo: "wooden_hoe",
+         weight: 1,
+         heldItemScale: 1,
+         damage: 15,
+         description: {
+           translationKey: "item:hoeDescription"
```

#### 79. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L570-L573` → after: `L1143-L1148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1143-L1148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1143-L1148) · [Before (L570-L573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L570-L573)

```diff
-         ttb: 960,
-         textureInfo: "sandstone_brick",
-         harvestType: "rock"
-       }), (0, MZ.wc)("Red Sandstone Stairs", {
+         stackable: !1,
+         harvests: "cuttable",
+         multiplier: 2,
+         level: 1
+       },
+       "Stone Hoe": {
```

#### 80. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L575` → after: `L1150-L1158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1150-L1158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1150-L1158) · [Before (L575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L575)

```diff
-           translationKey: "item:redSandstoneStairs"
+           translationKey: "item:stoneHoe"
+         },
+         type: "Tool",
+         textureInfo: "stone_hoe",
+         weight: 1,
+         heldItemScale: 1,
+         damage: 19,
+         description: {
+           translationKey: "item:hoeDescription"
```

#### 81. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L577-L580` → after: `L1160-L1165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1160-L1165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1160-L1165) · [Before (L577-L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L577-L580)

```diff
-         ttb: 960,
-         textureInfo: "red_sandstone",
-         harvestType: "rock"
-       }), (0, MZ.wc)("Smooth Red Sandstone Stairs", {
+         stackable: !1,
+         harvests: "cuttable",
+         multiplier: 2.5,
+         level: 2
+       },
+       "Iron Hoe": {
```

#### 82. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L582` → after: `L1167-L1175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1167-L1175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1167-L1175) · [Before (L582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L582)

```diff
-           translationKey: "item:smoothRedSandstoneStairs"
+           translationKey: "item:ironHoe"
+         },
+         type: "Tool",
+         textureInfo: "iron_hoe",
+         weight: 1,
+         heldItemScale: 1,
+         damage: 24,
+         description: {
+           translationKey: "item:hoeDescription"
```

#### 83. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L584-L587` → after: `L1177-L1182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1177-L1182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1177-L1182) · [Before (L584-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L584-L587)

```diff
-         ttb: 960,
-         textureInfo: "red_sandstone_top",
-         harvestType: "rock"
-       }), (0, MZ.wc)("Engraved Red Sandstone Stairs", {
+         stackable: !1,
+         harvests: "cuttable",
+         multiplier: 3.25,
+         level: 3
+       },
+       "Gold Hoe": {
```

#### 84. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L589` → after: `L1184-L1192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1184-L1192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1184-L1192) · [Before (L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L589)

```diff
-           translationKey: "item:engravedRedSandstoneStairs"
+           translationKey: "item:goldHoe"
+         },
+         type: "Tool",
+         textureInfo: "golden_hoe",
+         weight: 1,
+         heldItemScale: 1,
+         damage: 26,
+         description: {
+           translationKey: "item:hoeDescription"
```

#### 85. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L591-L594` → after: `L1194-L1199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1194-L1199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1194-L1199) · [Before (L591-L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L591-L594)

```diff
-         ttb: 960,
-         textureInfo: "chiseled_red_sandstone",
-         harvestType: "rock"
-       }), (0, MZ.wc)("Marked Red Sandstone Stairs", {
+         stackable: !1,
+         harvests: "cuttable",
+         multiplier: 3.75,
+         level: 4
+       },
+       "Diamond Hoe": {
```

#### 86. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L596` → after: `L1201-L1209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1201-L1209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1201-L1209) · [Before (L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L596)

```diff
-           translationKey: "item:markedRedSandstoneStairs"
+           translationKey: "item:diamondHoe"
+         },
+         type: "Tool",
+         textureInfo: "diamond_hoe",
+         weight: 1,
+         heldItemScale: 1,
+         damage: 28,
+         description: {
+           translationKey: "item:hoeDescription"
```

#### 87. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L598-L601` → after: `L1211-L1216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1211-L1216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1211-L1216) · [Before (L598-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L598-L601)

```diff
-         ttb: 960,
-         textureInfo: "cut_red_sandstone",
-         harvestType: "rock"
-       }), (0, MZ.wc)("Red Sandstone Bricks Stairs", {
+         stackable: !1,
+         harvests: "cuttable",
+         multiplier: 4.25,
+         level: 5
+       },
+       Flashlight: {
```

#### 88. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L603` → after: `L1218-L1221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1218-L1221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1218-L1221) · [Before (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L603)

```diff
-           translationKey: "item:redSandstoneBricksStairs"
+           translationKey: "item:flashlight"
+         },
+         description: {
+           translationKey: "item:flashlightDescription"
```

#### 89. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L605-L608` → after: `L1223-L1234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1223-L1234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1223-L1234) · [Before (L605-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L605-L608)

```diff
-         ttb: 960,
-         textureInfo: "red_sandstone_brick",
-         harvestType: "rock"
-       }), (0, MZ.wc)("Bricks Stairs", {
+         type: "Item",
+         textureInfo: "flashlight",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         dJ: [15, 15, 15],
+         spotlightRange: 20,
+         spotlightConeAngle: 60,
+         firstPersonHeldRotationOffset: [-.34, -.014, .081],
+         thirdPersonHeldRotationOffset: [Math.PI / 2, 0, 0]
+       },
+       "Mining Helmet": {
```

#### 90. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L610` → after: `L1236-L1239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1236-L1239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1236-L1239) · [Before (L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L610)

```diff
-           translationKey: "item:bricksStairs"
+           translationKey: "item:miningHelmet"
+         },
+         description: {
+           translationKey: "item:miningHelmetDescription"
```

#### 91. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L612-L615` → after: `L1241-L1251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1241-L1251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1241-L1251) · [Before (L612-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L612-L615)

```diff
-         ttb: 2400,
-         textureInfo: "brick",
-         harvestType: "rock"
-       }), (0, MZ.wc)("Ice Bricks Stairs", {
+         type: "Armour",
+         textureInfo: "mining_helmet",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .07,
+         dJ: [15, 14, 11],
+         spotlightRange: 12,
+         spotlightConeAngle: 90
+       },
+       "Wood Helmet": {
```

#### 92. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L617` → after: `L1253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1253) · [Before (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L617)

```diff
-           translationKey: "item:iceBricksStairs"
+           translationKey: "item:woodHelmet"
```

#### 93. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L619-L624` → after: `L1255-L1262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1255-L1262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1255-L1262) · [Before (L619-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L619-L624)

```diff
-         ttb: 1800,
-         textureInfo: "ice_brick",
-         harvestType: "rock",
-         harvestLevel: 0,
-         stoodOnSpeedMultiplier: 1.4
-       }), ...(0, MZ.x)("Concrete", (ZZ => ({
+         type: "Armour",
+         textureInfo: "wood_helmet",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .07
+       },
+       "Iron Helmet": {
```

#### 94. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L626` → after: `L1264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1264) · [Before (L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L626)

```diff
-           translationKey: `item:${(0,AZ.td)(ZZ)}ConcreteStairs`
+           translationKey: "item:ironHelmet"
```

#### 95. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L628-L666` → after: `L1266-L1273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1266-L1273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1266-L1273) · [Before (L628-L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L628-L666)

```diff
-         ttb: 2160,
-         textureInfo: `${(0,AZ.xd)(ZZ)}_concrete`,
-         harvestType: "rock"
-       }))), ...(0, MZ.x)("Chalk", (ZZ => {
-         const fZ = {
-           colour: `$t(colour:${(0,AZ.xd)(ZZ)})`
-         };
-         return {
-           displayName: {
-             translationKey: "item:colouredChalkStairs",
-             params: fZ
-           },
-           description: {
-             translationKey: "item:colouredChalkStairsDescription",
-             params: fZ
-           },
- ... (23 more removed lines; see GitHub link above)
+         type: "Armour",
+         textureInfo: "iron_helmet",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .09
+       },
+       "Gold Helmet": {
```

#### 96. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L668` → after: `L1275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1275) · [Before (L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L668)

```diff
-           translationKey: "item:chest"
+           translationKey: "item:goldHelmet"
```

#### 97. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L670-L671` → after: `L1277-L1282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1277-L1282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1277-L1282) · [Before (L670-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L670-L671)

```diff
-         ttb: 3e3,
-         harvestType: "wood"
+         type: "Armour",
+         textureInfo: "golden_helmet",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .11
```

#### 98. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L673-L896` → after: `L1284-L1286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1284-L1286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1284-L1286) · [Before (L673-L896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L673-L896)

```diff
-       OZ = {
-         Glass: {
-           displayName: {
-             translationKey: "item:glass"
-           },
-           ttb: 450,
-           textureInfo: "glass",
-           transTex: !0,
-           connectedTexture: !0,
-           harvestType: "wood",
-           soundType: {
-             break: "glass",
-             place: "stone"
-           }
-         },
-         "Black Glass": {
- ... (208 more removed lines; see GitHub link above)
+       "Diamond Helmet": {
+         displayName: {
+           translationKey: "item:diamondHelmet"
```

#### 99. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L898-L911` → after: `L1288-L1293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1288-L1293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1288-L1293) · [Before (L898-L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L898-L911)

```diff
-         "Yellow Glass": {
-           displayName: {
-             translationKey: "item:yellowGlass"
-           },
-           ttb: 450,
-           textureInfo: "glass_yellow",
-           transTex: !0,
-           connectedTexture: !0,
-           harvestType: "wood",
-           soundType: {
-             break: "glass",
-             place: "stone"
-           }
-         }
+         type: "Armour",
+         textureInfo: "diamond_helmet",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .13
```

#### 100. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L913-L1107` → after: `L1295-L1297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1295-L1297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1295-L1297) · [Before (L913-L1107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L913-L1107)

```diff
-       FZ = {
-         "Patterned Black Glass": {
-           displayName: {
-             translationKey: "item:patternedBlackGlass"
-           },
-           ttb: 450,
-           textureInfo: "patterned_glass_black",
-           transTex: !0,
-           harvestType: "wood",
-           soundType: {
-             break: "glass",
-             place: "stone"
-           }
-         },
-         "Patterned Blue Glass": {
-           displayName: {
- ... (179 more removed lines; see GitHub link above)
+       "Wood Chestplate": {
+         displayName: {
+           translationKey: "item:woodChestplate"
```

#### 101. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1109-L1127` → after: `L1299-L1304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1299-L1304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1299-L1304) · [Before (L1109-L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1109-L1127)

```diff
-         "Patterned Yellow Glass": {
-           displayName: {
-             translationKey: "item:patternedYellowGlass"
-           },
-           ttb: 450,
-           textureInfo: "patterned_glass_yellow",
-           transTex: !0,
-           harvestType: "wood",
-           soundType: {
-             break: "glass",
-             place: "stone"
-           }
-         }
-       };
-     let TZ = {
-       Unloaded: {
- ... (3 more removed lines; see GitHub link above)
+         type: "Armour",
+         textureInfo: "wood_chestplate",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .13
```

#### 102. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1129` → after: `L1306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1306) · [Before (L1129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1129)

```diff
-       Dirt: {
+       "Iron Chestplate": {
```

#### 103. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1131` → after: `L1308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1308) · [Before (L1131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1131)

```diff
-           translationKey: "item:dirt"
+           translationKey: "item:ironChestplate"
```

#### 104. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1133-L1135` → after: `L1310-L1315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1310-L1315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1310-L1315) · [Before (L1133-L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1133-L1135)

```diff
-         ttb: 600,
-         textureInfo: "dirt",
-         harvestType: "granule"
+         type: "Armour",
+         textureInfo: "iron_chestplate",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .18
```

#### 105. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1137` → after: `L1317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1317) · [Before (L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1137)

```diff
-       "Messy Dirt": {
+       "Gold Chestplate": {
```

#### 106. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1139` → after: `L1319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1319) · [Before (L1139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1139)

```diff
-           translationKey: "item:messyDirt"
+           translationKey: "item:goldChestplate"
```

#### 107. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1141-L1143` → after: `L1321-L1326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1321-L1326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1321-L1326) · [Before (L1141-L1143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1141-L1143)

```diff
-         ttb: 600,
-         textureInfo: "coarse_dirt",
-         harvestType: "granule"
+         type: "Armour",
+         textureInfo: "golden_chestplate",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .21
```

#### 108. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1145` → after: `L1328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1328) · [Before (L1145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1145)

```diff
-       "Grass Block": {
+       "Diamond Chestplate": {
```

#### 109. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1147` → after: `L1330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1330) · [Before (L1147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1147)

```diff
-           translationKey: "item:grassBlock"
+           translationKey: "item:diamondChestplate"
```

#### 110. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1149-L1156` → after: `L1332-L1337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1332-L1337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1332-L1337) · [Before (L1149-L1156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1149-L1156)

```diff
-         ttb: 720,
-         textureInfo: ["grass_block_side", "grass_top", "dirt"],
-         texturePerSide: [0, 0, 1, 2, 0, 0],
-         harvestType: "granule",
-         soundType: {
-           break: "grass",
-           place: "grass"
-         }
+         type: "Armour",
+         textureInfo: "diamond_chestplate",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .24
```

#### 111. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1158` → after: `L1339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1339) · [Before (L1158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1158)

```diff
-       Sand: {
+       "Fur Chestplate": {
```

#### 112. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1160` → after: `L1341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1341) · [Before (L1160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1160)

```diff
-           translationKey: "item:sand"
+           translationKey: "item:furChestplate"
```

#### 113. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1162-L1168` → after: `L1343-L1352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1343-L1352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1343-L1352) · [Before (L1162-L1168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1162-L1168)

```diff
-         ttb: 600,
-         textureInfo: "sand",
-         harvestType: "granule",
-         soundType: {
-           break: "sand",
-           place: "sand"
-         }
+         type: "Armour",
+         textureInfo: "fur_chestplate",
+         weight: 1,
+         heldItemScale: 1,
+         description: {
+           translationKey: "item:furChestplateDescription"
+         },
+         stackable: !1,
+         armourReduction: .22,
+         knockbackReduction: 1
```

#### 114. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1170` → after: `L1354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1354) · [Before (L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1170)

```diff
-       Clay: {
+       "Wood Leggings": {
```

#### 115. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1172` → after: `L1356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1356) · [Before (L1172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1172)

```diff
-           translationKey: "item:clay"
+           translationKey: "item:woodLeggings"
```

#### 116. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1174-L1176` → after: `L1358-L1363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1358-L1363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1358-L1363) · [Before (L1174-L1176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1174-L1176)

```diff
-         ttb: 720,
-         textureInfo: "clay",
-         harvestType: "granule"
+         type: "Armour",
+         textureInfo: "wood_leggings",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .1
```

#### 117. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1178` → after: `L1365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1365) · [Before (L1178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1178)

```diff
-       Gravel: {
+       "Iron Leggings": {
```

#### 118. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1180` → after: `L1367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1367) · [Before (L1180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1180)

```diff
-           translationKey: "item:gravel"
+           translationKey: "item:ironLeggings"
```

#### 119. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1182-L1184` → after: `L1369-L1374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1369-L1374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1369-L1374) · [Before (L1182-L1184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1182-L1184)

```diff
-         ttb: 720,
-         textureInfo: "gravel",
-         harvestType: "granule"
+         type: "Armour",
+         textureInfo: "iron_leggings",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .14
```

#### 120. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1186` → after: `L1376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1376) · [Before (L1186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1186)

```diff
-       Snow: {
+       "Gold Leggings": {
```

#### 121. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1188` → after: `L1378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1378) · [Before (L1188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1188)

```diff
-           translationKey: "item:snow"
+           translationKey: "item:goldLeggings"
```

#### 122. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1190-L1196` → after: `L1380-L1385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1380-L1385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1380-L1385) · [Before (L1190-L1196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1190-L1196)

```diff
-         ttb: 600,
-         textureInfo: "snow",
-         harvestType: "granule",
-         soundType: {
-           break: "snow",
-           place: "snow"
-         }
+         type: "Armour",
+         textureInfo: "golden_leggings",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .16
```

#### 123. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1198` → after: `L1387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1387) · [Before (L1198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1198)

```diff
-       "Maple Log": {
+       "Diamond Leggings": {
```

#### 124. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1200` → after: `L1389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1389) · [Before (L1200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1200)

```diff
-           translationKey: "item:mapleLog"
+           translationKey: "item:diamondLeggings"
```

#### 125. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1202-L1204` → after: `L1391-L1396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1391-L1396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1391-L1396) · [Before (L1202-L1204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1202-L1204)

```diff
-         ttb: 2400,
-         textureInfo: "log_maple",
-         harvestType: "wood"
+         type: "Armour",
+         textureInfo: "diamond_leggings",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .19
```

#### 126. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1206` → after: `L1398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1398) · [Before (L1206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1206)

```diff
-       "Pine Log": {
+       "Wood Boots": {
```

#### 127. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1208` → after: `L1400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1400) · [Before (L1208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1208)

```diff
-           translationKey: "item:pineLog"
+           translationKey: "item:woodBoots"
```

#### 128. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1210-L1212` → after: `L1402-L1407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1402-L1407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1402-L1407) · [Before (L1210-L1212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1210-L1212)

```diff
-         ttb: 2400,
-         textureInfo: "log_pine",
-         harvestType: "wood"
+         type: "Armour",
+         textureInfo: "wood_boots",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .05
```

#### 129. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1214` → after: `L1409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1409) · [Before (L1214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1214)

```diff
-       "Plum Log": {
+       "Iron Boots": {
```

#### 130. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1216` → after: `L1411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1411) · [Before (L1216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1216)

```diff
-           translationKey: "item:plumLog"
+           translationKey: "item:ironBoots"
```

#### 131. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1218-L1220` → after: `L1413-L1418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1413-L1418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1413-L1418) · [Before (L1218-L1220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1218-L1220)

```diff
-         ttb: 2400,
-         textureInfo: "log_plum",
-         harvestType: "wood"
+         type: "Armour",
+         textureInfo: "iron_boots",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .07
```

#### 132. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1222` → after: `L1420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1420) · [Before (L1222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1222)

```diff
-       "Cedar Log": {
+       "Gold Boots": {
```

#### 133. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1224` → after: `L1422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1422) · [Before (L1224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1224)

```diff
-           translationKey: "item:cedarLog"
+           translationKey: "item:goldBoots"
```

#### 134. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1226-L1228` → after: `L1424-L1429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1424-L1429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1424-L1429) · [Before (L1226-L1228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1226-L1228)

```diff
-         ttb: 2400,
-         textureInfo: "log_cedar",
-         harvestType: "wood"
+         type: "Armour",
+         textureInfo: "golden_boots",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .09
```

#### 135. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1230` → after: `L1431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1431) · [Before (L1230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1230)

```diff
-       "Aspen Log": {
+       "Diamond Boots": {
```

#### 136. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1232` → after: `L1433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1433) · [Before (L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1232)

```diff
-           translationKey: "item:aspenLog"
+           translationKey: "item:diamondBoots"
```

#### 137. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1234-L1236` → after: `L1435-L1440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1435-L1440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1435-L1440) · [Before (L1234-L1236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1234-L1236)

```diff
-         ttb: 2400,
-         textureInfo: "log_aspen",
-         harvestType: "wood"
+         type: "Armour",
+         textureInfo: "diamond_boots",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .1
```

#### 138. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1238` → after: `L1442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1442) · [Before (L1238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1238)

```diff
-       "Jungle Log": {
+       "Spiked Boots": {
```

#### 139. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1240` → after: `L1444-L1451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1444-L1451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1444-L1451) · [Before (L1240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1240)

```diff
-           translationKey: "item:jungleLog"
+           translationKey: "item:spikedBoots"
+         },
+         type: "Armour",
+         textureInfo: "spiked_boots",
+         weight: 1,
+         heldItemScale: 1,
+         description: {
+           translationKey: "item:spikedBootsDescription"
```

#### 140. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1242-L1244` → after: `L1453-L1454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1453-L1454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1453-L1454) · [Before (L1242-L1244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1242-L1244)

```diff
-         ttb: 2400,
-         textureInfo: "log_jungle",
-         harvestType: "wood"
+         stackable: !1,
+         armourReduction: .09
```

#### 141. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1246` → after: `L1456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1456) · [Before (L1246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1246)

```diff
-       "Maple Wood Planks": {
+       "Wood Gauntlets": {
```

#### 142. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1248` → after: `L1458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1458) · [Before (L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1248)

```diff
-           translationKey: "item:mapleWoodPlanks"
+           translationKey: "item:woodGauntlets"
```

#### 143. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1250-L1252` → after: `L1460-L1465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1460-L1465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1460-L1465) · [Before (L1250-L1252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1250-L1252)

```diff
-         ttb: 1800,
-         textureInfo: "planks_maple",
-         harvestType: "wood"
+         type: "Armour",
+         textureInfo: "wood_gauntlets",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .06
```

#### 144. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1254` → after: `L1467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1467) · [Before (L1254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1254)

```diff
-       "Aspen Wood Planks": {
+       "Iron Gauntlets": {
```

#### 145. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1256` → after: `L1469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1469) · [Before (L1256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1256)

```diff
-           translationKey: "item:aspenWoodPlanks"
+           translationKey: "item:ironGauntlets"
```

#### 146. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1258-L1260` → after: `L1471-L1476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1471-L1476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1471-L1476) · [Before (L1258-L1260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1258-L1260)

```diff
-         ttb: 1800,
-         textureInfo: "planks_aspen",
-         harvestType: "wood"
+         type: "Armour",
+         textureInfo: "iron_gauntlets",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .08
```

#### 147. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1262` → after: `L1478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1478) · [Before (L1262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1262)

```diff
-       "Plum Wood Planks": {
+       "Gold Gauntlets": {
```

#### 148. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1264` → after: `L1480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1480) · [Before (L1264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1264)

```diff
-           translationKey: "item:plumWoodPlanks"
+           translationKey: "item:goldGauntlets"
```

#### 149. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1266-L1268` → after: `L1482-L1487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1482-L1487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1482-L1487) · [Before (L1266-L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1266-L1268)

```diff
-         ttb: 1800,
-         textureInfo: "planks_plum",
-         harvestType: "wood"
+         type: "Armour",
+         textureInfo: "golden_gauntlets",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .1
```

#### 150. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1270` → after: `L1489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1489) · [Before (L1270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1270)

```diff
-       "Jungle Wood Planks": {
+       "Diamond Gauntlets": {
```

#### 151. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1272` → after: `L1491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1491) · [Before (L1272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1272)

```diff
-           translationKey: "item:jungleWoodPlanks"
+           translationKey: "item:diamondGauntlets"
```

#### 152. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1274-L1276` → after: `L1493-L1498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1493-L1498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1493-L1498) · [Before (L1274-L1276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1274-L1276)

```diff
-         ttb: 1800,
-         textureInfo: "planks_jungle",
-         harvestType: "wood"
+         type: "Armour",
+         textureInfo: "diamond_gauntlets",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .11
```

#### 153. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1278` → after: `L1500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1500) · [Before (L1278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1278)

```diff
-       "Pine Wood Planks": {
+       "Military Helmet": {
```

#### 154. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1280` → after: `L1502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1502) · [Before (L1280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1280)

```diff
-           translationKey: "item:pineWoodPlanks"
+           translationKey: "item:militaryHelmet"
```

#### 155. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1282-L1284` → after: `L1504-L1509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1504-L1509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1504-L1509) · [Before (L1282-L1284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1282-L1284)

```diff
-         ttb: 1800,
-         textureInfo: "planks_pine",
-         harvestType: "wood"
+         type: "Armour",
+         textureInfo: "military_helmet",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .11
```

#### 156. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1286` → after: `L1511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1511) · [Before (L1286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1286)

```diff
-       "Cedar Wood Planks": {
+       "Military Chestplate": {
```

#### 157. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1288` → after: `L1513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1513) · [Before (L1288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1288)

```diff
-           translationKey: "item:cedarWoodPlanks"
+           translationKey: "item:militaryChestplate"
```

#### 158. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1290-L1292` → after: `L1515-L1520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1515-L1520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1515-L1520) · [Before (L1290-L1292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1290-L1292)

```diff
-         ttb: 1800,
-         textureInfo: "planks_cedar",
-         harvestType: "wood"
+         type: "Armour",
+         textureInfo: "military_chestplate",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .21
```

#### 159. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1294` → after: `L1522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1522) · [Before (L1294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1294)

```diff
-       "Barkless Maple Log": {
+       "Military Gauntlets": {
```

#### 160. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1296` → after: `L1524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1524) · [Before (L1296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1296)

```diff
-           translationKey: "item:barklessMapleLog"
+           translationKey: "item:militaryGauntlets"
```

#### 161. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1298-L1300` → after: `L1526-L1531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1526-L1531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1526-L1531) · [Before (L1298-L1300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1298-L1300)

```diff
-         ttb: 2e3,
-         textureInfo: "stripped_maple_log",
-         harvestType: "wood"
+         type: "Armour",
+         textureInfo: "military_gauntlets",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .1
```

#### 162. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1302` → after: `L1533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1533) · [Before (L1302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1302)

```diff
-       "Barkless Aspen Log": {
+       "Military Leggings": {
```

#### 163. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1304` → after: `L1535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1535) · [Before (L1304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1304)

```diff
-           translationKey: "item:barklessAspenLog"
+           translationKey: "item:militaryLeggings"
```

#### 164. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1306-L1308` → after: `L1537-L1542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1537-L1542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1537-L1542) · [Before (L1306-L1308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1306-L1308)

```diff
-         ttb: 2e3,
-         textureInfo: "stripped_aspen_log",
-         harvestType: "wood"
+         type: "Armour",
+         textureInfo: "military_leggings",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .16
```

#### 165. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1310` → after: `L1544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1544) · [Before (L1310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1310)

```diff
-       "Barkless Plum Log": {
+       "Military Boots": {
```

#### 166. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1312` → after: `L1546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1546) · [Before (L1312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1312)

```diff
-           translationKey: "item:barklessPlumLog"
+           translationKey: "item:militaryBoots"
```

#### 167. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1314-L1316` → after: `L1548-L1553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1548-L1553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1548-L1553) · [Before (L1314-L1316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1314-L1316)

```diff
-         ttb: 2e3,
-         textureInfo: "stripped_plum_log",
-         harvestType: "wood"
+         type: "Armour",
+         textureInfo: "military_boots",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .09
```

#### 168. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1318` → after: `L1555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1555) · [Before (L1318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1318)

```diff
-       "Barkless Jungle Log": {
+       "White Wood Helmet": {
```

#### 169. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1320` → after: `L1557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1557) · [Before (L1320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1320)

```diff
-           translationKey: "item:barklessJungleLog"
+           translationKey: "item:whiteWoodHelmet"
```

#### 170. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1322-L1324` → after: `L1559-L1564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1559-L1564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1559-L1564) · [Before (L1322-L1324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1322-L1324)

```diff
-         ttb: 2e3,
-         textureInfo: "stripped_jungle_log",
-         harvestType: "wood"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_helmet",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .07
```

#### 171. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1326` → after: `L1566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1566) · [Before (L1326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1326)

```diff
-       "Barkless Pine Log": {
+       "White Wood Chestplate": {
```

#### 172. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1328` → after: `L1568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1568) · [Before (L1328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1328)

```diff
-           translationKey: "item:barklessPineLog"
+           translationKey: "item:whiteWoodChestplate"
```

#### 173. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1330-L1332` → after: `L1570-L1575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1570-L1575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1570-L1575) · [Before (L1330-L1332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1330-L1332)

```diff
-         ttb: 2e3,
-         textureInfo: "stripped_pine_log",
-         harvestType: "wood"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_chestplate",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .13
```

#### 174. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1334` → after: `L1577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1577) · [Before (L1334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1334)

```diff
-       "Barkless Cedar Log": {
+       "White Wood Leggings": {
```

#### 175. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1336` → after: `L1579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1579) · [Before (L1336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1336)

```diff
-           translationKey: "item:barklessCedarLog"
+           translationKey: "item:whiteWoodLeggings"
```

#### 176. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1338-L1345` → after: `L1581-L1586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1581-L1586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1581-L1586) · [Before (L1338-L1345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1338-L1345)

```diff
-         ttb: 2e3,
-         textureInfo: "stripped_cedar_log",
-         harvestType: "wood"
-       },
-       free_placeholder2: {
-         ttb: 1800,
-         textureInfo: "messy_stone",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_leggings",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .1
```

#### 177. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1347` → after: `L1588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1588) · [Before (L1347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1347)

```diff
-       Stone: {
+       "White Wood Boots": {
```

#### 178. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1349` → after: `L1590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1590) · [Before (L1349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1349)

```diff
-           translationKey: "item:stone"
+           translationKey: "item:whiteWoodBoots"
```

#### 179. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1351-L1358` → after: `L1592-L1597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1592-L1597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1592-L1597) · [Before (L1351-L1358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1351-L1358)

```diff
-         ttb: 1800,
-         textureInfo: "stone",
-         harvestType: "rock",
-         drops: "Messy Stone",
-         specialToolDrop: {
-           tool: "Moonstone Pickaxe",
-           drops: "Stone"
-         }
+         type: "GrayscaleArmour",
+         textureInfo: "wood_boots",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .05
```

#### 180. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1360` → after: `L1599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1599) · [Before (L1360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1360)

```diff
-       "Messy Stone": {
+       "White Wood Gauntlets": {
```

#### 181. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1362` → after: `L1601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1601) · [Before (L1362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1362)

```diff
-           translationKey: "item:messyStone"
+           translationKey: "item:whiteWoodGauntlets"
```

#### 182. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1364-L1371` → after: `L1603-L1608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1603-L1608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1603-L1608) · [Before (L1364-L1371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1364-L1371)

```diff
-         ttb: 1800,
-         textureInfo: "messy_stone",
-         harvestType: "rock"
-       },
-       free_placeholder: {
-         ttb: 1800,
-         textureInfo: "messy_stone",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_gauntlets",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .06
```

#### 183. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1373` → after: `L1610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1610) · [Before (L1373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1373)

```diff
-       "Smooth Stone": {
+       "Orange Wood Helmet": {
```

#### 184. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1375` → after: `L1612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1612) · [Before (L1375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1375)

```diff
-           translationKey: "item:smoothStone"
+           translationKey: "item:orangeWoodHelmet"
```

#### 185. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1377-L1379` → after: `L1614-L1619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1614-L1619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1614-L1619) · [Before (L1377-L1379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1377-L1379)

```diff
-         ttb: 1800,
-         textureInfo: "smooth_stone",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_helmet",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .07
```

#### 186. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1381` → after: `L1621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1621) · [Before (L1381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1381)

```diff
-       Diorite: {
+       "Orange Wood Chestplate": {
```

#### 187. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1383` → after: `L1623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1623) · [Before (L1383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1383)

```diff
-           translationKey: "item:diorite"
+           translationKey: "item:orangeWoodChestplate"
```

#### 188. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1385-L1387` → after: `L1625-L1630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1625-L1630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1625-L1630) · [Before (L1385-L1387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1385-L1387)

```diff
-         ttb: 1800,
-         textureInfo: "stone_diorite",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_chestplate",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .13
```

#### 189. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1389` → after: `L1632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1632) · [Before (L1389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1389)

```diff
-       "Smooth Diorite": {
+       "Orange Wood Leggings": {
```

#### 190. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1391` → after: `L1634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1634) · [Before (L1391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1391)

```diff
-           translationKey: "item:smoothDiorite"
+           translationKey: "item:orangeWoodLeggings"
```

#### 191. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1393-L1395` → after: `L1636-L1641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1636-L1641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1636-L1641) · [Before (L1393-L1395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1393-L1395)

```diff
-         ttb: 1800,
-         textureInfo: "stone_diorite_smooth",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_leggings",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .1
```

#### 192. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1397` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1643) · [Before (L1397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1397)

```diff
-       Andesite: {
+       "Orange Wood Boots": {
```

#### 193. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1399` → after: `L1645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1645) · [Before (L1399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1399)

```diff
-           translationKey: "item:andesite"
+           translationKey: "item:orangeWoodBoots"
```

#### 194. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1401-L1403` → after: `L1647-L1652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1647-L1652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1647-L1652) · [Before (L1401-L1403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1401-L1403)

```diff
-         ttb: 1800,
-         textureInfo: "stone_andesite",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_boots",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .05
```

#### 195. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1405` → after: `L1654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1654) · [Before (L1405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1405)

```diff
-       "Smooth Andesite": {
+       "Orange Wood Gauntlets": {
```

#### 196. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1407` → after: `L1656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1656) · [Before (L1407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1407)

```diff
-           translationKey: "item:smoothAndesite"
+           translationKey: "item:orangeWoodGauntlets"
```

#### 197. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1409-L1411` → after: `L1658-L1663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1658-L1663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1658-L1663) · [Before (L1409-L1411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1409-L1411)

```diff
-         ttb: 1800,
-         textureInfo: "stone_andesite_smooth",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_gauntlets",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .06
```

#### 198. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1413` → after: `L1665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1665) · [Before (L1413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1413)

```diff
-       Granite: {
+       "Magenta Wood Helmet": {
```

#### 199. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1415` → after: `L1667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1667) · [Before (L1415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1415)

```diff
-           translationKey: "item:granite"
+           translationKey: "item:magentaWoodHelmet"
```

#### 200. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1417-L1419` → after: `L1669-L1674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1669-L1674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1669-L1674) · [Before (L1417-L1419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1417-L1419)

```diff
-         ttb: 1800,
-         textureInfo: "stone_granite",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_helmet",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .07
```

#### 201. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1421` → after: `L1676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1676) · [Before (L1421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1421)

```diff
-       "Smooth Granite": {
+       "Magenta Wood Chestplate": {
```

#### 202. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1423` → after: `L1678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1678) · [Before (L1423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1423)

```diff
-           translationKey: "item:smoothGranite"
+           translationKey: "item:magentaWoodChestplate"
```

#### 203. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1425-L1427` → after: `L1680-L1685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1680-L1685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1680-L1685) · [Before (L1425-L1427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1425-L1427)

```diff
-         ttb: 1800,
-         textureInfo: "stone_granite_smooth",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_chestplate",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .13
```

#### 204. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1429` → after: `L1687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1687) · [Before (L1429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1429)

```diff
-       Sandstone: {
+       "Magenta Wood Leggings": {
```

#### 205. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1431` → after: `L1689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1689) · [Before (L1431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1431)

```diff
-           translationKey: "item:sandstone"
+           translationKey: "item:magentaWoodLeggings"
```

#### 206. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1433-L1435` → after: `L1691-L1696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1691-L1696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1691-L1696) · [Before (L1433-L1435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1433-L1435)

```diff
-         ttb: 960,
-         textureInfo: "sandstone_normal",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_leggings",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .1
```

#### 207. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1437` → after: `L1698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1698) · [Before (L1437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1437)

```diff
-       Yellowstone: {
+       "Magenta Wood Boots": {
```

#### 208. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1439` → after: `L1700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1700) · [Before (L1439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1439)

```diff
-           translationKey: "item:yellowstone"
+           translationKey: "item:magentaWoodBoots"
```

#### 209. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1441-L1443` → after: `L1702-L1707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1702-L1707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1702-L1707) · [Before (L1441-L1443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1441-L1443)

```diff
-         ttb: 3600,
-         textureInfo: "end_stone",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_boots",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .05
```

#### 210. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1445` → after: `L1709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1709) · [Before (L1445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1445)

```diff
-       "Coal Ore": {
+       "Magenta Wood Gauntlets": {
```

#### 211. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1447-L1455` → after: `L1711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1711) · [Before (L1447-L1455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1447-L1455)

```diff
-           translationKey: "item:coalOre"
-         },
-         ttb: 3e3,
-         textureInfo: "coal_ore",
-         harvestType: "rock",
-         drops: "Coal",
-         specialToolDrop: {
-           tool: "Moonstone Pickaxe",
-           drops: "Coal Ore"
+           translationKey: "item:magentaWoodGauntlets"
```

#### 212. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1457-L1463` → after: `L1713-L1718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1713-L1718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1713-L1718) · [Before (L1457-L1463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1457-L1463)

```diff
-         specialToolBonusDrops: {
-           "Golem Pickaxe": WZ.j
-         },
-         description: {
-           translationKey: "item:coalOreDescription"
-         },
-         onMinedAura: 5
+         type: "GrayscaleArmour",
+         textureInfo: "wood_gauntlets",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .06
```

#### 213. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1465` → after: `L1720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1720) · [Before (L1465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1465)

```diff
-       "Iron Ore": {
+       "Light Blue Wood Helmet": {
```

#### 214. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1467` → after: `L1722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1722) · [Before (L1467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1467)

```diff
-           translationKey: "item:ironOre"
+           translationKey: "item:lightBlueWoodHelmet"
```

#### 215. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1469-L1481` → after: `L1724-L1729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1724-L1729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1724-L1729) · [Before (L1469-L1481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1469-L1481)

```diff
-         ttb: 3600,
-         textureInfo: "iron_ore",
-         harvestType: "rock",
-         drops: "Raw Iron",
-         specialToolDrop: {
-           tool: "Moonstone Pickaxe",
-           drops: "Iron Ore"
-         },
-         specialToolBonusDrops: {
-           "Golem Pickaxe": WZ.j
-         },
-         harvestLevel: 2,
-         onMinedAura: 15
+         type: "GrayscaleArmour",
+         textureInfo: "wood_helmet",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .07
```

#### 216. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1483` → after: `L1731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1731) · [Before (L1483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1483)

```diff
-       "Gold Ore": {
+       "Light Blue Wood Chestplate": {
```

#### 217. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1485-L1493` → after: `L1733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1733) · [Before (L1485-L1493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1485-L1493)

```diff
-           translationKey: "item:goldOre"
-         },
-         ttb: 4200,
-         textureInfo: "gold_ore",
-         harvestType: "rock",
-         drops: "Raw Gold",
-         specialToolDrop: {
-           tool: "Moonstone Pickaxe",
-           drops: "Gold Ore"
+           translationKey: "item:lightBlueWoodChestplate"
```

#### 218. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1495-L1500` → after: `L1735-L1740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1735-L1740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1735-L1740) · [Before (L1495-L1500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1495-L1500)

```diff
-         specialToolBonusDrops: {
-           "Golem Pickaxe": WZ.j
-         },
-         harvestLevel: 3,
-         onMinedAura: 30,
-         UH: [4, 4, 0]
+         type: "GrayscaleArmour",
+         textureInfo: "wood_chestplate",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .13
```

#### 219. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1502` → after: `L1742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1742) · [Before (L1502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1502)

```diff
-       "Lapis Lazuli Ore": {
+       "Light Blue Wood Leggings": {
```

#### 220. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1504` → after: `L1744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1744) · [Before (L1504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1504)

```diff
-           translationKey: "item:lapisLazuliOre"
+           translationKey: "item:lightBlueWoodLeggings"
```

#### 221. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1506-L1510` → after: `L1746-L1751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1746-L1751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1746-L1751) · [Before (L1506-L1510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1506-L1510)

```diff
-         ttb: 4200,
-         textureInfo: "lapis_ore",
-         harvestType: "rock",
-         harvestLevel: 3,
-         UH: [0, 0, 2]
+         type: "GrayscaleArmour",
+         textureInfo: "wood_leggings",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .1
```

#### 222. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1512` → after: `L1753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1753) · [Before (L1512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1512)

```diff
-       "Emerald Ore": {
+       "Light Blue Wood Boots": {
```

#### 223. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1514` → after: `L1755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1755) · [Before (L1514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1514)

```diff
-           translationKey: "item:emeraldOre"
+           translationKey: "item:lightBlueWoodBoots"
```

#### 224. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1516-L1520` → after: `L1757-L1762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1757-L1762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1757-L1762) · [Before (L1516-L1520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1516-L1520)

```diff
-         ttb: 4500,
-         textureInfo: "emerald_ore",
-         harvestType: "rock",
-         harvestLevel: 3,
-         UH: [1, 3, 1]
+         type: "GrayscaleArmour",
+         textureInfo: "wood_boots",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .05
```

#### 225. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1522` → after: `L1764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1764) · [Before (L1522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1522)

```diff
-       "Diamond Ore": {
+       "Light Blue Wood Gauntlets": {
```

#### 226. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1524` → after: `L1766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1766) · [Before (L1524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1524)

```diff
-           translationKey: "item:diamondOre"
+           translationKey: "item:lightBlueWoodGauntlets"
```

#### 227. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1526-L1542` → after: `L1768-L1773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1768-L1773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1768-L1773) · [Before (L1526-L1542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1526-L1542)

```diff
-         ttb: 5e3,
-         textureInfo: "diamond_ore",
-         harvestType: "rock",
-         harvestLevel: 3,
-         drops: "Diamond",
-         specialToolDrop: {
-           tool: "Moonstone Pickaxe",
-           drops: "Diamond Ore"
-         },
-         specialToolBonusDrops: {
-           "Golem Pickaxe": WZ.j
-         },
-         description: {
-           translationKey: "item:diamondOreDescription"
-         },
-         onMinedAura: 40,
- ... (1 more removed lines; see GitHub link above)
+         type: "GrayscaleArmour",
+         textureInfo: "wood_gauntlets",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .06
```

#### 228. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1544` → after: `L1775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1775) · [Before (L1544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1544)

```diff
-       "Block of Coal": {
+       "Yellow Wood Helmet": {
```

#### 229. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1546` → after: `L1777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1777) · [Before (L1546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1546)

```diff
-           translationKey: "item:blockOfCoal"
+           translationKey: "item:yellowWoodHelmet"
```

#### 230. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1548-L1550` → after: `L1779-L1784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1779-L1784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1779-L1784) · [Before (L1548-L1550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1548-L1550)

```diff
-         ttb: 4500,
-         textureInfo: "coal_block",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_helmet",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .07
```

#### 231. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1552` → after: `L1786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1786) · [Before (L1552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1552)

```diff
-       "Block of Iron": {
+       "Yellow Wood Chestplate": {
```

#### 232. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1554` → after: `L1788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1788) · [Before (L1554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1554)

```diff
-           translationKey: "item:blockOfIron"
+           translationKey: "item:yellowWoodChestplate"
```

#### 233. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1556-L1558` → after: `L1790-L1795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1790-L1795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1790-L1795) · [Before (L1556-L1558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1556-L1558)

```diff
-         ttb: 5400,
-         textureInfo: "iron_block",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_chestplate",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .13
```

#### 234. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1560` → after: `L1797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1797) · [Before (L1560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1560)

```diff
-       "Block of Gold": {
+       "Yellow Wood Leggings": {
```

#### 235. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1562` → after: `L1799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1799) · [Before (L1562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1562)

```diff
-           translationKey: "item:blockOfGold"
+           translationKey: "item:yellowWoodLeggings"
```

#### 236. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1564-L1566` → after: `L1801-L1806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1801-L1806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1801-L1806) · [Before (L1564-L1566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1564-L1566)

```diff
-         ttb: 6300,
-         textureInfo: "gold_block",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_leggings",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .1
```

#### 237. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1568` → after: `L1808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1808) · [Before (L1568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1568)

```diff
-       "Block of Lapis Lazuli": {
+       "Yellow Wood Boots": {
```

#### 238. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1570` → after: `L1810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1810) · [Before (L1570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1570)

```diff
-           translationKey: "item:blockOfLapisLazuli"
+           translationKey: "item:yellowWoodBoots"
```

#### 239. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1572-L1574` → after: `L1812-L1817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1812-L1817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1812-L1817) · [Before (L1572-L1574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1572-L1574)

```diff
-         ttb: 6300,
-         textureInfo: "lapis_block",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_boots",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .05
```

#### 240. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1576` → after: `L1819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1819) · [Before (L1576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1576)

```diff
-       "Block of Emerald": {
+       "Yellow Wood Gauntlets": {
```

#### 241. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1578` → after: `L1821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1821) · [Before (L1578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1578)

```diff
-           translationKey: "item:blockOfEmerald"
+           translationKey: "item:yellowWoodGauntlets"
```

#### 242. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1580-L1582` → after: `L1823-L1828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1823-L1828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1823-L1828) · [Before (L1580-L1582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1580-L1582)

```diff
-         ttb: 6750,
-         textureInfo: "emerald_block",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_gauntlets",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .06
```

#### 243. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1584` → after: `L1830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1830) · [Before (L1584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1584)

```diff
-       "White Wool": {
+       "Lime Wood Helmet": {
```

#### 244. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1586` → after: `L1832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1832) · [Before (L1586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1586)

```diff
-           translationKey: "item:whiteWool"
+           translationKey: "item:limeWoodHelmet"
```

#### 245. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1588-L1594` → after: `L1834-L1839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1834-L1839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1834-L1839) · [Before (L1588-L1594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1588-L1594)

```diff
-         ttb: 960,
-         textureInfo: "wool_colored_white",
-         harvestType: "cuttable",
-         soundType: {
-           break: "cloth",
-           place: "cloth"
-         }
+         type: "GrayscaleArmour",
+         textureInfo: "wood_helmet",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .07
```

#### 246. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1596` → after: `L1841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1841) · [Before (L1596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1596)

```diff
-       "Orange Wool": {
+       "Lime Wood Chestplate": {
```

#### 247. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1598` → after: `L1843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1843) · [Before (L1598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1598)

```diff
-           translationKey: "item:orangeWool"
+           translationKey: "item:limeWoodChestplate"
```

#### 248. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1600-L1606` → after: `L1845-L1850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1845-L1850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1845-L1850) · [Before (L1600-L1606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1600-L1606)

```diff
-         ttb: 960,
-         textureInfo: "wool_colored_orange",
-         harvestType: "cuttable",
-         soundType: {
-           break: "cloth",
-           place: "cloth"
-         }
+         type: "GrayscaleArmour",
+         textureInfo: "wood_chestplate",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .13
```

#### 249. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1608` → after: `L1852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1852) · [Before (L1608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1608)

```diff
-       "Magenta Wool": {
+       "Lime Wood Leggings": {
```

#### 250. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1610` → after: `L1854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1854) · [Before (L1610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1610)

```diff
-           translationKey: "item:magentaWool"
+           translationKey: "item:limeWoodLeggings"
```

#### 251. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1612-L1618` → after: `L1856-L1861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1856-L1861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1856-L1861) · [Before (L1612-L1618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1612-L1618)

```diff
-         ttb: 960,
-         textureInfo: "wool_colored_magenta",
-         harvestType: "cuttable",
-         soundType: {
-           break: "cloth",
-           place: "cloth"
-         }
+         type: "GrayscaleArmour",
+         textureInfo: "wood_leggings",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .1
```

#### 252. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1620` → after: `L1863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1863) · [Before (L1620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1620)

```diff
-       "Light Blue Wool": {
+       "Lime Wood Boots": {
```

#### 253. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1622` → after: `L1865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1865) · [Before (L1622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1622)

```diff
-           translationKey: "item:lightBlueWool"
+           translationKey: "item:limeWoodBoots"
```

#### 254. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1624-L1630` → after: `L1867-L1872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1867-L1872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1867-L1872) · [Before (L1624-L1630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1624-L1630)

```diff
-         ttb: 960,
-         textureInfo: "wool_colored_light_blue",
-         harvestType: "cuttable",
-         soundType: {
-           break: "cloth",
-           place: "cloth"
-         }
+         type: "GrayscaleArmour",
+         textureInfo: "wood_boots",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .05
```

#### 255. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1632` → after: `L1874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1874) · [Before (L1632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1632)

```diff
-       "Yellow Wool": {
+       "Lime Wood Gauntlets": {
```

#### 256. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1634` → after: `L1876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1876) · [Before (L1634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1634)

```diff
-           translationKey: "item:yellowWool"
+           translationKey: "item:limeWoodGauntlets"
```

#### 257. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1636-L1642` → after: `L1878-L1883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1878-L1883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1878-L1883) · [Before (L1636-L1642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1636-L1642)

```diff
-         ttb: 960,
-         textureInfo: "wool_colored_yellow",
-         harvestType: "cuttable",
-         soundType: {
-           break: "cloth",
-           place: "cloth"
-         }
+         type: "GrayscaleArmour",
+         textureInfo: "wood_gauntlets",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .06
```

#### 258. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1644` → after: `L1885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1885) · [Before (L1644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1644)

```diff
-       "Lime Wool": {
+       "Pink Wood Helmet": {
```

#### 259. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1646` → after: `L1887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1887) · [Before (L1646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1646)

```diff
-           translationKey: "item:limeWool"
+           translationKey: "item:pinkWoodHelmet"
```

#### 260. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1648-L1654` → after: `L1889-L1894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1889-L1894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1889-L1894) · [Before (L1648-L1654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1648-L1654)

```diff
-         ttb: 960,
-         textureInfo: "wool_colored_lime",
-         harvestType: "cuttable",
-         soundType: {
-           break: "cloth",
-           place: "cloth"
-         }
+         type: "GrayscaleArmour",
+         textureInfo: "wood_helmet",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .07
```

#### 261. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1656` → after: `L1896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1896) · [Before (L1656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1656)

```diff
-       "Pink Wool": {
+       "Pink Wood Chestplate": {
```

#### 262. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1658` → after: `L1898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1898) · [Before (L1658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1658)

```diff
-           translationKey: "item:pinkWool"
+           translationKey: "item:pinkWoodChestplate"
```

#### 263. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1660-L1666` → after: `L1900-L1905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1900-L1905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1900-L1905) · [Before (L1660-L1666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1660-L1666)

```diff
-         ttb: 960,
-         textureInfo: "wool_colored_pink",
-         harvestType: "cuttable",
-         soundType: {
-           break: "cloth",
-           place: "cloth"
-         }
+         type: "GrayscaleArmour",
+         textureInfo: "wood_chestplate",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .13
```

#### 264. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1668` → after: `L1907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1907) · [Before (L1668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1668)

```diff
-       "Gray Wool": {
+       "Pink Wood Leggings": {
```

#### 265. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1670` → after: `L1909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1909) · [Before (L1670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1670)

```diff
-           translationKey: "item:grayWool"
+           translationKey: "item:pinkWoodLeggings"
```

#### 266. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1672-L1678` → after: `L1911-L1916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1911-L1916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1911-L1916) · [Before (L1672-L1678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1672-L1678)

```diff
-         ttb: 960,
-         textureInfo: "wool_colored_gray",
-         harvestType: "cuttable",
-         soundType: {
-           break: "cloth",
-           place: "cloth"
-         }
+         type: "GrayscaleArmour",
+         textureInfo: "wood_leggings",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .1
```

#### 267. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1680` → after: `L1918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1918) · [Before (L1680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1680)

```diff
-       "Light Gray Wool": {
+       "Pink Wood Boots": {
```

#### 268. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1682` → after: `L1920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1920) · [Before (L1682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1682)

```diff
-           translationKey: "item:lightGrayWool"
+           translationKey: "item:pinkWoodBoots"
```

#### 269. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1684-L1690` → after: `L1922-L1927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1922-L1927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1922-L1927) · [Before (L1684-L1690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1684-L1690)

```diff
-         ttb: 960,
-         textureInfo: "wool_colored_light_grey",
-         harvestType: "cuttable",
-         soundType: {
-           break: "cloth",
-           place: "cloth"
-         }
+         type: "GrayscaleArmour",
+         textureInfo: "wood_boots",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .05
```

#### 270. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1692` → after: `L1929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1929) · [Before (L1692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1692)

```diff
-       "Cyan Wool": {
+       "Pink Wood Gauntlets": {
```

#### 271. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1694` → after: `L1931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1931) · [Before (L1694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1694)

```diff
-           translationKey: "item:cyanWool"
+           translationKey: "item:pinkWoodGauntlets"
```

#### 272. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1696-L1702` → after: `L1933-L1938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1933-L1938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1933-L1938) · [Before (L1696-L1702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1696-L1702)

```diff
-         ttb: 960,
-         textureInfo: "wool_colored_cyan",
-         harvestType: "cuttable",
-         soundType: {
-           break: "cloth",
-           place: "cloth"
-         }
+         type: "GrayscaleArmour",
+         textureInfo: "wood_gauntlets",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .06
```

#### 273. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1704` → after: `L1940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1940) · [Before (L1704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1704)

```diff
-       "Purple Wool": {
+       "Gray Wood Helmet": {
```

#### 274. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1706` → after: `L1942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1942) · [Before (L1706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1706)

```diff
-           translationKey: "item:purpleWool"
+           translationKey: "item:grayWoodHelmet"
```

#### 275. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1708-L1714` → after: `L1944-L1949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1944-L1949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1944-L1949) · [Before (L1708-L1714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1708-L1714)

```diff
-         ttb: 960,
-         textureInfo: "wool_colored_purple",
-         harvestType: "cuttable",
-         soundType: {
-           break: "cloth",
-           place: "cloth"
-         }
+         type: "GrayscaleArmour",
+         textureInfo: "wood_helmet",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .07
```

#### 276. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1716` → after: `L1951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1951) · [Before (L1716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1716)

```diff
-       "Blue Wool": {
+       "Gray Wood Chestplate": {
```

#### 277. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1718` → after: `L1953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1953) · [Before (L1718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1718)

```diff
-           translationKey: "item:blueWool"
+           translationKey: "item:grayWoodChestplate"
```

#### 278. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1720-L1726` → after: `L1955-L1960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1955-L1960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1955-L1960) · [Before (L1720-L1726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1720-L1726)

```diff
-         ttb: 960,
-         textureInfo: "wool_colored_blue",
-         harvestType: "cuttable",
-         soundType: {
-           break: "cloth",
-           place: "cloth"
-         }
+         type: "GrayscaleArmour",
+         textureInfo: "wood_chestplate",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .13
```

#### 279. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1728` → after: `L1962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1962) · [Before (L1728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1728)

```diff
-       "Brown Wool": {
+       "Gray Wood Leggings": {
```

#### 280. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1730` → after: `L1964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1964) · [Before (L1730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1730)

```diff
-           translationKey: "item:brownWool"
+           translationKey: "item:grayWoodLeggings"
```

#### 281. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1732-L1738` → after: `L1966-L1971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1966-L1971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1966-L1971) · [Before (L1732-L1738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1732-L1738)

```diff
-         ttb: 960,
-         textureInfo: "wool_colored_brown",
-         harvestType: "cuttable",
-         soundType: {
-           break: "cloth",
-           place: "cloth"
-         }
+         type: "GrayscaleArmour",
+         textureInfo: "wood_leggings",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .1
```

#### 282. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1740` → after: `L1973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1973) · [Before (L1740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1740)

```diff
-       "Green Wool": {
+       "Gray Wood Boots": {
```

#### 283. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1742` → after: `L1975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1975) · [Before (L1742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1742)

```diff
-           translationKey: "item:greenWool"
+           translationKey: "item:grayWoodBoots"
```

#### 284. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1744-L1750` → after: `L1977-L1982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1977-L1982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1977-L1982) · [Before (L1744-L1750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1744-L1750)

```diff
-         ttb: 960,
-         textureInfo: "wool_colored_green",
-         harvestType: "cuttable",
-         soundType: {
-           break: "cloth",
-           place: "cloth"
-         }
+         type: "GrayscaleArmour",
+         textureInfo: "wood_boots",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .05
```

#### 285. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1752` → after: `L1984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1984) · [Before (L1752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1752)

```diff
-       "Red Wool": {
+       "Gray Wood Gauntlets": {
```

#### 286. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1754` → after: `L1986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1986) · [Before (L1754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1754)

```diff
-           translationKey: "item:redWool"
+           translationKey: "item:grayWoodGauntlets"
```

#### 287. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1756-L1762` → after: `L1988-L1993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1988-L1993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1988-L1993) · [Before (L1756-L1762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1756-L1762)

```diff
-         ttb: 960,
-         textureInfo: "wool_colored_red",
-         harvestType: "cuttable",
-         soundType: {
-           break: "cloth",
-           place: "cloth"
-         }
+         type: "GrayscaleArmour",
+         textureInfo: "wood_gauntlets",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .06
```

#### 288. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1764` → after: `L1995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1995) · [Before (L1764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1764)

```diff
-       "Black Wool": {
+       "Light Gray Wood Helmet": {
```

#### 289. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1766` → after: `L1997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1997) · [Before (L1766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1766)

```diff
-           translationKey: "item:blackWool"
+           translationKey: "item:lightGrayWoodHelmet"
```

#### 290. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1768-L1798` → after: `L1999-L2004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R1999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L1999-L2004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L1999-L2004) · [Before (L1768-L1798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1768-L1798)

```diff
-         ttb: 960,
-         textureInfo: "wool_colored_black",
-         harvestType: "cuttable",
-         soundType: {
-           break: "cloth",
-           place: "cloth"
-         }
-       },
-       "Baked Clay": {
-         displayName: {
-           translationKey: "item:bakedClay"
-         },
-         ttb: 1500,
-         textureInfo: "hardened_clay",
-         harvestType: "rock"
-       },
- ... (15 more removed lines; see GitHub link above)
+         type: "GrayscaleArmour",
+         textureInfo: "wood_helmet",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .07
```

#### 291. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1800` → after: `L2006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2006) · [Before (L1800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1800)

```diff
-       "Magenta Baked Clay": {
+       "Light Gray Wood Chestplate": {
```

#### 292. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1802` → after: `L2008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2008) · [Before (L1802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1802)

```diff
-           translationKey: "item:magentaBakedClay"
+           translationKey: "item:lightGrayWoodChestplate"
```

#### 293. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1804-L1806` → after: `L2010-L2015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2010-L2015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2010-L2015) · [Before (L1804-L1806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1804-L1806)

```diff
-         ttb: 1500,
-         textureInfo: "hardened_clay_stained_magenta",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_chestplate",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .13
```

#### 294. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1808` → after: `L2017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2017) · [Before (L1808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1808)

```diff
-       "Light Blue Baked Clay": {
+       "Light Gray Wood Leggings": {
```

#### 295. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1810` → after: `L2019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2019) · [Before (L1810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1810)

```diff
-           translationKey: "item:lightBlueBakedClay"
+           translationKey: "item:lightGrayWoodLeggings"
```

#### 296. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1812-L1814` → after: `L2021-L2026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2021-L2026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2021-L2026) · [Before (L1812-L1814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1812-L1814)

```diff
-         ttb: 1500,
-         textureInfo: "hardened_clay_stained_light_blue",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_leggings",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .1
```

#### 297. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1816` → after: `L2028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2028) · [Before (L1816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1816)

```diff
-       "Yellow Baked Clay": {
+       "Light Gray Wood Boots": {
```

#### 298. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1818` → after: `L2030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2030) · [Before (L1818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1818)

```diff
-           translationKey: "item:yellowBakedClay"
+           translationKey: "item:lightGrayWoodBoots"
```

#### 299. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1820-L1822` → after: `L2032-L2037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2032-L2037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2032-L2037) · [Before (L1820-L1822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1820-L1822)

```diff
-         ttb: 1500,
-         textureInfo: "hardened_clay_stained_yellow",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_boots",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .05
```

#### 300. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1824` → after: `L2039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2039) · [Before (L1824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1824)

```diff
-       "Lime Baked Clay": {
+       "Light Gray Wood Gauntlets": {
```

#### 301. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1826` → after: `L2041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2041) · [Before (L1826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1826)

```diff
-           translationKey: "item:limeBakedClay"
+           translationKey: "item:lightGrayWoodGauntlets"
```

#### 302. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1828-L1830` → after: `L2043-L2048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2043-L2048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2043-L2048) · [Before (L1828-L1830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1828-L1830)

```diff
-         ttb: 1500,
-         textureInfo: "hardened_clay_stained_lime",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_gauntlets",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .06
```

#### 303. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1832` → after: `L2050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2050) · [Before (L1832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1832)

```diff
-       "Pink Baked Clay": {
+       "Cyan Wood Helmet": {
```

#### 304. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1834` → after: `L2052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2052) · [Before (L1834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1834)

```diff
-           translationKey: "item:pinkBakedClay"
+           translationKey: "item:cyanWoodHelmet"
```

#### 305. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1836-L1838` → after: `L2054-L2059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2054-L2059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2054-L2059) · [Before (L1836-L1838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1836-L1838)

```diff
-         ttb: 1500,
-         textureInfo: "hardened_clay_stained_pink",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_helmet",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .07
```

#### 306. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1840` → after: `L2061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2061) · [Before (L1840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1840)

```diff
-       "Gray Baked Clay": {
+       "Cyan Wood Chestplate": {
```

#### 307. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1842` → after: `L2063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2063) · [Before (L1842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1842)

```diff
-           translationKey: "item:grayBakedClay"
+           translationKey: "item:cyanWoodChestplate"
```

#### 308. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1844-L1846` → after: `L2065-L2070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2065-L2070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2065-L2070) · [Before (L1844-L1846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1844-L1846)

```diff
-         ttb: 1500,
-         textureInfo: "hardened_clay_stained_gray",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_chestplate",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .13
```

#### 309. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1848` → after: `L2072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2072) · [Before (L1848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1848)

```diff
-       "Light Gray Baked Clay": {
+       "Cyan Wood Leggings": {
```

#### 310. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1850` → after: `L2074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2074) · [Before (L1850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1850)

```diff
-           translationKey: "item:lightGrayBakedClay"
+           translationKey: "item:cyanWoodLeggings"
```

#### 311. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1852-L1854` → after: `L2076-L2081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2076-L2081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2076-L2081) · [Before (L1852-L1854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1852-L1854)

```diff
-         ttb: 1500,
-         textureInfo: "hardened_clay_stained_silver",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_leggings",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .1
```

#### 312. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1856` → after: `L2083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2083) · [Before (L1856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1856)

```diff
-       "Cyan Baked Clay": {
+       "Cyan Wood Boots": {
```

#### 313. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1858` → after: `L2085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2085) · [Before (L1858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1858)

```diff
-           translationKey: "item:cyanBakedClay"
+           translationKey: "item:cyanWoodBoots"
```

#### 314. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1860-L1862` → after: `L2087-L2092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2087-L2092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2087-L2092) · [Before (L1860-L1862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1860-L1862)

```diff
-         ttb: 1500,
-         textureInfo: "hardened_clay_stained_cyan",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_boots",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .05
```

#### 315. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1864` → after: `L2094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2094) · [Before (L1864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1864)

```diff
-       "Purple Baked Clay": {
+       "Cyan Wood Gauntlets": {
```

#### 316. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1866` → after: `L2096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2096) · [Before (L1866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1866)

```diff
-           translationKey: "item:purpleBakedClay"
+           translationKey: "item:cyanWoodGauntlets"
```

#### 317. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1868-L1870` → after: `L2098-L2103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2098-L2103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2098-L2103) · [Before (L1868-L1870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1868-L1870)

```diff
-         ttb: 1500,
-         textureInfo: "hardened_clay_stained_purple",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_gauntlets",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .06
```

#### 318. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1872` → after: `L2105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2105) · [Before (L1872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1872)

```diff
-       "Blue Baked Clay": {
+       "Purple Wood Helmet": {
```

#### 319. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1874` → after: `L2107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2107) · [Before (L1874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1874)

```diff
-           translationKey: "item:blueBakedClay"
+           translationKey: "item:purpleWoodHelmet"
```

#### 320. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1876-L1878` → after: `L2109-L2114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2109-L2114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2109-L2114) · [Before (L1876-L1878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1876-L1878)

```diff
-         ttb: 1500,
-         textureInfo: "hardened_clay_stained_blue",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_helmet",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .07
```

#### 321. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1880` → after: `L2116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2116) · [Before (L1880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1880)

```diff
-       "Brown Baked Clay": {
+       "Purple Wood Chestplate": {
```

#### 322. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1882` → after: `L2118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2118) · [Before (L1882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1882)

```diff
-           translationKey: "item:brownBakedClay"
+           translationKey: "item:purpleWoodChestplate"
```

#### 323. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1884-L1886` → after: `L2120-L2125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2120-L2125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2120-L2125) · [Before (L1884-L1886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1884-L1886)

```diff
-         ttb: 1500,
-         textureInfo: "hardened_clay_stained_brown",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_chestplate",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .13
```

#### 324. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1888` → after: `L2127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2127) · [Before (L1888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1888)

```diff
-       "Green Baked Clay": {
+       "Purple Wood Leggings": {
```

#### 325. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1890` → after: `L2129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2129) · [Before (L1890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1890)

```diff
-           translationKey: "item:greenBakedClay"
+           translationKey: "item:purpleWoodLeggings"
```

#### 326. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1892-L1894` → after: `L2131-L2136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2131-L2136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2131-L2136) · [Before (L1892-L1894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1892-L1894)

```diff
-         ttb: 1500,
-         textureInfo: "hardened_clay_stained_green",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_leggings",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .1
```

#### 327. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1896` → after: `L2138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2138) · [Before (L1896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1896)

```diff
-       "Red Baked Clay": {
+       "Purple Wood Boots": {
```

#### 328. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1898` → after: `L2140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2140) · [Before (L1898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1898)

```diff
-           translationKey: "item:redBakedClay"
+           translationKey: "item:purpleWoodBoots"
```

#### 329. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1900-L1902` → after: `L2142-L2147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2142-L2147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2142-L2147) · [Before (L1900-L1902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1900-L1902)

```diff
-         ttb: 1500,
-         textureInfo: "hardened_clay_stained_red",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_boots",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .05
```

#### 330. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1904` → after: `L2149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2149) · [Before (L1904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1904)

```diff
-       "Black Baked Clay": {
+       "Purple Wood Gauntlets": {
```

#### 331. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1906` → after: `L2151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2151) · [Before (L1906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1906)

```diff
-           translationKey: "item:blackBakedClay"
+           translationKey: "item:purpleWoodGauntlets"
```

#### 332. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1908-L1910` → after: `L2153-L2158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2153-L2158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2153-L2158) · [Before (L1908-L1910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1908-L1910)

```diff
-         ttb: 1500,
-         textureInfo: "hardened_clay_stained_black",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_gauntlets",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .06
```

#### 333. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1912` → after: `L2160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2160) · [Before (L1912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1912)

```diff
-       "Gray Concrete": {
+       "Blue Wood Helmet": {
```

#### 334. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1914` → after: `L2162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2162) · [Before (L1914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1914)

```diff
-           translationKey: "item:grayConcrete"
+           translationKey: "item:blueWoodHelmet"
```

#### 335. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1916-L1918` → after: `L2164-L2169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2164-L2169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2164-L2169) · [Before (L1916-L1918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1916-L1918)

```diff
-         ttb: 2160,
-         textureInfo: "gray_concrete",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_helmet",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .07
```

#### 336. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1920` → after: `L2171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2171) · [Before (L1920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1920)

```diff
-       "Light Gray Concrete": {
+       "Blue Wood Chestplate": {
```

#### 337. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1922` → after: `L2173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2173) · [Before (L1922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1922)

```diff
-           translationKey: "item:lightGrayConcrete"
+           translationKey: "item:blueWoodChestplate"
```

#### 338. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1924-L1926` → after: `L2175-L2180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2175-L2180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2175-L2180) · [Before (L1924-L1926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1924-L1926)

```diff
-         ttb: 2160,
-         textureInfo: "light_gray_concrete",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_chestplate",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .13
```

#### 339. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1928` → after: `L2182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2182) · [Before (L1928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1928)

```diff
-       "Black Concrete": {
+       "Blue Wood Leggings": {
```

#### 340. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1930` → after: `L2184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2184) · [Before (L1930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1930)

```diff
-           translationKey: "item:blackConcrete"
+           translationKey: "item:blueWoodLeggings"
```

#### 341. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1932-L1934` → after: `L2186-L2191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2186-L2191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2186-L2191) · [Before (L1932-L1934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1932-L1934)

```diff
-         ttb: 2160,
-         textureInfo: "black_concrete",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_leggings",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .1
```

#### 342. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1936` → after: `L2193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2193) · [Before (L1936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1936)

```diff
-       "Blue Concrete": {
+       "Blue Wood Boots": {
```

#### 343. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1938` → after: `L2195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2195) · [Before (L1938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1938)

```diff
-           translationKey: "item:blueConcrete"
+           translationKey: "item:blueWoodBoots"
```

#### 344. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1940-L1942` → after: `L2197-L2202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2197-L2202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2197-L2202) · [Before (L1940-L1942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1940-L1942)

```diff
-         ttb: 2160,
-         textureInfo: "blue_concrete",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_boots",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .05
```

#### 345. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1944` → after: `L2204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2204) · [Before (L1944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1944)

```diff
-       "Brown Concrete": {
+       "Blue Wood Gauntlets": {
```

#### 346. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1946` → after: `L2206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2206) · [Before (L1946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1946)

```diff
-           translationKey: "item:brownConcrete"
+           translationKey: "item:blueWoodGauntlets"
```

#### 347. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1948-L1950` → after: `L2208-L2213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2208-L2213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2208-L2213) · [Before (L1948-L1950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1948-L1950)

```diff
-         ttb: 2160,
-         textureInfo: "brown_concrete",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_gauntlets",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .06
```

#### 348. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1952` → after: `L2215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2215) · [Before (L1952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1952)

```diff
-       "Cyan Concrete": {
+       "Brown Wood Helmet": {
```

#### 349. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1954` → after: `L2217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2217) · [Before (L1954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1954)

```diff
-           translationKey: "item:cyanConcrete"
+           translationKey: "item:brownWoodHelmet"
```

#### 350. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1956-L1958` → after: `L2219-L2224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2219-L2224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2219-L2224) · [Before (L1956-L1958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1956-L1958)

```diff
-         ttb: 2160,
-         textureInfo: "cyan_concrete",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_helmet",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .07
```

#### 351. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1960` → after: `L2226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2226) · [Before (L1960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1960)

```diff
-       "Light Blue Concrete": {
+       "Brown Wood Chestplate": {
```

#### 352. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1962` → after: `L2228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2228) · [Before (L1962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1962)

```diff
-           translationKey: "item:lightBlueConcrete"
+           translationKey: "item:brownWoodChestplate"
```

#### 353. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1964-L1966` → after: `L2230-L2235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2230-L2235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2230-L2235) · [Before (L1964-L1966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1964-L1966)

```diff
-         ttb: 2160,
-         textureInfo: "light_blue_concrete",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_chestplate",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .13
```

#### 354. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1968` → after: `L2237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2237) · [Before (L1968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1968)

```diff
-       "Lime Concrete": {
+       "Brown Wood Leggings": {
```

#### 355. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1970` → after: `L2239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2239) · [Before (L1970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1970)

```diff
-           translationKey: "item:limeConcrete"
+           translationKey: "item:brownWoodLeggings"
```

#### 356. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1972-L1974` → after: `L2241-L2246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2241-L2246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2241-L2246) · [Before (L1972-L1974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1972-L1974)

```diff
-         ttb: 2160,
-         textureInfo: "lime_concrete",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_leggings",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .1
```

#### 357. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1976` → after: `L2248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2248) · [Before (L1976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1976)

```diff
-       "Magenta Concrete": {
+       "Brown Wood Boots": {
```

#### 358. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1978` → after: `L2250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2250) · [Before (L1978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1978)

```diff
-           translationKey: "item:magentaConcrete"
+           translationKey: "item:brownWoodBoots"
```

#### 359. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1980-L1982` → after: `L2252-L2257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2252-L2257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2252-L2257) · [Before (L1980-L1982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1980-L1982)

```diff
-         ttb: 2160,
-         textureInfo: "magenta_concrete",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_boots",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .05
```

#### 360. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1984` → after: `L2259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2259) · [Before (L1984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1984)

```diff
-       "Orange Concrete": {
+       "Brown Wood Gauntlets": {
```

#### 361. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1986` → after: `L2261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2261) · [Before (L1986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1986)

```diff
-           translationKey: "item:orangeConcrete"
+           translationKey: "item:brownWoodGauntlets"
```

#### 362. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1988-L1990` → after: `L2263-L2268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2263-L2268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2263-L2268) · [Before (L1988-L1990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1988-L1990)

```diff
-         ttb: 2160,
-         textureInfo: "orange_concrete",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_gauntlets",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .06
```

#### 363. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1992` → after: `L2270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2270) · [Before (L1992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1992)

```diff
-       "Pink Concrete": {
+       "Green Wood Helmet": {
```

#### 364. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1994` → after: `L2272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2272) · [Before (L1994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1994)

```diff
-           translationKey: "item:pinkConcrete"
+           translationKey: "item:greenWoodHelmet"
```

#### 365. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1996-L1998` → after: `L2274-L2279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2274-L2279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2274-L2279) · [Before (L1996-L1998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L1996-L1998)

```diff
-         ttb: 2160,
-         textureInfo: "pink_concrete",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_helmet",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .07
```

#### 366. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2000` → after: `L2281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2281) · [Before (L2000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2000)

```diff
-       "Purple Concrete": {
+       "Green Wood Chestplate": {
```

#### 367. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2002` → after: `L2283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2283) · [Before (L2002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2002)

```diff
-           translationKey: "item:purpleConcrete"
+           translationKey: "item:greenWoodChestplate"
```

#### 368. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2004-L2006` → after: `L2285-L2290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2285-L2290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2285-L2290) · [Before (L2004-L2006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2004-L2006)

```diff
-         ttb: 2160,
-         textureInfo: "purple_concrete",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_chestplate",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .13
```

#### 369. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2008` → after: `L2292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2292) · [Before (L2008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2008)

```diff
-       "Red Concrete": {
+       "Green Wood Leggings": {
```

#### 370. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2010` → after: `L2294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2294) · [Before (L2010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2010)

```diff
-           translationKey: "item:redConcrete"
+           translationKey: "item:greenWoodLeggings"
```

#### 371. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2012-L2014` → after: `L2296-L2301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2296-L2301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2296-L2301) · [Before (L2012-L2014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2012-L2014)

```diff
-         ttb: 2160,
-         textureInfo: "red_concrete",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_leggings",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .1
```

#### 372. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2016` → after: `L2303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2303) · [Before (L2016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2016)

```diff
-       "White Concrete": {
+       "Green Wood Boots": {
```

#### 373. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2018` → after: `L2305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2305) · [Before (L2018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2018)

```diff
-           translationKey: "item:whiteConcrete"
+           translationKey: "item:greenWoodBoots"
```

#### 374. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2020-L2022` → after: `L2307-L2312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2307-L2312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2307-L2312) · [Before (L2020-L2022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2020-L2022)

```diff
-         ttb: 2160,
-         textureInfo: "white_concrete",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_boots",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .05
```

#### 375. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2024` → after: `L2314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2314) · [Before (L2024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2024)

```diff
-       "Green Concrete": {
+       "Green Wood Gauntlets": {
```

#### 376. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2026` → after: `L2316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2316) · [Before (L2026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2026)

```diff
-           translationKey: "item:greenConcrete"
+           translationKey: "item:greenWoodGauntlets"
```

#### 377. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2028-L2030` → after: `L2318-L2323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2318-L2323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2318-L2323) · [Before (L2028-L2030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2028-L2030)

```diff
-         ttb: 2160,
-         textureInfo: "green_concrete",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_gauntlets",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .06
```

#### 378. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2032` → after: `L2325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2325) · [Before (L2032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2032)

```diff
-       "Yellow Concrete": {
+       "Red Wood Helmet": {
```

#### 379. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2034` → after: `L2327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2327) · [Before (L2034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2034)

```diff
-           translationKey: "item:yellowConcrete"
+           translationKey: "item:redWoodHelmet"
```

#### 380. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2036-L2038` → after: `L2329-L2334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2329-L2334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2329-L2334) · [Before (L2036-L2038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2036-L2038)

```diff
-         ttb: 2160,
-         textureInfo: "yellow_concrete",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_helmet",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .07
```

#### 381. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2040` → after: `L2336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2336) · [Before (L2040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2040)

```diff
-       "Pine Leaves": {
+       "Red Wood Chestplate": {
```

#### 382. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2042` → after: `L2338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2338) · [Before (L2042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2042)

```diff
-           translationKey: "item:pineLeaves"
+           translationKey: "item:redWoodChestplate"
```

#### 383. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2044-L2046` → after: `L2340-L2345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2340-L2345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2340-L2345) · [Before (L2044-L2046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2044-L2046)

```diff
-         ttb: 350,
-         textureInfo: "leaves_pine",
-         harvestType: "cuttable"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_chestplate",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .13
```

#### 384. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2048` → after: `L2347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2347) · [Before (L2048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2048)

```diff
-       "Aspen Leaves": {
+       "Red Wood Leggings": {
```

#### 385. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2050` → after: `L2349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2349) · [Before (L2050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2050)

```diff
-           translationKey: "item:aspenLeaves"
+           translationKey: "item:redWoodLeggings"
```

#### 386. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2052-L2054` → after: `L2351-L2356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2351-L2356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2351-L2356) · [Before (L2052-L2054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2052-L2054)

```diff
-         ttb: 350,
-         textureInfo: "leaves_aspen",
-         harvestType: "cuttable"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_leggings",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .1
```

#### 387. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2056` → after: `L2358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2358) · [Before (L2056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2056)

```diff
-       "Maple Leaves": {
+       "Red Wood Boots": {
```

#### 388. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2058` → after: `L2360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2360) · [Before (L2058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2058)

```diff
-           translationKey: "item:mapleLeaves"
+           translationKey: "item:redWoodBoots"
```

#### 389. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2060-L2062` → after: `L2362-L2367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2362-L2367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2362-L2367) · [Before (L2060-L2062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2060-L2062)

```diff
-         ttb: 350,
-         textureInfo: "leaves_maple",
-         harvestType: "cuttable"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_boots",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .05
```

#### 390. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2064` → after: `L2369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2369) · [Before (L2064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2064)

```diff
-       "Jungle Leaves": {
+       "Red Wood Gauntlets": {
```

#### 391. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2066` → after: `L2371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2371) · [Before (L2066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2066)

```diff
-           translationKey: "item:jungleLeaves"
+           translationKey: "item:redWoodGauntlets"
```

#### 392. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2068-L2076` → after: `L2373-L2378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2373-L2378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2373-L2378) · [Before (L2068-L2076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2068-L2076)

```diff
-         ttb: 350,
-         textureInfo: "leaves_jungle",
-         harvestType: "cuttable"
-       },
-       Pumpkin_placeholder: {
-         ttb: 1200,
-         textureInfo: "pumpkin_face_on",
-         harvestType: "wood",
-         UH: [14, 10, 4]
+         type: "GrayscaleArmour",
+         textureInfo: "wood_gauntlets",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .06
```

#### 393. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2078` → after: `L2380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2380) · [Before (L2078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2078)

```diff
-       Watermelon: {
+       "Black Wood Helmet": {
```

#### 394. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2080` → after: `L2382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2382) · [Before (L2080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2080)

```diff
-           translationKey: "item:watermelon"
+           translationKey: "item:blackWoodHelmet"
```

#### 395. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2082-L2107` → after: `L2384-L2389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2384-L2389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2384-L2389) · [Before (L2082-L2107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2082-L2107)

```diff
-         ttb: 1200,
-         textureInfo: ["watermelon_side", "watermelon_top"],
-         texturePerSide: [0, 0, 1, 1, 0, 0],
-         harvestType: "wood"
-       },
-       ...OZ,
-       "UNUSED BLOCK TYPE": {
-         ttb: 450,
-         textureInfo: "glass_silver",
-         transTex: !0,
-         harvestType: "wood",
-         soundType: {
-           break: "glass",
-           place: "stone"
-         }
-       },
- ... (10 more removed lines; see GitHub link above)
+         type: "GrayscaleArmour",
+         textureInfo: "wood_helmet",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .07
```

#### 396. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2109` → after: `L2391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2391) · [Before (L2109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2109)

```diff
-       Water: {
+       "Black Wood Chestplate": {
```

#### 397. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2111` → after: `L2393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2393) · [Before (L2111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2111)

```diff
-           translationKey: "item:water"
+           translationKey: "item:blackWoodChestplate"
```

#### 398. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2113-L2122` → after: `L2395-L2400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2395-L2400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2395-L2400) · [Before (L2113-L2122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2113-L2122)

```diff
-         textureInfo: (0, yZ.y)(),
-         iC: !0,
-         drops: null,
-         harvestType: "rock"
-       },
-       "Invisible Solid": {
-         ttb: 3e3,
-         textureInfo: "invisible_solid",
-         transTex: !0,
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_chestplate",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .13
```

#### 399. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2124` → after: `L2402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2402) · [Before (L2124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2124)

```diff
-       Bricks: {
+       "Black Wood Leggings": {
```

#### 400. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2126` → after: `L2404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2404) · [Before (L2126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2126)

```diff
-           translationKey: "item:bricks"
+           translationKey: "item:blackWoodLeggings"
```

#### 401. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2128-L2130` → after: `L2406-L2411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2406-L2411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2406-L2411) · [Before (L2128-L2130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2128-L2130)

```diff
-         ttb: 2400,
-         textureInfo: "brick",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_leggings",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .1
```

#### 402. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2132` → after: `L2413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2413) · [Before (L2132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2132)

```diff
-       "Stone Bricks": {
+       "Black Wood Boots": {
```

#### 403. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2134` → after: `L2415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2415) · [Before (L2134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2134)

```diff
-           translationKey: "item:stoneBricks"
+           translationKey: "item:blackWoodBoots"
```

#### 404. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2136-L2138` → after: `L2417-L2422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2417-L2422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2417-L2422) · [Before (L2136-L2138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2136-L2138)

```diff
-         ttb: 1800,
-         textureInfo: "stonebrick",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_boots",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .05
```

#### 405. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2140` → after: `L2424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2424) · [Before (L2140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2140)

```diff
-       "Dark Red Brick": {
+       "Black Wood Gauntlets": {
```

#### 406. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2142` → after: `L2426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2426) · [Before (L2142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2142)

```diff
-           translationKey: "item:darkRedBrick"
+           translationKey: "item:blackWoodGauntlets"
```

#### 407. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2144-L2146` → after: `L2428-L2433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2428-L2433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2428-L2433) · [Before (L2144-L2146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2144-L2146)

```diff
-         ttb: 2400,
-         textureInfo: "nether_brick",
-         harvestType: "rock"
+         type: "GrayscaleArmour",
+         textureInfo: "wood_gauntlets",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !1,
+         armourReduction: .06
```

#### 408. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2148` → after: `L2435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2435) · [Before (L2148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2148)

```diff
-       "Dark Red Stone": {
+       Shears: {
```

#### 409. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2150` → after: `L2437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2437) · [Before (L2150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2150)

```diff
-           translationKey: "item:darkRedStone"
+           translationKey: "item:shears"
```

#### 410. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2152-L2154` → after: `L2439-L2447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2439-L2447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2439-L2447) · [Before (L2152-L2154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2152-L2154)

```diff
-         ttb: 1200,
-         textureInfo: "netherrack",
-         harvestType: "rock"
+         type: "Tool",
+         textureInfo: "shears",
+         weight: 1,
+         heldItemScale: 1,
+         damage: 27,
+         stackable: !1,
+         harvests: "cuttable",
+         multiplier: 3,
+         level: 3
```

#### 411. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2156` → after: `L2449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2449) · [Before (L2156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2156)

```diff
-       "Block of Quartz": {
+       "Artisan Shears": {
```

#### 412. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2158` → after: `L2451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2451) · [Before (L2158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2158)

```diff
-           translationKey: "item:blockOfQuartz"
+           translationKey: "item:artisanShears"
```

#### 413. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2160-L2162` → after: `L2453-L2461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2453-L2461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2453-L2461) · [Before (L2160-L2162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2160-L2162)

```diff
-         ttb: 960,
-         textureInfo: "quartz_block_side",
-         harvestType: "rock"
+         type: "Tool",
+         textureInfo: "artisan_shears",
+         weight: 1,
+         heldItemScale: 1,
+         damage: 27,
+         stackable: !1,
+         harvests: "cuttable",
+         multiplier: 3,
+         level: 3
```

#### 414. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2164` → after: `L2463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2463) · [Before (L2164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2164)

```diff
-       "Chiseled Block of Quartz": {
+       Stick: {
```

#### 415. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2166` → after: `L2465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2465) · [Before (L2166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2166)

```diff
-           translationKey: "item:chiseledBlockOfQuartz"
+           translationKey: "item:stick"
```

#### 416. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2168-L2174` → after: `L2467-L2474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2467-L2474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2467-L2474) · [Before (L2168-L2174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2168-L2174)

```diff
-         ttb: 960,
-         textureInfo: "quartz_block_chiseled",
-         harvestType: "rock"
-       },
-       "Engraved Stone": {
-         displayName: {
-           translationKey: "item:engravedStone"
+         type: "Item",
+         textureInfo: "stick",
+         weight: 1,
+         heldItemScale: 1,
+         knockbackHorizontalScalar: 2,
+         knockbackVerticalScalar: 1.2,
+         description: {
+           translationKey: "item:stickDescription"
```

#### 417. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2176-L2178` → after: `L2476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2476) · [Before (L2176-L2178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2176-L2178)

```diff
-         ttb: 1800,
-         textureInfo: "stonebrick_carved",
-         harvestType: "rock"
+         stackable: !1
```

#### 418. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2180` → after: `L2478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2478) · [Before (L2180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2180)

```diff
-       "Mossy Stone Bricks": {
+       Coal: {
```

#### 419. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2182` → after: `L2480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2480) · [Before (L2182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2182)

```diff
-           translationKey: "item:mossyStoneBricks"
+           translationKey: "item:coal"
```

#### 420. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2184-L2186` → after: `L2482-L2486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2482-L2486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2482-L2486) · [Before (L2184-L2186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2184-L2186)

```diff
-         ttb: 1800,
-         textureInfo: "stonebrick_mossy",
-         harvestType: "rock"
+         type: "Item",
+         textureInfo: "coal",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0
```

#### 421. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2188` → after: `L2488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2488) · [Before (L2188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2188)

```diff
-       "Cracked Stone Bricks": {
+       "Raw Iron": {
```

#### 422. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2190` → after: `L2490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2490) · [Before (L2190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2190)

```diff
-           translationKey: "item:crackedStoneBricks"
+           translationKey: "item:rawIron"
```

#### 423. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2192-L2194` → after: `L2492-L2499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2492-L2499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2492-L2499) · [Before (L2192-L2194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2192-L2194)

```diff
-         ttb: 1800,
-         textureInfo: "stonebrick_cracked",
-         harvestType: "rock"
+         type: "Item",
+         textureInfo: "raw_iron",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0,
+         description: {
+           translationKey: "item:rawIronDescription"
+         }
```

#### 424. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2196` → after: `L2501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2501) · [Before (L2196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2196)

```diff
-       "Smooth Sandstone": {
+       "Iron Bar": {
```

#### 425. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2198` → after: `L2503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2503) · [Before (L2198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2198)

```diff
-           translationKey: "item:smoothSandstone"
+           translationKey: "item:ironBar"
```

#### 426. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2200-L2202` → after: `L2505-L2509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2505-L2509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2505-L2509) · [Before (L2200-L2202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2200-L2202)

```diff
-         ttb: 960,
-         textureInfo: "sandstone_top",
-         harvestType: "rock"
+         type: "Item",
+         textureInfo: "iron_ingot",
+         weight: 1,
+         heldItemScale: .5,
+         stackable: !0
```

#### 427. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2204` → after: `L2511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2511) · [Before (L2204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2204)

```diff
-       "Engraved Sandstone": {
+       "Iron Fragment": {
```

#### 428. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2206` → after: `L2513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2513) · [Before (L2206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2206)

```diff
-           translationKey: "item:engravedSandstone"
+           translationKey: "item:ironFragment"
```

#### 429. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2208-L2210` → after: `L2515-L2522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2515-L2522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2515-L2522) · [Before (L2208-L2210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2208-L2210)

```diff
-         ttb: 960,
-         textureInfo: "chiseled_sandstone",
-         harvestType: "rock"
+         type: "Item",
+         textureInfo: "iron_fragment",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0,
+         description: {
+           translationKey: "item:ironFragmentDescription"
+         }
```

#### 430. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2212` → after: `L2524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2524) · [Before (L2212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2212)

```diff
-       Ice: {
+       "Raw Gold": {
```

#### 431. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2214` → after: `L2526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2526) · [Before (L2214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2214)

```diff
-           translationKey: "item:ice"
+           translationKey: "item:rawGold"
```

#### 432. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2216-L2220` → after: `L2528-L2535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2528-L2535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2528-L2535) · [Before (L2216-L2220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2216-L2220)

```diff
-         ttb: 1200,
-         textureInfo: "ice",
-         harvestType: "rock",
-         harvestLevel: 0,
-         stoodOnSpeedMultiplier: 1.4
+         type: "Item",
+         textureInfo: "raw_gold",
+         weight: 1,
+         heldItemScale: 1,
+         stackable: !0,
+         description: {
+           translationKey: "item:rawGoldDescription"
+         }
```

#### 433. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2222` → after: `L2537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2537) · [Before (L2222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2222)

```diff
-       Obsidian: {
+       "Gold Bar": {
```

#### 434. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2224` → after: `L2539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2539) · [Before (L2224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2224)

```diff
-           translationKey: "item:obsidian"
+           translationKey: "item:goldBar"
```

#### 435. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2226-L2229` → after: `L2541-L2545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2541-L2545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2541-L2545) · [Before (L2226-L2229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2226-L2229)

```diff
-         ttb: 4e4,
-         textureInfo: "obsidian",
-         harvestType: "rock",
-         harvestLevel: 5
+         type: "Item",
+         textureInfo: "gold_ingot",
+         weight: 1,
+         heldItemScale: .5,
+         stackable: !0
```

#### 436. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2231` → after: `L2547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2547) · [Before (L2231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2231)

```diff
-       "Hay Bale": {
+       "Gold Fragment": {
```

#### 437. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2233` → after: `L2549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/101.js#L2549) · [Before (L2233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/101.js#L2233)

```diff
-           translationKey: "item:hayBale"
+           translationKey: "item:goldFragment"
```
