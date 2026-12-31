# Changed — Bundle Modifications Report (Part 120 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `120 / 210` (**323** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 119](part-119.md) · [Part 121 →](part-121.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/130.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/130.js` (637 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66)

#### 516. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16294-L16297` → after: `L13685-L13694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13685-L13694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13685-L13694) · [Before (L16294-L16297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16294-L16297)

```diff
-       key: "adminCommands",
-       kind: "boolean",
-       value: "true",
-       about: "true: admins get /kick, /tp, /tphere and /announce"
+       group: "enterBox",
+       code: "// Ready-made zones: whenEnterBox(corner1, corner2, onEnter, onLeave) calls onEnter(playerId) when a player comes into\n// the box between two corners, and onLeave(playerId) (if given) when they go out of it. One timer checks everyone a few\n// times a second, howeve … [truncated]
+       uses: ["repeatEvery", "isInBox"],
+       helpers: [{
+         name: "whenEnterBox",
+         category: "world",
+         signature: "whenEnterBox(corner1, corner2, onEnter, onLeave)",
+         about: "Runs onEnter(playerId) when a player comes into the box between two corners, and onLeave(playerId) (optional) when they go out of it: for zones, teleporter pads, AFK zones, shop or safe areas, a finish line. Not called for a player leaving the game. It checks a fe … [truncated]
+         example: "whenEnterBox([10, 0, 10], [12, 3, 12], (playerId) => api.setPosition(playerId, 100, 20, 100))"
+       }]
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16299-L16302` → after: `L13696-L13704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13696-L13704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13696-L13704) · [Before (L16299-L16302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16299-L16302)

```diff
-       key: "friendsOnly",
-       kind: "list",
-       value: "[]",
-       about: "names allowed in; anyone else is kicked when they join ([]: everyone can join)"
+       group: "findPlayer",
+       code: '// Ready-made findPlayer(nameStart): the id of the player whose name is, or else starts with, the text (capitals don\'t\n// matter, a leading @ is ignored), or null if nobody\'s does. For commands like /tp name.\nfunction findPlayer(nameStart) {\n\tlet wanted = Strin … [truncated]
+       helpers: [{
+         name: "findPlayer",
+         category: "players",
+         signature: "findPlayer(nameStart)",
+         about: "The id of the player whose name is, or else starts with, the text (capitals don't matter, a leading @ is ignored), or null if there is none, so always check for null. For commands like /tp name and /give name.",
+         example: 'addCommand("tp", (playerId, args) => { const friend = findPlayer(args[0]); if (friend) api.setPosition(playerId, ...api.getPosition(friend)) })'
+       }]
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16304-L16307` → after: `L13706-L13721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13706-L13721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13706-L13721) · [Before (L16304-L16307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16304-L16307)

```diff
-       key: "spawnProtectRadius",
-       kind: "number",
-       value: "10",
-       about: "blocks around spawnPosition that only admins can break or place (0: none)"
+       group: "randomEvents",
+       code: '// Ready-made random events: randomEvents(everySeconds, events) picks one of the events every few seconds (never the one\n// just before) and announces it. An event is { name, start, end, seconds }: start() runs when it begins, end() (if any)\n// when it is over, sec … [truncated]
+       uses: ["repeatEvery", "runLater", "announce"],
+       helpers: [{
+         name: "randomEvents",
+         category: "world",
+         signature: "randomEvents(everySeconds, events)",
+         about: 'Every few seconds picks one of the events (not the one just before), announces "Event: name!" and runs it. events is a list of { name, start, end, seconds }: start() runs when it begins; end() (optional) when it is over; seconds (optional) is how long it lasts, 30 … [truncated]
+         example: 'randomEvents(120, [{ name: "Double coins", seconds: 60, start: () => setCoinMultiplier(2), end: () => setCoinMultiplier(1) }, { name: "Meteor shower", start: () => itemRain(["Diamond"], 20, [0, 10, 0], 10) }, { name: "Low gravity", seconds: 30, start: () => { fo … [truncated]
+       }, {
+         name: "isEventOn",
+         category: "world",
+         signature: "isEventOn(name)",
+         about: "Whether the random event with that name (capitals don't matter) is on now; isEventOn() with no name says whether any is. Use it in your own code, e.g. in onPlayerJoin to give a player who joins during \"Low gravity\" its low gravity. An event that calls setCoinMul … [truncated]
+         example: 'if (isEventOn("Low gravity")) setAbility(playerId, "gravity", true)'
+       }]
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16309-L16312` → after: `L13723-L13738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13723-L13738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13723-L13738) · [Before (L16309-L16312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16309-L16312)

```diff
-       key: "killFeed",
-       kind: "boolean",
-       value: "false",
-       about: 'true: everyone is told who killed who, e.g. "Alice killed Bob", and when a player dies'
+       group: "leaderboard",
+       code: '// Ready-made leaderboard: showLeaderboard(title, getValue, count) shows the top players on everyone\'s sidebar, best\n// first, and a line for the player themselves if they are further down; getValue(playerId) gives a number. It updates\n// by itself every second, b … [truncated]
+       uses: ["setSidebar", "repeatEvery", "runLater"],
+       helpers: [{
+         name: "showLeaderboard",
+         category: "screen",
+         signature: "showLeaderboard(title, getValue, count)",
+         about: 'Shows the top count players (5 if left out, at most 10) for getValue(playerId), a number, best first, on everyone\'s sidebar under title, with a line "You: #7 ..." for a player further down. It keeps itself up to date every second and sits beside your other setSid … [truncated]
+         example: 'showLeaderboard("Top coins", (playerId) => getCoins(playerId), 5)'
+       }, {
+         name: "hideLeaderboard",
+         category: "screen",
+         signature: "hideLeaderboard(title)",
+         about: "Takes a leaderboard made with showLeaderboard off everyone's sidebar and stops updating it.",
+         example: 'hideLeaderboard("Top coins")'
+       }]
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16314-L16317` → after: `L13740-L13749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13740-L13749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13740-L13749) · [Before (L16314-L16317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16314-L16317)

```diff
-       key: "pvp",
-       kind: "string",
-       value: '"on"',
-       about: '"on": players can hurt each other; "off": they can\'t, anywhere'
+       group: "selling",
+       code: '// Ready-made selling: sellItems(playerId, prices) takes every one of each item in prices from the player\'s inventory and\n// gives coins for it, returning the coins earned (0 if they had none to sell). prices is { "Wheat": 5 } or [["Wheat", 5]],\n// coins for each  … [truncated]
+       uses: ["addCoins"],
+       helpers: [{
+         name: "sellItems",
+         category: "economy",
+         signature: "sellItems(playerId, prices)",
+         about: 'Takes every one of each item in prices from the player\'s inventory and gives coins (addCoins) for them: prices is { "Wheat": 5, "Carrot": 3 } or [["Wheat", 5]], the coins for each item. Returns the coins earned, 0 if they had nothing to sell, so tell the player.' … [truncated]
+         example: 'const earned = sellItems(playerId, { Wheat: 5, Carrot: 3 }); api.sendMessage(playerId, "Sold for " + earned + " coins")'
+       }]
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16319-L16322` → after: `L13751-L16046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13751-L16046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13751-L16046) · [Before (L16319-L16322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16319-L16322)

```diff
-       key: "respawnProtectSeconds",
-       kind: "number",
-       value: "0",
-       about: "seconds after respawning that other players can't hurt a player; Bloxd already gives 5, so use more (0: just those 5)"
+       group: "lava",
+       code: '// Ready-made rising lava: risingLava(corner1, corner2, everySeconds, block) fills the box between two corners [x, y, z]\n// one layer at a time from its lowest y, a new layer every few seconds (the first after the first few seconds), with\n// Lava unless another blo … [truncated]
+       uses: ["repeatEvery", "cancelTimer", "fillBox", "whenWorldLoaded"],
+       helpers: [{
+         name: "risingLava",
+         category: "world",
+         signature: "risingLava(corner1, corner2, everySeconds, block)",
+         about: 'Fills the box between two corners [x, y, z] one layer at a time from its lowest y, a new layer every everySeconds (the first one after the first everySeconds), with block ("Lava" if left out): rising lava, a flood. It only fills empty spots, so a parkour or buildi … [truncated]
+         example: "const lava = risingLava([0, 10, 0], [30, 40, 30], 8)"
+       }, {
+         name: "stopLava",
+         category: "world",
+         signature: "stopLava(handle, clear)",
+         about: "Stops a risingLava (the handle it returned). With clear true it also takes away the blocks it placed, and only those, e.g. for the next round. Returns nothing.",
+         example: "stopLava(lava, true)"
+       }]
+ ... (2280 more added lines; see GitHub link above)
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16324-L16327` → after: `L16048-L16305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R16048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L16048-L16305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L16048-L16305) · [Before (L16324-L16327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16324-L16327)

```diff
-       key: "noHostileMobs",
-       kind: "boolean",
-       value: "false",
-       about: "true: mobs that attack on sight don't spawn by themselves (mobs the code spawns still do)"
+       name: "progression",
+       kind: "feature",
+       title: "XP and levels",
+       category: "players",
+       summary: "Players earn XP (and coins for mobs) for kills, mobs, mining and time played, level up (each level needs more XP) and get a rank like [Pro] before their name in chat; /stats shows level, XP, kills and deaths",
+       keywords: ["xp", "exp", "experience", "level up", "levelup", "leveling", "levelling", "lvl", "progression", "rank", "ranks", "ranked", "rank up", "rankup", "chat tag", "chat tags", "tag in chat", "rank tag", "prefix", "bronze silver gold", "stats", "statistics", "kills and  … [truncated]
+       howItPlays: "Players get XP: xpPerKill for beating a player, xpPerMobKill for a mob (and coinsPerMobKill coins on top), xpPerBlockBroken for each block they break and xpPerMinutePlayed each minute. Level 1 needs levelXpBase XP to level up, and each level after needs levelXp … [truncated]
+       settings: [{
+         key: "xpPerKill",
+         kind: "number",
+         value: "20",
+         about: "XP for beating another player (0: none)"
+       }, {
+         key: "xpPerMobKill",
+         kind: "number",
+         value: "10",
+ ... (242 more added lines; see GitHub link above)
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16329-L16337` → after: `L16307-L16438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R16307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L16307-L16438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L16307-L16438) · [Before (L16329-L16337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16329-L16337)

```diff
-       key: "payCommand",
-       kind: "boolean",
-       value: "false",
-       about: "true: /pay <name> <amount> gives some of a player's coins to another player (coins another prefab or addCoins gives; a world without coins says so)"
-     }],
-     code: '// Server basics: a welcome message and the rules when a player joins, /rules, /spawn, /tpa to visit a friend, admin\n// commands (/kick, /tp, /tphere, /announce) for the names in admins, a friends-only list, and spawn protection.\nconst tpaRequests = {}\n// When each  … [truncated]
-     changeable: [{
-       name: "isAdmin",
-       about: "who counts as an admin, e.g. also players with a saved VIP value"
+       name: "kitSelector",
+       kind: "feature",
+       title: "Kit selector",
+       category: "players",
+       summary: "Players pick a kit (Archer, Tank, Mage...) with /kit <name>, /kits lists them, and they get it when they join and each time they respawn, armour put on. Kits can cost coins or need a level to unlock, and a wait between picks can be set",
+       keywords: ["battlegrounds", "kit selector", "kitselector", "kit select", "select kit", "choose kit", "choose a kit", "pick kit", "pick a kit", "kits", "kit", "classes", "class", "clases", "roles", "loadout", "loadouts", "archer", "tank", "mage", "wizard", "warrior", "kit pv … [truncated]
+       howItPlays: "Each kit in kits is a name and its items. /kits lists them; /kit Tank picks one (by name or number). Every player starts with defaultKit and gets their kit when they join and each time they respawn, armour in it put on them, replacing what they had. With change … [truncated]
+       settings: [{
+         key: "kits",
+         kind: "list",
+         names: "item",
+         value: '[["Archer", [["Iron Bow", 1], ["Arrow", 32], ["Stone Sword", 1], ["Bread", 5]]], ["Tank", [["Iron Sword", 1], ["Diamond Chestplate", 1], ["Diamond Leggings", 1], ["Iron Helmet", 1], ["Bread", 5]]], ["Mage", [["Stone Sword", 1], ["Splash Instant Damage Potion", 4], … [truncated]
+         about: 'the kits, each [kit name, [[item, amount], ...]]; armour in a kit is put on. A kit can end with what unlocks it: { cost: 100 } coins to buy it once, { level: 5 } a level to reach (from the XP and levels prefab), or both: ["Tank", [["Iron Sword", 1]], { cost: 100,  … [truncated]
+       }, {
+         key: "defaultKit",
+         kind: "string",
+ ... (116 more added lines; see GitHub link above)
```

#### 524. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16339-L16382` → after: `L16440-L16714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R16440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L16440-L16714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L16440-L16714) · [Before (L16339-L16382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16339-L16382)

```diff
-       name: "adminCommand",
-       about: "the admin commands and what each does: add /heal, /give or /fly"
-     }],
-     setup: "Put your own Bloxd name in admins to get the admin commands, and set spawnPosition to where players should start."
-   }];
-   var Xm = Qm(55355),
-     Om = Qm(55280),
-     nm = Qm(55175),
-     gm = Qm.n(nm);
- 
-   function Ym(mm) {
-     const {
-       file: xm,
-       hasErrors: Qm
-     } = (0, Om.j)(`(${mm})`), am = xm.statements[0];
-     if (Qm || 1 !== xm.statements.length || !am || !gm().isExpressionStatement(am)) return null;
- ... (28 more removed lines; see GitHub link above)
+       name: "luckyBlocks",
+       kind: "feature",
+       title: "Lucky blocks",
+       category: "world",
+       summary: "Breaking a lucky block gives a random surprise: items, coins, a mob or a short effect, told to the player",
+       keywords: ["mystery box", "lucky", "lucky block", "lucky blocks", "luckyblock", "luck", "luky", "surprise", "mystery block", "loot", "chance", "gamble", "prize"],
+       howItPlays: "Breaking a luckyBlock gives one random reward, every one equally likely: one of rewardItems, rewardCoins coins, one of rewardMobs appearing on the spot, or one of rewardEffects for effectSeconds. The player is told what they got. The block drops nothing else.",
+       settings: [{
+         key: "luckyBlock",
+         kind: "block",
+         value: '"Lucky Block"',
+         about: "breaking this block gives a random reward"
+       }, {
+         key: "rewardItems",
+         kind: "list",
+         names: "item",
+ ... (259 more added lines; see GitHub link above)
```

#### 525. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16391-L16406` → after: `L16723-L16754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R16723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L16723-L16754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L16723-L16754) · [Before (L16391-L16406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16391-L16406)

```diff
-     }(xm.startsWith("{") ? xm : `{${xm}}`);
-     if (Qm) return Qm;
-     const am = [];
-     let Xm = null,
-       Om = 0;
-     const nm = xm.startsWith("{") ? xm.replace(/^\{/, "").replace(/\}\s*$/, "") : xm;
-     for (const gm of nm.split("\n")) {
-       var cm, Km, ym, Fm;
-       const mm = /\/\//.exec(gm.replace(em, (mm => " ".repeat(mm.length)))),
-         xm = (mm ? gm.slice(0, mm.index) : gm).trim();
-       if ("" === xm) continue;
-       if (Xm && Om > 0) Xm[1] += `\n${xm}`;
-       else {
-         const mm = /^["']?([A-Za-z_$][\w$]*)["']?\s*[:=]\s*(.*)$/.exec(xm.replace(/^[-*\u2022]\s*/, ""));
-         if (!mm) continue;
-         Xm = [mm[1], mm[2]], am.push(Xm)
+     }
+     const MU = /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g;
+ 
+     function KU(UU) {
+       const pU = UU.trim();
+       if ("" === pU) return [];
+       if (pU.startsWith("{")) try {
+         const UU = JSON.parse(pU);
+         if (UU && "object" === typeof UU && !Array.isArray(UU)) return Object.entries(UU).map((UU => {
+           let [pU, aU] = UU;
+           return [pU, JSON.stringify(aU)]
+         }))
+       } catch {}
+       const aU = nU(pU.startsWith("{") ? pU : `{${pU}}`);
+       if (aU) return aU;
+       const EU = [];
+ ... (16 more added lines; see GitHub link above)
```

#### 526. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16408-L16409` → after: `L16756-L16759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R16756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L16756-L16759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L16756-L16759) · [Before (L16408-L16409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16408-L16409)

```diff
-       const Qm = xm.replace(em, "");
-       Om = Math.max(0, Om + (null !== (cm = null === (Km = Qm.match(/[[{(]/g)) || void 0 === Km ? void 0 : Km.length) && void 0 !== cm ? cm : 0) - (null !== (ym = null === (Fm = Qm.match(/[\]})]/g)) || void 0 === Fm ? void 0 : Fm.length) && void 0 !== ym ? ym : 0))
+       return EU.map((UU => {
+         let [pU, aU] = UU;
+         return [pU, aU.trim().replace(/[,;]\s*$/, "")]
+       }))
```

#### 527. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16411-L16439` → after: `L16761-L16804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R16761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L16761-L16804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L16761-L16804) · [Before (L16411-L16439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16411-L16439)

```diff
-     return am.map((mm => {
-       let [xm, Qm] = mm;
-       return [xm, Qm.trim().replace(/[,;]\s*$/, "")]
-     }))
-   }
- 
-   function bm(mm, xm, Qm) {
-     const am = "string" === mm.kind || "block" === mm.kind || "item" === mm.kind || "mob" === mm.kind;
-     let Xm = Ym(xm),
-       Om = xm;
-     var nm;
-     if (Xm && cm(Xm) || !am || (nm = xm, Om = JSON.stringify(nm.replace(/^["'`]|["'`]$/g, "")), Xm = Ym(Om)), !Xm || !cm(Xm)) return {
-       problem: `${mm.key} must be a plain value like ${mm.value}, not ${xm}`
-     };
-     if ("number" === mm.kind && !Km(Xm)) return {
-       problem: `${mm.key} must be a number, like ${mm.value}`
- ... (13 more removed lines; see GitHub link above)
+ 
+     function VU(UU, pU, aU) {
+       const EU = "string" === UU.kind || "block" === UU.kind || "item" === UU.kind || "mob" === UU.kind;
+       let cU = sU(pU),
+         XU = pU;
+       var dU;
+       if (cU && hU(cU) || !EU || (dU = pU, XU = JSON.stringify(dU.replace(/^["'`]|["'`]$/g, "")), cU = sU(XU)), !cU || !hU(cU)) return {
+         problem: `${UU.key} must be a plain value like ${UU.value}, not ${pU}`
+       };
+       if ("number" === UU.kind && !DU(cU)) return {
+         problem: `${UU.key} must be a number, like ${UU.value}`
+       };
+       if ("boolean" === UU.kind && cU.kind !== HU().SyntaxKind.TrueKeyword && cU.kind !== HU().SyntaxKind.FalseKeyword) return {
+         problem: `${UU.key} must be true or false`
+       };
+       if ("position" === UU.kind && !vU(cU) && (cU.kind !== HU().SyntaxKind.NullKeyword || "null" !== UU.value)) return {
+ ... (28 more added lines; see GitHub link above)
```

#### 528. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16465` → after: `L16830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R16830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L16830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L16830) · [Before (L16465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16465)

```diff
-             nm = Om ? Fm.get(null !== (xm = ym(Om.initializer)) && void 0 !== xm ? xm : "") : void 0;
+             dU = XU ? nU.get(null !== (pU = AU(XU.initializer)) && void 0 !== pU ? pU : "") : void 0;
```

#### 529. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16474` → after: `L16839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R16839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L16839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L16839) · [Before (L16474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16474)

```diff
-         const mm = null !== (Vm = ym(gm)) && void 0 !== Vm ? Vm : "",
+         const UU = null !== (KU = AU(HU)) && void 0 !== KU ? KU : "",
```

#### 530. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16478-L16480` → after: `L16843-L16845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R16843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L16843-L16845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L16843-L16845) · [Before (L16478-L16480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16478-L16480)

```diff
-           const xm = Xm.named ? `item: ${JSON.stringify(Xm.item)}` : `item: ${JSON.stringify(Xm.item)}, name: ${JSON.stringify(mm)}`;
-           Km.unshift(`"${mm}" isn't an item, so it is a ${Xm.item}${Xm.named?"":` named "${mm}"`}`), cm = `${cm.slice(0,Xm.property.getStart()-Ym)}${xm}${cm.slice(Xm.property.getEnd()-Ym)}`
-         } else null === xm ? em.unshift(`"${mm}"`) : xm !== mm && (Km.unshift(`"${mm}" is "${xm}"`), cm = `${cm.slice(0,gm.getStart()-Ym)}${JSON.stringify(xm)}${cm.slice(gm.getEnd()-Ym)}`)
+           const pU = cU.named ? `item: ${JSON.stringify(cU.item)}` : `item: ${JSON.stringify(cU.item)}, name: ${JSON.stringify(UU)}`;
+           DU.unshift(`"${UU}" isn't an item, so it is a ${cU.item}${cU.named?"":` named "${UU}"`}`), hU = `${hU.slice(0,cU.property.getStart()-sU)}${pU}${hU.slice(cU.property.getEnd()-sU)}`
+         } else null === pU ? vU.unshift(`"${UU}"`) : pU !== UU && (DU.unshift(`"${UU}" is "${pU}"`), hU = `${hU.slice(0,HU.getStart()-sU)}${JSON.stringify(pU)}${hU.slice(HU.getEnd()-sU)}`)
```

#### 531. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16482-L16485` → after: `L16847-L16849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R16847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L16847-L16849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L16847-L16849) · [Before (L16482-L16485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16482-L16485)

```diff
-       if (em.length > 0) return {
-         problem: `${em.join(", ")} ${1===em.length?"item"===Qm?"isn't an":"isn't a":"aren't"} ${Qm} name${1===em.length?"":"s"}, so ${mm.key} kept ${mm.value}`
-       };
-       return {
+       return vU.length > 0 ? {
+         problem: `${vU.join(", ")} ${1===vU.length?"item"===aU?"isn't an":"isn't a":"aren't"} ${aU} name${1===vU.length?"":"s"}, so ${UU.key} kept ${UU.value}`
+       } : {
```

#### 532. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16491-L16505` → after: `L16855-L17358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R16855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L16855-L17358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L16855-L17358) · [Before (L16491-L16505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16491-L16505)

```diff
-     }(mm, Xm, mm.names, Qm);
-     if (am) {
-       const xm = ym(Xm);
-       if (null === xm) return {
-         problem: `${mm.key} must be text in quotes, like ${mm.value}`
-       };
-       if (("block" === mm.kind || "item" === mm.kind || "mob" === mm.kind) && Qm) {
-         const am = Qm(mm.kind, xm);
-         if (null === am) return {
-           problem: `"${xm}" isn't ${"item"===mm.kind?"an":"a"} ${mm.kind} name, so ${mm.key} kept ${mm.value}`
-         };
-         if (am !== xm) return {
-           value: JSON.stringify(am),
-           fixed: `"${xm}" is "${am}"`
-         }
+     }
+ 
+     function CU(UU, pU, aU) {
+       const EU = new Map,
+         cU = [],
+         XU = [],
+         dU = new Map(UU.settings.map((UU => [UU.key.toLowerCase(), UU])));
+       for (const [HU, sU] of KU(pU)) {
+         const pU = dU.get(HU.toLowerCase());
+         if (!pU) {
+           cU.push(`${UU.name} has no setting ${HU}`);
+           continue
+         }
+         if (/^CONFIG\.\w+$/.test(sU.trim())) continue;
+         const hU = VU(pU, sU, aU);
+         "problem" in hU ? cU.push(hU.problem) : (EU.set(pU.key, hU.value), hU.fixed && XU.push(hU.fixed))
+ ... (488 more added lines; see GitHub link above)
```

#### 533. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16508-L16529` → after: `L17361-L17371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R17361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L17361-L17371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L17361-L17371) · [Before (L16508-L16529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16508-L16529)

```diff
-     return {
-       value: Xm.getText()
-     }
-   }
-   const Vm = am,
-     Dm = new Map([
-       ["parkour", "parkour, obbies and races to a finish"],
-       ["pvp", "fighting other players: arenas, kills, last one standing"],
-       ["teams", "teams against each other"],
-       ["survival", "surviving mobs, zombies and waves"],
-       ["tag", "tag, infection, hide and seek: one side chases the other"],
-       ["economy", "coins, shops, upgrades and saved progress"],
-       ["rounds", "lobbies, countdowns and rounds that start and end"],
-       ["building", "building and changing blocks"],
-       ["world", "places, areas and random picks in the world"],
-       ["players", "players' items, health, scores and teleports"],
- ... (6 more removed lines; see GitHub link above)
+   },
+   55962: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => HU,
+       f: () => sU,
+       h: () => hU
+     });
+     const EU = 5,
+       cU = 90,
+       XU = /\b(?:game|minigame|tycoon|rpg|simulator|obby|shop|store|upgrades?|levels?|rounds?|teams?|quests?|leaderboards?|lobby|economy|inventory|bosse?s?|waves?|missions?)\b/gi,
+       dU = /,|\band\b|\bthen\b|\bplus\b|\bwith\b|\balso\b/gi;
```

#### 534. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16531-L16535` → after: `L17373-L17379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R17373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L17373-L17379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L17373-L17379) · [Before (L16531-L16535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16531-L16535)

```diff
-   function Pm(mm) {
-     var xm;
-     const Qm = um(mm);
-     return null !== (xm = Vm.find((mm => um(mm.name) === Qm || um(mm.title) === Qm))) && void 0 !== xm ? xm : null
-   }
+     function HU(UU) {
+       var pU, aU;
+       const EU = UU.trim().split(/\s+/).length,
+         cU = new Set((null !== (pU = UU.match(XU)) && void 0 !== pU ? pU : []).map((UU => UU.toLowerCase().replace(/s$/, "")))).size,
+         HU = (null !== (aU = UU.match(dU)) && void 0 !== aU ? aU : []).length;
+       return cU >= 2 && HU >= 2 || EU >= 30 && HU >= 3
+     }
```

#### 535. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16537-L16540` → after: `L17381-L17384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R17381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L17381-L17384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L17381-L17384) · [Before (L16537-L16540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16537-L16540)

```diff
-   function tm(mm) {
-     var xm;
-     return null !== (xm = Xm.c.find((xm => xm.name === mm))) && void 0 !== xm ? xm : null
-   }
+     function sU(UU) {
+       const pU = UU.split(/\n|\|/).map((UU => UU.replace(/^\s*(?:[-*\u2022]|\d+[.)]|step\s*\d+[:.)]?)\s*/i, "").replace(/\s+/g, " ").trim())).filter((UU => "" !== UU)).slice(0, EU).map((UU => UU.length > cU ? `${UU.slice(0,cU-1).trimEnd()}\u2026` : UU));
+       return pU.length >= 2 ? pU : []
+     }
```

#### 536. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16542-L16549` → after: `L17386-L17429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R17386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L17386-L17429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L17386-L17429) · [Before (L16542-L16549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16542-L16549)

```diff
-   function Jm(mm) {
-     let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
-     const Qm = function(mm) {
-       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
-       return 0 === mm.length ? "" : `const CONFIG = {\n${mm.map((mm=>{var Qm;return`\t${mm.key}: ${null!==(Qm=xm.get(mm.key))&&void 0!==Qm?Qm:mm.value}, // ${mm.about}`})).join("\n")}\n}`
-     }(mm.settings, xm);
-     return `${""===Qm?"":`${Qm}\n\n`}${mm.code.trim()}\n`
-   }
+     function hU(UU, pU) {
+       const aU = UU.map(((UU, aU) => `${aU+1}. ${UU}${aU<pU?" (built)":""}`)).join("\n");
+       return `Build step ${pU+1} of our plan now: ${UU[pU]}\nThe whole plan:\n${aU}\nBuild only step ${pU+1}, keeping what earlier steps built, so I can try it before the next.`
+     }
+   },
+   55904: (UU, pU, aU) => {
+     aU.d(pU, {
+       A: () => lU,
+       d: () => BU,
+       h: () => PU,
+       j: () => xU,
+       m: () => WU,
+       q: () => VU,
+       t: () => FU,
+       u: () => RU,
+       w: () => rU
+ ... (28 more added lines; see GitHub link above)
```

#### 537. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16551-L16590` → after: `L17431-L17447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R17431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L17431-L17447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L17431-L17447) · [Before (L16551-L16590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16551-L16590)

```diff
-   function Am(mm) {
-     const xm = [],
-       Qm = new Set,
-       am = mm => {
-         const Xm = tm(mm);
-         if (Xm && !Qm.has(Xm.group)) {
-           Qm.add(Xm.group);
-           for (const mm of null !== (Om = Xm.uses) && void 0 !== Om ? Om : []) {
-             var Om;
-             am(mm)
-           }
-           xm.push(Xm)
-         }
-       };
-     for (const Xm of mm) am(Xm);
-     return xm
- ... (24 more removed lines; see GitHub link above)
+     function TU(UU, pU, aU) {
+       const XU = UU.some((UU => "fetch_url" === UU.name)),
+         dU = {
+           view_file: `To see another of their files from the list, before you change it:\n${pU("view_file",{path:"shop.js"})}`,
+           view_world_code: `To see World Code, so you can change it yourself:\n${pU("view_world_code",{})}`,
+           view_chunk: `To see the blocks around the player (or give a position "x y z" for another chunk near them):\n${pU("view_chunk",{})}`,
+           view_game_state: `To see where the player is, their health, what they hold and carry, and the players and mobs near them:\n${pU("view_game_state",{})}`,
+           fetch_url: `To read the docs: ${EU.l} lists every docs page with its link. Read it, then the page you need (for a long page, the part that has it):\n${pU("fetch_url",{url:EU.l})}`,
+           get_docs: XU ? `Or, for a name you already know, read its docs in full, or list every api method, callback or client option by name (${sU.h}):\n${pU("get_docs",{name:"setClientOption"})}\n${pU("get_docs",{list:"callbacks"})}` : `To read the full docs of an api method, c … [truncated]
+           find_names: `To find the exact names of blocks, items or mobs:\n${pU("find_names",{words:"gold sword"})}`,
+           view_errors: `To see all the errors their world showed, not only the newest:\n${pU("view_errors",{})}`,
+           list_prefabs: `To see the prefabs for one kind of game, and the ready-made functions for it:\n${pU("list_prefabs",{category:"pvp"})}`,
+           view_prefab: `To see one prefab in full, every setting and the functions to replace to change it, before you use it:\n${pU("view_prefab",{name:"parkour"})}`
+         },
+         HU = UU.flatMap((UU => {
+           const pU = dU[UU.name];
+ ... (1 more added lines; see GitHub link above)
```

#### 538. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16592-L16600` → after: `L17449-L17515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R17449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L17449-L17515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L17449-L17515) · [Before (L16592-L16600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16592-L16600)

```diff
-       let gm = !1;
-       for (const xm of Am(nm)) {
-         const Ym = (0, Om.i)(Qm, xm.code, {
-           owner: xm.group,
-           chainCallbacks: !0
-         });
-         Ym && Ym.text !== Qm && (Qm = Ym.text, gm = !0, mm.has(xm.name) || am.push(...Xm.c.filter((mm => mm.group === xm.group && nm.includes(mm.name))).map((mm => mm.name))))
-       }
-       if (!gm) break
+       return 0 === HU.length ? aU ? "\nYou have looked things up as many times as you can: answer now with what you found." : "" : `\nIf you need to see something before you can answer well, look it up first: answer with only look-up calls, no other words and no code, and you are … [truncated]
+     }
+     const fU = `You looked at World Code: its files are below, their paths starting ${XU.i}. Put the part of the request that needs World Code (a callback, or something that happens without a click) straight into World Code with the same calls, its path exactly as shown, e.g. ${X … [truncated]
+ 
+     function WU(UU, pU, aU, EU) {
+       var cU, dU, sU, hU;
+       let {
+         hasWorldCodeFiles: vU,
+         hasLookedUp: AU,
+         movesToWorldCode: nU,
+         listedPrefabs: KU,
+         guidesToPrefabs: VU,
+         callStyle: bU = (0, HU.t)(aU),
+         fencesCalls: rU = !1,
+         entryPath: WU = "index.js"
+       } = EU;
+ ... (51 more added lines; see GitHub link above)
```

#### 539. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16602-L16604` → after: `L17517-L17537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R17517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L17517-L17537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L17517-L17537) · [Before (L16602-L16604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16602-L16604)

```diff
-     return {
-       text: Qm,
-       added: [...new Set(am)]
+ 
+     function IU(UU) {
+       var pU, aU, EU;
+       return {
+         codeBlock: !0 === UU.codeBlock,
+         hasCode: "" !== (null !== (pU = UU.files[null !== (aU = UU.activePath) && void 0 !== aU ? aU : ""]) && void 0 !== pU ? pU : "").trim(),
+         hasBigFile: Object.values(UU.files).some((UU => UU.length > MU)),
+         wantsExport: (0, HU.s)(UU.request),
+         canAsk: !0 === UU.canAsk,
+         canRemember: !0 === (null === (EU = UU.about) || void 0 === EU ? void 0 : EU.canRemember),
+         isBigRequest: (0, dU.b)(UU.request),
+         canLookUp: !0 === UU.canLookUp,
+         hasOtherFiles: Object.keys(UU.files).length > 1,
+         hasErrors: UU.errors.length > 0,
+         canChangeWorldCode: !0 === UU.canChangeWorldCode,
+         hasWorldCodeFiles: Object.keys(UU.files).some(XU.g),
+ ... (5 more added lines; see GitHub link above)
```

#### 540. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16608-L16611` → after: `L17540-L17542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R17540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L17540-L17542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L17540-L17542) · [Before (L16608-L16611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16608-L16611)

```diff
-   function rm(mm, xm, Qm, am) {
-     const Xm = Pm(xm);
-     return Xm ? fm(mm, Xm, Qm, am) : {
-       error: `There is no prefab called ${xm}. The prefabs are: ${Vm.map((mm=>mm.name)).join(", ")}.`
+     function ZU(UU) {
+       var pU;
+       return null !== (pU = UU.prefabs) && void 0 !== pU ? pU : hU.c
```

#### 541. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16615-L16620` → after: `L17545-L17547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R17545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L17545-L17547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L17545-L17547) · [Before (L16615-L16620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16615-L16620)

```diff
-   function dm(mm, xm) {
-     const Qm = [...(0, Om.t)(xm.code)].filter((mm => "CONFIG" !== mm && !(0, Om.h)(mm)));
-     if (0 === Qm.length) return mm.includes(xm.code.trim().slice(0, 80));
-     const am = (0, Om.r)(mm) ? (0, Om.t)(mm) : new Set;
-     return 2 * Qm.filter((mm => am.has(mm))).length >= Qm.length
-   }
+     function xU(UU, pU) {
+       return "deepseek" === pU ? (0, HU.d)(!0 === UU.codeBlock) : (0, HU.p)(IU(UU))
+     }
```

#### 542. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16622-L16635` → after: `L17549-L17557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R17549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L17549-L17557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L17549-L17557) · [Before (L16622-L16635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16622-L16635)

```diff
-   function sm(mm) {
-     const xm = /^const CONFIG = \{\n([\s\S]*?)\n\}/m.exec(mm.code);
-     return xm ? xm[1].split("\n").flatMap((mm => {
-       const xm = /^\t(\w+): (.+?), \/\/ (.*)$/.exec(mm);
-       if (!xm) return [];
-       const [, Qm, am, Xm] = xm;
-       return [{
-         key: Qm,
-         kind: /^-?\d/.test(am) ? "number" : "true" === am || "false" === am ? "boolean" : am.startsWith("[") ? "list" : "string",
-         value: am,
-         about: Xm
-       }]
-     })) : []
-   }
+     function zU(UU, pU) {
+       var aU, EU;
+       const cU = IU(UU),
+         XU = !0 === cU.canLookUp,
+         dU = (null !== (aU = null === (EU = UU.lookups) || void 0 === EU ? void 0 : EU.length) && void 0 !== aU ? aU : 0) > 0,
+         HU = !0 === cU.hasWorldCodeFiles,
+         sU = [cU.hasCode ? "" : "No open file has code, so don't call edit_code_in_place.", cU.hasBigFile ? "" : "Every file is short, so change them with write_file or replace_function, not edit_file.", XU ? "" : dU ? "You have looked things up as many times as you can: answer n … [truncated]
+       return sU.length > 0 ? `\n\nFor this request: ${sU.join(" ")}` : ""
+     }
```

#### 543. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16637-L16681` → after: `L17559-L17673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R17559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L17559-L17673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L17559-L17673) · [Before (L16637-L16681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16637-L16681)

```diff
-   function Gm(mm) {
-     const xm = new Set(mm.settings.map((mm => mm.key))),
-       Qm = new Map;
-     for (const am of Am((0, Om.p)(mm.code)))
-       for (const mm of sm(am)) xm.has(mm.key) || Qm.set(mm.key, mm);
-     return [...Qm.values()]
-   }
- 
-   function fm(mm, xm, Qm, am) {
-     const Xm = Gm(xm),
-       nm = function(mm, xm, Qm) {
-         const am = new Map,
-           Xm = [],
-           Om = [],
-           nm = new Map(mm.settings.map((mm => [mm.key.toLowerCase(), mm])));
-         for (const [gm, Ym] of Fm(xm)) {
- ... (29 more removed lines; see GitHub link above)
+     function BU(UU, pU) {
+       var aU, EU, cU, XU, dU, sU;
+       let MU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vU,
+         {
+           docsInTurn: VU = !1,
+           jM: CU = !1
+         } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const rU = "deepseek" === MU.format,
+         TU = Object.values(pU.files).join("\n"),
+         fU = pU.history.slice(-2).map((UU => UU.text)).join("\n"),
+         qU = `${pU.request}\n${fU}\n${pU.errors.join("\n")}`,
+         lU = !0 === pU.looksUpDocs,
+         RU = lU && !0 === pU.canLookUp ? [] : UU.find(qU, TU, AU),
+         FU = UU.matchItemAndBlockNames(qU, nU),
+         BU = !0 === pU.codeBlock,
+         uU = BU ? "myId" : "playerId",
+ ... (99 more added lines; see GitHub link above)
```

#### 544. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16683-L16972` → after: `L17675-L17678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R17675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L17675-L17678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L17675-L17678) · [Before (L16683-L16972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16683-L16972)

```diff
-     const cm = Tm(Ym.text);
-     return {
-       prefab: xm,
-       text: cm.text,
-       problems: nm.problems,
-       fixed: nm.fixed,
-       chained: Ym.chained,
-       helpers: cm.added
-     }
-   }
- 
-   function hm(mm) {
-     return `- ${mm.name}: ${mm.summary}. Settings: ${mm.settings.map((mm=>mm.key)).join(", ")}`
-   }
- 
-   function Um(mm) {
- ... (274 more removed lines; see GitHub link above)
+ 
+     function vU(UU) {
+       const pU = DU[UU ? "codeBlock" : "worldCode"];
+       return XU.k.filter((UU => pU.has(UU.name)))
```

#### 545. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16974-L16975` → after: `L17680-L17682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R17680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L17680-L17682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L17680-L17682) · [Before (L16974-L16975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16974-L16975)

```diff
-     list(mm) {
-       return this.load(mm)
+ 
+     function AU(UU, pU, aU) {
+       return EU.e[UU].formatCall(pU, aU)
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16977-L16978` → after: `L17684-L17686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R17684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L17684-L17686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L17684-L17686) · [Before (L16977-L16978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16977-L16978)

```diff
-     add(mm, xm) {
-       return this.update(mm, (mm => mm.includes(xm) || mm.length >= Xm ? mm : [...mm, xm]))
+ 
+     function nU(UU, pU, aU, cU) {
+       return EU.e[aU].declareTools(UU, pU, cU)
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16980-L16981` → after: `L17688-L17690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R17688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L17688-L17690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L17688-L17690) · [Before (L16980-L16981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16980-L16981)

```diff
-     remove(mm, xm) {
-       return this.update(mm, (mm => mm.filter((mm => mm !== xm))))
+ 
+     function MU(UU) {
+       return EU.e[UU].callStyle
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16983-L17388` → after: `L17692-L17729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R17692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L17692-L17729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L17692-L17729) · [Before (L16983-L17388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16983-L17388)

```diff
-     async update(mm, xm) {
-       var Qm;
-       const am = this.load(mm).then((async Qm => {
-         var am;
-         if (this.store.update) try {
-           return await this.store.update(this.storeKey(mm), (mm => xm(Vm(mm) ? mm.slice(0, Xm) : Qm)))
-         } catch {}
-         const Om = xm(null !== (am = await this.read(mm)) && void 0 !== am ? am : Qm);
-         return await this.store.setItem(this.storeKey(mm), Om).catch((() => !1)), Om
-       }));
-       this.RK.set(mm, am);
-       const Om = await am;
-       return null === (Qm = this.signal) || void 0 === Qm || Qm.post(mm), Om
-     }
-     read(mm) {
-       return this.store.getItem(this.storeKey(mm)).then((mm => Vm(mm) ? mm.slice(0, Xm) : null)).catch((() => null))
- ... (390 more removed lines; see GitHub link above)
+ 
+     function KU(UU, pU) {
+       return UU.map((UU => EU.e[pU].lookupResult(UU.tool, UU.about, UU.text))).join("\n\n")
+     }
+ 
+     function VU(UU, pU, aU, cU) {
+       return pU.map((pU => EU.e[cU].fileResult(pU, UU[pU], pU === aU))).join("\n\n")
+     }
+ 
+     function bU(UU) {
+       const pU = null === UU.path ? UU.tool : `${UU.tool} ${UU.path}`;
+       var aU;
+       if ("prefab" === UU.reason) return `${pU}: ${null!==(aU=UU.detail)&&void 0!==aU?aU:"the prefab couldn't go in."} Nothing changed.`;
+       if ("missingArgs" === UU.reason) return `${pU}: the call was missing an argument it needs, so nothing changed.`;
+       if ("placeholder" === UU.reason) return "write_file" === UU.tool ? `${pU}: the content was only "..." or had a line standing in for the rest, so nothing changed. Send the whole file, every line of it.` : `${pU}: the code had a line standing in for code left out ("// ... exi … [truncated]
+       if ("unread" === UU.reason) return `${pU}: you hadn't seen this code, so writing it whole could have lost what it has, and nothing changed. Make the change from its code, which ${null!==UU.path&&(0,cU.g)(UU.path)?"view_world_code":"view_file"} shows.`;
+ ... (22 more added lines; see GitHub link above)
```

#### 549. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17390-L17392` → after: `L17731-L17738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R17731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L17731-L17738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L17731-L17738) · [Before (L17390-L17392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17390-L17392)

```diff
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !0,
+       XU = Object.keys(cU).map((UU => `"${UU}"`)).join(", ").replace(/, ([^,]*)$/, " or $1"),
+       dU = {
+         type: "string",
+         description: "A few plain words for the creator on what this change does, under 80 characters"
+       },
+       HU = {
+         readOnlyHint: !0,
+         destructiveHint: !1,
```

#### 550. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17395-L17410` → after: `L17741-L17757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R17741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L17741-L17757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L17741-L17757) · [Before (L17395-L17410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17395-L17410)

```diff
-       }
-     }, {
-       name: "edit_file",
-       title: "Change part of a file",
-       description: "Changes one part of a file: the lines in search become the lines in replace",
-       inputSchema: {
-         type: "object",
-         properties: {
-           path: {
-             type: "string",
-             description: "The file's path, e.g. index.js"
-           },
-           why: nm,
-           search: {
-             type: "string",
-             description: "Lines to find, copied exactly from the current file"
+       },
+       sU = [{
+         name: "write_file",
+         title: "Write a file",
+         description: "Replaces a file with new code, or makes a new file",
+         inputSchema: {
+           type: "object",
+           properties: {
+             path: {
+               type: "string",
+               description: "The file's path, e.g. index.js"
+             },
+             why: dU,
+             content: {
+               type: "string",
+               description: "The whole new file"
+ ... (1 more added lines; see GitHub link above)
```

#### 551. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17412-L17415` → after: `L17759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R17759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L17759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L17759) · [Before (L17412-L17415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17412-L17415)

```diff
-           replace: {
-             type: "string",
-             description: "Lines to put instead"
-           }
+           required: ["path", "content"]
```

#### 552. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17417-L17434` → after: `L17761-L17786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R17761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L17761-L17786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L17761-L17786) · [Before (L17417-L17434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17417-L17434)

```diff
-         required: ["path", "search", "replace"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !0,
-         idempotentHint: !1,
-         openWorldHint: !1
-       }
-     }, {
-       name: "replace_function",
-       title: "Replace a function",
-       description: "Replaces one whole function or callback, found by its name, with new code; adds it at the end when the file has none by that name",
-       inputSchema: {
-         type: "object",
-         properties: {
-           path: {
- ... (2 more removed lines; see GitHub link above)
+         annotations: {
+           readOnlyHint: !1,
+           destructiveHint: !0,
+           idempotentHint: !0,
+           openWorldHint: !1
+         }
+       }, {
+         name: "edit_file",
+         title: "Change part of a file",
+         description: "Changes one part of a file: the lines in search become the lines in replace",
+         inputSchema: {
+           type: "object",
+           properties: {
+             path: {
+               type: "string",
+               description: "The file's path, e.g. index.js"
+ ... (10 more added lines; see GitHub link above)
```

#### 553. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17436-L17438` → after: `L17788-L17815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R17788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L17788-L17815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L17788-L17815) · [Before (L17436-L17438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17436-L17438)

```diff
-           name: {
-             type: "string",
-             description: "The function's or callback's name, e.g. onPlayerJoin"
+           required: ["path", "search", "replace"]
+         },
+         annotations: {
+           readOnlyHint: !1,
+           destructiveHint: !0,
+           idempotentHint: !1,
+           openWorldHint: !1
+         }
+       }, {
+         name: "replace_function",
+         title: "Replace a function",
+         description: "Replaces one whole function or callback, found by its name, with new code; adds it at the end when the file has none by that name",
+         inputSchema: {
+           type: "object",
+           properties: {
+             path: {
+ ... (12 more added lines; see GitHub link above)
```

#### 554. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17440-L17444` → after: `L17817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R17817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L17817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L17817) · [Before (L17440-L17444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17440-L17444)

```diff
-           why: nm,
-           code: {
-             type: "string",
-             description: "The whole new function"
-           }
+           required: ["path", "name", "code"]
```

#### 555. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17446-L17463` → after: `L17819-L17844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R17819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L17819-L17844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L17819-L17844) · [Before (L17446-L17463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17446-L17463)

```diff
-         required: ["path", "name", "code"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !0,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "insert_code",
-       title: "Add new code",
-       description: "Adds new code to a file without changing any code already there",
-       inputSchema: {
-         type: "object",
-         properties: {
-           path: {
- ... (2 more removed lines; see GitHub link above)
+         annotations: {
+           readOnlyHint: !1,
+           destructiveHint: !0,
+           idempotentHint: !0,
+           openWorldHint: !1
+         }
+       }, {
+         name: "insert_code",
+         title: "Add new code",
+         description: "Adds new code to a file without changing any code already there",
+         inputSchema: {
+           type: "object",
+           properties: {
+             path: {
+               type: "string",
+               description: "The file's path, e.g. index.js"
+ ... (10 more added lines; see GitHub link above)
```

#### 556. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17465-L17467` → after: `L17846-L17873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R17846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L17846-L17873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L17846-L17873) · [Before (L17465-L17467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17465-L17467)

```diff
-           after: {
-             type: "string",
-             description: 'Where it goes: "top", "end", or the name of the function to put it after'
+           required: ["path", "after", "code"]
+         },
+         annotations: {
+           readOnlyHint: !1,
+           destructiveHint: !1,
+           idempotentHint: !1,
+           openWorldHint: !1
+         }
+       }, {
+         name: "use_prefab",
+         title: "Use a ready-made game",
+         description: "Puts a prefab (ready-made, tested code for a game or a feature) into a file, with its settings filled in. The code goes in by itself and fits around the code already there",
+         inputSchema: {
+           type: "object",
+           properties: {
+             name: {
+ ... (12 more added lines; see GitHub link above)
```

#### 557. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17469-L17473` → after: `L17875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R17875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L17875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L17875) · [Before (L17469-L17473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17469-L17473)

```diff
-           why: nm,
-           code: {
-             type: "string",
-             description: "Only the new code"
-           }
+           required: ["name"]
```

#### 558. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17475-L17492` → after: `L17877-L17893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R17877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L17877-L17893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L17877-L17893) · [Before (L17475-L17492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17475-L17492)

```diff
-         required: ["path", "after", "code"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !1,
-         openWorldHint: !1
-       }
-     }, {
-       name: "use_prefab",
-       title: "Use a ready-made game",
-       description: "Puts a prefab (ready-made, tested code for a game or a feature) into a file, with its settings filled in. The code goes in by itself and fits around the code already there",
-       inputSchema: {
-         type: "object",
-         properties: {
-           name: {
- ... (2 more removed lines; see GitHub link above)
+         annotations: {
+           readOnlyHint: !1,
+           destructiveHint: !1,
+           idempotentHint: !0,
+           openWorldHint: !1
+         }
+       }, {
+         name: "add_world_code",
+         title: "Add to World Code",
+         description: "For a code block: the part of the request that needs World Code, which the creator adds there",
+         inputSchema: {
+           type: "object",
+           properties: {
+             code: {
+               type: "string",
+               description: "Only the World Code to add"
+ ... (1 more added lines; see GitHub link above)
```

#### 559. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17494-L17496` → after: `L17895-L17918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R17895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L17895-L17918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L17895-L17918) · [Before (L17494-L17496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17494-L17496)

```diff
-           settings: {
-             type: "string",
-             description: 'The settings to change, one per line as key: value, e.g. finishBlock: "Block of Gold"'
+           required: ["code"]
+         },
+         annotations: {
+           readOnlyHint: !1,
+           destructiveHint: !1,
+           idempotentHint: !0,
+           openWorldHint: !1
+         }
+       }, {
+         name: "edit_code_in_place",
+         title: "Change my code now",
+         description: "Changes one part of the code open in the editor straight away, as the Apply button does: the lines in search become the lines in replace",
+         inputSchema: {
+           type: "object",
+           properties: {
+             why: dU,
+ ... (8 more added lines; see GitHub link above)
```

#### 560. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17498-L17500` → after: `L17920-L17956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R17920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L17920-L17956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L17920-L17956) · [Before (L17498-L17500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17498-L17500)

```diff
-           path: {
-             type: "string",
-             description: "The file's path, e.g. index.js"
+           required: ["search", "replace"]
+         },
+         annotations: {
+           readOnlyHint: !1,
+           destructiveHint: !0,
+           idempotentHint: !1,
+           openWorldHint: !1
+         },
+         _meta: {
+           appliesAtOnce: !0
+         }
+       }, {
+         name: "export_game",
+         title: "Save my game",
+         description: "Saves the world and its code as the creator's custom game, as the Code Editor's Export button does. Only this call saves: an answer that says it saved without it saves nothing",
+         inputSchema: {
+ ... (21 more added lines; see GitHub link above)
```

#### 561. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17502` → after: `L17958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R17958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L17958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L17958) · [Before (L17502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17502)

```diff
-           why: nm
+           required: []
```

#### 562. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17504-L17522` → after: `L17960-L17986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R17960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L17960-L17986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L17960-L17986) · [Before (L17504-L17522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17504-L17522)

```diff
-         required: ["name"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "add_world_code",
-       title: "Add to World Code",
-       description: "For a code block: the part of the request that needs World Code, which the creator adds there",
-       inputSchema: {
-         type: "object",
-         properties: {
-           code: {
- ... (3 more removed lines; see GitHub link above)
+         annotations: {
+           readOnlyHint: !1,
+           destructiveHint: !1,
+           idempotentHint: !0,
+           openWorldHint: !1
+         }
+       }, {
+         name: "ask_creator",
+         title: "Ask you a question",
+         description: "Asks the creator one multiple-choice question instead of changing code, only when the request is too unclear to build anything sensible. Never asks for personal details",
+         inputSchema: {
+           type: "object",
+           properties: {
+             question: {
+               type: "string",
+               description: "One short question"
+ ... (11 more added lines; see GitHub link above)
```

#### 563. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17524-L17542` → after: `L17988-L18004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R17988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L17988-L18004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L17988-L18004) · [Before (L17524-L17542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17524-L17542)

```diff
-         required: ["code"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "edit_code_in_place",
-       title: "Change my code now",
-       description: "Changes one part of the code open in the editor straight away, as the Apply button does: the lines in search become the lines in replace",
-       inputSchema: {
-         type: "object",
-         properties: {
-           why: nm,
- ... (3 more removed lines; see GitHub link above)
+         annotations: {
+           readOnlyHint: !0,
+           destructiveHint: !1,
+           idempotentHint: !0,
+           openWorldHint: !1
+         }
+       }, {
+         name: "plan",
+         title: "Plan a big request in steps",
+         description: "Splits a big request into 2 to 5 small steps instead of building it all at once. The creator builds and tries them one at a time. Writes no code: never in the same answer as a change",
+         inputSchema: {
+           type: "object",
+           properties: {
+             steps: {
+               type: "string",
+               description: "2 to 5 short steps, one per line, each small enough to build and try on its own"
+ ... (1 more added lines; see GitHub link above)
```

#### 564. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17544-L17547` → after: `L18006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18006) · [Before (L17544-L17547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17544-L17547)

```diff
-           replace: {
-             type: "string",
-             description: "Lines to put instead"
-           }
+           required: ["steps"]
```

#### 565. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17549-L17585` → after: `L18008-L18026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18008-L18026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18008-L18026) · [Before (L17549-L17585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17549-L17585)

```diff
-         required: ["search", "replace"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !0,
-         idempotentHint: !1,
-         openWorldHint: !1
-       },
-       _meta: {
-         appliesAtOnce: !0
-       }
-     }, {
-       name: "export_game",
-       title: "Save my game",
-       description: "Saves the world and its code as the creator's custom game, as the Code Editor's Export button does. Only this call saves: an answer that says it saved without it saves nothing",
-       inputSchema: {
- ... (21 more removed lines; see GitHub link above)
+         annotations: {
+           readOnlyHint: !0,
+           destructiveHint: !1,
+           idempotentHint: !0,
+           openWorldHint: !1
+         }
+       }, {
+         name: "remember",
+         title: "Remember something about your game",
+         description: "Suggests one short note about the creator's game (its idea, rules, or names in it) to keep in AI notes, which goes with every later request. The creator says yes or no before it is kept. Never personal details",
+         inputSchema: {
+           type: "object",
+           properties: {
+             note: {
+               type: "string",
+               description: "One short sentence about the game, under 120 characters"
+ ... (3 more added lines; see GitHub link above)
```

#### 566. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17587-L17604` → after: `L18028-L18044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18028-L18044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18028-L18044) · [Before (L17587-L17604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17587-L17604)

```diff
-         required: []
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "ask_creator",
-       title: "Ask you a question",
-       description: "Asks the creator one multiple-choice question instead of changing code, only when the request is too unclear to build anything sensible. Never asks for personal details",
-       inputSchema: {
-         type: "object",
-         properties: {
-           question: {
- ... (2 more removed lines; see GitHub link above)
+         annotations: {
+           readOnlyHint: !1,
+           destructiveHint: !1,
+           idempotentHint: !0,
+           openWorldHint: !1
+         }
+       }, {
+         name: "view_file",
+         title: "Look at a file",
+         description: "Shows the whole code of one of the creator's files, from the list of their files. Look at a file before changing it",
+         inputSchema: {
+           type: "object",
+           properties: {
+             path: {
+               type: "string",
+               description: "The file's path, e.g. shop.js"
+ ... (1 more added lines; see GitHub link above)
```

#### 567. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17606-L17608` → after: `L18046-L18075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18046-L18075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18046-L18075) · [Before (L17606-L17608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17606-L17608)

```diff
-           choices: {
-             type: "string",
-             description: "2 to 4 short answers, one per line"
+           required: ["path"]
+         },
+         annotations: HU,
+         _meta: {
+           isLookup: !0
+         }
+       }, {
+         name: "view_world_code",
+         title: "Look at World Code",
+         description: "For a code block: shows every World Code file, so the answer can change World Code itself",
+         inputSchema: {
+           type: "object",
+           properties: {},
+           required: []
+         },
+         annotations: HU,
+ ... (14 more added lines; see GitHub link above)
```

#### 568. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17610-L17613` → after: `L18077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18077) · [Before (L17610-L17613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17610-L17613)

```diff
-           allow_other: {
-             type: "string",
-             description: '"true" to let them type their own answer too, "false" if the choices are all there is'
-           }
+           required: []
```

#### 569. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17615-L17633` → after: `L18079-L18090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18079-L18090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18079-L18090) · [Before (L17615-L17633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17615-L17633)

```diff
-         required: ["question", "choices"]
-       },
-       annotations: {
-         readOnlyHint: !0,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "plan",
-       title: "Plan a big request in steps",
-       description: "Splits a big request into 2 to 5 small steps instead of building it all at once. The creator builds and tries them one at a time. Writes no code: never in the same answer as a change",
-       inputSchema: {
-         type: "object",
-         properties: {
-           steps: {
- ... (3 more removed lines; see GitHub link above)
+         annotations: HU,
+         _meta: {
+           isLookup: !0
+         }
+       }, {
+         name: "view_game_state",
+         title: "Look at the game",
+         description: "Shows what the creator sees in their world now: where they stand, their health, creative mode, what they hold and their inventory, and the players and mobs near them",
+         inputSchema: {
+           type: "object",
+           properties: {},
+           required: []
```

#### 570. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17635-L17653` → after: `L18092-L18108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18092-L18108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18092-L18108) · [Before (L17635-L17653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17635-L17653)

```diff
-         required: ["steps"]
-       },
-       annotations: {
-         readOnlyHint: !0,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "remember",
-       title: "Remember something about your game",
-       description: "Suggests one short note about the creator's game (its idea, rules, or names in it) to keep in AI notes, which goes with every later request. The creator says yes or no before it is kept. Never personal details",
-       inputSchema: {
-         type: "object",
-         properties: {
-           note: {
- ... (3 more removed lines; see GitHub link above)
+         annotations: HU,
+         _meta: {
+           isLookup: !0
+         }
+       }, {
+         name: "fetch_url",
+         title: "Read a docs page",
+         description: `Reads a page of Bloxd's docs as Markdown. ${EU.l} lists every page with its link; then read the page, or the part of a long page, you need`,
+         inputSchema: {
+           type: "object",
+           properties: {
+             url: {
+               type: "string",
+               description: `${EU.l}, or a page it links to`
+             }
+           },
+ ... (1 more added lines; see GitHub link above)
```

#### 571. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17655-L17673` → after: `L18110-L18130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18110-L18130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18110-L18130) · [Before (L17655-L17673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17655-L17673)

```diff
-         required: ["note"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "view_file",
-       title: "Look at a file",
-       description: "Shows the whole code of one of the creator's files, from the list of their files. Look at a file before changing it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           path: {
- ... (3 more removed lines; see GitHub link above)
+         annotations: HU,
+         _meta: {
+           isLookup: !0
+         }
+       }, {
+         name: "get_docs",
+         title: "Read the docs",
+         description: "Lists every api method, callback or client option, a line each, or shows the full docs of one of them: its arguments, what it returns and an example",
+         inputSchema: {
+           type: "object",
+           properties: {
+             list: {
+               type: "string",
+               description: `${XU}, to list every one of them`
+             },
+             name: {
+ ... (5 more added lines; see GitHub link above)
```

#### 572. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17675-L17704` → after: `L18132-L18148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18132-L18148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18132-L18148) · [Before (L17675-L17704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17675-L17704)

```diff
-         required: ["path"]
-       },
-       annotations: gm,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "view_world_code",
-       title: "Look at World Code",
-       description: "For a code block: shows every World Code file, so the answer can change World Code itself",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
-       },
-       annotations: gm,
- ... (14 more removed lines; see GitHub link above)
+         annotations: HU,
+         _meta: {
+           isLookup: !0
+         }
+       }, {
+         name: "find_names",
+         title: "Look up block and item names",
+         description: "Finds the exact block, item and mob names that match some words",
+         inputSchema: {
+           type: "object",
+           properties: {
+             words: {
+               type: "string",
+               description: "A few words, e.g. gold sword"
+             }
+           },
+ ... (1 more added lines; see GitHub link above)
```

#### 573. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17706-L17735` → after: `L18150-L18166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18150-L18166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18150-L18166) · [Before (L17706-L17735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17706-L17735)

```diff
-         required: []
-       },
-       annotations: gm,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "view_game_state",
-       title: "Look at the game",
-       description: "Shows what the creator sees in their world now: where they stand, their health, creative mode, what they hold and their inventory, and the players and mobs near them",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
-       },
-       annotations: gm,
- ... (14 more removed lines; see GitHub link above)
+         annotations: HU,
+         _meta: {
+           isLookup: !0
+         }
+       }, {
+         name: "list_prefabs",
+         title: "Look at ready-made games",
+         description: "Lists the prefabs (ready-made games and features) of one kind of game, with their settings, and the ready-made functions for it",
+         inputSchema: {
+           type: "object",
+           properties: {
+             category: {
+               type: "string",
+               description: "The kind of game, e.g. pvp; left out, every prefab"
+             }
+           },
+ ... (1 more added lines; see GitHub link above)
```

#### 574. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17737-L17752` → after: `L18168-L18182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18168-L18182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18168-L18182) · [Before (L17737-L17752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17737-L17752)

```diff
-         required: ["url"]
-       },
-       annotations: gm,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "get_docs",
-       title: "Read the docs",
-       description: "Lists every api method, callback or client option, a line each, or shows the full docs of one of them: its arguments, what it returns and an example",
-       inputSchema: {
-         type: "object",
-         properties: {
-           list: {
-             type: "string",
-             description: `${Om}, to list every one of them`
+         annotations: HU,
+         _meta: {
+           isLookup: !0
+         }
+       }, {
+         name: "view_prefab",
+         title: "Look at a ready-made game",
+         description: "Shows one prefab in full: how it plays, every setting with its default, and the functions to replace by name to change it",
+         inputSchema: {
+           type: "object",
+           properties: {
+             name: {
+               type: "string",
+               description: "The prefab's name, e.g. parkour"
+             }
```

#### 575. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17754-L17757` → after: `L18184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18184) · [Before (L17754-L17757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17754-L17757)

```diff
-           name: {
-             type: "string",
-             description: "One exact name to show in full, e.g. setClientOption, onPlayerJoin or RightInfoText"
-           }
+           required: ["name"]
```

#### 576. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17759-L17775` → after: `L18186-L18197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18186-L18197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18186-L18197) · [Before (L17759-L17775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17759-L17775)

```diff
-         required: []
-       },
-       annotations: gm,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "find_names",
-       title: "Look up block and item names",
-       description: "Finds the exact block, item and mob names that match some words",
-       inputSchema: {
-         type: "object",
-         properties: {
-           words: {
-             type: "string",
-             description: "A few words, e.g. gold sword"
- ... (1 more removed lines; see GitHub link above)
+         annotations: HU,
+         _meta: {
+           isLookup: !0
+         }
+       }, {
+         name: "view_errors",
+         title: "Look at errors",
+         description: "Shows every error their world showed recently, not only the newest few",
+         inputSchema: {
+           type: "object",
+           properties: {},
+           required: []
```

#### 577. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17777-L17781` → after: `L18199-L18240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18199-L18240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18199-L18240) · [Before (L17777-L17781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17777-L17781)

```diff
-         required: ["words"]
-       },
-       annotations: gm,
-       _meta: {
-         isLookup: !0
+         annotations: HU,
+         _meta: {
+           isLookup: !0
+         }
+       }];
+ 
+     function hU(UU) {
+       return sU.some((pU => pU.name === UU))
+     }
+ 
+     function DU(UU) {
+       var pU;
+       return !0 === (null === (pU = vU(UU)._meta) || void 0 === pU ? void 0 : pU.isLookup)
+     }
+ 
+     function vU(UU) {
+ ... (26 more added lines; see GitHub link above)
```

#### 578. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17783-L17799` → after: `L18242-L18285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18242-L18285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18242-L18285) · [Before (L17783-L17799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17783-L17799)

```diff
-     }, {
-       name: "list_prefabs",
-       title: "Look at ready-made games",
-       description: "Lists the prefabs (ready-made games and features) of one kind of game, with their settings, and the ready-made functions for it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           category: {
-             type: "string",
-             description: "The kind of game, e.g. pvp; left out, every prefab"
-           }
-         },
-         required: []
-       },
-       annotations: gm,
-       _meta: {
- ... (1 more removed lines; see GitHub link above)
+     }
+ 
+     function sU(UU, pU) {
+       let aU = UU;
+       try {
+         const pU = JSON.parse(UU),
+           EU = pU.error && "object" === typeof pU.error ? pU.error.message : void 0,
+           cU = [pU.error, EU, pU.message].find((UU => "string" === typeof UU));
+         aU = "string" === typeof cU ? cU : UU
+       } catch {}
+       const EU = pU.reduce(((UU, pU) => DU(UU, pU)), aU.replace(/\s+/g, " ").trim()).slice(0, 200);
+       return "" === EU ? void 0 : EU
+     }
+ 
+     function hU(UU) {
+       const pU = [];
+ ... (28 more added lines; see GitHub link above)
```

#### 579. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17801-L17817` → after: `L18287-L18312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18287-L18312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18287-L18312) · [Before (L17801-L17817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17801-L17817)

```diff
-     }, {
-       name: "view_prefab",
-       title: "Look at a ready-made game",
-       description: "Shows one prefab in full: how it plays, every setting with its default, and the functions to replace by name to change it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           name: {
-             type: "string",
-             description: "The prefab's name, e.g. parkour"
-           }
-         },
-         required: ["name"]
-       },
-       annotations: gm,
-       _meta: {
- ... (1 more removed lines; see GitHub link above)
+     }
+     const AU = 16,
+       nU = 48,
+       MU = 240;
+ 
+     function KU(UU, pU) {
+       var aU, EU;
+       const cU = pU.trimStart(),
+         XU = UU.trimStart();
+       if (XU.length >= AU && cU.startsWith(XU.slice(0, MU))) return cU;
+       const dU = null !== (aU = null === (EU = UU.match(/```/g)) || void 0 === EU ? void 0 : EU.length) && void 0 !== aU ? aU : 0,
+         HU = PU(UU) !== UU.trim() || dU % 2 === 1 ? nU : AU;
+       for (let sU = Math.min(UU.length, cU.length, 4e3); sU >= HU; sU--)
+         if (UU.endsWith(cU.slice(0, sU))) return UU + cU.slice(sU);
+       return UU + pU
+     }
+ ... (10 more added lines; see GitHub link above)
```

#### 580. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17819-L17830` → after: `L18314-L18323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18314-L18323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18314-L18323) · [Before (L17819-L17830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17819-L17830)

```diff
-     }, {
-       name: "view_errors",
-       title: "Look at errors",
-       description: "Shows every error their world showed recently, not only the newest few",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
-       },
-       annotations: gm,
-       _meta: {
-         isLookup: !0
+     }
+ 
+     function CU(UU) {
+       var pU;
+       const aU = UU.at(-1);
+       if (!aU || null !== (0, dU.k)(aU.name, aU.args) || bU(aU.args)) return;
+       const EU = null === (pU = /"path"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(aU.args)) || void 0 === pU ? void 0 : pU[1];
+       return {
+         name: aU.name || "write_file",
+         path: EU
```

#### 581. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17832` → after: `L18325-L18328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18325-L18328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18325-L18328) · [Before (L17832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17832)

```diff
-     }];
+     }
+     const rU = 1e4,
+       TU = 3e5,
+       fU = 16e3;
```

#### 582. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17834-L17976` → after: `L18330-L18367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18330-L18367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18330-L18367) · [Before (L17834-L17976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17834-L17976)

```diff
-   function cm(mm) {
-     return Ym.some((xm => xm.name === mm))
-   }
- 
-   function Km(mm) {
-     var xm;
-     return !0 === (null === (xm = ym(mm)._meta) || void 0 === xm ? void 0 : xm.isLookup)
-   }
- 
-   function ym(mm) {
-     const xm = Ym.find((xm => xm.name === mm));
-     if (!xm) throw new Error(`No AI Helper tool ${mm}`);
-     return xm
-   }
- }, 55406: (mm, xm, Qm) => {
-   Qm.d(xm, {
- ... (127 more removed lines; see GitHub link above)
+     function WU(UU) {
+       const pU = UU.headers.get("retry-after");
+       if (!pU) return;
+       const aU = Number(pU);
+       return Number.isFinite(aU) ? 1e3 * aU : Math.max(0, Date.parse(pU) - Date.now()) || void 0
+     }
+ 
+     function qU(UU, pU, aU) {
+       const EU = !("gemini" === UU && 429 === pU) && /credit|quota|billing|balance|payment|spend|budget|limit[ _]exceeded|key limit/i.test(aU);
+       return 401 === pU ? "badKey" : 404 !== pU && 400 !== pU || !/model_not_found|not_found_error[^\n]{0,80}model:|models?\b[^\n]{0,80}?(does not exist|not found)|no such model|unknown model|(invalid|not a valid) model/i.test(aU) ? 402 === pU || (400 === pU || 403 === pU || 429  … [truncated]
+     }
+     async function lU(UU, pU, aU, EU) {
+       if ("custom" !== UU && !(0, XU.i)(pU)) throw new Error(`AI key request to an unknown host for ${UU}`);
+       const cU = await fetch(pU, {
+         ...aU,
+         credentials: "omit",
+ ... (22 more added lines; see GitHub link above)
```

#### 583. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L17987-L18093` → after: `L18378-L18424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18378-L18424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18378-L18424) · [Before (L17987-L18093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L17987-L18093)

```diff
-     }(mm, xm.index)));
-     return am && am.index < xm && (xm = am.index), mm.slice(0, xm).replace(/```[\w-]*\s*$/, "").trim()
-   }
- 
-   function Am(mm, xm) {
-     let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "simple",
-       am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
-     const {
-       answer: Om,
-       reasoning: nm,
-       kmm: Ym,
-       isCutShort: cm,
-       nativeCalls: Fm = []
-     } = xm, Vm = Om.replace(/<think>[\s\S]*?<\/think>/g, ""), Dm = "" === am ? Vm.trim() : function(mm, xm) {
-       var Qm, am;
-       const Xm = xm.trimStart(),
- ... (91 more removed lines; see GitHub link above)
+     }
+ 
+     function PU(UU) {
+       let pU = UU.length;
+       const aU = UU.lastIndexOf("<tool_call"); - 1 === aU || UU.includes("</tool_call>", aU) || (pU = aU);
+       const EU = [...UU.matchAll(/\{\s*"(?:jsonrpc|name|tool|method|function)"/g)].find((pU => null === FU(UU, pU.index)));
+       return EU && EU.index < pU && (pU = EU.index), UU.slice(0, pU).replace(/```[\w-]*\s*$/, "").trim()
+     }
+ 
+     function IU(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "simple",
+         EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
+       const {
+         answer: XU,
+         reasoning: dU,
+         lT: sU,
+ ... (31 more added lines; see GitHub link above)
```

#### 584. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18095-L18116` → after: `L18426-L18530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18426-L18530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18426-L18530) · [Before (L18095-L18116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18095-L18116)

```diff
-       gemini: {
-         fast: [{
-           id: "gemini-3.5-flash-lite",
-           name: "Gemini 3.5 Flash-Lite"
-         }, {
-           id: "gemini-3.1-flash-lite",
-           name: "Gemini 3.1 Flash-Lite"
-         }],
-         smart: [{
-           id: "gemini-3.8-flash",
-           name: "Gemini 3.8 Flash"
-         }, {
-           id: "gemini-3.6-flash",
-           name: "Gemini 3.6 Flash"
-         }],
-         smartest: [{
- ... (6 more removed lines; see GitHub link above)
+       cU = {
+         anthropic: {
+           fast: [{
+             id: "claude-haiku-5-5",
+             name: "Claude Haiku 5.5"
+           }, {
+             id: "claude-haiku-4-5",
+             name: "Claude Haiku 4.5"
+           }],
+           smart: [{
+             id: "claude-sonnet-5-5",
+             name: "Claude Sonnet 5.5"
+           }, {
+             id: "claude-sonnet-5",
+             name: "Claude Sonnet 5"
+           }, {
+ ... (89 more added lines; see GitHub link above)
```

#### 585. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18118-L18142` → after: `L18532-L18563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18532-L18563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18532-L18563) · [Before (L18118-L18142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18118-L18142)

```diff
-       openrouter: {
-         fast: [{
-           id: "anthropic/claude-haiku-5.5",
-           name: "Claude Haiku 5.5"
-         }, {
-           id: "anthropic/claude-haiku-4.5",
-           name: "Claude Haiku 4.5"
-         }],
-         smart: [{
-           id: "anthropic/claude-sonnet-5.5",
-           name: "Claude Sonnet 5.5"
-         }, {
-           id: "anthropic/claude-sonnet-5",
-           name: "Claude Sonnet 5"
-         }, {
-           id: "anthropic/claude-sonnet-4.6",
- ... (9 more removed lines; see GitHub link above)
+       XU = 20;
+ 
+     function dU(UU) {
+       return /claude-(sonnet|opus|fable)|gpt-5(\.\d+)?($|-codex|-pro|-sol)|gpt-6(\.\d+)?-(sol|astra)|gemini-[\d.]+-pro|gemini-4/.test(UU) ? "mcp" : "simple"
+     }
+ 
+     function HU(UU, pU) {
+       return "custom" !== UU && /claude-|gpt-|gemini-/.test(pU)
+     }
+ 
+     function sU(UU, pU) {
+       if ("custom" === UU) return [];
+       const aU = new Set(pU.map((UU => UU.id))),
+         EU = cU[UU];
+       return Object.keys(EU).flatMap((cU => {
+         const XU = EU[cU].find((UU => aU.has(UU.id)));
+ ... (16 more added lines; see GitHub link above)
```

#### 586. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18144-L18145` → after: `L18565-L18625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18565-L18625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18565-L18625) · [Before (L18144-L18145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18144-L18145)

```diff
-     },
-     Om = 20;
+     }
+ 
+     function DU(UU, pU) {
+       return "custom" !== UU ? sU(UU, pU) : pU.slice(0, XU).map((aU => hU(UU, aU.id, pU)))
+     }
+ 
+     function vU(UU) {
+       var pU;
+       return null !== (pU = UU.find((UU => "smart" === UU.tier))) && void 0 !== pU ? pU : UU[0]
+     }
+   },
+   56086: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => HU,
+       h: () => sU,
+       i: () => dU,
+ ... (45 more added lines; see GitHub link above)
```

#### 587. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18147-L18149` → after: `L18627-L18629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18627-L18629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18627-L18629) · [Before (L18147-L18149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18147-L18149)

```diff
-   function nm(mm) {
-     return /claude-(sonnet|opus|fable)|gpt-5(\.\d+)?($|-codex|-pro|-sol)|gpt-6(\.\d+)?-(sol|astra)|gemini-[\d.]+-pro|gemini-4/.test(mm) ? "mcp" : "simple"
-   }
+     function dU(UU) {
+       return XU.has(new URL(UU).host)
+     }
```

#### 588. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18151-L18153` → after: `L18631-L18633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18631-L18633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18631-L18633) · [Before (L18151-L18153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18151-L18153)

```diff
-   function gm(mm, xm) {
-     return "custom" !== mm && /claude-|gpt-|gemini-/.test(xm)
-   }
+     function HU(UU) {
+       return UU.trim().replace(/^[A-Z_]+\s*=\s*/, "").replace(/^["'`]+|["'`]+$/g, "").replace(/^Bearer\s+/i, "").replace(/\s+/g, "")
+     }
```

#### 589. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18155-L18162` → after: `L18635-L18636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18635-L18636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18635-L18636) · [Before (L18155-L18162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18155-L18162)

```diff
-   function Ym(mm, xm, Qm) {
-     var am;
-     const Xm = Qm.find((mm => mm.id === xm));
-     return {
-       id: xm,
-       name: null !== (am = null === Xm || void 0 === Xm ? void 0 : Xm.name) && void 0 !== am ? am : xm,
-       callFormat: nm(xm),
-       nativeTools: gm(mm, xm)
+     function sU(UU) {
+       return UU.startsWith("sk-or-") ? "openrouter" : UU.startsWith("sk-ant-") ? "anthropic" : UU.startsWith("AIza") ? "gemini" : UU.startsWith("sk-") ? "openai" : null
```

#### 590. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18166-L18262` → after: `L18639-L18644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18639-L18644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18639-L18644) · [Before (L18166-L18262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18166-L18262)

```diff
-   function cm(mm, xm) {
-     return "custom" !== mm ? function(mm, xm) {
-       if ("custom" === mm) return [];
-       const Qm = new Set(xm.map((mm => mm.id))),
-         am = Xm[mm];
-       return Object.keys(am).flatMap((Xm => {
-         const Om = am[Xm].find((mm => Qm.has(mm.id)));
-         return Om ? [{
-           ...Ym(mm, Om.id, xm),
-           name: Om.name,
-           tier: Xm
-         }] : []
-       }))
-     }(mm, xm) : xm.slice(0, Om).map((Qm => Ym(mm, Qm.id, xm)))
-   }
- 
- ... (81 more removed lines; see GitHub link above)
+     function hU(UU, pU) {
+       var aU, EU;
+       if ("" === UU) return "no key needed";
+       if (UU.length <= 12) return "\u2022\u2022\u2022\u2022";
+       if ("custom" === pU) return `key \u2026${UU.slice(-4)}`;
+       return `${(null!==(aU=null===(EU=/^[a-zA-Z]+-/.exec(UU))||void 0===EU?void 0:EU[0])&&void 0!==aU?aU:UU.slice(0,4)).slice(0,6)}\u2026${UU.slice(-4)}`
```

#### 591. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18264-L18325` → after: `L18646-L18655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18646-L18655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18646-L18655) · [Before (L18264-L18325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18264-L18325)

```diff
-     const Qm = "localhost" === xm.hostname || "127.0.0.1" === xm.hostname;
-     return "https:" !== xm.protocol && ("http:" !== xm.protocol || !Qm) || xm.username || xm.password || xm.search ? null : `${xm.origin}${xm.pathname}`.replace(/\/chat\/completions\/?$/, "").replace(/\/+$/, "")
-   }
- 
-   function ym(mm, xm) {
-     let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-     return "custom" === mm && xm ? new URL(xm).host : Qm ? am[mm].shortName : am[mm].name
-   }
- }, 55404: (mm, xm, Qm) => {
-   Qm.d(xm, {
-     e: () => Sm,
-     h: () => bm,
-     i: () => Vm,
-     j: () => km,
-     m: () => Zm,
-     p: () => Am
- ... (46 more removed lines; see GitHub link above)
+ 
+     function DU(UU) {
+       let pU;
+       try {
+         pU = new URL(UU.trim())
+       } catch {
+         return null
+       }
+       const aU = "localhost" === pU.hostname || "127.0.0.1" === pU.hostname;
+       return "https:" !== pU.protocol && ("http:" !== pU.protocol || !aU) || pU.username || pU.password || pU.search ? null : `${pU.origin}${pU.pathname}`.replace(/\/chat\/completions\/?$/, "").replace(/\/+$/, "")
```

#### 592. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18327-L18330` → after: `L18657-L18660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18657-L18660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18657-L18660) · [Before (L18327-L18330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18327-L18330)

```diff
-   }
-   class Ym {
-     constructor(mm, xm, Qm) {
-       this.provider = mm, this.baseUrl = xm, this.key = Qm
+ 
+     function vU(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       return "custom" === UU && pU ? new URL(pU).host : aU ? EU[UU].shortName : EU[UU].name
```

#### 593. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18332-L18344` → after: `L18662-L18717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18662-L18717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18662-L18717) · [Before (L18332-L18344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18332-L18344)

```diff
-     async check(mm) {
-       return (0, Om.t)(Om.m, mm, (async mm => {
-         var xm;
-         const Qm = await (0, Om.p)(this.provider, `${this.baseUrl}/models`, {
-           headers: this.headers()
-         }, mm);
-         return {
-           models: (null !== (xm = (await Qm.json()).data) && void 0 !== xm ? xm : []).map((mm => ({
-             id: mm.id,
-             name: mm.name
-           })))
-         }
-       }))
+   },
+   56068: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => PU,
+       h: () => MU,
+       k: () => KU,
+       l: () => lU,
+       m: () => qU,
+       p: () => fU
+     });
+     var EU = aU(76),
+       cU = aU(56038),
+       XU = aU(56077),
+       dU = aU(56086);
+ 
+     function HU(UU, pU) {
+ ... (40 more added lines; see GitHub link above)
```

#### 594. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18346-L18374` → after: `L18719-L18733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18719-L18733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18719-L18733) · [Before (L18346-L18374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18346-L18374)

```diff
-     async ask(mm, xm) {
-       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       return (0, Om.t)(Om.j, Qm.signal, (async am => {
-         var nm;
-         const Ym = await (0, Om.p)(this.provider, `${this.baseUrl}/chat/completions`, {
-           method: "POST",
-           headers: this.headers(),
-           body: JSON.stringify({
-             model: mm,
-             messages: xm,
-             ["openai" === this.provider ? "max_completion_tokens" : "max_tokens"]: Om.q,
-             stream: !0,
-             ...gm("openai", Qm)
-           })
-         }, am);
-         let cm = "",
- ... (13 more removed lines; see GitHub link above)
+     class sU {
+       constructor(UU, pU, aU) {
+         this.provider = UU, this.baseUrl = pU, this.key = aU
+       }
+       async check(UU) {
+         return (0, XU.x)(XU.p, UU, (async UU => {
+           var pU;
+           const aU = await (0, XU.r)(this.provider, `${this.baseUrl}/models`, {
+             headers: this.headers()
+           }, UU);
+           return {
+             models: (null !== (pU = (await aU.json()).data) && void 0 !== pU ? pU : []).map((UU => ({
+               id: UU.id,
+               name: UU.name
+             })))
```

#### 595. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18376-L18377` → after: `L18735-L18772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18735-L18772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18735-L18772) · [Before (L18376-L18377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18376-L18377)

```diff
-           ym ||= "content_filter" === (null === tm || void 0 === tm ? void 0 : tm.finish_reason), em ||= "length" === (null === tm || void 0 === tm ? void 0 : tm.finish_reason), null === (um = Qm.onProgress) || void 0 === um || um.call(Qm, {
-             model: mm,
+         }))
+       }
+       async ask(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         return (0, XU.x)(XU.m, aU.signal, (async EU => {
+           var dU;
+           const sU = await (0, XU.r)(this.provider, `${this.baseUrl}/chat/completions`, {
+             method: "POST",
+             headers: this.headers(),
+             body: JSON.stringify({
+               model: UU,
+               messages: pU,
+               ["openai" === this.provider ? "max_completion_tokens" : "max_tokens"]: XU.s,
+               stream: !0,
+               ...HU("openai", aU)
+             })
+ ... (22 more added lines; see GitHub link above)
```

#### 596. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18379-L18395` → after: `L18774-L18779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18774-L18779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18774-L18779) · [Before (L18379-L18395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18379-L18395)

```diff
-             isCalling: Fm.length > 0
-           })
-         })), (0, Om.f)(mm, {
-           answer: cm,
-           reasoning: Km,
-           kmm: ym,
-           isCutShort: em,
-           nativeCalls: Fm
-         }, Qm.callFormat, Qm.continueFrom)
-       }))
-     }
-     headers() {
-       return "" === this.key ? {
-         "Content-Type": "application/json"
-       } : {
-         Authorization: `Bearer ${this.key}`,
- ... (1 more removed lines; see GitHub link above)
+             reasoning: DU,
+             lT: vU,
+             isCutShort: AU,
+             nativeCalls: nU
+           }, aU.callFormat, aU.continueFrom)
+         }))
```

#### 597. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18397-L18428` → after: `L18781-L18786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18781-L18786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18781-L18786) · [Before (L18397-L18428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18397-L18428)

```diff
-     }
-   }
-   class cm {
-     constructor(mm) {
-       this.key = mm, this.chat = void 0, this.chat = new Ym("openrouter", nm.A.openrouter.baseUrl, mm)
-     }
-     async check(mm) {
-       return await (0, Om.t)(Om.m, mm, (async mm => (0, Om.p)("openrouter", `${nm.A.openrouter.baseUrl}/key`, {
-         headers: {
-           Authorization: `Bearer ${this.key}`
-         }
-       }, mm))), this.chat.check(mm)
-     }
-     ask(mm, xm, Qm) {
-       return this.chat.ask(mm, xm, Qm)
-     }
- ... (16 more removed lines; see GitHub link above)
+       headers() {
+         return "" === this.key ? {
+           "Content-Type": "application/json"
+         } : {
+           Authorization: `Bearer ${this.key}`,
+           "Content-Type": "application/json"
```

#### 598. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18430` → after: `L18788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18788) · [Before (L18430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18430)

```diff
-       }))
+       }
```

#### 599. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18432-L18475` → after: `L18790-L18797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18790-L18797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18790-L18797) · [Before (L18432-L18475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18432-L18475)

```diff
-     async ask(mm, xm) {
-       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const am = xm.filter((mm => "system" === mm.role)).map((mm => mm.content)).join("\n\n"),
-         nm = (0, Om.i)(xm).map((mm => ({
-           role: mm.role,
-           content: mm.content
-         })));
-       return (0, Om.t)(Om.j, Qm.signal, (async xm => {
-         var Ym;
-         const cm = await (0, Om.p)("anthropic", `${this.baseUrl}/messages`, {
-           method: "POST",
-           headers: this.headers(),
-           body: JSON.stringify({
-             model: mm,
-             max_tokens: Om.q,
-             system: am,
- ... (28 more removed lines; see GitHub link above)
+     class hU {
+       constructor(UU) {
+         this.key = UU, this.chat = void 0, this.chat = new sU("openrouter", dU.w.openrouter.baseUrl, UU)
+       }
+       async check(UU) {
+         return await (0, XU.x)(XU.p, UU, (async UU => (0, XU.r)("openrouter", `${dU.w.openrouter.baseUrl}/key`, {
+           headers: {
+             Authorization: `Bearer ${this.key}`
```

#### 600. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18477-L18498` → after: `L18799-L18802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18799-L18802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18799-L18802) · [Before (L18477-L18498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18477-L18498)

```diff
-           null === (Xm = Qm.onProgress) || void 0 === Xm || Xm.call(Qm, {
-             model: mm,
-             answer: Km,
-             isCalling: bm.size > 0
-           })
-         }));
-         const Vm = [...bm.values()];
-         return (0, Om.f)(mm, {
-           answer: Km,
-           reasoning: ym,
-           kmm: em,
-           isCutShort: Fm,
-           nativeCalls: Vm
-         }, Qm.callFormat, Qm.continueFrom)
-       }))
-     }
- ... (6 more removed lines; see GitHub link above)
+         }, UU))), this.chat.check(UU)
+       }
+       ask(UU, pU, aU) {
+         return this.chat.ask(UU, pU, aU)
```

#### 601. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18501-L18513` → after: `L18805-L18849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18805-L18849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18805-L18849) · [Before (L18501-L18513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18501-L18513)

```diff
-   }
-   class ym {
-     constructor(mm) {
-       this.key = mm, this.baseUrl = nm.A.gemini.baseUrl
-     }
-     async check(mm) {
-       return (0, Om.t)(Om.m, mm, (async mm => {
-         var xm;
-         const Qm = await (0, Om.p)("gemini", `${this.baseUrl}/models?pageSize=1000`, {
-           headers: this.headers()
-         }, mm);
-         return {
-           models: (null !== (xm = (await Qm.json()).models) && void 0 !== xm ? xm : []).filter((mm => {
+     class DU {
+       constructor(UU) {
+         this.key = UU, this.baseUrl = dU.w.anthropic.baseUrl
+       }
+       async check(UU) {
+         return (0, XU.x)(XU.p, UU, (async UU => {
+           var pU;
+           const aU = await (0, XU.r)("anthropic", `${this.baseUrl}/models?limit=1000`, {
+             headers: this.headers()
+           }, UU);
+           return {
+             models: (null !== (pU = (await aU.json()).data) && void 0 !== pU ? pU : []).map((UU => ({
+               id: UU.id,
+               name: UU.display_name
+             })))
+           }
+ ... (29 more added lines; see GitHub link above)
```

#### 602. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18515-L18559` → after: `L18851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18851) · [Before (L18515-L18559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18515-L18559)

```diff
-             return null === (xm = null === (Qm = mm.supportedGenerationMethods) || void 0 === Qm ? void 0 : Qm.includes("generateContent")) || void 0 === xm || xm
-           })).map((mm => ({
-             id: mm.name.replace(/^models\//, ""),
-             name: mm.displayName
-           })))
-         }
-       }))
-     }
-     async ask(mm, xm) {
-       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const am = xm.filter((mm => "system" === mm.role)).map((mm => ({
-           text: mm.content
-         }))),
-         nm = (0, Om.i)(xm).map((mm => ({
-           role: "assistant" === mm.role ? "model" : "user",
-           parts: [{
- ... (29 more removed lines; see GitHub link above)
+             const dU = pU;
```

#### 603. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18561-L18563` → after: `L18853-L18856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18853-L18856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18853-L18856) · [Before (L18561-L18563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18561-L18563)

```diff
-             if (mm.functionCall) bm.push({
-               name: null !== (Vm = mm.functionCall.name) && void 0 !== Vm ? Vm : "",
-               args: JSON.stringify(null !== (Dm = mm.functionCall.args) && void 0 !== Dm ? Dm : {})
+             if ("error" === dU.type) throw new XU.d("overloaded_error" === (null === (HU = dU.error) || void 0 === HU ? void 0 : HU.type) || "rate_limit_error" === (null === (sU = dU.error) || void 0 === sU ? void 0 : sU.type) ? "busy" : "failed");
+             if ("content_block_start" === dU.type && "tool_use" === (null === (EU = dU.content_block) || void 0 === EU ? void 0 : EU.type)) MU.set(null !== (hU = dU.index) && void 0 !== hU ? hU : MU.size, {
+               name: null !== (KU = dU.content_block.name) && void 0 !== KU ? KU : "",
+               args: ""
```

#### 604. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18565` → after: `L18858-L18861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18858-L18861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18858-L18861) · [Before (L18565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18565)

```diff
-             else if (mm.thought) {
+             else if ("content_block_delta" === dU.type) {
+               var VU, bU, CU, rU, TU, fU;
+               DU += null !== (VU = null === (bU = dU.delta) || void 0 === bU ? void 0 : bU.text) && void 0 !== VU ? VU : "", vU += null !== (CU = null === (rU = dU.delta) || void 0 === rU ? void 0 : rU.thinking) && void 0 !== CU ? CU : "";
+               const UU = MU.get(null !== (TU = dU.index) && void 0 !== TU ? TU : -1);
```

#### 605. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18567-L18570` → after: `L18863-L18866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18863-L18866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18863-L18866) · [Before (L18567-L18570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18567-L18570)

```diff
-               ym += null !== (um = mm.text) && void 0 !== um ? um : ""
-             } else {
-               var Pm;
-               Km += null !== (Pm = mm.text) && void 0 !== Pm ? Pm : ""
+               if (UU && "input_json_delta" === (null === (fU = dU.delta) || void 0 === fU ? void 0 : fU.type)) UU.args += null !== (WU = dU.delta.partial_json) && void 0 !== WU ? WU : ""
+             } else if ("message_delta" === dU.type) {
+               var qU, lU;
+               AU ||= "refusal" === (null === (qU = dU.delta) || void 0 === qU ? void 0 : qU.stop_reason), nU ||= "max_tokens" === (null === (lU = dU.delta) || void 0 === lU ? void 0 : lU.stop_reason)
```

#### 606. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18573-L18574` → after: `L18912-L18969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18912-L18969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18912-L18969) · [Before (L18573-L18574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18573-L18574)

```diff
-           em ||= void 0 !== (null === (Xm = nm.promptFeedback) || void 0 === Xm ? void 0 : Xm.blockReason) || "SAFETY" === (null === gm || void 0 === gm ? void 0 : gm.finishReason) || "PROHIBITED_CONTENT" === (null === gm || void 0 === gm ? void 0 : gm.finishReason), Fm ||= "MAX_ … [truncated]
-             model: mm,
+         }))
+       }
+       async ask(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const EU = pU.filter((UU => "system" === UU.role)).map((UU => ({
+             text: UU.content
+           }))),
+           dU = (0, XU.j)(pU).map((UU => ({
+             role: "assistant" === UU.role ? "model" : "user",
+             parts: [{
+               text: UU.content
+             }]
+           })));
+         return (0, XU.x)(XU.m, aU.signal, (async pU => {
+           var sU;
+           const hU = await (0, XU.r)("gemini", `${this.baseUrl}/models/${encodeURIComponent(UU)}:streamGenerateContent?alt=sse`, {
+ ... (42 more added lines; see GitHub link above)
```

#### 607. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18576-L18585` → after: `L18971-L18983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18971-L18983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18971-L18983) · [Before (L18576-L18585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18576-L18585)

```diff
-             isCalling: bm.length > 0
-           })
-         })), (0, Om.f)(mm, {
-           answer: Km,
-           reasoning: ym,
-           kmm: em,
-           isCutShort: Fm,
-           nativeCalls: bm
-         }, Qm.callFormat, Qm.continueFrom)
-       }))
+             reasoning: vU,
+             lT: AU,
+             isCutShort: nU,
+             nativeCalls: MU
+           }, aU.callFormat, aU.continueFrom)
+         }))
+       }
+       headers() {
+         return {
+           "x-goog-api-key": this.key,
+           "Content-Type": "application/json"
+         }
+       }
```

#### 608. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18628-L18634` → after: `L18986-L18998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18986-L18998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L18986-L18998) · [Before (L18628-L18634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18628-L18634)

```diff
-   function tm(mm) {
-     if ("custom" !== mm.provider) return !0;
-     try {
-       var xm;
-       return new URL(null !== (xm = mm.baseUrl) && void 0 !== xm ? xm : "").protocol.startsWith("http")
-     } catch {
-       return !1
+     function AU(UU, pU, aU) {
+       switch (UU) {
+         case "openrouter":
+           return new hU(pU);
+         case "anthropic":
+           return new DU(pU);
+         case "gemini":
+           return new vU(pU);
+         case "openai":
+           return new sU("openai", dU.w.openai.baseUrl, pU);
+         case "custom":
+           return new sU("custom", null !== aU && void 0 !== aU ? aU : "", pU)
+       }
```

#### 609. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18636` → after: `L19000-L19001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19000-L19001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L19000-L19001) · [Before (L18636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18636)

```diff
-   }
+     var nU = aU(56088);
+     const MU = 30;
```

#### 610. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18638-L18646` → after: `L19003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L19003) · [Before (L18638-L18646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18638-L18646)

```diff
-   function Jm(mm) {
-     try {
-       return "undefined" === typeof window ? null : window[mm]
-     } catch (xm) {
-       return console.warn(`AI Helper: no ${mm}`, xm), null
-     }
-   }
-   const Am = new class {
-     constructor(mm, xm) {
+     function KU(UU) {
```

#### 611. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18648-L18660` → after: `L19005-L19006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19005) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19005-L19006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L19005-L19006) · [Before (L18648-L18660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18648-L18660)

```diff
-       this.session = mm, this.local = xm, this.state = void 0, this.listeners = new Set, this.ownsRemembered = !1, this.lastUsedAt = 0, this.getState = () => this.state, this.subscribe = mm => (this.listeners.add(mm), () => {
-         this.listeners.delete(mm)
-       });
-       for (const Om of [mm, xm]) null !== Om && void 0 !== Om && Om.getItem(Dm) && !this.read(Om) && Om.removeItem(Dm);
-       const am = this.read(mm),
-         Xm = this.read(xm);
-       this.state = null !== am && void 0 !== am && am.remember ? null !== Xm && void 0 !== Xm && Xm.remember ? Xm : {
-         ...am,
-         remember: !1
-       } : null !== (Qm = null !== am && void 0 !== am ? am : Xm) && void 0 !== Qm ? Qm : um, this.ownsRemembered = this.state.remember && null !== Xm
-     }
-     nextUsedAt() {
-       return this.lastUsedAt = Math.max(Date.now(), this.lastUsedAt + 1), this.lastUsedAt
+       let aU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       return null !== (pU = UU.name) && void 0 !== pU ? pU : (0, dU.j)(UU.provider, UU.baseUrl, aU)
```

#### 612. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18662-L18669` → after: `L19008-L19016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19008-L19016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L19008-L19016) · [Before (L18662-L18669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18662-L18669)

```diff
-     activeKey() {
-       const mm = this.state.selected,
-         xm = mm ? this.state.keys.find((xm => xm.id === mm.keyId)) : void 0,
-         Qm = null === xm || void 0 === xm ? void 0 : xm.models.find((xm => xm.id === (null === mm || void 0 === mm ? void 0 : mm.modelId)));
-       return xm && Qm ? {
-         ...xm,
-         model: Qm
-       } : null
+     const VU = "bloxdAiHelperKeys",
+       bU = {
+         keys: [],
+         selected: null,
+         remember: !1
+       };
+ 
+     function CU(UU, pU) {
+       return UU.id === pU.id || "custom" === UU.provider && "custom" === pU.provider && UU.baseUrl === pU.baseUrl
```

#### 613. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18671-L18714` → after: `L19018-L19026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19018-L19026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L19018-L19026) · [Before (L18671-L18714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18671-L18714)

```diff
-     addKey(mm, xm, Qm) {
-       var am, Xm, Om;
-       const nm = this.state.keys.find((xm => "custom" === xm.provider && xm.baseUrl === mm.baseUrl)),
-         gm = "custom" !== mm.provider ? mm.provider : null !== (am = null === nm || void 0 === nm ? void 0 : nm.id) && void 0 !== am ? am : `custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,
-         Ym = void 0 === xm ? (0, Fm.d)(mm.models) : null !== (Xm = mm.models.find((mm => mm.id === xm))) && void 0 !== Xm ? Xm : mm.models[0],
-         cm = this.state.keys.find((mm => mm.id === gm)),
-         Km = {
-           ...mm,
-           id: gm,
-           usedAt: this.nextUsedAt(),
-           ...Ym ? {
-             usedModelId: Ym.id
-           } : {},
-           ...null !== cm && void 0 !== cm && cm.name && !mm.name ? {
-             name: cm.name
-           } : {}
- ... (28 more removed lines; see GitHub link above)
+ 
+     function rU(UU) {
+       if ("custom" !== UU.provider) return !0;
+       try {
+         var pU;
+         return new URL(null !== (pU = UU.baseUrl) && void 0 !== pU ? pU : "").protocol.startsWith("http")
+       } catch {
+         return !1
+       }
```

#### 614. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18716-L18726` → after: `L19028-L19034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19028-L19034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L19028-L19034) · [Before (L18716-L18726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18716-L18726)

```diff
-     select(mm) {
-       const xm = this.nextUsedAt(),
-         Qm = null === mm ? this.state.keys : this.state.keys.map((Qm => Qm.id === mm.keyId ? {
-           ...Qm,
-           usedAt: xm,
-           usedModelId: mm.modelId
-         } : Qm));
-       this.update({
-         keys: Qm,
-         selected: mm
-       })
+ 
+     function TU(UU) {
+       try {
+         return "undefined" === typeof window ? null : window[UU]
+       } catch (pU) {
+         return console.warn(`AI Helper: no ${UU}`, pU), null
+       }
```

#### 615. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18728-L18733` → after: `L19036-L19068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19036-L19068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L19036-L19068) · [Before (L18728-L18733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18728-L18733)

```diff
-     refreshModels(mm, xm, Qm) {
-       const am = this.state.keys.find((xm => xm.id === mm));
-       if (!am || Qm && (am.key !== Qm.key || am.baseUrl !== Qm.baseUrl)) return !1;
-       const Xm = [...xm.map((mm => {
-           const xm = am.models.find((xm => xm.id === mm.id));
-           return {
+     const fU = new class {
+       constructor(UU, pU) {
+         var aU;
+         this.session = UU, this.local = pU, this.state = void 0, this.listeners = new Set, this.ownsRemembered = !1, this.lastUsedAt = 0, this.getState = () => this.state, this.subscribe = UU => (this.listeners.add(UU), () => {
+           this.listeners.delete(UU)
+         });
+         for (const XU of [UU, pU]) null !== XU && void 0 !== XU && XU.getItem(VU) && !this.read(XU) && XU.removeItem(VU);
+         const EU = this.read(UU),
+           cU = this.read(pU);
+         this.state = null !== EU && void 0 !== EU && EU.remember ? null !== cU && void 0 !== cU && cU.remember ? cU : {
+           ...EU,
+           remember: !1
+         } : null !== (aU = null !== EU && void 0 !== EU ? EU : cU) && void 0 !== aU ? aU : bU, this.ownsRemembered = this.state.remember && null !== cU
+       }
+       nextUsedAt() {
+         return this.lastUsedAt = Math.max(Date.now(), this.lastUsedAt + 1), this.lastUsedAt
+ ... (17 more added lines; see GitHub link above)
```

#### 616. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18735-L18736` → after: `L19070-L19073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19070-L19073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L19070-L19073) · [Before (L18735-L18736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18735-L18736)

```diff
-             ...!1 === (null === xm || void 0 === xm ? void 0 : xm.nativeTools) ? {
-               nativeTools: !1
+             id: HU,
+             usedAt: this.nextUsedAt(),
+             ...sU ? {
+               usedModelId: sU.id
```

#### 617. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18738-L18739` → after: `L19075-L19076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19075-L19076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L19075-L19076) · [Before (L18738-L18739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18738-L18739)

```diff
-             ...null !== xm && void 0 !== xm && xm.typed ? {
-               typed: !0
+             ...null !== hU && void 0 !== hU && hU.name && !UU.name ? {
+               name: hU.name
```

#### 618. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18741-L18761` → after: `L19078-L19109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19078-L19109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L19078-L19109) · [Before (L18741-L18761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18741-L18761)

```diff
-           }
-         })), ...am.models.filter((mm => mm.typed && !xm.some((xm => xm.id === mm.id))))],
-         Om = this.state.selected,
-         nm = (null === Om || void 0 === Om ? void 0 : Om.keyId) === mm && !Xm.some((mm => mm.id === Om.modelId)),
-         gm = (0, Fm.d)(Xm);
-       return this.update({
-         keys: this.state.keys.map((xm => xm.id === mm ? {
-           ...xm,
-           models: Xm
-         } : xm)),
-         selected: nm ? gm ? {
-           keyId: mm,
-           modelId: gm.id
-         } : null : Om
-       }), !0
-     }
- ... (5 more removed lines; see GitHub link above)
+           },
+           vU = this.state.keys.every((UU => UU.id !== HU)),
+           AU = void 0 !== aU && aU !== HU && this.state.keys.some((UU => UU.id === aU)),
+           MU = AU ? this.state.keys.filter((UU => UU.id !== HU)).map((UU => UU.id === aU ? DU : UU)) : vU ? [...this.state.keys, DU] : this.state.keys.map((UU => UU.id === HU ? DU : UU)),
+           KU = sU ? {
+             keyId: HU,
+             modelId: sU.id
+           } : (null === (XU = this.state.selected) || void 0 === XU ? void 0 : XU.keyId) === aU && AU ? null : this.state.selected;
+         return this.update({
+           keys: MU,
+           selected: KU
+         }), HU
+       }
+       renameKey(UU, pU) {
+         const aU = pU.replace(/\s+/g, " ").trim().slice(0, MU);
+         this.update({
+ ... (16 more added lines; see GitHub link above)
```

#### 619. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18763` → after: `L19111-L19112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19111-L19112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L19111-L19112) · [Before (L18763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18763)

```diff
-             nativeTools: !1
+             usedAt: pU,
+             usedModelId: UU.modelId
```

#### 620. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18765` → after: `L19114-L19138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19114-L19138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L19114-L19138) · [Before (L18765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18765)

```diff
-           return {
+         this.update({
+           keys: aU,
+           selected: UU
+         })
+       }
+       refreshModels(UU, pU, aU) {
+         const EU = this.state.keys.find((pU => pU.id === UU));
+         if (!EU || aU && (EU.key !== aU.key || EU.baseUrl !== aU.baseUrl)) return !1;
+         const cU = [...pU.map((UU => {
+             const pU = EU.models.find((pU => pU.id === UU.id));
+             return {
+               ...UU,
+               ...!1 === (null === pU || void 0 === pU ? void 0 : pU.nativeTools) ? {
+                 nativeTools: !1
+               } : {},
+               ...null !== pU && void 0 !== pU && pU.typed ? {
+ ... (9 more added lines; see GitHub link above)
```

#### 621. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18768-L18789` → after: `L19141-L19148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19141-L19148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L19141-L19148) · [Before (L18768-L18789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18768-L18789)

```diff
-           }
-         }))
-       })
-     }
-     removeKey(mm) {
-       var xm;
-       const Qm = this.state,
-         am = Qm.keys.findIndex((xm => xm.id === mm)),
-         Xm = Qm.keys[am];
-       if (!Xm) return () => {};
-       const Om = Qm.keys.filter((xm => xm.id !== mm)),
-         nm = (null === (xm = Qm.selected) || void 0 === xm ? void 0 : xm.keyId) === mm ? null : Qm.selected;
-       return this.update({
-         keys: Om,
-         selected: nm,
-         remember: Om.length > 0 && Qm.remember
- ... (6 more removed lines; see GitHub link above)
+           } : pU)),
+           selected: dU ? HU ? {
+             keyId: UU,
+             modelId: HU.id
+           } : null : XU
+         }), !0
+       }
+       stopNativeTools(UU, pU) {
```

#### 622. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18792-L18793` → after: `L19173-L19197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19173-L19197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L19173-L19197) · [Before (L18792-L18793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18792-L18793)

```diff
-           selected: nm ? Qm.selected : this.state.selected,
-           remember: this.state.remember || Qm.remember
+           selected: dU,
+           remember: XU.length > 0 && aU.remember
+         }), () => {
+           var pU;
+           if (this.state.keys.some((UU => CU(UU, cU)))) return;
+           const XU = [...this.state.keys];
+           XU.splice(Math.min(EU, XU.length), 0, cU);
+           const dU = (null === (pU = aU.selected) || void 0 === pU ? void 0 : pU.keyId) === UU && null === this.state.selected;
+           this.update({
+             keys: XU,
+             selected: dU ? aU.selected : this.state.selected,
+             remember: this.state.remember || aU.remember
+           })
+         }
+       }
+       removeAll() {
+ ... (9 more added lines; see GitHub link above)
```

#### 623. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18797-L18807` → after: `L19251-L19272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19251-L19272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L19251-L19272) · [Before (L18797-L18807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18797-L18807)

```diff
-     removeAll() {
-       this.update(um), this.local && null !== this.local.getItem(Dm) && (this.local.setItem(Dm, JSON.stringify(um)), this.local.removeItem(Dm))
-     }
-     setRemember(mm) {
-       var xm;
-       const Qm = mm && !this.ownsRemembered ? this.read(this.local) : null,
-         am = (null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.keys) && void 0 !== xm ? xm : []).filter((mm => this.state.keys.every((xm => !Pm(xm, mm)))));
-       this.update({
-         remember: mm,
-         keys: [...am, ...this.state.keys]
-       })
+ 
+     function qU() {
+       const UU = WU(),
+         pU = fU.activeKey();
+       return {
+         ...UU,
+         active: pU,
+         isSelected: aU => {
+           return (EU = pU ? UU.selected : null) === (cU = aU) || null !== EU && null !== cU && EU.keyId === cU.keyId && EU.modelId === cU.modelId;
+           var EU, cU
+         },
+         select: UU => {
+           fU.select(UU)
+         },
+         removeKey: UU => fU.removeKey(UU),
+         renameKey: (UU, pU) => {
+ ... (6 more added lines; see GitHub link above)
```

#### 624. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18809` → after: `L19274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L19274) · [Before (L18809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18809)

```diff
-     otherTabChanged(mm) {
+     async function lU(UU, pU) {
```

#### 625. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18811-L18819` → after: `L19276-L19302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19276-L19302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L19276-L19302) · [Before (L18811-L18819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18811-L18819)

```diff
-       if (!this.state.remember) return;
-       const Qm = mm ? this.parse(mm) : null;
-       Qm ? (this.state = Qm, this.ownsRemembered = Qm.remember) : (this.ownsRemembered = !1, this.state = {
-         ...this.state,
-         remember: !1
-       }), null === (xm = this.session) || void 0 === xm || xm.setItem(Dm, JSON.stringify(this.state)), this.notify()
-     }
-     notify() {
-       for (const mm of this.listeners) mm()
+       let {
+         provider: EU,
+         key: cU,
+         baseUrl: dU,
+         modelName: HU
+       } = UU;
+       const sU = null !== (aU = null === HU || void 0 === HU ? void 0 : HU.trim()) && void 0 !== aU ? aU : "";
+       let hU = [];
+       try {
+         hU = (await AU(EU, cU, dU).check(pU)).models
+       } catch (DU) {
+         if (!("custom" === EU && DU instanceof XU.d && ("failed" === DU.problem || "noModel" === DU.problem))) throw DU
+       }
+       if (null !== pU && void 0 !== pU && pU.aborted) throw new DOMException("The AI key test was stopped", "AbortError");
+       return "" !== sU ? [{
+         ...(0, nU.e)(EU, sU, hU),
+ ... (11 more added lines; see GitHub link above)
```

#### 626. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18821-L18825` → after: `L19304-L19310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19304-L19310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L19304-L19310) · [Before (L18821-L18825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18821-L18825)

```diff
-     update(mm) {
-       var xm;
-       this.state = {
-         ...this.state,
-         ...mm
+     async function PU(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const EU = AU(UU.provider, UU.key, UU.baseUrl);
+       let cU = {
+         ...aU,
+         callFormat: UU.model.callFormat,
+         tools: UU.model.nativeTools ? aU.tools : void 0
```

#### 627. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18827-L18830` → after: `L19312-L19327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19312-L19327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L19312-L19327) · [Before (L18827-L18830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18827-L18830)

```diff
-       const Qm = JSON.stringify(this.state);
-       var am;
-       if (null === (xm = this.session) || void 0 === xm || xm.setItem(Dm, Qm), this.state.remember && this.state.keys.length > 0) null === (am = this.local) || void 0 === am || am.setItem(Dm, Qm), this.ownsRemembered = !0;
-       else if (this.ownsRemembered) {
+       const dU = async () => {
+         try {
+           return await EU.ask(UU.model.id, pU, cU)
+         } catch (aU) {
+           if (!FU(aU, cU)) throw aU;
+           const XU = {
+               ...cU,
+               tools: void 0
+             },
+             dU = await EU.ask(UU.model.id, pU, XU);
+           return fU.stopNativeTools(UU.id, UU.model.id), cU = XU, dU
+         }
+       };
+       try {
+         return await dU()
+       } catch (nU) {
```

#### 628. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18832-L18833` → after: `L19329-L19338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19329-L19338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L19329-L19338) · [Before (L18832-L18833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18832-L18833)

```diff
-         if (0 === this.state.keys.length) null === (Om = this.local) || void 0 === Om || Om.setItem(Dm, JSON.stringify(um));
-         null === (Xm = this.local) || void 0 === Xm || Xm.removeItem(Dm), this.ownsRemembered = !1
+         if (!((vU = nU) instanceof XU.d && void 0 !== vU.status && "noCredit" !== vU.problem && (429 === vU.status || 408 === vU.status || vU.status >= 500))) throw nU;
+         return await (hU = Math.min(null !== (HU = null !== (sU = nU.retryAfterMs) && void 0 !== sU ? sU : aU.retryWaitMs) && void 0 !== HU ? HU : 3e3, RU), DU = aU.signal, new Promise(((UU, pU) => {
+           if (null !== DU && void 0 !== DU && DU.aborted) return void pU(new DOMException("The AI key request was stopped", "AbortError"));
+           const aU = setTimeout(UU, hU);
+           null === DU || void 0 === DU || DU.addEventListener("abort", (() => {
+             clearTimeout(aU), pU(new DOMException("The AI key request was stopped", "AbortError"))
+           }), {
+             once: !0
+           })
+         }))), dU()
```

#### 629. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18835` → after: `L19340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L19340) · [Before (L18835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18835)

```diff
-       this.notify()
+       var hU, DU, vU
```

#### 630. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18837-L18839` → after: `L19342-L19356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19342-L19356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L19342-L19356) · [Before (L18837-L18839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18837-L18839)

```diff
-     read(mm) {
-       const xm = null === mm || void 0 === mm ? void 0 : mm.getItem(Dm);
-       return xm ? this.parse(xm) : null
+   },
+   10417: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => vU,
+       f: () => dU,
+       j: () => HU
+     });
+     aU(10415);
+     var EU = aU(76),
+       cU = aU(8644),
+       XU = aU(1455);
+     const dU = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;
+ 
+     function HU(UU, pU) {
+       return UU === pU ? UU : `${UU} (${pU})`
```

#### 631. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18841-L18849` → after: `L19358-L19371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19358-L19371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L19358-L19371) · [Before (L18841-L18849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18841-L18849)

```diff
-     parse(mm) {
-       try {
-         const xm = {
-           ...um,
-           ...JSON.parse(mm)
-         };
-         return Array.isArray(xm.keys) && xm.keys.every(tm) ? xm : (console.warn("AI Helper: saved keys are in a form this version doesn't read"), null)
-       } catch (xm) {
-         return console.warn("AI Helper: saved keys couldn't be read", xm instanceof Error ? xm.name : "error"), null
+ 
+     function sU(UU) {
+       const pU = [];
+       let aU = 0;
+       for (const EU of UU.matchAll(dU)) {
+         EU.index > aU && pU.push(UU.slice(aU, EU.index));
+         const [, cU, dU, sU, hU, DU, vU] = EU;
+         void 0 !== cU ? pU.push(HU(cU, dU)) : void 0 !== sU || void 0 !== hU ? pU.push((0, XU.jsx)("strong", {
+           children: null !== sU && void 0 !== sU ? sU : hU
+         }, EU.index)) : void 0 !== DU ? pU.push((0, XU.jsx)("em", {
+           children: DU
+         }, EU.index)) : pU.push((0, XU.jsx)("code", {
+           children: vU
+         }, EU.index)), aU = EU.index + EU[0].length
```

#### 632. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18854-L18971` → after: `L19376-L19382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19376-L19382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L19376-L19382) · [Before (L18854-L18971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18854-L18971)

```diff
-   function Zm() {
-     const mm = function() {
-         const [mm, xm] = (0, am.useState)(Am.getState);
-         return (0, am.useEffect)((() => (xm(Am.getState()), Am.subscribe((() => {
-           xm(Am.getState())
-         })))), []), mm
-       }(),
-       xm = Am.activeKey();
-     return {
-       ...mm,
-       active: xm,
-       isSelected: Qm => {
-         return (am = xm ? mm.selected : null) === (Xm = Qm) || null !== am && null !== Xm && am.keyId === Xm.keyId && am.modelId === Xm.modelId;
-         var am, Xm
-       },
-       select: mm => {
- ... (102 more removed lines; see GitHub link above)
+     function hU(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       const EU = UU.map(((UU, pU) => (0, XU.jsxs)("li", {
+         children: [sU(UU.text), UU.children.length > 0 && hU(UU.children, !1)]
+       }, pU)));
+       return pU ? (0, XU.jsx)("ol", {
+         start: aU,
```

#### 633. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18973` → after: `L19384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L19384) · [Before (L18973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18973)

```diff
-       }, am.index)) : xm.push((0, Om.jsx)("code", {
+       }) : (0, XU.jsx)("ul", {
```

#### 634. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18975-L19025` → after: `L19386-L19412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19386-L19412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L19386-L19412) · [Before (L18975-L19025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L18975-L19025)

```diff
-       }, am.index)), Qm = am.index + am[0].length
-     }
-     return Qm < mm.length && xm.push(mm.slice(Qm)), xm
-   }
- 
-   function cm(mm, xm) {
-     let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-     const am = mm.map(((mm, xm) => (0, Om.jsxs)("li", {
-       children: [Ym(mm.text), mm.children.length > 0 && cm(mm.children, !1)]
-     }, xm)));
-     return xm ? (0, Om.jsx)("ol", {
-       start: Qm,
-       children: am
-     }) : (0, Om.jsx)("ul", {
-       children: am
-     })
- ... (35 more removed lines; see GitHub link above)
+       })
+     }
+ 
+     function DU(UU, pU) {
+       switch (UU.kind) {
+         case "heading":
+           return UU.level <= 2 ? (0, XU.jsx)("h3", {
+             children: sU(UU.text)
+           }, pU) : (0, XU.jsx)("h4", {
+             children: sU(UU.text)
+           }, pU);
+         case "paragraph":
+           return (0, XU.jsx)("p", {
+             children: sU(UU.text)
+           }, pU);
+         case "list":
+ ... (11 more added lines; see GitHub link above)
```

#### 635. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L19027-L19030` → after: `L19414-L19427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19414-L19427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L19414-L19427) · [Before (L19027-L19030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L19027-L19030)

```diff
-           }), (0, Om.jsx)("tbody", {
-             children: mm.rows.map(((mm, xm) => (0, Om.jsx)("tr", {
-               children: mm.map(((mm, xm) => (0, Om.jsx)("td", {
-                 children: Ym(mm)
+           }, pU);
+         case "table":
+           return (0, XU.jsxs)("table", {
+             children: [(0, XU.jsx)("thead", {
+               children: (0, XU.jsx)("tr", {
+                 children: UU.header.map(((UU, pU) => (0, XU.jsx)("th", {
+                   children: sU(UU)
+                 }, pU)))
+               })
+             }), (0, XU.jsx)("tbody", {
+               children: UU.rows.map(((UU, pU) => (0, XU.jsx)("tr", {
+                 children: UU.map(((UU, pU) => (0, XU.jsx)("td", {
+                   children: sU(UU)
+                 }, pU)))
```

#### 636. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L19032-L19056` → after: `L19429-L19500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19429-L19500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L19429-L19500) · [Before (L19032-L19056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L19032-L19056)

```diff
-             }, xm)))
-           })]
-         }, xm);
-       case "image":
-         return (0, Om.jsx)("p", {
-           children: mm.alt
-         }, xm);
-       case "rule":
-         return (0, Om.jsx)("hr", {}, xm)
-     }
-   }
- 
-   function ym(mm) {
-     let {
-       markdown: xm
-     } = mm, Qm = 0;
- ... (9 more removed lines; see GitHub link above)
+             })]
+           }, pU);
+         case "image":
+           return (0, XU.jsx)("p", {
+             children: UU.alt
+           }, pU);
+         case "rule":
+           return (0, XU.jsx)("hr", {}, pU)
+       }
+     }
+ 
+     function vU(UU) {
+       let {
+         markdown: pU
+       } = UU, aU = 0;
+       return (0, XU.jsx)("div", {
+ ... (56 more added lines; see GitHub link above)
```

#### 637. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L19058-L19124` → after: `L19502-L19525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19502-L19525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L19502-L19525) · [Before (L19058-L19124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L19058-L19124)

```diff
-   }
- }, 8560: (mm, xm, Qm) => {
-   Qm.d(xm, {
-     c: () => gm,
-     d: () => Xm,
-     f: () => Ym,
-     i: () => nm,
-     l: () => Om
-   });
-   var am = Qm(2084);
-   const Xm = {
-       name: "ChatGPT",
-       url: "https://chatgpt.com/?hints=search&q="
-     },
-     Om = {
-       name: "Claude",
- ... (51 more removed lines; see GitHub link above)
+   },
+   56057: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => DU,
+       f: () => HU,
+       i: () => cU,
+       j: () => EU,
+       n: () => hU
+     });
+     const EU = 10,
+       cU = 20,
+       XU = 1e5,
+       dU = 12,
+       HU = 4e5,
+       sU = 1e5;
+ 
+ ... (8 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/131.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/131.js` (196 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L4)

```diff
-   13907: (mm, xm, Qm) => {
+   14196: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L6)

```diff
-       e: () => Jm
+       c: () => TU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L8-L10) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L8-L10)

```diff
-     var am = Qm(1523),
-       Xm = Qm(1346),
-       Om = Qm(1349),
+     var EU = aU(1651),
+       cU = aU(1420),
+       XU = aU(1423),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L12-L22` → after: `L12-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L12-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L12-L22) · [Before (L12-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L12-L22)

```diff
-       gm = Qm(54),
-       Ym = Qm(1994),
-       cm = Qm(5862),
-       Km = Qm(1469),
-       ym = Qm(3400),
-       em = Qm(1949),
-       Fm = Qm(3392),
-       bm = Qm(5508),
-       Vm = Qm(5911),
-       Dm = Qm(1394),
-       um = Qm(1375);
+       HU = aU(76),
+       sU = aU(2056),
+       hU = aU(5915),
+       DU = aU(1609),
+       vU = aU(3455),
+       AU = aU(2027),
+       nU = aU(3450),
+       MU = aU(5548),
+       KU = aU(5980),
+       VU = aU(1482),
+       bU = aU(1455);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L35-L107` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L35) · [Before (L35-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L35-L107)

```diff
-       } = (0, Km.A)(), km = Xm.f[Qm], [om, Sm] = (0, gm.useState)((() => Date.now() >= km.endsAt.getTime())), [Tm, rm] = (0, gm.useState)("overall"), dm = function(mm, xm) {
-         const {
-           userContext: Qm,
-           isUserContextUpdating: am
-         } = (0, Dm.d)(), Xm = `${mm}:${xm}`, [Om, nm] = (0, gm.useState)({
-           requestKey: Xm,
-           leaderboard: {
-             status: "loading"
-           }
-         });
-         return (0, gm.useEffect)((() => {
-           if (am) return;
-           let Om, gm = !1;
-           const cm = async () => {
-             if ("visible" === document.visibilityState) try {
-               const am = await Ym.b.getGameEventLeaderboard(Qm, {
- ... (57 more removed lines; see GitHub link above)
+       } = (0, DU.J)(), CU = cU.g[aU], [rU, TU] = (0, HU.useState)((() => Date.now() >= CU.endsAt.getTime())), [RU, FU] = (0, HU.useState)("overall"), PU = qU(aU, RU), IU = lU("loaded" === PU.status ? PU.leaderboard : null), ZU = WU(PU), xU = vU.e[`profileEffect_${CU.prizePack}`], … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L110` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L38) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L110)

```diff
-         Nm = null !== (xm = null === Um || void 0 === Um ? void 0 : Um.entries) && void 0 !== xm ? xm : null,
+         uU = null !== (pU = null === BU || void 0 === BU ? void 0 : BU.entries) && void 0 !== pU ? pU : null,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L177` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L105) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L177)

```diff
-               }), (0, um.jsx)(Vm.d, {
+               }), (0, bU.jsx)(KU.e, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L179` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L107) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L179)

```diff
-                 options: Xm.c.map((mm => ({
+                 options: cU.d.map((UU => ({
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L181` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L109) · [Before (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L181)

```diff
-                   label: Zm(`gameEvents:${mm}Scope`)
+                   label: VU(`gameEvents:${UU}Scope`)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L209` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L137) · [Before (L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L209)

```diff
-                     children: (0, um.jsx)(Fm.f, {
+                     children: (0, bU.jsx)(nU.g, {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L252` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L180) · [Before (L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L252)

```diff
-       } = (0, Km.A)(), Xm = null !== Qm && xm.prizeGoals.some(((mm, xm) => Qm[xm] >= mm.target));
+       } = (0, DU.J)(), cU = null !== aU && pU.prizeGoals.some(((UU, pU) => aU[pU] >= UU.target));
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L279` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L207) · [Before (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L279)

```diff
-                       width: (null !== Xm && void 0 !== Xm ? Xm : 0) / mm.target * 100 + "%"
+                       width: (null !== cU && void 0 !== cU ? cU : 0) / UU.target * 100 + "%"
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L293` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L299) · [Before (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L293)

```diff
-   13899: (mm, xm, Qm) => {
+   14194: (UU, pU, aU) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L297-L308` → after: `L303-L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L303-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L303-L314) · [Before (L297-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L297-L308)

```diff
-     var am = Qm(1523),
-       Xm = Qm(454),
-       Om = Qm(6055),
-       nm = Qm(6025),
-       gm = Qm(6068),
-       Ym = Qm(7164),
-       cm = Qm(1469),
-       Km = Qm(32),
-       ym = Qm(2403),
-       em = Qm(1809),
-       Fm = Qm(1934),
-       bm = Qm(1349),
+     var EU = aU(1651),
+       cU = aU(467),
+       XU = aU(6115),
+       dU = aU(6086),
+       HU = aU(6123),
+       sU = aU(7324),
+       hU = aU(1609),
+       DU = aU(43),
+       vU = aU(2485),
+       AU = aU(1906),
+       nU = aU(2018),
+       MU = aU(1423),
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L310-L329` → after: `L316-L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L316-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L316-L335) · [Before (L310-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L310-L329)

```diff
-       Dm = Qm(2307),
-       um = Qm(54),
-       Pm = Qm(63),
-       tm = Qm(3233),
-       Jm = Qm(104),
-       Am = Qm(2127),
-       Zm = Qm(1394),
-       km = Qm(6771),
-       om = Qm(7705),
-       Sm = Qm(5508),
-       Tm = Qm(2653),
-       rm = Qm(7149),
-       dm = Qm(13907),
-       sm = Qm(2042),
-       Gm = Qm(2093),
-       fm = Qm(1330),
- ... (4 more removed lines; see GitHub link above)
+       VU = aU(2370),
+       bU = aU(76),
+       CU = aU(89),
+       rU = aU(3328),
+       TU = aU(118),
+       fU = aU(2195),
+       WU = aU(1482),
+       qU = aU(6925),
+       lU = aU(7844),
+       RU = aU(5548),
+       FU = aU(2716),
+       PU = aU(7304),
+       IU = aU(14196),
+       ZU = aU(2105),
+       xU = aU(2176),
+       zU = aU(1409),
+ ... (4 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L335` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L341) · [Before (L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L335)

```diff
-       const Qm = (0, sm.z)(xm),
+       const aU = (0, ZU.F)(pU),
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L340` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L346) · [Before (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L340)

```diff
-           return Promise.all([(0, Gm.g)(Qm), (0, hm.c)()]).then((xm => {
+           return Promise.all([(0, xU.j)(aU), (0, BU.f)()]).then((pU => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L344` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L350) · [Before (L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L344)

```diff
-             console.error(`Failed to load the page copy for ${Qm.name}`, mm)
+             console.error(`Failed to load the page copy for ${aU.name}`, UU)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L349-L351` → after: `L355-L357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L355-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L355-L357) · [Before (L349-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L349-L351)

```diff
-       const Om = (0, Gm.c)(am),
-         nm = new Set((0, fm.e)((0, Um.p)()).map((mm => (0, sm.t)(mm)))),
-         gm = am.similarGames.filter((mm => nm.has((0, sm.t)(mm))));
+       const XU = (0, xU.h)(EU),
+         dU = new Set((0, zU.e)((0, uU.q)()).map((UU => (0, ZU.w)(UU)))),
+         HU = EU.similarGames.filter((UU => dU.has((0, ZU.w)(UU))));
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L413` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L419) · [Before (L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L413)

```diff
-                 children: (0, wm.jsx)(Nm.f, {
+                 children: (0, NU.jsx)(YU.d, {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L495` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L501) · [Before (L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L495)

```diff
-         const nm = null !== (Qm = mm[Om].divisions) && void 0 !== Qm ? Qm : 1,
+         const dU = null !== (aU = UU[XU].divisions) && void 0 !== aU ? aU : 1,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L497` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L503) · [Before (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L497)

```diff
-           Ym = null !== (am = null === (Xm = mm[Om + 1]) || void 0 === Xm ? void 0 : Xm.mmr) && void 0 !== am ? am : 1 / 0;
+           sU = null !== (EU = null === (cU = UU[XU + 1]) || void 0 === cU ? void 0 : cU.mmr) && void 0 !== EU ? EU : 1 / 0;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L499` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L505) · [Before (L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L499)

```diff
-           name: 1 === nm ? mm[Om].name : `${mm[Om].name} ${pm[Qm]}`,
+           name: 1 === dU ? UU[XU].name : `${UU[XU].name} ${iU[aU]}`,
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L503-L504` → after: `L509-L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L509-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L509-L510) · [Before (L503-L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L503-L504)

```diff
-           min: 1 === nm ? gm : Math.round(gm + (Ym - gm) * Qm / nm),
-           max: 1 === nm ? Ym : Math.round(gm + (Ym - gm) * (Qm + 1) / nm)
+           min: 1 === dU ? HU : Math.round(HU + (sU - HU) * aU / dU),
+           max: 1 === dU ? sU : Math.round(HU + (sU - HU) * (aU + 1) / dU)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L537` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L543) · [Before (L537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L537)

```diff
-           divisions: Qm.length > 1 ? Qm : []
+           divisions: aU.length > 1 ? aU : []
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L541` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L547) · [Before (L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L541)

```diff
-     var im = Qm(135);
+     var QU = aU(153);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L545-L559` → after: `L551-L581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L551-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L551-L581) · [Before (L545-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L545-L559)

```diff
-     var qm = Qm(1485),
-       zm = Qm(1397);
-     var Lm = Qm(1835),
-       Cm = Qm(10850),
-       Rm = Qm(13911),
-       Hm = Qm(8010),
-       mx = Qm(8024),
-       xx = Qm(8027),
-       Qx = Qm(13920),
-       ax = Qm(13927),
-       Xx = Qm(13934),
-       Ox = Qm(10127),
-       nx = Qm(10129),
-       gx = Qm(10137),
-       Yx = Qm(13939);
+ 
+     function yU(UU) {
+       return JU.includes(UU)
+     }
+     var kU = aU(1577),
+       oU = aU(1484);
+     async function gU(UU, pU) {
+       try {
+         const aU = await (0, oU.postJsonWithMetricsCookiesAndJsonResponse)(`${kU.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
+           variation: pU
+         }, {
+           retries: 1
+         }, UU.getMetricsCookies());
+         return Array.isArray(null === aU || void 0 === aU ? void 0 : aU.standings) ? aU.standings : null
+       } catch (aU) {
+         return console.error("Failed to fetch ranked standing:", aU), null
+ ... (15 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L561` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L583) · [Before (L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L561)

```diff
-         "Wood Sword": Qm(13944),
+         "Wood Sword": aU(14234),
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L612-L622` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L646) · [Before (L612-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L612-L622)

```diff
-         return function(mm) {
-           let xm = ex.get(mm);
-           return void 0 === xm && (xm = (0, Rm.e)().then((xm => {
-             let {
-               drawBlockIcon: Qm
-             } = xm;
-             return Qm(mm, Kx, yx, (() => cx[mm]))
-           })).then((mm => mm.toDataURL())), ex.set(mm, xm), xm.catch((() => {
-             ex.delete(mm)
-           }))), xm
-         }(xm).then((xm => {
+         return Kp(pU).then((pU => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L625` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L649) · [Before (L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L625)

```diff
-           console.error(`Failed to draw the ranked tier icon ${xm}`, Qm), mm && Om(!0)
+           console.error(`Failed to draw the ranked tier icon ${pU}`, aU), UU && XU(!0)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L630` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L654) · [Before (L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L630)

```diff
-         url: null !== Qm && void 0 !== Qm ? Qm : Xm ? cx[xm].left : void 0,
+         url: null !== aU && void 0 !== aU ? aU : cU ? vp[pU].left : void 0,
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L645` → after: `L669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L669) · [Before (L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L645)

```diff
-           backgroundImage: `url("${xm}")`
+           backgroundImage: `url("${pU}")`
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L662` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L686) · [Before (L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L662)

```diff
-           color: (0, Cm.g)(Qm)
+           color: (0, wU.e)(aU)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L667-L668` → after: `L691-L692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L691-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L691-L692) · [Before (L667-L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L667-L668)

```diff
-     var Px = Qm(1805),
-       tx = Qm(1577);
+     var fp = aU(1897),
+       Wp = aU(1702);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L675` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L699) · [Before (L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L675)

```diff
-       return Qm === 1 / 0 ? `${xm}+` : `${xm}\u2013${Qm-1}`
+       return aU === 1 / 0 ? `${pU}+` : `${pU}\u2013${aU-1}`
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L681` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L705) · [Before (L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L681)

```diff
-       } = (0, cm.A)();
+       } = (0, hU.J)();
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L750` → after: `L774-L783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L774-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L774-L783) · [Before (L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L750)

```diff
-       return `rankedStandingLines:${mm}`
+       return `rankedStandingLines:${UU}`
+     }
+ 
+     function Zp(UU) {
+       try {
+         const pU = Number(localStorage.getItem(Ip(UU)));
+         return Number.isInteger(pU) && pU >= 0 && pU <= 2 ? pU : 0
+       } catch {
+         return 0
+       }
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L766` → after: `L804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L804) · [Before (L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L766)

```diff
-       } = (0, cm.A)(), Xm = ox.find((mm => {
+       } = (0, hU.J)(), cU = Pp.find((UU => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L789` → after: `L827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L827) · [Before (L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L789)

```diff
-           children: null !== (xm = Qm.mmr) && void 0 !== xm ? xm : `${Math.min(Qm.gamesPlayed,Em)}/${Em}`
+           children: null !== (pU = aU.mmr) && void 0 !== pU ? pU : `${Math.min(aU.gamesPlayed,GU)}/${GU}`
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L800` → after: `L838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L838) · [Before (L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L800)

```diff
-       } = (0, cm.A)(), {
+       } = (0, hU.J)(), {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L803-L805` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L841) · [Before (L803-L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L803-L805)

```diff
-       } = (0, Zm.d)(), Om = (0, im.ob)(xm), nm = (0, im.qb)(xm) === Wm && function(mm) {
-         return jm.includes(mm)
-       }(Om), [gm, Ym] = (0, um.useState)(null), Km = `${am.getPlayerName()}|${xm}`;
+       } = (0, WU.d)(), XU = (0, QU.Gb)(pU), dU = (0, QU.Mb)(pU) === tU && yU(XU), [HU, sU] = (0, bU.useState)(null), DU = `${EU.getPlayerName()}|${pU}`;
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L808-L819` → after: `L844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L844) · [Before (L808-L819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L808-L819)

```diff
-         return nm && !Xm && async function(mm, xm) {
-           try {
-             const Qm = await (0, zm.postJsonWithMetricsCookiesAndJsonResponse)(`${qm.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
-               variation: xm
-             }, {
-               retries: 1
-             }, mm.getMetricsCookies());
-             return Array.isArray(null === Qm || void 0 === Qm ? void 0 : Qm.standings) ? Qm.standings : null
-           } catch (Qm) {
-             return console.error("Failed to fetch ranked standing:", Qm), null
-           }
-         }(am, Om).then((Qm => {
+         return dU && !cU && gU(EU, XU).then((aU => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L831-L834` → after: `L856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L856) · [Before (L831-L834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L831-L834)

```diff
-           em.current && Tx(xm, function(mm) {
-             const [xm, Qm] = mm.querySelectorAll(".RankedStanding");
-             return void 0 !== Qm && Qm.offsetTop > xm.offsetTop ? 2 : 1
-           }(em.current))
+           AU.current && xp(pU, zp(AU.current))
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L837-L844` → after: `L859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L859) · [Before (L837-L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L837-L844)

```diff
-         const mm = function(mm) {
-           try {
-             const xm = Number(localStorage.getItem(Sx(mm)));
-             return Number.isInteger(xm) && xm >= 0 && xm <= 2 ? xm : 0
-           } catch {
-             return 0
-           }
-         }(xm);
+         const UU = Zp(pU);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L866-L891` → after: `L881-L906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L881-L906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L881-L906) · [Before (L866-L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L866-L891)

```diff
-     var sx = Qm(7907),
-       Gx = Qm(89),
-       fx = Qm(1994),
-       hx = Qm(7848),
-       Ux = Qm(2236),
-       Nx = Qm(2014),
-       wx = Qm(2007),
-       Ix = Qm(2120),
-       Ex = Qm(1358),
-       Bx = Qm(3205),
-       px = Qm(3392),
-       lx = Qm(727),
-       Mx = Qm(127),
-       ix = Qm(1319),
-       Wx = Qm(2033),
-       jx = Qm(1178),
- ... (10 more removed lines; see GitHub link above)
+     var Np = aU(8060),
+       Lp = aU(106),
+       Gp = aU(2056),
+       Sp = aU(7997),
+       ip = aU(2305),
+       jp = aU(2082),
+       ep = aU(2071),
+       Qp = aU(2189),
+       tp = aU(1432),
+       Jp = aU(3291),
+       yp = aU(3450),
+       kp = aU(783),
+       op = aU(144),
+       gp = aU(1398),
+       mp = aU(2097),
+       wp = aU(1250),
+ ... (10 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L898-L899` → after: `L913-L914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L913-L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L913-L914) · [Before (L898-L899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L898-L899)

```diff
-       const am = null === xm ? null : (0, nm.f)(xm, "small"),
-         Xm = (0, Om.c)(null !== am && void 0 !== am ? am : nm.o);
+       const EU = null === pU ? null : (0, dU.g)(pU, "small"),
+         cU = (0, XU.g)(null !== EU && void 0 !== EU ? EU : dU.o);
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L908-L909` → after: `L923-L924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L923-L924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L923-L924) · [Before (L908-L909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L908-L909)

```diff
-         className: Vm()("FeaturedGamesPopupSlotThumbnail", Ym.j),
-         style: (0, Ym.g)(Xm),
+         className: KU()("FeaturedGamesPopupSlotThumbnail", sU.h),
+         style: (0, sU.f)(cU),
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L912` → after: `L927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L927) · [Before (L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L912)

```diff
-         children: (0, wm.jsx)(Ym.c, {
+         children: (0, NU.jsx)(sU.b, {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L925-L926` → after: `L940-L941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L940-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L940-L941) · [Before (L925-L926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L925-L926)

```diff
-       } = (0, Zm.d)(), Om = (0, QQ.d)(), [nm, gm] = (0, um.useState)(null), [Ym, cm] = (0, um.useState)(null), [Km, ym] = (0, um.useState)(!1), em = (0, um.useCallback)((() => {
-         cm(null), fx.b.getFeaturedGames(am).then((mm => {
+       } = (0, WU.d)(), XU = (0, Ha.b)(), [dU, HU] = (0, bU.useState)(null), [sU, hU] = (0, bU.useState)(null), [DU, vU] = (0, bU.useState)(!1), AU = (0, bU.useCallback)((() => {
+         hU(null), Gp.e.getFeaturedGames(EU).then((UU => {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L936` → after: `L951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L951) · [Before (L936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L936)

```diff
-         Km || (ym(!0), fx.b.setFeaturedGame(am, mm, xm).then((() => {
+         DU || (vU(!0), Gp.e.setFeaturedGame(EU, UU, pU).then((() => {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L964` → after: `L979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L979) · [Before (L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L964)

```diff
-                 } = Xm.$[mm.slotId];
+                 } = cU._[UU.slotId];
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L974` → after: `L989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L989) · [Before (L974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L974)

```diff
-                     children: [(0, Xm.Eb)(Om), " \xb7 position", " ", (0, Xm.ab)(mm.slotId, Xm.mc) + 1, " of", " ", (0, Xm.kc)(Om, Xm.mc)]
+                     children: [(0, cU.Gb)(XU), " \xb7 position", " ", (0, cU.$)(UU.slotId, cU.lc) + 1, " of", " ", (0, cU.kc)(XU, cU.lc)]
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L989` → after: `L1004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1004) · [Before (L989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L989)

```diff
-                   children: [am && (0, wm.jsxs)(Fm.t, {
+                   children: [EU && (0, NU.jsxs)(nU.m, {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L998` → after: `L1013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1013) · [Before (L998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L998)

```diff
-                   }), !am && !Qm && (0, wm.jsxs)(Fm._, {
+                   }), !EU && !aU && (0, NU.jsxs)(nU.V, {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1007` → after: `L1022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1022) · [Before (L1007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1007)

```diff
-                   }), !am && (0, wm.jsxs)(Fm.T, {
+                   }), !EU && (0, NU.jsxs)(nU.K, {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1027-L1028` → after: `L1042-L1043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1042-L1043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1042-L1043) · [Before (L1027-L1028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1027-L1028)

```diff
-     var nQ = Qm(7902),
-       gQ = Qm(7729);
+     var va = aU(8051),
+       Aa = aU(7878);
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1043` → after: `L1058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1058) · [Before (L1043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1043)

```diff
-         return (0, hm.c)().then((() => {
+         return (0, BU.f)().then((() => {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1049` → after: `L1064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1064) · [Before (L1049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1049)

```diff
-         children: xm.slice(0, Om).map((mm => (0, wm.jsx)(gQ.f, {
+         children: pU.slice(0, XU).map((UU => (0, NU.jsx)(Aa.g, {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1057-L1066` → after: `L1072-L1096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1072-L1096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1072-L1096) · [Before (L1057-L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1057-L1066)

```diff
-     var KQ = Qm(7738),
-       yQ = Qm(7758),
-       eQ = Qm(7718),
-       FQ = Qm(2144),
-       bQ = Qm(7876),
-       VQ = Qm(3226),
-       DQ = Qm(1295),
-       uQ = Qm(2177);
-     var PQ = Qm(13725);
-     var tQ = Qm(118);
+     var Va = aU(7880),
+       ba = aU(7896),
+       Ca = aU(7862),
+       ra = aU(2214),
+       Ta = aU(8034),
+       fa = aU(3322),
+       Wa = aU(1373),
+       qa = aU(2243);
+     var la = aU(14028);
+ 
+     function Ra(UU, pU, aU, EU) {
+       const cU = void 0 === pU || aU ? null : EU("homePage:rejoinLobbyNumber", {
+         number: pU
+       });
+       return UU.length > 0 ? {
+         target: UU,
+ ... (9 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1068` → after: `L1098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1098) · [Before (L1068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1068)

```diff
-       skyblock: [Qm(13949).e]
+       skyblock: [aU(14237).e]
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1070` → after: `L1100-L1108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1100-L1108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1100-L1108) · [Before (L1070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1070)

```diff
-     var AQ = Qm(447);
+ 
+     function Ia(UU) {
+       for (const [pU, aU] of Object.entries(Pa)) {
+         const EU = [pU, ...aU.map((UU => (0, QU.Jb)(pU, UU)))];
+         if (EU.includes(UU)) return EU
+       }
+       return null
+     }
+     var Za = aU(455);
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1090` → after: `L1150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1150) · [Before (L1090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1090)

```diff
-       const Qm = Rx.e[mm.schematicId];
+       const aU = Ea.j[UU.schematicId];
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1093` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1153) · [Before (L1093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1093)

```diff
-         backgroundImage: (0, nm.f)(mm, "large"),
+         backgroundImage: (0, dU.g)(UU, "large"),
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1112-L1118` → after: `L1199-L1207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1199-L1207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1199-L1207) · [Before (L1112-L1118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1112-L1118)

```diff
-       return null !== (xm = null !== (Qm = (0, tQ.i)() ? function(mm) {
-         for (const [xm, Qm] of Object.entries(JQ)) {
-           const am = [xm, ...Qm.map((mm => (0, im.pb)(xm, mm)))];
-           if (am.includes(mm)) return am
-         }
-         return null
-       }(mm) : null) && void 0 !== Qm ? Qm : null === (am = Rx.c[mm]) || void 0 === am ? void 0 : am.listedVariations) && void 0 !== xm ? xm : null
+       return null !== (pU = null !== (aU = (0, Fa.i)() ? Ia(UU) : null) && void 0 !== aU ? aU : null === (EU = Ea.e[UU]) || void 0 === EU ? void 0 : EU.listedVariations) && void 0 !== pU ? pU : null
+     }
+ 
+     function Na(UU) {
+       var pU, aU;
+       const EU = Ya(UU);
+       if (!EU || 0 === EU.length || EU.includes(UU)) return UU;
+       const cU = DU.g.getItem((0, rU.o)(UU));
+       return cU && EU.includes(cU) ? cU : null !== (pU = null === (aU = Ea.e[UU]) || void 0 === aU ? void 0 : aU.defaultListedVariation) && void 0 !== pU ? pU : EU[0]
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1120` → after: `L1209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1209) · [Before (L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1120)

```diff
-     const SQ = (0, Hx.d)() ? (0, um.lazy)((() => Promise.all([Qm.e(321), Qm.e(316), Qm.e(319), Qm.e(323), Qm.e(300)]).then((() => Qm(44805))))) : null;
+     const La = (0, ca.c)() ? (0, bU.lazy)((() => Promise.all([aU.e(322), aU.e(317), aU.e(320), aU.e(324), aU.e(301)]).then((() => aU(45392))))) : null;
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1125-L1126` → after: `L1214-L1215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1214-L1215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1214-L1215) · [Before (L1125-L1126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1125-L1126)

```diff
-       } = (0, Nx.C)();
-       if ((0, um.useEffect)(FQ.s, []), mm && (0, lx.r)(mm)) return (0, wm.jsx)(rQ, {
+       } = (0, jp.B)();
+       if ((0, bU.useEffect)(ra.m, []), UU && (0, kp.t)(UU)) return (0, NU.jsx)(Sa, {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1129` → after: `L1218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1218) · [Before (L1129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1129)

```diff
-       const xm = mm && (0, Mx.g)(mm) ? mm : "firstParty";
+       const pU = UU && (0, op.i)(UU) ? UU : "firstParty";
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1139` → after: `L1228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1228) · [Before (L1139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1139)

```diff
-       } = (0, cm.A)(), {
+       } = (0, hU.J)(), {
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1142` → after: `L1231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1231) · [Before (L1142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1142)

```diff
-       } = (0, Zm.d)(), Om = (0, um.useMemo)((() => (0, Ux.m)(xm)), [xm]);
+       } = (0, WU.d)(), XU = (0, bU.useMemo)((() => (0, ip.k)(pU)), [pU]);
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1146-L1147` → after: `L1235-L1236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1235-L1236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1235-L1236) · [Before (L1146-L1147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1146-L1147)

```diff
-         (null !== mm ? fx.b.getGame(mm, Om.schematicId) : zm.userContextManager.getCurrentUserContext().then((mm => fx.b.getGame(mm, Om.schematicId)))).catch((mm => {
-           null === (0, fx.d)(mm) && console.error(`Failed to get the custom game ${Om.schematicId}`, mm), (0, Ux.i)(xm)
+         (null !== UU ? Gp.e.getGame(UU, XU.schematicId) : oU.userContextManager.getCurrentUserContext().then((UU => Gp.e.getGame(UU, XU.schematicId)))).catch((UU => {
+           null === (0, Gp.m)(UU) && console.error(`Failed to get the custom game ${XU.schematicId}`, UU), (0, ip.h)(pU)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1154` → after: `L1243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1243) · [Before (L1154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1154)

```diff
-         return fx.b.getGameByUrlId(am, xm).then((am => {
+         return Gp.e.getGameByUrlId(EU, pU).then((EU => {
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1160-L1161` → after: `L1249-L1250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1249-L1250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1249-L1250) · [Before (L1160-L1161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1160-L1161)

```diff
-           const Xm = null !== (0, fx.d)(am);
-           Xm || console.error(`Failed to find the custom game with urlId ${xm}`, am), mm && (Xm ? dQ(Qm, null) : (0, wx.replaceWithHomePage)())
+           const cU = null !== (0, Gp.m)(EU);
+           cU || console.error(`Failed to find the custom game with urlId ${pU}`, EU), UU && (cU ? ia(aU, null) : (0, ep.replaceWithHomePage)())
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1166` → after: `L1255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1255) · [Before (L1166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1166)

```diff
-       const Km = null !== Om && void 0 !== Om ? Om : (null === nm || void 0 === nm ? void 0 : nm.urlId) === xm ? nm.game : null;
+       const DU = null !== XU && void 0 !== XU ? XU : (null === dU || void 0 === dU ? void 0 : dU.urlId) === pU ? dU.game : null;
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1168` → after: `L1257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1257) · [Before (L1168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1168)

```diff
-         gameNameWithVariation: (0, Mx.u)(Km.schematicId),
+         gameNameWithVariation: (0, op.w)(DU.schematicId),
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1170` → after: `L1259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1259) · [Before (L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1170)

```diff
-       }, Km.schematicId) : (0, wm.jsx)(sx.g, {})
+       }, DU.schematicId) : (0, NU.jsx)(Np.e, {})
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1174` → after: `L1263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1263) · [Before (L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1174)

```diff
-       (0, wx.replaceWithHomePage)(), (0, PQ.e)(mm, xm)
+       (0, ep.replaceWithHomePage)(), (0, la.d)(UU, pU)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1185-L1186` → after: `L1274-L1275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1274-L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1274-L1275) · [Before (L1185-L1186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1185-L1186)

```diff
-       } = (0, cm.A)();
-       (0, Lx.f)();
+       } = (0, hU.J)();
+       (0, pa.i)();
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1192` → after: `L1281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1281) · [Before (L1192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1192)

```diff
-         Wm = (0, eQ.c)(),
+         iU = (0, Ca.e)(),
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1194` → after: `L1283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1283) · [Before (L1194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1194)

```diff
-         qm = (0, Nx.C)(),
+         eU = (0, jp.B)(),
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1198` → after: `L1287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1287) · [Before (L1198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1198)

```diff
-         Cm = (0, jx.q)(zm),
+         JU = (0, wp.i)(tU),
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1200-L1207` → after: `L1289-L1290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1289-L1290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1289-L1290) · [Before (L1200-L1207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1200-L1207)

```diff
-           const mm = function(mm) {
-             var xm, Qm;
-             const am = oQ(mm);
-             if (!am || 0 === am.length || am.includes(mm)) return mm;
-             const Xm = Km.f.getItem((0, tm.o)(mm));
-             return Xm && am.includes(Xm) ? Xm : null !== (xm = null === (Qm = Rx.c[mm]) || void 0 === Qm ? void 0 : Qm.defaultListedVariation) && void 0 !== xm ? xm : am[0]
-           }(Cm.gameNameWithVariation);
-           return mm === Cm.gameNameWithVariation ? Cm : {
+           const UU = Na(JU.gameNameWithVariation);
+           return UU === JU.gameNameWithVariation ? JU : {
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1214` → after: `L1297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1297) · [Before (L1214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1214)

```diff
-         Rm.gameNameWithVariation !== mm && mm !== (0, im.qb)(mm) && jm((0, sm.w)(Rm.gameNameWithVariation), {
+         yU.gameNameWithVariation !== UU && UU !== (0, QU.Mb)(UU) && jU((0, ZU.A)(yU.gameNameWithVariation), {
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1218` → after: `L1301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1301) · [Before (L1218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1218)

```diff
-       const Hm = (0, VQ.m)({
+       const kU = (0, fa.p)({
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1225-L1226` → after: `L1308-L1309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1308-L1309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1308-L1309) · [Before (L1225-L1226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1225-L1226)

```diff
-         if (!DQ.h.has(mx)) return uQ.d.setViewingGame(mx), () => {
-           uQ.d.setViewingGame(null)
+         if (!Wa.g.has(oU)) return qa.e.setViewingGame(oU), () => {
+           qa.e.setViewingGame(null)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1229-L1249` → after: `L1312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1312) · [Before (L1229-L1249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1229-L1249)

```diff
-       const [xx, Qx] = (0, um.useState)(""), ax = um.useRef(null), [Xx, Ox] = (0, um.useState)(), nx = (0, Mx.g)(Rm.gameNameWithVariation), gx = (0, um.useMemo)((() => nx ? null : function(mm, xm, Qm) {
-         var am, Xm;
-         const Om = Rx.c[mm];
-         return (0, AQ.F)(Om) ? null : {
-           listedVariations: oQ(mm),
-           backgroundImage: (0, nm.j)(mm, (0, nm.d)(Om)),
-           badges: (0, ym.filterBadges)(Om.badges),
-           category: Om.type,
-           title: Qm(Om.title),
-           variationTitle: Om.variationTitle ? Qm(Om.variationTitle) : null,
-           description: Qm(Om.description),
-           ownerSocialPreviewWithoutLocation: null,
-           ccu: null !== xm ? null !== (am = xm[mm]) && void 0 !== am ? am : 0 : null,
-           favourites: null,
-           isFavourite: null,
-           useRejoinLastLobbyButton: Om.useRejoinLastLobbyButton,
- ... (5 more removed lines; see GitHub link above)
+       const [gU, wU] = (0, bU.useState)(""), OU = bU.useRef(null), [Up, pp] = (0, bU.useState)(), ap = (0, op.i)(yU.gameNameWithVariation), Ep = (0, bU.useMemo)((() => ap ? null : za(yU.gameNameWithVariation, YU, uU)), [ap, yU.gameNameWithVariation, YU, uU]), [cp, Xp] = (0, bU.us … [truncated]
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1255-L1280` → after: `L1318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1318) · [Before (L1255-L1280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1255-L1280)

```diff
-       } = (0, um.useMemo)((() => function(mm, xm, Qm, am) {
-         var Xm;
-         const Om = mm => {
-             const Qm = (0, Mx.p)(mm),
-               am = xm.find((xm => "custom" === xm.type ? xm.schematicId === Qm : xm.gameNameWithVariation === mm));
-             return am ? [...am.recentLobbies] : []
-           },
-           nm = (0, ym.getRecentGameNameWithVariationLobbiesKey)(mm),
-           gm = null !== (Xm = Km.f.getItem(nm)) && void 0 !== Xm ? Xm : [],
-           Ym = [...Om(mm), ...gm],
-           cm = [];
-         for (const Km of Ym)(0, mQ.w)(Km) && !cm.includes(Km) && cm.push(Km);
-         let em = Ym;
-         if (Qm) {
-           const mm = Om("classic_worlds"),
-             xm = Ym.filter((xm => !mm.includes(xm)));
- ... (10 more removed lines; see GitHub link above)
+       } = (0, bU.useMemo)((() => ua(yU.gameNameWithVariation, iU, Dp.showWorldsInsteadOfCustomLobbies, Dp.canCreateCustomLobbies)), [yU.gameNameWithVariation, iU, Dp.showWorldsInsteadOfCustomLobbies, Dp.canCreateCustomLobbies]), [Kp, Vp] = (0, bU.useState)(!0), [bp, Cp] = (0, bU. … [truncated]
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1289` → after: `L1327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1327) · [Before (L1289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1289)

```diff
-         null === zx.e.get("gameEntrySource") && (0, zx.o)("gameInformationPageDirect")
+         null === Ua.e.get("gameEntrySource") && (0, Ua.m)("gameInformationPageDirect")
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1315-L1331` → after: `L1353-L1356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1353-L1356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1353-L1356) · [Before (L1315-L1331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1315-L1331)

```diff
-         aQ = lm.playerHasRank("developer") || lm.playerHasRank("admin") && QQ ? (0, ix.h)(Rm.gameNameWithVariation, !0) : null,
-         XQ = null !== (Qm = null === (gm = Fx.badges.find((mm => "event" === mm.type))) || void 0 === gm ? void 0 : gm.event) && void 0 !== Qm ? Qm : null,
-         YQ = lx ? Fm.l : Fm.f,
-         vQ = function(mm, xm, Qm, am) {
-           const Xm = void 0 === xm || Qm ? null : am("homePage:rejoinLobbyNumber", {
-             number: xm
-           });
-           return mm.length > 0 ? {
-             target: mm,
-             label: am("general:join"),
-             reserveLabel: Xm
-           } : {
-             target: xm,
-             label: null !== Xm && void 0 !== Xm ? Xm : am("general:join"),
-             reserveLabel: null
-           }
- ... (1 more removed lines; see GitHub link above)
+         Bp = GU.playerHasRank("developer") || GU.playerHasRank("admin") && zp ? (0, gp.f)(yU.gameNameWithVariation, !0) : null,
+         Np = null !== (aU = null === (dU = Dp.badges.find((UU => "event" === UU.type))) || void 0 === dU ? void 0 : dU.event) && void 0 !== aU ? aU : null,
+         Sp = Zp ? nU.j : nU.c,
+         ip = Ra(gU, Ip, !Zp, uU),
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1357-L1358` → after: `L1382-L1383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1382-L1383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1382-L1383) · [Before (L1357-L1358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1357-L1358)

```diff
-         const xm = (0, Mx.p)(Rm.gameNameWithVariation);
-         return fx.b.getGame(lm, xm).then((xm => {
+         const pU = (0, op.s)(yU.gameNameWithVariation);
+         return Gp.e.getGame(GU, pU).then((pU => {
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1363` → after: `L1388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1388) · [Before (L1363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1363)

```diff
-           const Qm = null !== (0, fx.d)(xm);
+           const aU = null !== (0, Gp.m)(pU);
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1367` → after: `L1392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1392) · [Before (L1367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1367)

```diff
-         })), fx.b.getFavouriteGames(lm).then((Qm => {
+         })), Gp.e.getFavouriteGames(GU).then((aU => {
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1383-L1387` → after: `L1408-L1436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1408-L1436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1408-L1436) · [Before (L1383-L1387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1383-L1387)

```diff
-         (0, VQ.l)(Rm.gameNameWithVariation, null !== mm && void 0 !== mm ? mm : null, "game_page", void 0 !== mm) || function(mm) {
-           (0, bQ.f)();
-           const xm = void 0 === mm ? (0, qx.i)() : null;
-           jm(null !== xm && void 0 !== xm ? xm : (0, Jm.d)(Rm.gameNameWithVariation, mm))
-         }(mm)
+         (0, fa.m)(yU.gameNameWithVariation, null !== UU && void 0 !== UU ? UU : null, "game_page", void 0 !== UU) || Ha(UU)
+       }
+ 
+       function Ha(UU) {
+         (0, Ta.h)();
+         const pU = void 0 === UU ? (0, Op.h)() : null;
+         jU(null !== pU && void 0 !== pU ? pU : (0, TU.e)(yU.gameNameWithVariation, UU))
+       }
+ 
+       function sa() {
+         if (!0 !== lp.current && (lp.current = !0, null !== Dp.isFavourite)) {
+           const UU = (0, op.s)(yU.gameNameWithVariation);
+           let pU;
+           Dp.isFavourite ? (pU = -1, Gp.e.unfavouriteGame(GU, UU).catch((UU => {
+             console.error("Failed to get unfavourite game", UU)
+           })).finally((() => {
+ ... (13 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1393` → after: `L1442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1442) · [Before (L1393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1393)

```diff
-         return null !== Fx.showWorldsInsteadOfCustomLobbies && !1 === Mm && (Jx(!0), fx.b.getFavouriteLobbies(lm).then((mm => {
+         return null !== Dp.showWorldsInsteadOfCustomLobbies && !1 === SU && (Vp(!0), Gp.e.getFavouriteLobbies(GU).then((UU => {
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1395` → after: `L1444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1444) · [Before (L1395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1395)

```diff
-         })), fx.b.getOpenCustomLobbies(lm, {
+         })), Gp.e.getOpenCustomLobbies(GU, {
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1412` → after: `L1461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1461) · [Before (L1412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1412)

```diff
-             kx.includes(mm) ? (fx.b.unfavouriteLobby(lm, mm), ox(kx.filter((xm => xm !== mm)))) : (fx.b.favouriteLobby(lm, mm).catch((mm => {
+             rp.includes(UU) ? (Gp.e.unfavouriteLobby(GU, UU), Tp(rp.filter((pU => pU !== UU)))) : (Gp.e.favouriteLobby(GU, UU).catch((UU => {
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1419-L1421` → after: `L1468-L1470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1468-L1470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1468-L1470) · [Before (L1419-L1421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1419-L1421)

```diff
-         TQ = (null === Xx || void 0 === Xx ? void 0 : Xx.schematicId) === (0, Mx.p)(Cm.gameNameWithVariation) ? Xx : null,
-         rQ = TQ && (0, sm.D)(Cm.gameNameWithVariation, (mm => Bm(mm)), TQ);
-       (0, Ix.h)(TQ && (0, sm.w)(Cm.gameNameWithVariation, TQ));
+         na = (null === Up || void 0 === Up ? void 0 : Up.schematicId) === (0, op.s)(JU.gameNameWithVariation) ? Up : null,
+         Ma = na && (0, ZU.G)(JU.gameNameWithVariation, (UU => uU(UU)), na);
+       (0, Qp.i)(na && (0, ZU.A)(JU.gameNameWithVariation, na));
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1424` → after: `L1473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1473) · [Before (L1424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1424)

```diff
-         sQ && (0, Bx.j)()
+         ra && (0, Jp.g)()
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1438` → after: `L1487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1487) · [Before (L1438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1438)

```diff
-           children: [rQ && (0, wm.jsx)(Am.b, {
+           children: [Ma && (0, NU.jsx)(fU.d, {
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1449-L1451` → after: `L1498-L1500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1498-L1500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1498-L1500) · [Before (L1449-L1451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1449-L1451)

```diff
-                   className: Vm()("GameInformationTopBackgroundImage", Ym.j),
-                   style: (0, Ym.g)(Vx),
-                   children: (0, wm.jsx)(Ym.c, {
+                   className: KU()("GameInformationTopBackgroundImage", sU.h),
+                   style: (0, sU.f)(Ap),
+                   children: (0, NU.jsx)(sU.b, {
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1468` → after: `L1517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1517) · [Before (L1468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1468)

```diff
-                         className: `GameInformationHeaderTag AnimFadeInScaleUp ${mm.type}`,
+                         className: `GameInformationHeaderTag AnimFadeInScaleUp ${UU.type}`,
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1476-L1477` → after: `L1525-L1526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1525-L1526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1525-L1526) · [Before (L1476-L1477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1476-L1477)

```diff
-                         children: (0, wm.jsx)(Tm.b, {
-                           text: (0, Xm.wb)({
+                         children: (0, NU.jsx)(FU.c, {
+                           text: (0, cU.Ab)({
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1485` → after: `L1534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1534) · [Before (L1485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1485)

```diff
-                         children: (0, wm.jsx)(Tm.b, {
+                         children: (0, NU.jsx)(FU.c, {
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1487` → after: `L1536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1536) · [Before (L1487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1487)

```diff
-                             str: (0, Xm.yb)(Fx.category).toUpperCase()
+                             str: (0, cU.Cb)(Dp.category).toUpperCase()
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1496` → after: `L1545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1545) · [Before (L1496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1496)

```diff
-                         }), (0, mQ.E)(Fx.ccu), " online"]
+                         }), (0, Xa.H)(Dp.ccu), " online"]
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1503` → after: `L1552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1552) · [Before (L1503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1503)

```diff
-                         }), (0, wm.jsx)(px.f, {
+                         }), (0, NU.jsx)(yp.g, {
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1523` → after: `L1572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1572) · [Before (L1523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1523)

```diff
-                       }), null !== Fx.favourites && (null !== Fx.isFavourite || nx && !Yx) && (0, wm.jsx)(Fm.B, {
+                       }), null !== Dp.favourites && (null !== Dp.isFavourite || ap && !cp) && (0, NU.jsx)(nU.u, {
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1525-L1545` → after: `L1574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1574) · [Before (L1525-L1545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1525-L1545)

```diff
-                           ! function() {
-                             if (!0 !== rx.current && (rx.current = !0, null !== Fx.isFavourite)) {
-                               const mm = (0, Mx.p)(Rm.gameNameWithVariation);
-                               let xm;
-                               Fx.isFavourite ? (xm = -1, fx.b.unfavouriteGame(lm, mm).catch((mm => {
-                                 console.error("Failed to get unfavourite game", mm)
-                               })).finally((() => {
-                                 rx.current = !1
-                               }))) : (xm = 1, fx.b.favouriteGame(lm, mm).catch((mm => {
-                                 console.error("Failed to get favourite game", mm)
-                               })).finally((() => {
-                                 rx.current = !1
-                               }))), ex((mm => ({
-                                 ...mm,
-                                 isFavourite: !mm.isFavourite
-                               }))), ex((mm => ({
- ... (5 more removed lines; see GitHub link above)
+                           sa()
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1552` → after: `L1581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1581) · [Before (L1552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1552)

```diff
-                       }, null === Fx.isFavourite ? "pending" : "known"), nx && !Hx && Gx.featureFlags.useSocialFeatures && !QQ && (0, wm.jsx)(KQ.c, {
+                       }, null === Dp.isFavourite ? "pending" : "known"), ap && !xp && Lp.featureFlags.useSocialFeatures && !zp && (0, NU.jsx)(Va.b, {
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1554` → after: `L1583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1583) · [Before (L1554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1554)

```diff
-                         targetId: (0, Mx.p)(Rm.gameNameWithVariation),
+                         targetId: (0, op.s)(yU.gameNameWithVariation),
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1556` → after: `L1585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1585) · [Before (L1556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1556)

```diff
-                       }), aQ && (nx || (0, Cx.g)(aQ)) && (0, wm.jsxs)(Fm.l, {
+                       }), Bp && (ap || (0, aa.f)(Bp)) && (0, NU.jsxs)(nU.j, {
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1559` → after: `L1588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1588) · [Before (L1559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1559)

```diff
-                           jm((0, Wx.s)(aQ))
+                           jU((0, mp.t)(Bp))
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1564` → after: `L1593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1593) · [Before (L1564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1564)

```diff
-                       }), nx && lm.playerHasRank("developer") && (0, wm.jsxs)(Fm.f, {
+                       }), ap && GU.playerHasRank("developer") && (0, NU.jsxs)(nU.c, {
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1567-L1568` → after: `L1596-L1597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1596-L1597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1596-L1597) · [Before (L1567-L1568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1567-L1568)

```diff
-                           (0, xQ.b)({
-                             schematicId: (0, Mx.p)(Rm.gameNameWithVariation),
+                           (0, da.d)({
+                             schematicId: (0, op.s)(yU.gameNameWithVariation),
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1575` → after: `L1604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1604) · [Before (L1575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1575)

```diff
-                       }), nx && lm.playerHasRank("developer") && (0, wm.jsxs)(Fm.f, {
+                       }), ap && GU.playerHasRank("developer") && (0, NU.jsxs)(nU.c, {
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1580` → after: `L1609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1609) · [Before (L1580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1580)

```diff
-                               schematicId: (0, Mx.p)(Rm.gameNameWithVariation),
+                               schematicId: (0, op.s)(yU.gameNameWithVariation),
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1610` → after: `L1639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1639) · [Before (L1610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1610)

```diff
-                           children: [Fx.title, " ", Fx.variationTitle && (null === (hm = Rx.c[Rm.gameNameWithVariation]) || void 0 === hm ? void 0 : hm.variationThumbnailUseBigRatio) && (0, wm.jsx)("span", {
+                           children: [Dp.title, " ", Dp.variationTitle && (null === (rU = Ea.e[yU.gameNameWithVariation]) || void 0 === rU ? void 0 : rU.variationThumbnailUseBigRatio) && (0, NU.jsx)("span", {
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1617` → after: `L1646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1646) · [Before (L1617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1617)

```diff
-                           GameInformationVariationListBig: null === (Um = Rx.c[Rm.gameNameWithVariation]) || void 0 === Um ? void 0 : Um.variationThumbnailUseBigRatio
+                           GameInformationVariationListBig: null === (xU = Ea.e[yU.gameNameWithVariation]) || void 0 === xU ? void 0 : xU.variationThumbnailUseBigRatio
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1630` → after: `L1659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1659) · [Before (L1630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1630)

```diff
-                                 }), " ", (0, mQ.E)(null !== (xm = pm[mm]) && void 0 !== xm ? xm : 0)]
+                                 }), " ", (0, Xa.H)(null !== (pU = YU[UU]) && void 0 !== pU ? pU : 0)]
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1634` → after: `L1663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1663) · [Before (L1634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1634)

```diff
-                               children: Bm(null !== (Qm = Rx.c[mm].variationTitle) && void 0 !== Qm ? Qm : Rx.c[mm].title)
+                               children: uU(null !== (aU = Ea.e[UU].variationTitle) && void 0 !== aU ? aU : Ea.e[UU].title)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1637` → after: `L1666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1666) · [Before (L1637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1637)

```diff
-                               children: (0, ym.filterBadges)(Rx.c[mm].badges).map((mm => (0, wm.jsx)("div", {
+                               children: (0, vU.filterBadges)(Ea.e[UU].badges).map((UU => (0, NU.jsx)("div", {
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1665` → after: `L1694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1694) · [Before (L1665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1665)

```diff
-                         children: (0, wm.jsx)(Fm.l, {
+                         children: (0, NU.jsx)(nU.j, {
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1688` → after: `L1717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1717) · [Before (L1688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1688)

```diff
-                         }), (0, wm.jsx)(Dm.b, {
+                         }), (0, NU.jsx)(VU.e, {
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1691` → after: `L1720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1720) · [Before (L1691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1691)

```diff
-                           maxLength: mQ.D,
+                           maxLength: Xa.G,
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1694` → after: `L1723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1723) · [Before (L1694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1694)

```diff
-                             mm = (0, mQ.ab)(mm), Qx(mm)
+                             UU = (0, Xa.fb)(UU), wU(UU)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1699` → after: `L1728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1728) · [Before (L1699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1699)

```diff
-                         }), (0, wm.jsx)(Fm.f, {
+                         }), (0, NU.jsx)(nU.c, {
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1731` → after: `L1760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1760) · [Before (L1731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1731)

```diff
-                       }), (0, wm.jsx)(yQ.c, {
+                       }), (0, NU.jsx)(ba.b, {
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1741` → after: `L1770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1770) · [Before (L1741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1741)

```diff
-               }), null !== XQ && (0, wm.jsx)(dm.e, {
+               }), null !== Np && (0, NU.jsx)(IU.c, {
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1789` → after: `L1818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1818) · [Before (L1789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1789)

```diff
-                   }), (0, wm.jsx)(Fm._, {
+                   }), (0, NU.jsx)(nU.V, {
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1795` → after: `L1824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1824) · [Before (L1795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1795)

```diff
-                   }), (0, wm.jsx)(Fm._, {
+                   }), (0, NU.jsx)(nU.V, {
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1801` → after: `L1830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1830) · [Before (L1801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1801)

```diff
-                   }), (0, wm.jsx)(Fm._, {
+                   }), (0, NU.jsx)(nU.V, {
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1812` → after: `L1841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1841) · [Before (L1812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1812)

```diff
-                     children: [(0, wm.jsx)(gQ.b, {
+                     children: [(0, NU.jsx)(Aa.d, {
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1816` → after: `L1845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1845) · [Before (L1816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1816)

```diff
-                         (0, Bx.g)(Rm.gameNameWithVariation)
+                         (0, Jp.c)(yU.gameNameWithVariation)
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1818` → after: `L1847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1847) · [Before (L1818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1818)

```diff
-                     }), !0 === tx && (0, wm.jsx)(gQ.i, {}), !1 === tx && (0, wm.jsx)(cQ, {
+                     }), !0 === Kp && (0, NU.jsx)(Aa.j, {}), !1 === Kp && (0, NU.jsx)(Ka, {
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1839-L1842` → after: `L1868-L1871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1868-L1871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1868-L1871) · [Before (L1839-L1842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1839-L1842)

```diff
-       const cm = Rx.c[xm],
-         ym = (0, nm.j)(xm, (0, nm.n)(cm)),
-         em = (0, Om.c)(ym),
-         Fm = (0, gm.f)([(0, nm.h)(xm, (0, nm.d)(cm))]);
+       const hU = Ea.e[pU],
+         vU = (0, dU.l)(pU, (0, dU.n)(hU)),
+         AU = (0, XU.g)(vU),
+         nU = (0, HU.e)([(0, dU.h)(pU, (0, dU.e)(hU))]);
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1847` → after: `L1876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1876) · [Before (L1847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1847)

```diff
-         to: (0, sm.w)(xm),
+         to: (0, ZU.A)(pU),
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1849` → after: `L1878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1878) · [Before (L1849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1849)

```diff
-         className: Vm()("GameInformationVariation", Ym.j, {
+         className: KU()("GameInformationVariation", sU.h, {
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1853` → after: `L1882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1882) · [Before (L1853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1853)

```diff
-           if (!(0, Ex.e)(mm)) return;
+           if (!(0, tp.c)(UU)) return;
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1855` → after: `L1884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1884) · [Before (L1855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1855)

```diff
-           Km.f.setItem(Qm, xm)
+           DU.g.setItem(aU, pU)
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1862` → after: `L1891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1891) · [Before (L1862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1862)

```diff
-           "--variation-art": `url(${em.src})`
+           "--variation-art": `url(${AU.src})`
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1864` → after: `L1893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1893) · [Before (L1864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1864)

```diff
-         children: [(0, wm.jsx)(Ym.c, {
+         children: [(0, NU.jsx)(sU.b, {
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1870` → after: `L1899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1899) · [Before (L1870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1870)

```diff
-   10850: (mm, xm, Qm) => {
+   11012: (UU, pU, aU) => {
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1872-L1873` → after: `L1901-L1902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1901-L1902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1901-L1902) · [Before (L1872-L1873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1872-L1873)

```diff
-       e: () => Ym,
-       g: () => cm
+       b: () => sU,
+       e: () => hU
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1875` → after: `L1904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1904) · [Before (L1875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1875)

```diff
-     var am = Qm(8563);
+     var EU = aU(8700);
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1898-L1899` → after: `L1927-L1928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1927-L1928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1927-L1928) · [Before (L1898-L1899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1898-L1899)

```diff
-         const mm = (0, am.e)((0, am.g)(nm.map((mm => mm + (255 - mm) * gm / 100))));
-         if (Om(mm)) return (0, am.g)(mm)
+         const UU = (0, EU.e)((0, EU.i)(dU.map((UU => UU + (255 - UU) * HU / 100))));
+         if (XU(UU)) return (0, EU.i)(UU)
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1912` → after: `L1941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1941) · [Before (L1912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1912)

```diff
-   10288: (mm, xm, Qm) => {
+   10464: (UU, pU, aU) => {
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1914` → after: `L1943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1943) · [Before (L1914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1914)

```diff
-       b: () => tm
+       d: () => rU
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1916-L1924` → after: `L1945-L1953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1945-L1953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1945-L1953) · [Before (L1916-L1924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1916-L1924)

```diff
-     var am = Qm(54),
-       Xm = Qm(1934),
-       Om = Qm(1994),
-       nm = Qm(3112),
-       gm = Qm(1394),
-       Ym = Qm(1949),
-       cm = Qm(1809),
-       Km = Qm(1835),
-       ym = Qm(1349),
+     var EU = aU(76),
+       cU = aU(2018),
+       XU = aU(2056),
+       dU = aU(3212),
+       HU = aU(1482),
+       sU = aU(2027),
+       hU = aU(1906),
+       DU = aU(1932),
+       vU = aU(1423),
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1926-L1927` → after: `L1955-L1956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1955-L1956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1955-L1956) · [Before (L1926-L1927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1926-L1927)

```diff
-       Fm = Qm(10277),
-       bm = Qm(1375);
+       nU = aU(10451),
+       MU = aU(1455);
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1937` → after: `L1966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L1966) · [Before (L1937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1937)

```diff
-       } = (0, Fm.h)();
+       } = (0, nU.d)();
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1973-L1975` → after: `L2002-L2004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2002) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2002-L2004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2002-L2004) · [Before (L1973-L1975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1973-L1975)

```diff
-     var Dm = Qm(1469),
-       um = Qm(1805),
-       Pm = Qm(1577);
+     var VU = aU(1609),
+       bU = aU(1897),
+       CU = aU(1702);
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1996` → after: `L2025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2025) · [Before (L1996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1996)

```diff
-       } = (0, Dm.A)(), {
+       } = (0, VU.J)(), {
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1998-L1999` → after: `L2027-L2028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2027-L2028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2027-L2028) · [Before (L1998-L1999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L1998-L1999)

```diff
-       } = (0, gm.d)(), um = (0, nm.d)(), [tm, Jm] = (0, am.useState)(null), [Am, Zm] = (0, am.useState)(null), [km, om] = (0, am.useState)(!1), Sm = (0, am.useCallback)((() => {
-         Zm(null), Om.b.getGameApprovalInfo(Fm, xm).then((mm => {
+       } = (0, HU.d)(), bU = (0, dU.b)(), [rU, TU] = (0, EU.useState)(null), [fU, WU] = (0, EU.useState)(null), [qU, lU] = (0, EU.useState)(!1), RU = (0, EU.useCallback)((() => {
+         WU(null), XU.e.getGameApprovalInfo(nU, pU).then((UU => {
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2009` → after: `L2038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2038) · [Before (L2009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2009)

```diff
-         km || (om(!0), Om.b.setGameApproval(Fm, xm, mm).then((() => {
+         qU || (lU(!0), XU.e.setGameApproval(nU, pU, UU).then((() => {
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2038` → after: `L2067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2067) · [Before (L2038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2038)

```diff
-               children: (0, bm.jsxs)(Xm.l, {
+               children: (0, MU.jsxs)(cU.j, {
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2052` → after: `L2081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2081) · [Before (L2052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2052)

```diff
-               children: (0, bm.jsxs)(Xm.T, {
+               children: (0, MU.jsxs)(cU.K, {
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2066` → after: `L2095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2095) · [Before (L2066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2066)

```diff
-               children: (0, bm.jsxs)(Xm.f, {
+               children: (0, MU.jsxs)(cU.c, {
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2082` → after: `L2111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2111) · [Before (L2082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2082)

```diff
-   10277: (mm, xm, Qm) => {
+   10451: (UU, pU, aU) => {
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2084-L2085` → after: `L2113-L2114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2113-L2114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2113-L2114) · [Before (L2084-L2085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2084-L2085)

```diff
-       d: () => gm,
-       h: () => nm
+       c: () => HU,
+       d: () => dU
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2087-L2088` → after: `L2116-L2117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2116-L2117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2116-L2117) · [Before (L2087-L2088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2087-L2088)

```diff
-     var am = Qm(135),
-       Xm = Qm(1469);
+     var EU = aU(153),
+       cU = aU(1609);
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2102` → after: `L2131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2131) · [Before (L2102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2102)

```diff
-       } = (0, Xm.A)();
+       } = (0, cU.J)();
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2106-L2107` → after: `L2135-L2136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2135-L2136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2135-L2136) · [Before (L2106-L2107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2106-L2107)

```diff
-           const Om = (mm, Qm) => (0, am.K)((0, Xm.n)(xm.code, mm), 0, Qm),
-             nm = (xm, Qm) => null === Qm ? xm : mm("studio:approvalWithMinDays", {
+           const XU = (UU, aU) => (0, EU.T)((0, cU.s)(pU.code, UU), 0, aU),
+             dU = (pU, aU) => null === aU ? pU : UU("studio:approvalWithMinDays", {
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2124` → after: `L2153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2153) · [Before (L2124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2124)

```diff
-                     time: (0, am.R)(-Xm)
+                     time: (0, EU.Z)(-cU)
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2183` → after: `L2212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2212) · [Before (L2183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2183)

```diff
-   13725: (mm, xm, Qm) => {
+   14028: (UU, pU, aU) => {
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2185-L2186` → after: `L2214-L2215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2214-L2215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2214-L2215) · [Before (L2185-L2186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2185-L2186)

```diff
-       d: () => Dm,
-       e: () => um
+       c: () => VU,
+       d: () => bU
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2188-L2200` → after: `L2217-L2229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2217-L2229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2217-L2229) · [Before (L2188-L2200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2188-L2200)

```diff
-     var am = Qm(433),
-       Xm = Qm(898),
-       Om = Qm(127),
-       nm = Qm(1319),
-       gm = Qm(715),
-       Ym = Qm(2695),
-       cm = Qm(3233),
-       Km = Qm(1994),
-       ym = Qm(1805),
-       em = Qm(1397),
-       Fm = Qm(13721),
-       bm = Qm(2007),
-       Vm = Qm(2033);
+     var EU = aU(434),
+       cU = aU(951),
+       XU = aU(144),
+       dU = aU(1398),
+       HU = aU(768),
+       sU = aU(2760),
+       hU = aU(3328),
+       DU = aU(2056),
+       vU = aU(1897),
+       AU = aU(1484),
+       nU = aU(14022),
+       MU = aU(2071),
+       KU = aU(2097);
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2204-L2215` → after: `L2233-L2235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2233-L2235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2233-L2235) · [Before (L2204-L2215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2204-L2215)

```diff
-         Om = Qm || xm.code === am.k.REQUEST_TO_MATCHMAKING ? (0, Fm.i)(xm.message) : null;
-       if (null !== Om) return Am(mm, mm((0, Fm.n)(Om)), mm(Fm.j[Om])), !0;
-       if (Qm) return async function(mm) {
-         const {
-           gameNameWithVariation: xm,
-           lobbyName: Qm,
-           shownLobbyName: am
-         } = Ym.gameBridge.latest("connectedGame"), Xm = "classic" === xm && (0, gm.q)(Qm) ? am : await (0, cm.j)(mm, xm, Qm);
-         return "" !== Xm ? mm("general:cantJoinGame", {
-           game: Xm
-         }) : mm("general:cantJoinThisGame")
-       }(mm).then((Qm => {
+         XU = aU || pU.code === EU.l.REQUEST_TO_MATCHMAKING ? (0, nU.m)(pU.message) : null;
+       if (null !== XU) return lU(UU, UU((0, nU.q)(XU)), UU(nU.p[XU])), !0;
+       if (aU) return qU(UU).then((aU => {
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2221-L2231` → after: `L2241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2241) · [Before (L2221-L2231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2221-L2231)

```diff
-       return Km === Xm.c.reviewLobbyEmpty.code ? (Am(mm, mm("general:cantJoinThisGame"), Xm.c.reviewLobbyEmpty.text), !0) : Km === Xm.c.schematicNotPublished.code ? (async function(mm, xm) {
-         const Qm = Pm(),
-           am = await Jm(Qm);
-         if (null === am || am.gamePublished || !await async function(mm) {
-             const xm = await em.userContextManager.getCurrentUserContext();
-             return !xm.playerHasRank("developer") || xm.getPlayerName() === mm.owner.name
-           }(am)) return void Am(mm, mm("general:cantJoinThisGame"), xm);
-         await tm(mm, "rocket-launch", mm("studio:gameNotPublishedTitle", {
-           game: am.name
-         }), mm("studio:publishInStudio"), Qm)
-       }(mm, xm.message), !0) : (Km === Xm.c.schematicBanned.code || Km === Xm.c.customGameTakenDown.code) && (Jm(Pm()).then((xm => {
+       return HU === cU.c.reviewLobbyEmpty.code ? (lU(UU, UU("general:cantJoinThisGame"), cU.c.reviewLobbyEmpty.text), !0) : HU === cU.c.schematicNotPublished.code ? (CU(UU, pU.message), !0) : (HU === cU.c.schematicBanned.code || HU === cU.c.customGameTakenDown.code) && (WU(TU()). … [truncated]
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2243` → after: `L2264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2264) · [Before (L2243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2243)

```diff
-       return (0, Om.p)(Ym.gameBridge.latest("connectedGame").gameNameWithVariation)
+       return (0, XU.s)(sU.gameBridge.latest("connectedGame").gameNameWithVariation)
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2251` → after: `L2272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2272) · [Before (L2251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2251)

```diff
-       }).getResult() && (0, bm.navigatePreserveSearch)((0, Vm.s)((0, nm.e)(Xm), "manage"))
+       }).getResult() && (0, MU.navigatePreserveSearch)((0, KU.t)((0, dU.d)(cU), "manage"))
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2255` → after: `L2276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2276) · [Before (L2255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2255)

```diff
-         return await Km.b.getGame(await em.userContextManager.getCurrentUserContext(), mm, !0)
+         return await DU.e.getGame(await AU.userContextManager.getCurrentUserContext(), UU, !0)
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2257` → after: `L2278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2278) · [Before (L2257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2257)

```diff
-         return (0, Km.c)(xm) || console.error(`Failed to get game ${mm}`, xm), null
+         return (0, DU.i)(pU) || console.error(`Failed to get game ${UU}`, pU), null
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2271` → after: `L2302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2302) · [Before (L2271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2271)

```diff
-   8563: (mm, xm, Qm) => {
+   8700: (UU, pU, aU) => {
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2273` → after: `L2304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2304) · [Before (L2273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2273)

```diff
-       return `#${[0,1,2].map((xm=>Math.round(Math.min(255,Math.max(0,mm[xm]))).toString(16).padStart(2,"0"))).join("")}`
+       return `#${[0,1,2].map((pU=>Math.round(Math.min(255,Math.max(0,UU[pU]))).toString(16).padStart(2,"0"))).join("")}`
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2281` → after: `L2312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2312) · [Before (L2281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2281)

```diff
-       g: () => am
+       i: () => EU
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2284` → after: `L2315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2315) · [Before (L2284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2284)

```diff
-   13721: (mm, xm, Qm) => {
+   14022: (UU, pU, aU) => {
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2288-L2292` → after: `L2319-L2323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2319-L2323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2319-L2323) · [Before (L2288-L2292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2288-L2292)

```diff
-       f: () => nm,
-       h: () => Km,
-       i: () => ym,
-       j: () => Fm,
-       n: () => em
+       g: () => dU,
+       k: () => DU,
+       m: () => vU,
+       p: () => nU,
+       q: () => AU
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2294-L2295` → after: `L2325-L2326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2325-L2326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2325-L2326) · [Before (L2294-L2295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2294-L2295)

```diff
-     var am = Qm(898),
-       Xm = Qm(8682);
+     var EU = aU(951),
+       cU = aU(8806);
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2317` → after: `L2348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2348) · [Before (L2317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2317)

```diff
-       return null !== (xm = Object.keys(Xm.e).find((xm => Xm.e[xm] === mm))) && void 0 !== xm ? xm : null
+       return null !== (pU = Object.keys(cU.e).find((pU => cU.e[pU] === UU))) && void 0 !== pU ? pU : null
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2330` → after: `L2361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2361) · [Before (L2330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2330)

```diff
-   13911: (mm, xm, Qm) => {
+   14201: (UU, pU, aU) => {
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2332` → after: `L2363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2363) · [Before (L2332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2332)

```diff
-       e: () => Om
+       b: () => XU
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2338` → after: `L2369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2369) · [Before (L2338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2338)

```diff
-       return am ??= Promise.all([Qm.e(314), Qm.e(1)]).then((() => Qm(44898))).then((mm => (Xm = mm, mm)), (mm => {
+       return EU ??= Promise.all([aU.e(315), aU.e(1)]).then((() => aU(45477))).then((UU => (cU = UU, UU)), (UU => {
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2343` → after: `L2374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2374) · [Before (L2343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2343)

```diff
-   13949: (mm, xm, Qm) => {
+   14237: (UU, pU, aU) => {
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2346` → after: `L2377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2377) · [Before (L2346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2346)

```diff
-       f: () => am
+       h: () => EU
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2351` → after: `L2382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2382) · [Before (L2351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2351)

```diff
-   8682: (mm, xm, Qm) => {
+   8806: (UU, pU, aU) => {
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2353-L2356` → after: `L2384-L2387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2384-L2387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2384-L2387) · [Before (L2353-L2356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2353-L2356)

```diff
-       C: () => Vm,
-       E: () => Om,
-       H: () => gm,
-       L: () => cm,
+       B: () => KU,
+       D: () => XU,
+       F: () => HU,
+       G: () => hU,
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2358-L2359` → after: `L2389-L2390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2389-L2390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2389-L2390) · [Before (L2358-L2359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2358-L2359)

```diff
-       f: () => Xm,
-       j: () => ym,
+       h: () => cU,
+       i: () => vU,
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2361-L2362` → after: `L2392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2392) · [Before (L2361-L2362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2361-L2362)

```diff
-       q: () => Dm,
-       s: () => Ym,
+       p: () => VU,
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2365` → after: `L2396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2396) · [Before (L2365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2365)

```diff
-       y: () => bm
+       z: () => MU
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2405` → after: `L2436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2436) · [Before (L2405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2405)

```diff
-   13920: mm => {
+   14207: UU => {
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2408` → after: `L2439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2439) · [Before (L2408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2408)

```diff
-   13927: mm => {
+   14212: UU => {
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2411` → after: `L2442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2442) · [Before (L2411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2411)

```diff
-   13934: mm => {
+   14220: UU => {
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2414` → after: `L2445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2445) · [Before (L2414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2414)

```diff
-   10127: mm => {
+   10318: UU => {
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2417` → after: `L2448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2448) · [Before (L2417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2417)

```diff
-   10129: mm => {
+   10325: UU => {
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2420` → after: `L2451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2451) · [Before (L2420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2420)

```diff
-   10137: mm => {
+   10330: UU => {
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2423` → after: `L2454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2454) · [Before (L2423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2423)

```diff
-   13939: mm => {
+   14225: UU => {
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2426` → after: `L2457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/131.js#L2457) · [Before (L2426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/131.js#L2426)

```diff
-   13944: mm => {
+   14234: UU => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/132.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/132.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L4-L5` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/132.js#L4-L6) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/132.js#L4-L5)

```diff
-   10837: (mm, xm, Qm) => {
-     Qm.d(xm, {
+   10997: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => KU,
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L8-L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/132.js#L10) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/132.js#L8-L10)

```diff
-       l: () => tm,
-       p: () => bm,
-       q: () => um
+       j: () => bU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/132.js#L12) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/132.js#L12)

```diff
-     var am = Qm(1349),
+     var EU = aU(1423),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L14-L22` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L14-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/132.js#L14-L22) · [Before (L14-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/132.js#L14-L22)

```diff
-       Om = Qm(1469),
-       nm = Qm(2762),
-       gm = Qm(1835),
-       Ym = Qm(3758),
-       cm = Qm(2653),
-       Km = Qm(10845),
-       ym = Qm(10848),
-       em = Qm(10850),
-       Fm = Qm(1375);
+       XU = aU(1609),
+       dU = aU(2820),
+       HU = aU(1932),
+       sU = aU(3787),
+       hU = aU(2716),
+       DU = aU(11003),
+       vU = aU(11005),
+       AU = aU(11012),
+       nU = aU(1455);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L34-L36` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L34-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/132.js#L34-L36) · [Before (L34-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/132.js#L34-L36)

```diff
-           "--teamColour": null === am.colour ? void 0 : (0, em.e)(am.colour)
-         },
-         children: [void 0 !== Xm && (0, Fm.jsx)(cm.b, {
+           "--teamColour": null === EU.colour ? void 0 : (0, AU.b)(EU.colour)
+         },
+         children: [void 0 !== cU && (0, nU.jsx)(hU.c, {
```
