# Changed — Bundle Modifications Report (Part 027 / 091)

- **Updated at**: `2026-12-23T01:02 JST`
- **Part**: `27 / 91` (**281** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 026](part-026.md) · [Part 028 →](part-028.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/249.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/249.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479)

#### 2. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L15-L224` → after: `L8-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L8-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/249.js#L8-L35) · [Before (L15-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/249.js#L15-L224)

```diff
-     const uE = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
-       OE = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
-       pE = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
-       lE = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
-       UE = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
-       DE = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
-       qE = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
-       CE = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
-       IE = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
-       cE = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
-       LE = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
-       ME = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
-       eE = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
-       AE = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
-       PE = JSON.parse('{"sounds":{"lavaEnter":{"src":["/sounds/generatedSounds/liquid/lavaEnter.4c0623ee7e.ogg","/sounds/generatedSounds/liquid/lavaEnter.0890be4f63.m4a"],"ms":1200},"lavaExit":{"src":["/sounds/generatedSounds/liquid/lavaExit.51ddfe025d.ogg","/sounds/generatedSoun … [truncated]
-       oE = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
- ... (194 more removed lines; see GitHub link above)
+     const Qk = {
+       whatIs: ["Capture the points, hold the line, win the fight. Bloxd Frontline is a 12v12 FPS where Red and Blue go head to head in fast domination rounds. It's free to play online and there's nothing to install. Gear up at the Armorer, pick one of 17 kits, jump in a vehicle a … [truncated]
+       howToPlay: ["You'll join Red or Blue and spawn at your base. Head to the Armorer to choose a kit, then get out there and capture the lettered points on the map. Every point you hold earns your team tickets. First team to 100 tickets takes the round. There's a timer as well, … [truncated]
+       features: ["Domination Rounds: Capture Points and Race to 100 Tickets", "17 Unique Kits, Including Combat Medic, Ninja, Juggernaut, Wrecker and Marksman", "Vehicles to Drive into Battle", "Quartermaster Buffs: Fleet Footed, Rapid Deploy, Fast Hands and Sure Grip", "Shielded … [truncated]
+       tips: ["Capture points together and hold them so your tickets keep climbing", "Try a few kits at the Armorer until you find one that fits how you play", "Play Combat Medic to keep your team in the fight", "Buy buffs early. They stop selling in the last minute of a round", " … [truncated]
+       similarGames: ["shooting", "pirates", "bedwars", "skywars"],
+       faq: [{
+         question: "What is Bloxd Frontline?",
+         answer: "A 12v12 team shooter on Bloxd.io. You capture points, pick kits and drive vehicles to win domination rounds."
+       }, {
+         question: "How does a team win in Bloxd Frontline?",
+         answer: "By holding points to earn tickets. The first team to reach 100 tickets wins the round."
+       }, {
+         question: "What do kits do in Bloxd Frontline?",
+         answer: "They decide your weapons and abilities. Combat Medic brings strong healing, the Ninja has smoke grenades and the Juggernaut carries a belt-fed GPMG."
+       }, {
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/250.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/250.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977)

#### 1. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/250.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/250.js#L2)

```diff
- export const ids = [250, 251];
+ export const ids = [250];
```

#### 2. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/250.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/250.js#L4)

```diff
-   13262: (EE, mE, XE) => {
+   13277: (kk, mk, Gk) => {
```

#### 3. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/250.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/250.js#L6)

```diff
-       openRankBenefitPopup: () => KE
+       pageBody: () => Qk
```

#### 4. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L8-L304` → after: `L8-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L8-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/250.js#L8-L32) · [Before (L8-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/250.js#L8-L304)

```diff
-     var uE = XE(1392),
-       OE = XE.n(uE),
-       pE = XE(86),
-       lE = XE(728),
-       UE = XE(2101),
-       DE = XE(4157),
-       qE = XE(4711),
-       CE = XE(2018),
-       IE = XE(2714),
-       cE = XE(4904),
-       LE = XE(1530),
-       ME = XE(1850),
-       eE = XE(1859),
-       AE = XE(4216),
-       PE = XE(1991),
-       oE = XE(1441),
- ... (281 more removed lines; see GitHub link above)
+     const Qk = {
+       whatIs: ["Set sail for messy sea fights where good timing and teamwork decide who rules the waves. In Bloxd Pirates your crew fires cannons, grabs loot and races to destroy the other team's spawn blocks. It doesn't cost a thing and it loads straight in your browser."],
+       howToPlay: ["You'll join a team, usually Red or Blue, though Classic (4 Teams) and Treasure Island have 4. Each team has spawn blocks to protect. Break the enemy's spawn blocks and they can't respawn any more, then use your Compass to hunt down the rest of their crew. Last  … [truncated]
+       features: ["Team Cannon Battles on the High Seas", "Destroy Spawn Blocks to Stop the Enemy Respawning", "26 Kits, from Swashbuckler and Pegleg to Ghost and Portalmaster", "Perks like Bridger, Leech and Inferno", "11 Maps, Including 4-Team Classic and Treasure Island", "Loot … [truncated]
+       tips: ["Fire your cannons early, then get moving while they reload", "Break the enemy's cannons and they can't fire back for a while", "Guard your spawn blocks. Once they're all gone, you can't respawn", "Switch your Compass between Nearest Player and Nearest Spawn", "Don't … [truncated]
+       similarGames: ["bedwars", "skywars", "shooting", "luckyBedwars"],
+       faq: [{
+         question: "What is Bloxd Pirates?",
+         answer: "A team battle mode where pirate crews clash in chaotic sea fights, with cannons, kits and loot."
+       }, {
+         question: "How do you win in Bloxd Pirates?",
+         answer: "Destroy every one of the enemy team's spawn blocks so they can't respawn, then take down whoever's left. The last team standing wins."
+       }, {
+         question: "How do cannons work in Bloxd Pirates?",
+         answer: "Click your team's coloured glass to fire. Each cannon takes 15 seconds to reload, and you can break enemy cannons to knock them out for a while."
+       }, {
+ ... (9 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/251.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/251.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b)

#### 1. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/251.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/251.js#L4)

```diff
-   13262: (EE, mE, XE) => {
+   13281: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/251.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/251.js#L6)

```diff
-       openRankBenefitPopup: () => KE
+       pageBody: () => Qk
```

#### 3. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L8-L248` → after: `L8-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L8-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/251.js#L8-L35) · [Before (L8-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/251.js#L8-L248)

```diff
-     var uE = XE(1392),
-       OE = XE.n(uE),
-       pE = XE(86),
-       lE = XE(728),
-       UE = XE(2101),
-       DE = XE(4157),
-       qE = XE(4711),
-       CE = XE(2018),
-       IE = XE(2714),
-       cE = XE(4904),
-       LE = XE(1530),
-       ME = XE(1850),
-       eE = XE(1859),
-       AE = XE(4216),
-       PE = XE(1991),
-       oE = XE(1441),
- ... (225 more removed lines; see GitHub link above)
+     const Qk = {
+       whatIs: ["Don't get infected... or do. Bloxd Infection is a humans vs zombies game where the virus spreads fast and anyone could end up against you. As a human you're racing through obstacles to escape. As a zombie you're part of the horde trying to stop them getting away." … [truncated]
+       howToPlay: ["Everyone starts out human. After 15 seconds, 3 players turn into the first zombies. Humans follow the arrows and get through the obstacles before the zombies catch up. If a zombie takes you down, that's it, you're infected and on the zombie team now.", "Humans  … [truncated]
+       features: ["Up to 18 Players per Match", "Play as Humans or Zombies", "9 Human Kits, Including Veteran, Medic, Scout and Bombardier", "5 Zombie Kits, Including Sprinter, Tank, Puker and Bomber", "Unlock New Sections and Buy Guns with Points", "6 Maps: Hospital, Bunker, Subw … [truncated]
+       tips: ["Stick together as humans. Zombies find it much harder to pick you off", "Shoot the diamonds for extra points. They'll come back after a while", "Grab a gun at a gun station as soon as you can afford one", "The Medic kit lets you heal yourself and your teammates", "P … [truncated]
+       similarGames: ["murderMystery", "containmentBreach", "shooting", "hideseek"],
+       faq: [{
+         question: "What is Bloxd Infection?",
+         answer: "A humans vs zombies mode for up to 18 players. Humans try to escape through maps full of obstacles, and zombies try to infect everyone before they do."
+       }, {
+         question: "How does the infection spread in Bloxd Infection?",
+         answer: "Humans follow the arrows and get past the obstacles while zombies chase them. Anyone a zombie takes down becomes a zombie too."
+       }, {
+         question: "How do humans win?",
+         answer: "Get through all the obstacles and escape before you're infected."
+       }, {
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/252.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/252.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f)

#### 1. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/252.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/252.js#L4)

```diff
-   65196: (EE, mE, XE) => {
+   13288: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/252.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/252.js#L6-L7)

```diff
-       closeLobbyPromoPopup: () => jE,
-       openLobbyPromoPopup: () => hE
+       pageBody: () => Qk
```

#### 3. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L9-L175` → after: `L8-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L8-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/252.js#L8-L38) · [Before (L9-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/252.js#L9-L175)

```diff
-     var uE = XE(1392),
-       OE = XE.n(uE),
-       pE = XE(2091),
-       lE = XE(4157),
-       UE = XE(3283),
-       DE = XE(2018),
-       qE = XE(4904),
-       CE = XE(1530),
-       IE = XE(1850),
-       cE = XE(1897),
-       LE = XE(4216),
-       ME = XE(1991),
-       eE = XE(1441),
-       AE = XE(4964),
-       PE = XE(3229),
-       oE = XE(13269),
- ... (151 more removed lines; see GitHub link above)
+     const Qk = {
+       whatIs: ["Trust no one. In Bloxd Murder Mystery friends go quiet, roles stay secret and every round turns into a guessing game full of twists and close calls. It's a social deduction game for up to 12 players. Can you work out who the Murderer is before it's too late?"],
+       howToPlay: ["When a round starts, everyone gets a secret role. Most of you will be Innocents, and your job is simply to stay alive as long as you can. One player is the Detective and gets a gun to find and stop the Murderer. And one player is the Murderer. They get their we … [truncated]
+       features: ["Up to 12 Players per Round", "Three Secret Roles: Innocent, Detective and Murderer", "Collect Moonstone to Earn a Gun", "4 Maps That Change Every Round: Mansion, Laboratory, Dinosaur and Water Park", "Map Secrets like Trapdoors, Poisoned Water, Reactor Doors and … [truncated]
+       tips: ["As an Innocent, keep moving and pick up Moonstone whenever you can", "Watch how people act. The Murderer will be trying to blend in", "As the Detective, only shoot when you're sure", "If the Detective goes down, grab that dropped gun", "As the Murderer, catch player … [truncated]
+       similarGames: ["hideseek", "infection", "horrorHotel", "ninetyNineNights"],
+       faq: [{
+         question: "What is Bloxd Murder Mystery?",
+         answer: "A social deduction mode. One player is secretly the Murderer, one is the Detective, and everyone else tries to survive and work out who the Murderer is."
+       }, {
+         question: "What are the roles in Murder Mystery?",
+         answer: "Innocents try to stay alive. The Detective tries to find and stop the Murderer. The Murderer tries to take out every other player."
+       }, {
+         question: "Who wins a round of Murder Mystery?",
+         answer: "If the Murderer takes out all the Innocents, they win. Everyone else wins by stopping the Murderer or surviving until the 4-minute timer runs out."
+       }, {
+ ... (15 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/253.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/253.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db)

#### 1. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L4-L241` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/253.js#L4-L6) · [Before (L4-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/253.js#L4-L241)

```diff
-   42084: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => JE,
-       f: () => oE,
-       j: () => AE,
-       n: () => PE
-     });
-     var uE = XE(42089),
-       OE = XE(42093);
-     const pE = "Plugin|SeasonPass|RewardsCredited",
-       lE = 40;
-     const UE = "Plugin|CreatorPurchases";
-     var DE = XE(13274),
-       qE = XE(42100),
-       CE = XE(4449),
-       IE = XE(2630),
- ... (222 more removed lines; see GitHub link above)
+   13290: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       pageBody: () => Qk
```

#### 2. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L244-L250` → after: `L9-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L9-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/253.js#L9-L36) · [Before (L244-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/253.js#L244-L250)

```diff
-         logs: "worldCodeLogsInChat",
-         errors: "worldCodeErrorsInChat"
-       },
-       pE = "init";
-     const lE = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
-       UE = "worldCodeCallbackActivity",
-       DE = "codeBlockRun"
+       whatIs: ["Can your team last 99 nights of darkness? Bloxd Escape the Forest is a co-op horror survival game for teams of up to 6, and you can jump in for free straight from your browser. Make camp, keep the fire going, search for the missing children and watch out for whate … [truncated]
+       howToPlay: ["Your team starts around the campfire. During the day you'll gather wood, hunt Pigs and Cows for meat and explore the landmarks dotted around the forest. Throw fuel into the fire to level it up. Each new level unlocks crafting recipes and helps you find the lost … [truncated]
+       features: ["Co-op with Up to 6 Players", "Survive 99 Nights, Then See How Much Longer You Can Last", "Level Up the Campfire to Unlock New Recipes", "Rescue the Lost Kids and Send Them Home", "Quests from the Travelling Trader and Maverick the Wizard", "Explore Landmarks lik … [truncated]
+       tips: ["Keep the fire fuelled. It's your best protection at night", "Cook Raw Morsels and Steak on the fire before you eat them", 'Get back to camp as soon as you see "Night Approaches"', "Bring Monster Hearts to the fire to reach the higher levels", "Place your Radar near  … [truncated]
+       similarGames: ["horrorHotel", "containmentBreach", "classic_survivalDayNight", "backrooms"],
+       faq: [{
+         question: "What is Bloxd Escape the Forest?",
+         answer: "A co-op horror survival mode for up to 6 players. You team up, survive 99 nights, rescue the lost kids and send them home through the portal."
+       }, {
+         question: "In Escape the Forest, how do you survive 99 nights?",
+         answer: "Keep the campfire fuelled and stay close to it at night, because monsters are scared of fire. Level the fire up, cook your food and stick with your team."
+       }, {
+         question: "How many players can team up in Escape the Forest?",
+         answer: "Up to 6 in each game, and others can join to spectate."
+       }, {
+         question: "Where are the lost kids?",
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/254.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/254.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6)

#### 1. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L4-L191` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/254.js#L4) · [Before (L4-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/254.js#L4-L191)

```diff
-   41756: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => SE
-     });
-     var uE = XE(86),
-       OE = XE(1392),
-       pE = XE.n(OE),
-       lE = XE(5584),
-       UE = XE(33),
-       DE = XE(3137),
-       qE = XE(5391),
-       CE = XE(2680),
-       IE = XE(25),
-       cE = XE(2599),
-       LE = XE(41764),
-       ME = XE(4019),
- ... (172 more removed lines; see GitHub link above)
+   13298: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L193` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/254.js#L6) · [Before (L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/254.js#L193)

```diff
-       CodeEditor: () => UO
+       pageBody: () => Qk
```

#### 3. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1601-L2620` → after: `L9-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L9-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/254.js#L9-L16) · [Before (L1601-L2620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/254.js#L1601-L2620)

```diff
-       left: [Km("chat")],
-       right: [Km("worldView"), Km("docs"), Km("ai")],
-       top: [],
-       bottom: [Km("console")]
-     };
- 
-     function Wm(EE) {
-       return "left" === EE || "right" === EE
-     }
- 
-     function xm(EE, mE) {
-       return fm.find((XE => EE[XE].some((EE => EE.ids.includes(mE)))))
-     }
- 
-     function Nm(EE, mE) {
-       return EE[xm(EE, mE)].find((EE => EE.ids.includes(mE)))
- ... (1004 more removed lines; see GitHub link above)
+       whatIs: ["Something's broken loose in an abandoned research lab, and your squad has been sent in to deal with it. Bloxd Containment Breach is a co-op PvE survival horror shooter. You fight through the infested halls, contain the anomaly before the breach spreads, and then t … [truncated]
+       howToPlay: ["Get your squad together in the lobby and visit the Loadout NPC. That's where you choose a primary gun, a secondary, throwables, healing items, armour and a perk. Then step onto a queue pad: Normal takes up to 6 players and Hard takes up to 4. You need at least  … [truncated]
+       features: ["Normal (Up to 6 Players) and Hard (Up to 4 Players) Difficulties", "A New Chain of Lab Rooms Every Run", "9 Anomaly Bosses to Find and Contain", "Encounters That Adapt as You Play", "Loadouts with Guns, Throwables, Healing, Armour and Perks", "Upgrade Your Gear  … [truncated]
+       tips: ["Stick with your squad. Being alone in the dark is how you go down", "Carry splash healing potions so you can revive teammates", "Open every loot chest you come across", "Turned into a ghost? Use Open Path to help your team", "Contain anomalies to earn boss parts for … [truncated]
+       similarGames: ["ninetyNineNights", "horrorHotel", "infection", "backrooms"],
+       faq: [{
+         question: "What is Bloxd Containment Breach?",
+         answer: "A co-op PvE horror shooter. Your squad fights through an abandoned research lab to find and contain a dangerous anomaly."
```

#### 4. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2622-L2623` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/254.js#L18-L19) · [Before (L2622-L2623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/254.js#L2622-L2623)

```diff
-         name: XE("codeEditor:docsOverviewTutorial"),
-         tutorial: "docsOverview"
+         question: "How many players can play Containment Breach?",
+         answer: "Up to 6 on Normal, or up to 4 on Hard."
```

#### 5. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2625-L3657` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/254.js#L21-L22) · [Before (L2625-L3657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/254.js#L2625-L3657)

```diff
-         name: XE("codeEditorAiTutorial:tutorialName"),
-         tutorial: "aiHelperOverview"
-       }];
-       return (0, KE.jsxs)("div", {
-         className: "PromptGenericPopup CodeEditorTutorialsPopup",
-         children: [(0, KE.jsx)(Em.b, {
-           children: XE("codeEditor:tutorialsTitle")
-         }), (0, KE.jsx)("div", {
-           className: "CodeEditorTutorialsList",
-           children: uE.map((EE => (0, KE.jsx)(AE.f, {
-             className: "CodeEditorTutorialsListButton",
-             onClick: () => {
-               mE(), (0, BX.G)(EE.tutorial)
-             },
-             children: EE.name
-           }, EE.tutorial)))
- ... (1017 more removed lines; see GitHub link above)
+         question: "Can I play Containment Breach solo?",
+         answer: "Not on your own, sorry. A run needs at least 2 players, so bring a friend or team up with someone in the lobby."
```

#### 6. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L3659-L7747` → after: `L24-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L24-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/254.js#L24-L32) · [Before (L3659-L7747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/254.js#L3659-L7747)

```diff
-         value: "world",
-         label: lE("codeEditorWorld:title")
-       }];
-       OE && DE.push({
-         value: "ai",
-         label: lE("codeEditorWorld:aiPane")
-       });
-       return (0, KE.jsx)("div", {
-         className: "CodeEditorPaneSwitch",
-         children: (0, KE.jsx)(Du.c, {
-           options: DE,
-           value: UE,
-           onChange: EE => {
-             "world" !== EE ? (OE && pE(), XE("hidden")) : "hidden" === mE ? uE() : pE()
-           },
-           ariaLabel: lE("codeEditorWorld:panes"),
- ... (4073 more removed lines; see GitHub link above)
+         question: "What happens when you go down in Containment Breach?",
+         answer: "You become a ghost until a teammate revives you with a splash healing potion. If everyone ends up as a ghost, the run is lost."
+       }, {
+         question: "How do I upgrade guns in Containment Breach?",
+         answer: "Go to the Loadout NPC and spend gold and boss parts there. Gold comes from kills, and your squad gets a boss part every time it contains an anomaly."
+       }, {
+         question: "Can I choose which anomaly I fight?",
+         answer: "Yes. Buy a Locator from the Locator NPC and arm it before you deploy. It shatters after one use."
+       }]
```

#### 7. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L7749-L7750` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/254.js#L34) · [Before (L7749-L7750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/254.js#L7749-L7750)

```diff
-   },
-   41784: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/255.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/255.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c)

#### 1. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/255.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/255.js#L4)

```diff
-   38327: (EE, mE, XE) => {
+   13307: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/255.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/255.js#L6-L7)

```diff
-       getLatestPublishedUpdateLog: () => UE,
-       updateLogsData: () => lE
+       pageBody: () => Qk
```

#### 3. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L9-L2940` → after: `L8-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L8-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/255.js#L8-L32) · [Before (L9-L2940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/255.js#L9-L2940)

```diff
-     var uE = XE(227),
-       OE = XE(452);
-     const pE = "\xa0\xa0\xa0\xa0",
-       lE = [{
-         author: "Slushie",
-         date: new Date("2026-12-16T15:45:00Z"),
-         title: "SuperGem Gift Cards \ud83c\udf81",
-         description: "Give SuperGems to any Bloxd player with a gift card!\n\n\ud83c\udf81 Anyone can buy one at bloxd.io/gift-card, no account needed\n\u26a1 The code arrives in seconds\n\ud83d\udc8e Got a code? Redeem it from the Store",
-         image: "gift_cards.jpg",
-         onClickImage: {
-           type: "custom",
-           id: "giftCards"
-         },
-         callToAction: {
-           color: "gold",
-           label: "See gift cards",
- ... (2916 more removed lines; see GitHub link above)
+     const Qk = {
+       whatIs: ["You might not be the only one checking in. Bloxd Horror Hotel sends you down an infinite hallway of hotel rooms, collecting items so you can level up and decorate a room of your own. Anyone can play for free, straight from a browser tab. Just be careful what's wai … [truncated]
+       howToPlay: ["Your stay starts in a tiny room, so first things first: go and complain to the manager. The first upgrade is free. After that, upgrades cost items, beginning with a red bed you'll have to \"borrow\" from someone else's room. Head down the corridor to find what  … [truncated]
+       features: ["An Infinite Hallway of Hotel Rooms to Explore", "Forest, Mining, Maze and Buried Treasure Rooms", "Quirky Guests Who Need Your Help", "Upgrade Your Room All the Way to Level 22", "Pick from a Range of Room Colours", "Invite Friends and Control PvP, Visitors and  … [truncated]
+       tips: ["Talk to the manager first and grab your free room upgrade", "Check what your next upgrade costs, then go looking for those items in other rooms", "Help guests with their requests, like the thirsty guest in the desert room", "Use the home button on the left to fast t … [truncated]
+       similarGames: ["ninetyNineNights", "containmentBreach", "backrooms", "murderMystery"],
+       faq: [{
+         question: "What is Bloxd Horror Hotel?",
+         answer: "A spooky exploration game. You wander an endless hotel, collect items from other rooms and use them to upgrade and decorate your own."
+       }, {
+         question: "Does Horror Hotel really have infinite rooms?",
+         answer: "It does. The hallway just keeps going, with bedrooms, forests, mines, mazes and buried treasure rooms to find. There's even a secret room hidden somewhere."
+       }, {
+         question: "How do I upgrade my room in Horror Hotel?",
+         answer: "Talk to the manager. The first upgrade's free, then each level costs items you find around the hotel, starting with a red bed."
+       }, {
+ ... (9 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/256.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/256.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f)

#### 1. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/256.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/256.js#L2)

```diff
- export const ids = [256, 257];
+ export const ids = [256];
```

#### 2. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/256.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/256.js#L4)

```diff
-   38331: (EE, mE, XE) => {
+   13329: (kk, mk, Gk) => {
```

#### 3. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/256.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/256.js#L6)

```diff
-       logProfilePictureLayerFailure: () => pE
+       default: () => Tk
```

#### 4. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L8-L18` → after: `L8-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L8-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/256.js#L8-L96) · [Before (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/256.js#L8-L18)

```diff
-     var uE = XE(1663),
-       OE = XE(38338);
- 
-     function pE(EE, mE, XE, pE) {
-       (0, uE.logClientLineFromEveryPage)("profile picture layer failed to load", {
-         site: "profilePicture",
-         layer: EE,
-         src: mE,
-         outcome: XE,
-         failures: String(pE),
-         ...(0, OE.deviceLogFields)()
+     var Qk = Gk(1291),
+       hk = Gk.n(Qk),
+       ck = Gk(68),
+       xk = Gk(1991),
+       Hk = Gk(1279),
+       Jk = Gk(131),
+       dk = Gk(1424),
+       Zk = Gk(2598),
+       jk = Gk(1913),
+       Mk = Gk(1976),
+       nk = Gk(6527),
+       ek = Gk(1807),
+       Xk = Gk(6471),
+       Uk = Gk(1322);
+     const gk = 2;
+ 
+ ... (73 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L21-L27` → after: `L99-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L99-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/256.js#L99-L123) · [Before (L21-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/256.js#L21-L27)

```diff
-   },
-   38338: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       deviceLogFields: () => lE
-     });
-     var uE = XE(3107),
-       OE = XE(981);
+     const Ck = {
+       parkourPlace: kk => (0, Uk.jsxs)("div", {
+         className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
+         children: [(0, Uk.jsxs)("div", {
+           className: "CustomGamePlaceUpper",
+           children: [(0, Uk.jsxs)("div", {
+             className: "CustomGamePlaceMain",
+             children: [(0, Uk.jsxs)("div", {
+               className: "CustomGamePlaceRow",
+               children: [kk(0), kk(2)]
+             }), kk(1)]
+           }), kk(4)]
+         }), (0, Uk.jsxs)("div", {
+           className: "CustomGamePlaceRow",
+           children: [kk(3), kk(5)]
+         })]
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L30-L31` → after: `L126-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L126-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/256.js#L126-L161) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/256.js#L30-L31)

```diff
-       return "number" === typeof EE && Number.isFinite(EE) && EE > 0 ? String(EE) : "unknown"
-     }
+       let {
+         place: mk,
+         categories: Gk
+       } = kk;
+       return Ck[mk]((kk => {
+         const mk = Gk[kk];
+         return (0, Uk.jsx)(qk, {
+           ...mk,
+           landscape: !0
+         }, mk.id)
+       }))
+     }
+     const Pk = {
+       parkourPlace: [{
+         columnCount: 2
+       }, {
+ ... (20 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L35-L39` → after: `L165-L519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L165-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/256.js#L165-L519) · [Before (L35-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/256.js#L35-L39)

```diff
-       return {
-         gpu: null !== (EE = (0, OE.z)()) && void 0 !== EE ? EE : "unknown",
-         deviceMemory: pE((0, uE.q)()),
-         cores: pE(navigator.hardwareConcurrency)
-       }
+       const {
+         t: mk
+       } = (0, dk.F)(), Gk = (0, xk.v)(), Qk = (0, Lk.t)(), ek = (0, nk.e)({
+         refresh: !0
+       }), Xk = function(kk) {
+         const [mk, Gk] = (0, ck.useState)((() => Date.now())), Qk = (0, Hk.p)(kk) ? (0, Hk.j)(kk, mk) : null;
+         return (0, ck.useEffect)((() => {
+           if (null === Qk) return;
+           const kk = setTimeout((() => {
+             Gk(Date.now())
+           }), Math.min(Qk, Zk.c));
+           return () => {
+             clearTimeout(kk)
+           }
+         }), [Qk]), Ik && (0, Hk.p)(kk) ? (0, Hk.o)(kk, mk) : null
+       }(Gk.customGamePlace), gk = Gk.customGamePlace;
+ ... (339 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/257.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/257.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558)

#### 1. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L4` → after: `L4-L7242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L4-L7242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/257.js#L4-L7242) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/257.js#L4)

```diff
-   38338: (EE, mE, XE) => {
+   13453: (kk, mk) => {
+     mk.discordURLBuilder = function(kk) {
+       var mk;
+       const Gk = (null === (mk = null === window || void 0 === window ? void 0 : window.location) || void 0 === mk ? void 0 : mk.hostname) || "localhost",
+         Qk = kk.hostname.split("."),
+         hk = !kk.hostname.includes("trycloudflare.com") && !kk.hostname.includes("discordsays.com") && Qk.length > 2 ? `/${Qk[0]}` : "";
+       return kk.pathname.startsWith("/.proxy") ? `${kk.protocol}//${Gk}${hk}${kk.pathname}${kk.search}` : `${kk.protocol}//${Gk}/.proxy/colyseus${hk}${kk.pathname}${kk.search}`
+     }
+   },
+   13442: (kk, mk, Gk) => {
+     var Qk, hk, ck, xk, Hk = Gk(13351),
+       Jk = Gk(13446),
+       dk = Gk(13406);
+     Qk = new WeakMap, hk = new WeakMap, ck = new WeakMap, xk = new WeakMap, mk.Auth = class {
+       constructor(kk) {
+         this.http = kk, this.settings = {
+ ... (7223 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L6` → after: `L7244-L7276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R7244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L7244-L7276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/257.js#L7244-L7276) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/257.js#L6)

```diff
-       deviceLogFields: () => lE
+       __addDisposableResource: () => Yk,
+       __assign: () => ck,
+       __asyncDelegator: () => ik,
+       __asyncGenerator: () => Lk,
+       __asyncValues: () => Ik,
+       __await: () => Pk,
+       __awaiter: () => ek,
+       __classPrivateFieldGet: () => ak,
+       __classPrivateFieldIn: () => Ek,
+       __classPrivateFieldSet: () => wk,
+       __createBinding: () => Uk,
+       __decorate: () => Hk,
+       __disposeResources: () => Kk,
+       __esDecorate: () => dk,
+       __exportStar: () => gk,
+       __extends: () => hk,
+ ... (17 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L8-L9` → after: `L7278-L7491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R7278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L7278-L7491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/257.js#L7278-L7491) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/257.js#L8-L9)

```diff
-     var uE = XE(3107),
-       OE = XE(981);
+     var Qk = function(kk, mk) {
+       return Qk = Object.setPrototypeOf || {
+         __proto__: []
+       }
+       instanceof Array && function(kk, mk) {
+         kk.__proto__ = mk
+       } || function(kk, mk) {
+         for (var Gk in mk) Object.prototype.hasOwnProperty.call(mk, Gk) && (kk[Gk] = mk[Gk])
+       }, Qk(kk, mk)
+     };
+ 
+     function hk(kk, mk) {
+       if ("function" !== typeof mk && null !== mk) throw new TypeError("Class extends value " + String(mk) + " is not a constructor or null");
+ 
+       function Gk() {
+         this.constructor = kk
+ ... (198 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L12` → after: `L7494-L7528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R7494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L7494-L7528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/257.js#L7494-L7528) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/257.js#L12)

```diff
-       return "number" === typeof EE && Number.isFinite(EE) && EE > 0 ? String(EE) : "unknown"
+       var mk = "function" === typeof Symbol && Symbol.iterator,
+         Gk = mk && kk[mk],
+         Qk = 0;
+       if (Gk) return Gk.call(kk);
+       if (kk && "number" === typeof kk.length) return {
+         next: function() {
+           return kk && Qk >= kk.length && (kk = void 0), {
+             value: kk && kk[Qk++],
+             done: !kk
+           }
+         }
+       };
+       throw new TypeError(mk ? "Object is not iterable." : "Symbol.iterator is not defined.")
+     }
+ 
+     function pk(kk, mk) {
+ ... (19 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L16-L20` → after: `L7532-L7727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R7532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L7532-L7727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/257.js#L7532-L7727) · [Before (L16-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/257.js#L16-L20)

```diff
-       var EE;
-       return {
-         gpu: null !== (EE = (0, OE.z)()) && void 0 !== EE ? EE : "unknown",
-         deviceMemory: pE((0, uE.q)()),
-         cores: pE(navigator.hardwareConcurrency)
+       for (var kk = [], mk = 0; mk < arguments.length; mk++) kk = kk.concat(pk(arguments[mk]));
+       return kk
+     }
+ 
+     function Ck() {
+       for (var kk = 0, mk = 0, Gk = arguments.length; mk < Gk; mk++) kk += arguments[mk].length;
+       var Qk = Array(kk),
+         hk = 0;
+       for (mk = 0; mk < Gk; mk++)
+         for (var ck = arguments[mk], xk = 0, Hk = ck.length; xk < Hk; xk++, hk++) Qk[hk] = ck[xk];
+       return Qk
+     }
+ 
+     function Rk(kk, mk, Gk) {
+       if (Gk || 2 === arguments.length)
+         for (var Qk, hk = 0, ck = mk.length; hk < ck; hk++) !Qk && hk in mk || (Qk || (Qk = Array.prototype.slice.call(mk, 0, hk)), Qk[hk] = mk[hk]);
+ ... (180 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/258.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/258.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d)

#### 1. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/258.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/258.js#L2)

```diff
- export const ids = [257, 258];
+ export const ids = [258];
```

#### 2. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4-L517` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/258.js#L4-L17) · [Before (L4-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/258.js#L4-L517)

```diff
-   53942: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       CharacterPreview: () => TE
-     });
-     var uE = XE(1392),
-       OE = XE.n(uE),
-       pE = XE(86),
-       lE = XE(5680),
-       UE = XE(787),
-       DE = XE(4586),
-       qE = XE(4493),
-       CE = XE(38912),
-       IE = XE(5632),
-       cE = XE(4506),
-       LE = XE(1663),
-       ME = XE(4491),
- ... (498 more removed lines; see GitHub link above)
+   13467: (kk, mk, Gk) => {
+     Gk.r(mk);
+     var Qk = Gk(7847),
+       hk = Gk(13473),
+       ck = Gk(13480),
+       xk = Gk(2211);
+     let Hk = null;
+     (0, xk.b)((kk => {
+       Hk ??= new Qk.Howl({
+         src: [...(0, ck.q)("uiClick").src]
+       });
+       const mk = Hk.play(hk.c);
+       (0, hk.e)(Hk, .5 * kk, mk)
+     }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/259.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/259.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b)

#### 1. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L4-L5395` → after: `L4-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L4-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/259.js#L4-L220) · [Before (L4-L5395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/259.js#L4-L5395)

```diff
-   38344: function(module, __unused_webpack_exports, __webpack_require__) {
-     var n;
-     this || self, n = function() {
-       return function() {
-         var __webpack_modules__ = {
-             4264: function(EE, mE, XE) {
-               EE.exports = XE(7588)
-             },
-             5036: function(EE, mE, XE) {
-               XE(1719), XE(5677), XE(6394), XE(5334), XE(6969), XE(2021), XE(8328), XE(2129);
-               var uE = XE(1287);
-               EE.exports = uE.Promise
-             },
-             2582: function(EE, mE, XE) {
-               XE(1646), XE(6394), XE(2004), XE(462), XE(8407), XE(2429), XE(1172), XE(8288), XE(1274), XE(8201), XE(6626), XE(3211), XE(9952), XE(15), XE(9831), XE(7521), XE(2972), XE(6956), XE(5222), XE(2257);
-               var uE = XE(1287);
- ... (5376 more removed lines; see GitHub link above)
+   13480: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => Zm,
+       f: () => qm,
+       h: () => Mm,
+       k: () => Xm,
+       n: () => em,
+       o: () => Cm,
+       q: () => nm,
+       s: () => gm
+     });
+     const Qk = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
+       hk = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
+       ck = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
+       xk = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
+       Hk = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
+ ... (201 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L5397-L11892` → after: `L222-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L222-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/259.js#L222-L225) · [Before (L5397-L11892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/259.js#L5397-L11892)

```diff
-         __nested_webpack_require_223763__.n = function(EE) {
-           var mE = EE && EE.__esModule ? function() {
-             return EE.default
-           } : function() {
-             return EE
-           };
-           return __nested_webpack_require_223763__.d(mE, {
-             a: mE
-           }), mE
-         }, __nested_webpack_require_223763__.d = function(EE, mE) {
-           for (var XE in mE) __nested_webpack_require_223763__.o(mE, XE) && !__nested_webpack_require_223763__.o(EE, XE) && Object.defineProperty(EE, XE, {
-             enumerable: !0,
-             get: mE[XE]
-           })
-         }, __nested_webpack_require_223763__.g = function() {
-           if ("object" == typeof globalThis) return globalThis;
- ... (6480 more removed lines; see GitHub link above)
+       };
+       for (const Qk of ck) kk.on(Qk, Gk);
+       Gk()
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/260.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/260.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073)

#### 1. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/260.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/260.js#L2)

```diff
- export const ids = [260];
+ export const ids = [260, 261];
```

#### 2. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/260.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/260.js#L4)

```diff
-   41603: (EE, mE, XE) => {
+   13487: (kk, mk, Gk) => {
```

#### 3. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/260.js#L6) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/260.js#L6-L8)

```diff
-       isMoreOptionsInFooter: () => VE,
-       isOnboardingShort: () => YE,
-       showOnboardingPopup: () => kE
+       openRankBenefitPopup: () => Ek
```

#### 4. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L10-L11` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/260.js#L8) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/260.js#L10-L11)

```diff
-     var uE = XE(86),
-       OE = XE(1392),
+     var Qk = Gk(1291),
```

#### 5. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L13-L32` → after: `L10-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L10-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/260.js#L10-L37) · [Before (L13-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/260.js#L13-L32)

```diff
-       lE = XE(1530),
-       UE = XE(1626),
-       DE = XE(1850),
-       qE = XE(2920),
-       CE = XE(1991),
-       IE = XE(1640),
-       cE = XE(1184),
-       LE = XE(6747),
-       ME = XE(2093),
-       eE = XE(460),
-       AE = XE(2091),
-       PE = XE(3285),
-       oE = XE(1448),
-       JE = XE(38375),
-       TE = XE(4206),
-       yE = XE(2978),
- ... (4 more removed lines; see GitHub link above)
+       ck = Gk(68),
+       xk = Gk(711),
+       Hk = Gk(2031),
+       Jk = Gk(4143),
+       dk = Gk(4719),
+       Zk = Gk(1935),
+       jk = Gk(2672),
+       Mk = Gk(4915),
+       nk = Gk(1424),
+       ek = Gk(1757),
+       Xk = Gk(1762),
+       Uk = Gk(4204),
+       gk = Gk(1913),
+       lk = Gk(1355),
+       pk = Gk(5334),
+       qk = Gk(5267),
+ ... (12 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L36-L137` → after: `L42-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L42-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/260.js#L42-L44) · [Before (L36-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/260.js#L36-L137)

```diff
-         open: mE,
-         onToggle: XE
-       } = EE;
-       const {
-         t: uE
-       } = (0, lE.F)();
-       return (0, hE.jsxs)("button", {
-         type: "button",
-         className: "OnboardingMoreOptions",
-         "aria-expanded": mE,
-         "aria-controls": mE ? jE : void 0,
-         onClick: () => {
-           mE || (0, LE.j)("more"), XE()
-         },
-         children: [uE("homePage:onboardingMoreOptions"), (0, hE.jsx)(HE.d, {
-           name: mE ? "caret-up" : "caret-down"
- ... (86 more removed lines; see GitHub link above)
+         popup: Qk,
+         placement: Zk,
+         closePopup: ek
```

#### 7. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L142-L155` → after: `L49-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L49-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/260.js#L49-L80) · [Before (L142-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/260.js#L142-L155)

```diff
-         userContext: DE,
-         isUserContextUpdating: qE
-       } = (0, bE.d)(), [, CE] = (0, uE.useReducer)((EE => EE + 1), 0), IE = (0, uE.useRef)({}), cE = (0, uE.useRef)(null), ME = (0, uE.useRef)({}), AE = (0, yE.c)(), PE = {
-         ...DE.getPlayerCosmetics(),
-         ...cE.current
-       }, HE = (0, uE.useRef)(null);
-       (0, uE.useEffect)((() => {
-         var EE;
-         mE && (null === (EE = HE.current) || void 0 === EE || EE.scrollIntoView({
-           block: "nearest"
-         }))
-       }), [mE]);
-       const SE = (EE, mE) => {
-           (0, JE.d)(EE, Object.entries(mE)), AE.current ? CE() : EE.publishUpdateIfCurrent()
+         userContext: Tk
+       } = (0, lk.b)(), vk = (0, Ck.e)(), Sk = Tk.getPlayerRanks().includes(xk.f.rank), Dk = (0, ck.useRef)(Sk), [wk, Ek] = (0, ck.useState)(jk.subscriptionsSold), Yk = vk && (0, jk.subscriptionsSold)() && wk, Ok = null !== (mk = Qk.noteKey) && void 0 !== mk ? mk : vk ? function(k … [truncated]
+         return "homes" !== kk.benefit ? null : "rankBenefit:homeLockedTitle" === kk.titleKey ? "rankBenefit:homeLockedHint" : kk.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
+       }(Qk) : null, Kk = vk && (0, Hk.h)(xk.f.id, Date.now()), bk = (0, qk.g)(Kk && Yk), tk = (0, qk.f)(vk), Bk = function(kk, mk) {
+         return null === mk ? `rankBenefitPopup:${kk}` : `rankBenefitPopup:${kk}:${mk}`
+       }(Qk.benefit, Zk), Nk = vk ? Yk || !Kk ? "cancel" : "content" : "confirm";
+ 
+       function Wk() {
+         const kk = Jk.g.id;
+         (0, ik.c)(ek, {
+           productId: kk,
+           logIn: (kk, mk) => {
+             (0, Pk.u)(Qk.benefit, Bk), (0, Mk.f)(kk, mk)
+           },
+           source: Bk,
+           doneValue: "self:superRank",
+ ... (16 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L157-L178` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L82-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/260.js#L82-L84) · [Before (L157-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/260.js#L157-L178)

```diff
-         KE = function(EE) {
-           let {
-             isDefault: mE = !1
-           } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           const XE = {
-             ...!qE && DE.isLoggedIn() ? ME.current : cE.current,
-             ...EE
-           };
-           if (!qE) return cE.current = null, ME.current = {}, void SE(DE, XE);
-           cE.current = XE, mE || (ME.current = {
-             ...ME.current,
-             ...EE
-           }), CE(), oE.userContextManager.getCurrentUserContext().then((EE => {
-             if (cE.current !== XE) return;
-             cE.current = null;
-             const mE = ME.current;
- ... (6 more removed lines; see GitHub link above)
+         confirm: vk ? void 0 : {
+           text: "general:ok",
+           onClick: ek
```

#### 9. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L180-L207` → after: `L86-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L86-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/260.js#L86-L131) · [Before (L180-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/260.js#L180-L207)

```diff
-         gE = (0, uE.useRef)(!1);
-       (0, uE.useEffect)((() => {
-         gE.current || (gE.current = !0, !qE && DE.isLoggedIn() || KE((0, eE.Lb)(QE)[1].cosmetics, {
-           isDefault: !0
-         }))
-       }), []), (0, uE.useEffect)((() => () => {
-         DE.publishUpdateIfCurrent()
-       }), [DE]);
-       const WE = RE("eyes", PE.eyes),
-         xE = RE("skin", PE.skin);
-       return (0, hE.jsxs)(hE.Fragment, {
-         children: [(0, hE.jsx)("div", {
-           className: "OnboardingPresets",
-           children: QE.map(((EE, mE) => {
-             let [XE, {
-               cosmetics: uE
- ... (12 more removed lines; see GitHub link above)
+         padStartsOn: Nk,
+         cancel: vk ? {
+           text: "rankBenefit:notNow",
+           onClick: ek
+         } : void 0,
+         footer: vk && (0, uk.jsx)("button", {
+           type: "button",
+           className: "RankBenefitPopupAllBenefits",
+           onClick: () => {
+             ek(), (0, Pk.u)(Qk.benefit, Bk)
+           },
+           children: Ik("rankBenefit:seeAllBenefits")
+         }),
+         children: [(0, uk.jsx)(Rk.d, {
+           className: "RankBenefitPopupLogo"
+         }), Qk.details && (0, uk.jsx)("ul", {
+ ... (30 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L209-L226` → after: `L133-L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L133-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/260.js#L133-L143) · [Before (L209-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/260.js#L209-L226)

```diff
-               "aria-label": UE("homePage:onboardingPreset", {
-                 number: mE + 1
-               }),
-               "aria-pressed": OE,
-               onClick: () => {
-                 (0, LE.j)(`preset.${XE}`);
-                 const {
-                   eyes: EE,
-                   skin: mE
-                 } = IE.current;
-                 KE({
-                   ...uE,
-                   ...void 0 !== EE && {
-                     eyes: BE("eyes", RE("eyes", uE.eyes)[0], EE)
-                   },
-                   ...void 0 !== mE && {
- ... (2 more removed lines; see GitHub link above)
+               padDefaultFocus: "content" === Nk,
+               touchPressOn: "pointerup",
+               analyticsClick: {
+                 id: "store.buy",
+                 value: "superRank"
+               },
+               onClick: Wk,
+               children: [(0, uk.jsx)("span", {
+                 className: "StoreCtaLabel",
+                 children: Ik("store:buyDays", {
+                   days: Jk.g.product.days
```

#### 11. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L228-L247` → after: `L145-L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L145-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/260.js#L145-L150) · [Before (L228-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/260.js#L228-L247)

```diff
-               },
-               children: (0, hE.jsx)("div", {
-                 className: "OnboardingPresetImage",
-                 style: {
-                   backgroundImage: `url(/textures/charSkins/previews/character_${XE}_preview.png)`
-                 }
-               })
-             }, XE)
-           }))
-         }), OE && (0, hE.jsx)(zE, {
-           open: mE,
-           onToggle: XE
-         }), mE && (0, hE.jsxs)("div", {
-           ref: HE,
-           id: jE,
-           className: "OnboardingMore",
- ... (4 more removed lines; see GitHub link above)
+               }), (0, uk.jsxs)("span", {
+                 className: "StoreCtaPrice",
+                 children: ["\xb7", (0, uk.jsx)(Uk.f, {
+                   amount: Jk.g.price
+                 })]
+               })]
```

#### 12. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L279-L290` → after: `L158-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L158-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/260.js#L158-L198) · [Before (L279-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/260.js#L279-L290)

```diff
-       let {
-         disabled: mE,
-         loading: XE,
-         onPress: uE,
-         held: OE
-       } = EE;
-       const {
-         t: UE
-       } = (0, lE.F)();
-       return (0, hE.jsxs)("div", {
-         className: pE()("OnboardingSignIn", {
-           OnboardingSignInHeld: OE
+       let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       const Gk = function(kk, mk, Gk) {
+         return null !== mk || kk.onlyWhereSold && !Gk() ? void 0 !== kk.limitLine && mk !== kk.benefit ? {
+           kind: "line",
+           line: kk.limitLine
+         } : {
+           kind: "drop"
+         } : {
+           kind: "open"
+         }
+       }(kk, Dk, Ck.c);
+       if ("open" !== Gk.kind) return void("line" === Gk.kind && function(kk) {
+         var mk;
+         vk.d.addMessage({
+           content: [kk]
+         });
+ ... (25 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L292-L497` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/260.js#L200) · [Before (L292-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/260.js#L292-L497)

```diff
-         "aria-hidden": OE || void 0,
-         children: [(0, hE.jsx)(HE.d, {
-           className: "OnboardingSignInIcon",
-           name: "user"
-         }), (0, hE.jsx)("div", {
-           className: "OnboardingSignInText",
-           children: UE("appPrompts:signInTitleOptional")
-         }), (0, hE.jsx)(CE.f, {
-           className: "OnboardingSignInButton",
-           disabled: mE || OE,
-           loading: XE,
-           onClick: uE,
-           children: UE("appPrompts:signInAction")
-         })]
-       })
-     }
- ... (190 more removed lines; see GitHub link above)
+         middleScreenPopupClassName: "RankBenefitPopupPanel",
```

#### 14. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L499-L616` → after: `L202-L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L202-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/260.js#L202-L205) · [Before (L499-L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/260.js#L499-L616)

```diff
-         ignoreBackgroundPress: !0,
-         aboveTouchKeyboard: !0,
-         dismiss: () => {
-           var EE;
-           null === (EE = mE.press) || void 0 === EE || EE.call(mE)
-         },
-         onClose: () => {
-           EE.finished || (0, LE.e)(), EE.signIn && (0, qE.e)()
-         }
-       })
-     }
- 
-     function rE(EE) {
-       let {
-         onFinish: mE,
-         doneRef: XE
- ... (102 more removed lines; see GitHub link above)
+         unlockPointerKey: "rankBenefitPopup"
+       }).getResult().finally((() => {
+         Dk = null
+       }))
```

#### 15. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L619` → after: `L208-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L208-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/260.js#L208-L251) · [Before (L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/260.js#L619)

```diff
-   38375: (EE, mE, XE) => {
+   13496: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => Zk
+     });
+     var Qk = Gk(1935),
+       hk = Gk(1542),
+       ck = Gk(1757),
+       xk = Gk(4650),
+       Hk = Gk(4726),
+       Jk = Gk(4910);
+     let dk = !1;
+ 
+     function Zk(kk, mk) {
+       dk ? kk() : ((0, hk.C)(mk.pointerKey), kk(), async function(kk) {
+         let {
+           productId: mk,
+ ... (28 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L622` → after: `L254-L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L254-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/260.js#L254-L255) · [Before (L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/260.js#L622)

```diff
-       g: () => lE
+       e: () => xk,
+       f: () => Qk
```

#### 17. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L624-L689` → after: `L257-L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L257-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/260.js#L257-L282) · [Before (L624-L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/260.js#L624-L689)

```diff
-     var uE = XE(2630),
-       OE = XE(2032);
-     const pE = new class {
-       constructor() {
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Ma … [truncated]
-       }
-       save(EE, mE) {
-         EE !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = EE;
-         for (const [uE, OE] of mE) this.pending.set(uE, OE);
-         if (null !== this.timer) return;
-         const XE = this.lastSentAt + 1100 - Date.now();
-         XE <= 0 ? this.send(EE) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), XE), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
- ... (50 more removed lines; see GitHub link above)
+     const Qk = "Plugin|RankBenefits|Popup",
+       hk = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
+       ck = 32,
+       xk = 4e3,
+       Hk = 200;
+ 
+     function Jk(kk) {
+       if ("object" !== typeof kk || null === kk) return null;
+       const {
+         benefit: mk,
+         titleKey: Gk,
+         textKey: Qk,
+         params: xk,
+         lapsed: Jk,
+         textKeyNoPurchase: dk,
+         details: Zk,
+ ... (10 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L691-L789` → after: `L284-L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L284-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/260.js#L284-L303) · [Before (L691-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/260.js#L691-L789)

```diff
-         whenSaved: async () => {
-           const mE = await pE.whenSaved();
-           return pE.failedSince(EE) ? "failed" : mE ? "saved" : "unsaved"
-         }
-       }
-     }
- 
-     function UE(EE, mE) {
-       for (const [XE, uE] of mE) EE.setPlayerCosmetics(XE, uE);
-       if (null === uE.gameBridge.latest("connectedGame").websocketUrl) pE.save(EE, mE);
-       else
-         for (const [XE, OE] of mE) uE.gameBridge.send("updateMyCosmetic", {
-           Vm: XE,
-           Ym: OE
-         })
-     }
- ... (83 more removed lines; see GitHub link above)
+         benefit: mk,
+         titleKey: Gk,
+         textKey: Qk,
+         params: Xk,
+         lapsed: Jk,
+         ..."string" === typeof dk ? {
+           textKeyNoPurchase: dk
+         } : {},
+         ...Uk.length > 0 ? {
+           details: Uk
+         } : {},
+         ..."string" === typeof jk ? {
+           noteKey: jk
+         } : {},
+         ...!0 === Mk ? {
+           onlyWhereSold: Mk
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/261.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/261.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9)

#### 1. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/261.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/261.js#L4)

```diff
-   53938: (EE, mE, XE) => {
+   13487: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/261.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/261.js#L6)

```diff
-       CharacterCustomisationUI: () => Jm
+       openRankBenefitPopup: () => Ek
```

#### 3. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L8-L12` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/261.js#L8) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/261.js#L8-L12)

```diff
-     var uE = XE(86),
-       OE = XE(3951),
-       pE = XE(1441),
-       lE = XE(1448),
-       UE = XE(1392),
+     var Qk = Gk(1291),
```

#### 4. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L14-L129` → after: `L10-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L10-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/261.js#L10-L37) · [Before (L14-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/261.js#L14-L129)

```diff
-       qE = XE(787),
-       CE = XE(735),
-       IE = XE(728),
-       cE = XE(452),
-       LE = XE(1530),
-       ME = XE(3285),
-       eE = XE(2093),
-       AE = XE(4586),
-       PE = XE(7212),
-       oE = XE(4955),
-       JE = XE(2682),
-       TE = XE(1991),
-       yE = XE(4155),
-       bE = XE(25),
-       HE = XE(53942),
-       hE = XE(2091),
- ... (100 more removed lines; see GitHub link above)
+       ck = Gk(68),
+       xk = Gk(711),
+       Hk = Gk(2031),
+       Jk = Gk(4143),
+       dk = Gk(4719),
+       Zk = Gk(1935),
+       jk = Gk(2672),
+       Mk = Gk(4915),
+       nk = Gk(1424),
+       ek = Gk(1757),
+       Xk = Gk(1762),
+       Uk = Gk(4204),
+       gk = Gk(1913),
+       lk = Gk(1355),
+       pk = Gk(5334),
+       qk = Gk(5267),
+ ... (12 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L133-L134` → after: `L42-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L42-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/261.js#L42-L44) · [Before (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/261.js#L133-L134)

```diff
-         wornOutfit: mE,
-         onApply: XE
+         popup: Qk,
+         placement: Zk,
+         closePopup: ek
```

#### 6. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L143` → after: `L50-L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L50-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/261.js#L50-L54) · [Before (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/261.js#L143)

```diff
-       } = (0, pE.d)();
+       } = (0, lk.b)(), vk = (0, Ck.e)(), Sk = Tk.getPlayerRanks().includes(xk.f.rank), Dk = (0, ck.useRef)(Sk), [wk, Ek] = (0, ck.useState)(jk.subscriptionsSold), Yk = vk && (0, jk.subscriptionsSold)() && wk, Ok = null !== (mk = Qk.noteKey) && void 0 !== mk ? mk : vk ? function(k … [truncated]
+         return "homes" !== kk.benefit ? null : "rankBenefit:homeLockedTitle" === kk.titleKey ? "rankBenefit:homeLockedHint" : kk.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
+       }(Qk) : null, Kk = vk && (0, Hk.h)(xk.f.id, Date.now()), bk = (0, qk.g)(Kk && Yk), tk = (0, qk.f)(vk), Bk = function(kk, mk) {
+         return null === mk ? `rankBenefitPopup:${kk}` : `rankBenefitPopup:${kk}:${mk}`
+       }(Qk.benefit, Zk), Nk = vk ? Yk || !Kk ? "cancel" : "content" : "confirm";
```

#### 7. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L145-L281` → after: `L56-L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L56-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/261.js#L56-L61) · [Before (L145-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/261.js#L145-L281)

```diff
-       function CE(EE) {
-         var XE;
-         (0, PE.c)(null !== (XE = xE.getState().data) && void 0 !== XE ? XE : [], mE, EE) ? KE.g.showMessage({
-           translationKey: "homePage:outfitAlreadySaved"
-         }): xE.save(EE, mE)
-       }
-       return (0, uE.useEffect)((() => {
-         xE.ensureLoaded()
-       }), []), null === UE || lE !== qE.whamm ? null : (0, FE.jsxs)("div", {
-         className: "CharCustomisationGroup SavedOutfits",
-         children: [(0, FE.jsx)("div", {
-           className: "CharCustomisationGroupLabel",
-           children: OE("homePage:myOutfits")
-         }), (0, FE.jsx)("div", {
-           className: "CharacterPresetsGrid SavedOutfitsGrid",
-           children: UE.map(((EE, uE) => {
- ... (121 more removed lines; see GitHub link above)
+       function Wk() {
+         const kk = Jk.g.id;
+         (0, ik.c)(ek, {
+           productId: kk,
+           logIn: (kk, mk) => {
+             (0, Pk.u)(Qk.benefit, Bk), (0, Mk.f)(kk, mk)
```

#### 8. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L283-L294` → after: `L63-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L63-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/261.js#L63-L68) · [Before (L283-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/261.js#L283-L294)

```diff
-           soldRankUnlocks: !1
-         }
-       }(uE, OE, DE, cE), oE = pE && PE;
-       return (0, FE.jsx)(vE.k, {
-         className: "RankLockedCosmeticPopup",
-         title: ME,
-         subtitle: eE,
-         textOpts: AE,
-         confirm: oE ? {
-           text: "general:getItNow",
-           onClick: () => {
-             lE(), VE()
+           source: Bk,
+           doneValue: "self:superRank",
+           pointerKey: "rankBenefitBuy",
+           failedPointerKey: "rankBenefitBuyFailed",
+           onRefused: mk => {
+             mk === dk.g.rankTierNotSold && (0, Lk.d)(kk)
```

#### 9. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L296` → after: `L70-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R70) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L70-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/261.js#L70-L82) · [Before (L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/261.js#L296)

```diff
-         } : {
+         })
+       }
+       return (0, ck.useEffect)((() => {
+         Sk && !Dk.current && ek(), Dk.current = Sk
+       }), [Sk, ek]), (0, uk.jsxs)(Xk.k, {
+         className: "RankBenefitPopup",
+         title: Qk.titleKey,
+         subtitle: vk ? Qk.textKey : null !== (Gk = Qk.textKeyNoPurchase) && void 0 !== Gk ? Gk : Qk.textKey,
+         textOpts: {
+           title: Qk.params,
+           subtitle: Qk.params
+         },
+         confirm: vk ? void 0 : {
```

#### 10. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L301` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/261.js#L88) · [Before (L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/261.js#L301)

```diff
-           text: "general:cancel",
+           text: "rankBenefit:notNow",
```

#### 11. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L304-L397` → after: `L91-L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L91-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/261.js#L91-L125) · [Before (L304-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/261.js#L304-L397)

```diff
-         children: (0, FE.jsx)("div", {
-           className: "RankLockedCosmeticPicture",
-           children: (0, FE.jsx)(sE.d, {
-             Vm: mE,
-             Ym: XE
-           })
-         })
-       })
-     }
-     var kE = XE(38375),
-       rE = XE(4559);
- 
-     function ZE(EE, mE) {
-       const XE = (0, ME.i)(EE, mE);
-       return void 0 === (null === XE || void 0 === XE ? void 0 : XE.colourGroup) ? null : `${XE.cosmeticPack}_${EE}_${XE.colourGroup}`
-     }
- ... (78 more removed lines; see GitHub link above)
+         footer: vk && (0, uk.jsx)("button", {
+           type: "button",
+           className: "RankBenefitPopupAllBenefits",
+           onClick: () => {
+             ek(), (0, Pk.u)(Qk.benefit, Bk)
+           },
+           children: Ik("rankBenefit:seeAllBenefits")
+         }),
+         children: [(0, uk.jsx)(Rk.d, {
+           className: "RankBenefitPopupLogo"
+         }), Qk.details && (0, uk.jsx)("ul", {
+           className: hk()("RankBenefitPopupDetails", {
+             RankBenefitPopupDetailsColumns: Qk.details.length > ak
+           }),
+           children: Qk.details.map((kk => (0, uk.jsx)("li", {
+             children: kk
+ ... (19 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L399-L417` → after: `L127-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L127-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/261.js#L127-L131) · [Before (L399-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/261.js#L399-L417)

```diff
-           }), (0, FE.jsx)("span", {
-             className: "EmoteLoadoutSummaryHint SmallTextLight",
-             children: UE("emotes:loadoutHint")
-           })]
-         }), (0, FE.jsx)("div", {
-           className: "CharCustomisationSectionItems",
-           children: mE.map((EE => {
-             var mE, lE;
-             let {
-               Ym: qE
-             } = EE;
-             const cE = qE,
-               LE = XE.indexOf(cE),
-               ME = -1 !== LE,
-               eE = (0, rE.y)("emote", cE, uE),
-               AE = eE || !ME && IE;
- ... (3 more removed lines; see GitHub link above)
+           }), Kk && !bk && (0, uk.jsx)("div", {
+             className: "StoreCta RankBenefitPopupBuy",
+             children: (0, uk.jsxs)(gk.f, {
+               className: hk()({
+                 GemSalientB: tk
```

#### 13. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L419-L420` → after: `L133-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L133-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/261.js#L133-L137) · [Before (L419-L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/261.js#L419-L420)

```diff
-               onClick: () => {
-                 pE(cE)
+               padDefaultFocus: "content" === Nk,
+               touchPressOn: "pointerup",
+               analyticsClick: {
+                 id: "store.buy",
+                 value: "superRank"
```

#### 14. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L422-L462` → after: `L139-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L139-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/261.js#L139-L148) · [Before (L422-L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/261.js#L422-L462)

```diff
-               children: [(0, FE.jsxs)("div", {
-                 className: "CharCustomPart EmoteCustomPart",
-                 children: [(0, FE.jsx)("div", {
-                   className: "EmoteCustomPartIcon",
-                   style: {
-                     backgroundImage: `url(${(0,um.e)("emote",cE)})`
-                   },
-                   "aria-hidden": !0
-                 }), (0, FE.jsx)("span", {
-                   className: "EmoteCustomPartLabel SmallTextBold",
-                   children: null !== (mE = null === (lE = (0, Xm.l)(cE)) || void 0 === lE ? void 0 : lE.displayName) && void 0 !== mE ? mE : cE
-                 })]
-               }), (0, FE.jsxs)("div", {
-                 className: "EmoteCustomPartToggleContainer",
-                 children: [ME && (0, FE.jsx)("span", {
-                   className: "EmoteCustomPartSlotBadge",
- ... (25 more removed lines; see GitHub link above)
+               onClick: Wk,
+               children: [(0, uk.jsx)("span", {
+                 className: "StoreCtaLabel",
+                 children: Ik("store:buyDays", {
+                   days: Jk.g.product.days
+                 })
+               }), (0, uk.jsxs)("span", {
+                 className: "StoreCtaPrice",
+                 children: ["\xb7", (0, uk.jsx)(Uk.f, {
+                   amount: Jk.g.price
```

#### 15. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L541` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/261.js#L152) · [Before (L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/261.js#L541)

```diff
-           }
+           })]
```

#### 16. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L592-L727` → after: `L158-L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L158-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/261.js#L158-L166) · [Before (L592-L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/261.js#L592-L727)

```diff
-       let {
-         locked: mE,
-         children: XE
-       } = EE;
-       return mE ? (0, FE.jsx)(Pm, {
-         children: XE
-       }) : XE
-     }
- 
-     function Pm(EE) {
-       var mE;
-       let {
-         children: XE
-       } = EE;
-       const {
-         t: uE
- ... (120 more removed lines; see GitHub link above)
+       let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       const Gk = function(kk, mk, Gk) {
+         return null !== mk || kk.onlyWhereSold && !Gk() ? void 0 !== kk.limitLine && mk !== kk.benefit ? {
+           kind: "line",
+           line: kk.limitLine
+         } : {
+           kind: "drop"
+         } : {
+           kind: "open"
```

#### 17. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L729-L745` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L168-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/261.js#L168-L169) · [Before (L729-L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/261.js#L729-L745)

```diff
-       }(gE, WE, xE, null !== (BE = null === Om || void 0 === Om ? void 0 : Om.scrollTop) && void 0 !== BE ? BE : null);
-       (0, om.j)(nE, {
-         triedOn: lm,
-         clicked: Lm,
-         colourIdx: Im
-       }, Sm);
-       const [im, sm] = (0, uE.useState)(!1), Rm = (0, uE.useRef)(null), Bm = (0, uE.useRef)(null);
- 
-       function fm() {
-         null !== Rm.current && (clearTimeout(Rm.current), Rm.current = null);
-         const EE = Bm.current;
-         null !== EE && (Bm.current = null, (0, kE.d)(nE, [
-           ["emote", EE]
-         ]))
-       }
- 
- ... (1 more removed lines; see GitHub link above)
+       }(kk, Dk, Ck.c);
+       if ("open" !== Gk.kind) return void("line" === Gk.kind && function(kk) {
```

#### 18. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L747-L1042` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L171-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/261.js#L171-L172) · [Before (L747-L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/261.js#L747-L1042)

```diff
-         ym.current = {
-           ...ym.current,
-           [EE]: mE
-         }, Xm(), XE && (0, kE.d)(nE, [
-           [EE, mE]
-         ]);
-         const OE = (0, ME.h)(mE),
-           pE = ZE(EE, mE);
-         OE && null !== pE && cm((EE => ({
-           ...EE,
-           [pE]: parseInt(OE[1])
-         }))), null !== (uE = Hm.current) && void 0 !== uE && uE.isReady() && Hm.current.updateCosmetic(EE, mE)
-       }
- 
-       function gm(EE) {
-         qm((mE => {
- ... (280 more removed lines; see GitHub link above)
+         vk.d.addMessage({
+           content: [kk]
```

#### 19. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1044-L1269` → after: `L174-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L174-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/261.js#L174-L187) · [Before (L1044-L1269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/261.js#L1044-L1269)

```diff
-         var mE
-       }
-       return (0, FE.jsx)("div", {
-         className: "CharCustomisationBody",
-         children: (0, FE.jsxs)("div", {
-           className: "CharCustomisationBodyInner",
-           children: [(0, FE.jsxs)("div", {
-             className: "CharCustomisationPreviewColumn",
-             children: [im && (0, FE.jsx)("div", {
-               className: "CharCustomisationPreview CharCustomisationPreviewFallback",
-               children: (0, FE.jsx)(RE.e, {
-                 cosmetics: {
-                   ...ym.current,
-                   ...lm
-                 }
-               })
- ... (210 more removed lines; see GitHub link above)
+         const Gk = null !== (mk = Tk.c.get("middleTextLower")) && void 0 !== mk ? mk : "";
+         let Qk = Gk;
+         null !== Sk && (clearTimeout(Sk.timer), Gk === Sk.line && (Qk = Sk.replaced)), Tk.c.apply({
+           middleTextLower: kk
+         });
+         const hk = setTimeout((() => {
+           Sk = null, Tk.c.get("middleTextLower") === kk && Tk.c.apply({
+             middleTextLower: Qk
+           })
+         }), Ik.e);
+         Sk = {
+           line: kk,
+           replaced: Qk,
+           timer: hk
```

#### 20. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1271-L1279` → after: `L189-L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L189-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/261.js#L189-L192) · [Before (L1271-L1279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/261.js#L1271-L1279)

```diff
-       }));
-       return mE
-     }
- 
-     function AE(EE, mE, XE) {
-       const UE = (0, uE.useRef)({
-         userContext: EE,
-         state: mE,
-         scrollTop: XE
+       }(Gk.line));
+       Dk = kk.benefit, (0, Zk.reportAnalyticsClick)({
+         id: "rank_benefit.shown",
+         value: kk.benefit
```

#### 21. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1281-L1333` → after: `L194-L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L194-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/261.js#L194-L205) · [Before (L1281-L1333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/261.js#L1281-L1333)

```diff
-       UE.current = {
-         userContext: EE,
-         state: mE,
-         scrollTop: XE
-       }, (0, uE.useEffect)((() => () => {
-         const EE = UE.current;
-         ! function(EE, mE) {
-           const XE = (0, lE.l)(EE, OE.o.CUSTOMISATION) && (0, lE.x)(EE) !== OE.o.CUSTOMISATION;
-           CE = XE ? mE : null
-         }(pE.e.get("menuStack"), function(EE, mE, XE, uE) {
-           return {
-             ...mE,
-             account: EE.whamm,
-             scrollTop: XE,
-             worn: {
-               ...EE.getPlayerCosmetics()
- ... (37 more removed lines; see GitHub link above)
+       ek.NotificationProvider.showCustomPopup({
+         body: Gk => (0, uk.jsx)(wk, {
+           popup: kk,
+           placement: mk,
+           closePopup: Gk
+         }),
+         middleScreenPopupClassName: "RankBenefitPopupPanel",
+         disableExitButton: !0,
+         unlockPointerKey: "rankBenefitPopup"
+       }).getResult().finally((() => {
+         Dk = null
+       }))
```

#### 22. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1336` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/261.js#L208) · [Before (L1336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/261.js#L1336)

```diff
-   44827: (EE, mE, XE) => {
+   13496: (kk, mk, Gk) => {
```

#### 23. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1338-L1339` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/261.js#L210) · [Before (L1338-L1339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/261.js#L1338-L1339)

```diff
-       d: () => pE,
-       e: () => lE
+       c: () => Zk
```

#### 24. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1341-L1342` → after: `L212-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L212-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/261.js#L212-L218) · [Before (L1341-L1342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/261.js#L1341-L1342)

```diff
-     var uE = XE(170),
-       OE = XE(38891);
+     var Qk = Gk(1935),
+       hk = Gk(1542),
+       ck = Gk(1757),
+       xk = Gk(4650),
+       Hk = Gk(4726),
+       Jk = Gk(4910);
+     let dk = !1;
```

#### 25. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1345-L1350` → after: `L221-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L221-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/261.js#L221-L248) · [Before (L1345-L1350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/261.js#L1345-L1350)

```diff
-       return "pet" === EE || "aura" === EE ? (0, OE.d)(mE, EE) : null
-     }
- 
-     function lE(EE, mE) {
-       var XE, pE, lE;
-       return null !== (XE = null !== (pE = (0, uE.e)(EE, mE)) && void 0 !== pE ? pE : null === (lE = (0, OE.g)(mE)) || void 0 === lE ? void 0 : lE.ownInFirstPerson) && void 0 !== XE && XE
+       dk ? kk() : ((0, hk.C)(mk.pointerKey), kk(), async function(kk) {
+         let {
+           productId: mk,
+           logIn: Gk,
+           source: Zk,
+           doneValue: jk,
+           pointerKey: Mk,
+           failedPointerKey: nk,
+           onRefused: ek
+         } = kk;
+         dk = !0;
+         try {
+           const kk = await (0, Hk.f)(mk, null, Gk, Zk);
+           if (!kk) return;
+           const hk = await xk.premiumCurrencyWalletStore.purchase(mk, null, kk, Zk);
+           if (null !== hk) return null === ek || void 0 === ek || ek(hk), void ck.NotificationProvider.showAlertPopup({
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/262.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/262.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e)

#### 1. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L4-L8` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/262.js#L4-L7) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/262.js#L4-L8)

```diff
-   38988: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => TE,
-       f: () => yE,
-       g: () => JE
+   66103: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       closeLobbyPromoPopup: () => ik,
+       openLobbyPromoPopup: () => Lk
```

#### 2. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L10` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/262.js#L9) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/262.js#L10)

```diff
-     var uE = XE(1392),
+     var Qk = Gk(1291),
```

#### 3. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L12-L31` → after: `L11-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L11-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/262.js#L11-L28) · [Before (L12-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/262.js#L12-L31)

```diff
-       pE = XE(2101),
-       lE = XE(728),
-       UE = XE(4157),
-       DE = XE(1530),
-       qE = XE(2714),
-       CE = XE(1991),
-       IE = XE(2804),
-       cE = XE(3223),
-       LE = XE(3306),
-       ME = XE(4677),
-       eE = XE(3960),
-       AE = XE(4890),
-       PE = XE(5309),
-       oE = XE(1412);
- 
-     function JE(EE, mE) {
- ... (4 more removed lines; see GitHub link above)
+       ck = Gk(2019),
+       xk = Gk(4143),
+       Hk = Gk(3300),
+       Jk = Gk(1935),
+       dk = Gk(4915),
+       Zk = Gk(1424),
+       jk = Gk(1757),
+       Mk = Gk(1807),
+       nk = Gk(4204),
+       ek = Gk(1913),
+       Xk = Gk(1355),
+       Uk = Gk(4984),
+       gk = Gk(3240),
+       lk = Gk(13496),
+       pk = Gk(3231),
+       qk = Gk(4980),
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L35-L37` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/262.js#L33-L34) · [Before (L35-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/262.js#L35-L37)

```diff
-         waitingCount: mE,
-         hasHyperRank: XE,
-         accruing: uE
+         pack: Qk,
+         close: jk
```

#### 5. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L41-L80` → after: `L38-L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L38-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/262.js#L38-L54) · [Before (L41-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/262.js#L41-L80)

```diff
-       } = (0, DE.F)(), cE = JE(XE, uE), eE = uE && (0, pE.f)(lE.f.id, Date.now()), AE = (0, PE.d)(cE && eE);
-       if (!cE) return null;
-       const TE = () => {
-           (0, ME.e)({
-             productId: UE.j.id,
-             start: "ask",
-             source: "seasonPassGift"
-           })
-         },
-         bE = OE()("SeasonPassHyperUpsell", {
-           SeasonPassHyperUpsellWithTierGift: AE
-         });
-       return XE ? (0, oE.jsxs)("div", {
-         className: bE,
-         children: [(0, oE.jsxs)(CE.s, {
-           className: "SeasonPassHyperUpsellButton",
- ... (24 more removed lines; see GitHub link above)
+       } = (0, Zk.F)(), {
+         userContext: Pk
+       } = (0, Xk.b)(), Lk = ck.b[Qk], ik = null !== (mk = null === (Gk = (0, xk.f)((0, xk.b)(Qk))) || void 0 === Gk ? void 0 : Gk.price) && void 0 !== mk ? mk : null, Ik = (0, Hk.v)(Qk, Pk.getOwnedCosmeticPacks()), Tk = (0, gk.l)(Qk);
+       return (0, Ck.jsxs)("div", {
+         className: hk()("LobbyPromo", `LobbyPromo-${Lk.tier}`),
+         children: [(0, Ck.jsx)(ek.g, {
+           className: "LobbyPromoExit",
+           onClick: jk
+         }), (0, Ck.jsxs)("div", {
+           className: "LobbyPromoArt",
+           children: [(0, Ck.jsx)("div", {
+             className: "LobbyPromoGlow"
+           }), Tk && (0, Ck.jsx)("img", {
+             className: "LobbyPromoFigure",
+             src: Tk,
+             alt: Lk.displayName,
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L82-L88` → after: `L56-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L56-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/262.js#L56-L97) · [Before (L82-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/262.js#L82-L88)

```diff
-         }), eE && (0, oE.jsxs)("span", {
-           className: "SeasonPassHyperUpsellGifts",
-           children: [(0, oE.jsxs)(CE.V, {
-             className: "SeasonPassHyperUpsellGift",
-             ariaLabel: qE("homePage:giftHyperRank"),
-             onClick: TE,
-             children: [LE.e, AE ? (0, oE.jsxs)(oE.Fragment, {
+         }), (0, Ck.jsxs)("div", {
+           className: "LobbyPromoInfo",
+           children: [(0, Ck.jsx)(qk.e, {
+             tier: Lk.tier,
+             className: "LobbyPromoTier"
+           }), (0, Ck.jsx)("h2", {
+             className: "LobbyPromoName",
+             children: Lk.displayName
+           }), (0, Ck.jsx)(Uk.e, {
+             pack: Qk,
+             className: "LobbyPromoPerks",
+             withAura: !0
+           }), Ik ? (0, Ck.jsxs)("div", {
+             className: "LobbyPromoOwned",
+             children: [(0, Ck.jsx)(Mk.c, {
+               name: "check"
+ ... (26 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L90-L94` → after: `L99-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L99-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/262.js#L99-L102) · [Before (L90-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/262.js#L90-L94)

```diff
-                 className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
-                 children: [" ", qE("homePage:giftHyperRank")]
-               }), (0, oE.jsxs)("span", {
-                 className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
-                 children: [" ", qE("general:gift")]
+                 className: "LobbyPromoBuyLabel",
+                 children: [Rk("general:buy"), " \xb7"]
+               }), (0, Ck.jsx)(nk.f, {
+                 amount: ik
```

#### 8. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L96-L102` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/262.js#L104) · [Before (L96-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/262.js#L96-L102)

```diff
-             }) : (0, oE.jsxs)("span", {
-               className: "SeasonPassHyperUpsellGiftText",
-               children: [" ", qE("general:gift")]
-             })]
-           }), AE && (0, oE.jsx)(PE.b, {
-             className: "SeasonPassHyperUpsellTierGift",
-             source: "seasonPassTierGift"
+             })
```

#### 9. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L109-L302` → after: `L111-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L111-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/262.js#L111-L115) · [Before (L109-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/262.js#L109-L302)

```diff
-       (0, pE.f)(lE.f.id, Date.now()) ? (0, ME.e)({
-         productId: UE.j.id,
-         start: "me",
-         source: EE
-       }) : (0, cE.i)({
-         mode: "self",
-         source: EE,
-         openItem: "superRank"
-       })
-     }
-   },
-   38976: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => ZE,
-       h: () => nE,
-       l: () => vE,
- ... (178 more removed lines; see GitHub link above)
+       if (null !== Rk) return;
+       (0, Jk.reportAnalyticsClick)({
+         id: "lobby_promo.shown",
+         value: kk
+       });
```

#### 10. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L304` → after: `L117-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L117-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/262.js#L117-L123) · [Before (L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/262.js#L304)

```diff
-         body: EE
+         body: mk => (0, Ck.jsx)(Pk, {
+           pack: kk,
+           close: mk
+         }),
+         middleScreenPopupClassName: "LobbyPromoPanel",
+         disableExitButton: !0,
+         unlockPointerKey: "lobbyPromo"
```

#### 11. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L474` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/262.js#L135) · [Before (L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/262.js#L474)

```diff
-   38979: (EE, mE, XE) => {
+   13496: (kk, mk, Gk) => {
```

#### 12. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L476-L477` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/262.js#L137) · [Before (L476-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/262.js#L476-L477)

```diff
-       d: () => CE,
-       f: () => IE
+       c: () => Zk
```

#### 13. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L479-L595` → after: `L139-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L139-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/262.js#L139-L145) · [Before (L479-L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/262.js#L479-L595)

```diff
-     XE(5314);
-     var uE = XE(2018),
-       OE = XE(4636),
-       pE = XE(5136),
-       lE = XE(5342),
-       UE = XE(4714),
-       DE = XE(5193),
-       qE = XE(1412);
- 
-     function CE(EE, mE, XE, uE, OE) {
-       const lE = (0, qE.jsxs)(qE.Fragment, {
-         children: [(0, qE.jsx)("div", {
-           className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
-           children: (0, qE.jsx)(DE.d, {
-             reward: XE
-           })
- ... (101 more removed lines; see GitHub link above)
+     var Qk = Gk(1935),
+       hk = Gk(1542),
+       ck = Gk(1757),
+       xk = Gk(4650),
+       Hk = Gk(4726),
+       Jk = Gk(4910);
+     let dk = !1;
```

#### 14. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L598-L604` → after: `L148-L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L148-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/262.js#L148-L175) · [Before (L598-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/262.js#L598-L604)

```diff
-       for (const [XE, uE] of mE) EE.setPlayerCosmetics(XE, uE);
-       if (null === uE.gameBridge.latest("connectedGame").websocketUrl) pE.save(EE, mE);
-       else
-         for (const [XE, OE] of mE) uE.gameBridge.send("updateMyCosmetic", {
-           Vm: XE,
-           Ym: OE
-         })
+       dk ? kk() : ((0, hk.C)(mk.pointerKey), kk(), async function(kk) {
+         let {
+           productId: mk,
+           logIn: Gk,
+           source: Zk,
+           doneValue: jk,
+           pointerKey: Mk,
+           failedPointerKey: nk,
+           onRefused: ek
+         } = kk;
+         dk = !0;
+         try {
+           const kk = await (0, Hk.f)(mk, null, Gk, Zk);
+           if (!kk) return;
+           const hk = await xk.premiumCurrencyWalletStore.purchase(mk, null, kk, Zk);
+           if (null !== hk) return null === ek || void 0 === ek || ek(hk), void ck.NotificationProvider.showAlertPopup({
+ ... (12 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L606-L608` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/262.js#L177) · [Before (L606-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/262.js#L606-L608)

```diff
-   },
-   38996: () => {},
-   38999: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/263.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/263.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2)

#### 1. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/263.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/263.js#L2)

```diff
- export const ids = [263, 264];
+ export const ids = [263];
```

#### 2. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L4-L25` → after: `L4-L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L4-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/263.js#L4-L132) · [Before (L4-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/263.js#L4-L25)

```diff
-   38389: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       GemsBought: () => nE
-     });
-     var uE = XE(86),
-       OE = XE(1392),
-       pE = XE.n(OE),
-       lE = XE(1530),
-       UE = XE(4506),
-       DE = XE(38393),
-       qE = XE(7006),
-       CE = XE(4216),
-       IE = XE(5021),
-       cE = XE(3229),
-       LE = XE(6131),
-       ME = XE(4772),
- ... (6 more removed lines; see GitHub link above)
+   42122: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => hk,
+       h: () => ck
+     });
+     let Qk = [];
+ 
+     function hk(kk) {
+       Qk.push(kk)
+     }
+ 
+     function ck() {
+       for (let mk = 0; mk < Qk.length; mk++) try {
+         Qk[mk]()
+       } catch (kk) {
+         console.error("Error in a game reset callback:", kk)
+ ... (113 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L27` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/263.js#L134) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/263.js#L27)

```diff
-           counting: OE
+           achievementClientState: Gk
```

#### 4. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L29-L50` → after: `L136-L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L136-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/263.js#L136-L247) · [Before (L29-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/263.js#L29-L50)

```diff
-         const pE = null !== (XE = null === (uE = (0, eE.h)(AE.premiumCurrencyWalletStore, !1).data) || void 0 === uE ? void 0 : uE.balance) && void 0 !== XE ? XE : null,
-           lE = (0, PE.m)(PE.d, null !== pE && void 0 !== pE ? pE : 0, OE);
-         return (0, oE.jsx)("div", {
-           ref: mE,
-           className: "GemsBoughtWallet",
-           children: (0, oE.jsx)(CE.f, {
-             className: "PremiumCurrencyAmountBalance",
-             amount: null === pE ? null : lE
-           })
-         })
-       })),
-       TE = 520,
-       yE = 220,
-       bE = 100;
- 
-     function HE(EE, mE) {
- ... (6 more removed lines; see GitHub link above)
+         Gk.applyServerMessage(mk)
+       })).catch((kk => {
+         console.error("Achievements message failed", kk)
+       }));
+       else Gk.e(365).then((() => Gk(54927))).then((Gk => {
+         let {
+           handleLobbyPromoMessage: Qk
+         } = Gk;
+         Qk(kk, mk)
+       })).catch((mk => {
+         console.error(`Game message ${kk} failed`, mk)
+       }));
+       else ek.l.Ij("showPetUi", mk);
+       else ek.l.Ij("WorldLinkedSchematic", mk);
+       else ek.l.Ij("codeBlockRun", mk);
+       else ek.l.Ij("worldCodeCallbackActivity", mk);
+ ... (96 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L53-L496` → after: `L250-L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L250-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/263.js#L250-L262) · [Before (L53-L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/263.js#L53-L496)

```diff
- 
-     function hE(EE) {
-       const mE = EE.getBoundingClientRect();
-       if (0 === mE.width || 0 === mE.height) return !1;
-       for (const XE of document.elementsFromPoint(mE.left + mE.width / 2, mE.top + mE.height / 2))
-         if (null === XE.closest(".GemsBoughtScreen")) {
-           if (EE.contains(XE)) return !0;
-           if (!zE(XE)) return !1
-         } return !1
-     }
-     const jE = .9;
- 
-     function zE(EE) {
-       return !(EE instanceof HTMLImageElement || EE instanceof HTMLCanvasElement || EE instanceof HTMLVideoElement || EE instanceof HTMLIFrameElement || EE instanceof SVGElement) && [null, "::before", "::after"].every((mE => function(EE) {
-         var mE;
-         if ("none" !== EE.backgroundImage) return !1;
- ... (428 more removed lines; see GitHub link above)
+   },
+   42496: (kk, mk, Gk) => {
+     function Qk(kk) {
+       return "error" === kk || "notStarted" === kk
+     }
+     Gk.d(mk, {
+       e: () => Jk,
+       f: () => Hk,
+       i: () => ck,
+       k: () => xk,
+       l: () => Qk,
+       n: () => hk
+     });
```

#### 6. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L498-L729` → after: `L264-L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L264-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/263.js#L264-L270) · [Before (L498-L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/263.js#L498-L729)

```diff
-       stop: () => zE,
-       fade: () => zE,
-       rate: () => zE,
-       stopsAtOnce: () => !1,
-       isAlive: () => !1,
-       getDurationMs: () => 0,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => zE,
-       setPannerAttr: () => zE,
-       setPosition: () => zE,
-       setMuffle: () => zE
-     };
-     class QE {
-       constructor(EE, mE) {
-         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new DE.d, this._volumeMultiplier.setMultiplierType("globalVolume", mE), this._howl = (0, UE.countDecodesAs)(new pE.Howl({
- ... (216 more removed lines; see GitHub link above)
+         logs: "worldCodeLogsInChat",
+         errors: "worldCodeErrorsInChat"
+       },
+       ck = "init";
+     const xk = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
+       Hk = "worldCodeCallbackActivity",
+       Jk = "codeBlockRun"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/264.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/264.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6)

#### 1. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/264.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/264.js#L2)

```diff
- export const ids = [264];
+ export const ids = [264, 275];
```

#### 2. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L4-L7` → after: `L4-L19854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L4-L19854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/264.js#L4-L19854) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/264.js#L4-L7)

```diff
-   38393: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       soundManager: () => SE,
-       soundVolumes: () => jE
+   42671: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => lk,
+       e: () => Pk,
+       g: () => Rk,
+       h: () => gk,
+       l: () => Ck
+     });
+     var Qk = Gk(68),
+       hk = Gk(87),
+       ck = Gk(4002),
+       xk = Gk(42205),
+       Hk = Gk(12902),
+       Jk = Gk(2579),
+       dk = Gk(4965),
+       Zk = Gk(1612),
+ ... (19835 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L9-L15` → after: `L19856-L19877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19856-L19877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/264.js#L19856-L19877) · [Before (L9-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/264.js#L9-L15)

```diff
-     var uE = XE(13259),
-       OE = XE(939),
-       pE = XE(7917),
-       lE = XE(13256),
-       UE = XE(38398),
-       DE = XE(38456),
-       qE = XE(3359);
+     var Qk = Gk(722),
+       hk = Gk(1424),
+       ck = Gk(2122),
+       xk = Gk(5426),
+       Hk = Gk(4925),
+       Jk = Gk(1913),
+       dk = Gk(42445),
+       Zk = Gk(1322);
+ 
+     function jk(kk, mk) {
+       var Gk;
+       return {
+         isError: !1,
+         name: kk,
+         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
+         cosmetics: null !== mk && void 0 !== mk ? mk : {},
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18` → after: `L19880-L19922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19880-L19922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/264.js#L19880-L19922) · [Before (L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/264.js#L18)

```diff
-       return EE === (0, qE.h)().iG ? (0, qE.h)().sG : EE
+       let {
+         player: mk,
+         isFriend: Gk = !1,
+         status: Qk,
+         showLocation: Jk = void 0 === Qk,
+         kM: jk,
+         onSendFriendRequest: Mk,
+         actions: nk,
+         zIndex: ek
+       } = kk;
+       const {
+         t: Xk
+       } = (0, hk.F)();
+       let Uk = Qk;
+       null !== jk && void 0 !== jk && jk.on && (Uk = (0, Zk.jsxs)(Zk.Fragment, {
+         children: [null !== Qk && void 0 !== Qk ? Qk : (0, Zk.jsx)(Hk.c, {
+ ... (27 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L20-L39` → after: `L19924-L20494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19924-L20494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/264.js#L19924-L20494) · [Before (L20-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/264.js#L20-L39)

```diff
-     var IE = XE(475),
-       cE = XE.n(IE),
-       LE = XE(38453),
-       ME = XE(33),
-       eE = XE(25),
-       AE = XE(38407),
-       PE = XE(38410),
-       oE = XE(38414),
-       JE = XE(38422),
-       TE = XE(38427),
-       yE = XE(38439),
-       bE = XE(38446),
-       HE = XE(38448);
-     const hE = new Set(["note"]),
-       jE = {
-         gunHeadshot: .96,
- ... (4 more removed lines; see GitHub link above)
+ 
+     function nk(kk) {
+       let {
+         row: mk,
+         kM: Gk,
+         canInvite: Qk,
+         pending: ck,
+         invited: xk,
+         onInvite: Hk,
+         zIndex: dk
+       } = kk;
+       const {
+         t: jk
+       } = (0, hk.F)(), nk = "online" === mk.place ? Jk.d : Jk.f;
+       return (0, Zk.jsx)(Mk, {
+         player: mk.friend,
+ ... (555 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L42-L53` → after: `L20534-L20538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R20534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L20534-L20538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/264.js#L20534-L20538) · [Before (L42-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/264.js#L42-L53)

```diff
-       stop: () => zE,
-       fade: () => zE,
-       rate: () => zE,
-       stopsAtOnce: () => !1,
-       isAlive: () => !1,
-       getDurationMs: () => 0,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => zE,
-       setPannerAttr: () => zE,
-       setPosition: () => zE,
-       setMuffle: () => zE
+       gunHeadshot: .96,
+       bulletShellBounce: .18,
+       firstPersonReload: .24,
+       thirdPersonReload: .08,
+       gunShot: .4
```

#### 7. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L57-L58` → after: `L20542-L20543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R20542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L20542-L20543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/264.js#L20542-L20543) · [Before (L57-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/264.js#L57-L58)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new DE.d, this._volumeMultiplier.setMultiplierType("globalVolume", mE), this._howl = (0, UE.countDecodesAs)(new pE.Howl({
-           src: [...(0, uE.k)(EE).src],
+         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Hk.g, this._volumeMultiplier.setMultiplierType("globalVolume", mk), this._howl = (0, xk.countDecodesAs)(new hk.Howl({
+           src: [...(0, Qk.q)(kk).src],
```

#### 8. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L60-L62` → after: `L20545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R20545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L20545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/264.js#L20545) · [Before (L60-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/264.js#L60-L62)

```diff
-         }), "sound"), this._howl.once("loaderror", (() => {
-           this._loadFailed = !0
-         }))
+         }), "sound")
```

#### 9. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L65-L69` → after: `L20548-L20549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R20548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L20548-L20549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/264.js#L20548-L20549) · [Before (L65-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/264.js#L65-L69)

```diff
-         let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const mE = this._howl.play(lE.b);
-         EE && this._howl.loop(!0, mE);
-         let XE = 1;
-         (0, lE.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), mE);
+         const kk = this._howl.play(ck.c);
+         (0, ck.e)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), kk);
```

#### 10. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L93-L126` → after: `L20565-L20567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R20565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L20565-L20567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/264.js#L20565-L20567) · [Before (L93-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/264.js#L93-L126)

```diff
-             XE = eE.e.get("soundOnFromAd") ? EE : 0;
-             const OE = this.liveHowl();
-             return OE && (0, lE.f)(OE, Math.min(1, XE * this._volumeMultiplier.getTotalMultipliedVal()), mE), uE
-           },
-           setPannerAttr: EE => {
-             let {
-               coneInnerAngle: XE,
-               coneOuterAngle: OE = 360,
-               coneOuterGain: pE,
-               distanceModel: lE,
-               maxDistance: UE,
-               panningModel: DE,
-               refDistance: qE,
-               rolloffFactor: CE
-             } = EE;
-             return this._setPannerAttr({
- ... (18 more removed lines; see GitHub link above)
+             const Qk = dk.b.get("soundOnFromAd") ? Gk : 0,
+               hk = this.liveHowl();
+             return hk && (0, ck.e)(hk, Math.min(1, Qk * this._volumeMultiplier.getTotalMultipliedVal()), kk), mk
```

#### 11. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L138` → after: `L20579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R20579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L20579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/264.js#L20579) · [Before (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/264.js#L138)

```diff
-         (0, lE.h)(this._howl, (() => {
+         (0, ck.g)(this._howl, (() => {
```

#### 12. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L177-L179` → after: `L20589-L20590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R20589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L20589-L20590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/264.js#L20589-L20590) · [Before (L177-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/264.js#L177-L179)

```diff
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new AE.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, ME.n.subscribe("appManagerUpdated|soundVolume", (EE => {
-           const mE = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
-           for (const XE of mE) XE.setGlobalVolume(EE)
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Jk.l.subscribe("appManagerUpdated|soundVolume", (kk => {
+           for (const mk of Object.values(this.stereoSounds)) mk.setGlobalVolume(kk)
```

#### 13. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L183-L226` → after: `L20594-L20595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R20594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L20594-L20595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/264.js#L20594-L20595) · [Before (L183-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/264.js#L183-L226)

```diff
-         var XE;
-         let pE, lE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (XE = (0, qE.h)()) || void 0 === XE ? void 0 : XE.sG,
-           UE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : LE.d,
-           DE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : LE.f,
-           IE = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         var ME;
-         (0, qE.h)() ? pE = !!Array.isArray(lE) || CE(lE) !== (null === (ME = (0, qE.h)()) || void 0 === ME ? void 0 : ME.sG): pE = !1;
-         const eE = (0, uE.d)(EE),
-           PE = this.loadSound(pE ? this.spatialSounds : this.stereoSounds, EE);
-         if (!pE) {
-           const EE = PE.play(IE);
-           return EE.setRelativeVolume(mE), EE
-         }
-         const oE = (0, qE.h)(),
-           JE = Array.isArray(lE) ? lE : oE.iW.Fy(lE),
-           TE = oE.iW.Fy(oE.sG);
- ... (28 more removed lines; see GitHub link above)
+         const Gk = this.loadSound(this.stereoSounds, kk).play();
+         return Gk.setRelativeVolume(mk), Gk
```

#### 14. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L229-L230` → after: `L20598-L20599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R20598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L20598-L20599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/264.js#L20598-L20599) · [Before (L229-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/264.js#L229-L230)

```diff
-         const mE = (0, uE.g)(EE) ? [EE] : (0, uE.n)(EE);
-         if (0 === mE.length) throw new Error(`Invalid sound name ${EE} (no sound has it or starts with it)`);
+         const mk = (0, Qk.n)(kk) ? [kk] : (0, Qk.s)(kk);
+         if (0 === mk.length) throw new Error(`Invalid sound name ${kk} (no sound has it or starts with it)`);
```

#### 15. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L234` → after: `L20603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R20603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L20603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/264.js#L20603) · [Before (L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/264.js#L234)

```diff
-         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JE.e;
+         let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mk.f;
```

#### 16. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L238` → after: `L20607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R20607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L20607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/264.js#L20607) · [Before (L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/264.js#L238)

```diff
-         (0, oE.e)(XE, {
+         (0, jk.d)(Gk, {
```

#### 17. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L240` → after: `L20609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R20609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L20609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/264.js#L20609) · [Before (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/264.js#L240)

```diff
-           zu: () => uE !== this.idlePreloadGeneration,
+           Nm: () => Qk !== this.idlePreloadGeneration,
```

#### 18. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L255` → after: `L20624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R20624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L20624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/264.js#L20624) · [Before (L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/264.js#L255)

```diff
-         for (const lE of null !== (pE = (0, uE.i)(mE)) && void 0 !== pE ? pE : []) {
+         for (const xk of null !== (ck = (0, Qk.o)(mk)) && void 0 !== ck ? ck : []) {
```

#### 19. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L262-L263` → after: `L20631-L20632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R20631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L20631-L20632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/264.js#L20631-L20632) · [Before (L262-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/264.js#L262-L263)

```diff
-         (0, TE.d)(mE);
-         const XE = new QE(mE, eE.e.get("soundVolume"));
+         (0, nk.e)(mk);
+         const Gk = new Uk(mk, dk.b.get("soundVolume"));
```

#### 20. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L267` → after: `L20636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R20636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L20636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/264.js#L20636) · [Before (L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/264.js#L267)

```diff
-         (0, yE.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+         (0, ek.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 21. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L270-L271` → after: `L20639-L20835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R20639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L20639-L20835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/264.js#L20639-L20835) · [Before (L270-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/264.js#L270-L271)

```diff
-         for (const EE of [this.stereoSounds, this.spatialSounds])
-           for (const [mE, XE] of Object.entries(EE)) !PE.c.has((0, uE.d)(mE)) && XE.loaded() && (XE.unloadOnceIdle(), delete EE[mE])
+         for (const [kk, mk] of Object.entries(this.stereoSounds)) !Zk.b.has((0, Qk.h)(kk)) && mk.loaded() && (mk.unloadOnceIdle(), delete this.stereoSounds[kk])
+       }
+     }
+   },
+   41515: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => Rk,
+       f: () => Tk,
+       i: () => vk,
+       l: () => Sk
+     });
+     var Qk = Gk(41517),
+       hk = Gk(10744),
+       ck = Gk(10837),
+       xk = Gk(41519),
+       Hk = Gk(41525),
+ ... (181 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/265.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/265.js` (84 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89)

#### 1. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L2)

```diff
- export const ids = [264, 265];
+ export const ids = [265];
```

#### 2. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L4-L6)

```diff
-   41609: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       GiftOpening: () => lm
+   42146: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => vk
```

#### 3. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L8-L9) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L8-L9)

```diff
-     var uE = XE(86),
-       OE = XE(1392),
+     var Qk = Gk(68),
+       hk = Gk(1291),
```

#### 4. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L11-L27` → after: `L11-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L11-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L11-L41) · [Before (L11-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L11-L27)

```diff
-       lE = XE(1530),
-       UE = XE(25),
-       DE = XE(2018),
-       qE = XE(4493),
-       CE = XE(7006),
-       IE = XE(1991),
-       cE = XE(1897),
-       LE = XE(4216),
-       ME = XE(4487),
-       eE = XE(4206),
-       AE = XE(1441),
-       PE = XE(6131),
-       oE = XE(1412);
-     const JE = {
-       festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
-       sweater: "\u2744"
- ... (1 more removed lines; see GitHub link above)
+       xk = Gk(5656),
+       Hk = Gk(27),
+       Jk = Gk(3149),
+       dk = Gk(5442),
+       Zk = Gk(2620),
+       jk = Gk(19),
+       Mk = Gk(2548),
+       nk = Gk(42152),
+       ek = Gk(4002),
+       Xk = Gk(5566),
+       Uk = Gk(4950),
+       gk = Gk(4937),
+       lk = Gk(4931),
+       pk = Gk(6561),
+       qk = Gk(42159),
+       Ck = Gk(3117),
+ ... (15 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L31-L36` → after: `L45-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L45-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L45-L47) · [Before (L31-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L31-L36)

```diff
-         wrap: mE,
-         className: XE,
-         rootRef: uE,
-         bodyRef: OE,
-         lidRef: lE,
-         seamRef: UE
+         messages: mk,
+         reportedPlayers: Gk,
+         linesLimited: hk = !1
```

#### 6. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L38` → after: `L49-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L49-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L49-L133) · [Before (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L38)

```diff
-       const DE = JE[mE];
+       const ck = function(kk, mk) {
+         const [Gk, hk] = (0, Qk.useState)(null), [ck, xk] = (0, Qk.useState)(0);
+         (0, Qk.useEffect)((() => {
+           if (mk) return (0, Pk.i)((() => {
+             hk(performance.now())
+           }))
+         }), [mk]);
+         const Hk = performance.now(),
+           Jk = null !== Gk && Hk - Gk < ik,
+           dk = Math.min(Jk ? 6 : 3, kk.length);
+         let Zk = 0;
+         for (; Zk < dk && Hk - kk[Zk].receivedAt < Lk;) Zk++;
+         const jk = Zk > 0 ? kk[Zk - 1].receivedAt + Lk : 1 / 0,
+           Mk = Math.min(jk, Jk ? Gk + ik : 1 / 0);
+         return (0, Qk.useEffect)((() => {
+           if (!mk || Mk === 1 / 0) return;
+ ... (69 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L42-L86` → after: `L136-L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L136-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L136-L260) · [Before (L42-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L42-L86)

```diff
-         children: [(0, oE.jsx)("div", {
-           className: "GiftBoxPlinth"
-         }), (0, oE.jsxs)("div", {
-           className: "GiftBoxBody",
-           ref: OE,
-           children: [(0, oE.jsxs)("div", {
-             className: "GiftBoxCube",
-             children: [(0, oE.jsxs)("div", {
-               className: "GiftBoxFace GiftBoxFront",
-               children: [DE && (0, oE.jsx)("span", {
-                 className: "GiftBoxPrint",
-                 children: DE
-               }), "blocks" === mE && (0, oE.jsxs)("svg", {
-                 className: "GiftBoxCracks",
-                 viewBox: "0 0 100 80",
-                 "aria-hidden": !0,
- ... (29 more removed lines; see GitHub link above)
+         className: ck()("MessageWrapper", {
+           ChatMsgSelectWrapper: uk,
+           Still: ik || vk.current,
+           HiddenLine: Pk
+         }),
+         "data-replay-hidden": Gk.hiddenFromReplay ? "" : void 0,
+         onContextMenu: Ok ? kk => {
+           (0, Uk.f)(Lk, kk, {
+             ...(0, Xk.m)(uk, Dk),
+             showLocation: !1,
+             status: null,
+             extraActions: Nk,
+             moderationActions: (0, qk.b)(Dk),
+             friendRequestSource: "chat"
+           }, jk.b.get("isTouchScreen"))
+         } : void 0,
+ ... (109 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L88-L92` → after: `L262-L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L262-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L262-L263) · [Before (L88-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L88-L92)

```diff
-           }), (0, oE.jsx)("div", {
-             className: "GiftBoxSeam",
-             ref: UE
-           })]
-         })]
+           }, kk.playerId)
+         }))
```

#### 9. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L95-L97` → after: `L266-L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L266-L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L266-L269) · [Before (L95-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L95-L97)

```diff
-     var yE = XE(6796),
-       bE = XE(5057),
-       HE = XE(4016);
+     var Ok = Gk(1098),
+       Kk = Gk(42524),
+       bk = Gk(42152),
+       tk = Gk(42541);
```

#### 10. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L99-L109` → after: `L271-L275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L271-L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L271-L275) · [Before (L99-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L99-L109)

```diff
-     function hE(EE, mE) {
-       const [XE] = mE.cosmeticPacks;
-       return void 0 !== XE ? (0, HE.e)(XE) : mE.superDays > 0 ? EE("paymentHistory:superRankDays", {
-         count: mE.superDays
-       }) : mE.hyperDays > 0 ? EE("paymentHistory:hyperRankDays", {
-         count: mE.hyperDays
-       }) : void 0 !== mE.seasonPassLevel ? EE("paymentHistory:seasonPassLevel", {
-         level: mE.seasonPassLevel
-       }) : EE("paymentHistory:premiumCurrency", {
-         count: mE.premiumCurrency
-       })
+     function Bk(kk) {
+       const mk = kk.split("/"),
+         Gk = [];
+       for (let Qk = 1; Qk < mk.length; Qk++) Gk.push(mk.slice(0, Qk).join("/"));
+       return Gk
```

#### 11. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L113` → after: `L279-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L279-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L279-L301) · [Before (L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L113)

```diff
-       var mE, XE;
+       return kk.slice(kk.lastIndexOf("/") + 1)
+     }
+     var Wk = Gk(42533);
+     const Vk = (0, Qk.memo)((function(kk) {
+       var mk;
+       let {
+         files: Gk,
+         activePath: hk,
+         canEdit: ck,
+         directoryLinked: xk,
+         pluginNames: Hk,
+         activePluginName: Jk,
+         activePluginFile: dk,
+         onSelect: Zk,
+         onSelectPlugin: jk,
+         onCreate: Mk,
+ ... (7 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L116-L119` → after: `L304-L547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L304-L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L304-L547) · [Before (L116-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L116-L119)

```diff
-       } = (0, lE.F)(), OE = (0, bE.h)(null !== (mE = EE.message) && void 0 !== mE ? mE : "");
-       return null === OE ? null : uE(OE.key, {
-         name: EE.recipientName,
-         tier: null !== (XE = EE.tierLabel) && void 0 !== XE ? XE : ""
+       } = (0, Rk.F)(), Ck = null !== (mk = (0, Ik.c)(Gk)) && void 0 !== mk ? mk : Lk.h, Pk = Object.keys(Gk), [Tk, Sk] = (0, Qk.useState)((() => new Set)), Dk = function(kk, mk, Gk) {
+         const Qk = {
+           folders: new Map,
+           files: []
+         };
+         for (const xk of kk) {
+           if (xk === mk) continue;
+           let kk = Qk;
+           for (const mk of Bk(xk)) {
+             let Gk = kk.folders.get(mk);
+             Gk || (Gk = {
+               folders: new Map,
+               files: []
+             }, kk.folders.set(mk, Gk)), kk = Gk
+           }
+           kk.files.push(xk)
+ ... (228 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L125-L126` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L565) · [Before (L125-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L125-L126)

```diff
-         gift: mE,
-         shown: XE
+         depth: mk
```

#### 14. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L128-L130` → after: `L567-L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L567-L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L567-L605) · [Before (L128-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L128-L130)

```diff
-       const {
-         t: uE
-       } = (0, lE.F)(), OE = jE(mE);
+       return (0, Ek.jsx)(Ek.Fragment, {
+         children: Array.from({
+           length: mk
+         }, ((kk, mk) => (0, Ek.jsx)("span", {
+           className: "FileTreeIndentGuide",
+           style: {
+             "--guide-level": mk
+           }
+         }, mk)))
+       })
+     }
+ 
+     function yk(kk) {
+       let {
+         path: mk,
+         name: Gk,
+ ... (23 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L132-L143` → after: `L607-L625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L607-L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L607-L625) · [Before (L132-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L132-L143)

```diff
-         className: pE()("GiftOpeningCard", {
-           GiftOpeningCardShown: XE
-         }),
-         children: [(0, oE.jsx)("div", {
-           className: "GiftOpeningItem SmallTextBold",
-           children: hE(uE, mE.items)
-         }), null !== OE && (0, oE.jsx)("div", {
-           className: "GiftOpeningCardMessage SmallTextLight",
-           children: OE
-         }), (0, oE.jsx)("div", {
-           className: "GiftOpeningFrom SmallTextLight",
-           children: mE.senderName
+         className: Ck()("FileTreeItem FileTreeFolder", jk.className),
+         style: jk.style,
+         children: [(0, Ek.jsx)(Ak, {
+           depth: Qk
+         }), (0, Ek.jsxs)("button", {
+           type: "button",
+           className: "FileTreeItemName",
+           "aria-expanded": !hk,
+           onClick: ck,
+           children: [(0, Ek.jsx)(uk.c, {
+             className: "FileTreeFolderCaret",
+             name: hk ? "caret-right" : "caret-down"
+           }), (0, Ek.jsx)(uk.c, {
+             className: "FileTreeFolderIcon",
+             name: hk ? "folder" : "folder-open"
+           }), Gk]
+ ... (3 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L150` → after: `L632-L633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L632-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L632-L633) · [Before (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L150)

```diff
-         gift: mE
+         path: mk,
+         actions: Gk
```

#### 17. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L152-L155` → after: `L635-L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L635-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L635-L649) · [Before (L152-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L152-L155)

```diff
-       const XE = jE(mE);
-       return null === XE ? null : (0, oE.jsx)("div", {
-         className: "GiftOpeningIntroMessage SmallTextLight",
-         children: `"${XE}"`
+       const hk = (0, Qk.useRef)(null);
+       return 0 === Gk.length ? null : (0, Ek.jsxs)("div", {
+         ref: hk,
+         className: "FileTreeItemActions",
+         children: [(0, Ek.jsx)("button", {
+           type: "button",
+           className: "FileTreeActionMenuButton",
+           "aria-label": `Actions for ${mk}`,
+           children: (0, Ek.jsx)(uk.c, {
+             name: "ellipsis"
+           })
+         }), (0, Ek.jsx)(bk.e, {
+           triggerElementRef: hk,
+           options: Gk
+         })]
```

#### 18. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L161-L165` → after: `L655-L664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L655-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L655-L664) · [Before (L161-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L161-L165)

```diff
-         gift: mE,
-         preview: XE,
-         analyticsValue: uE,
-         onReplay: OE,
-         onClose: pE
+         path: mk,
+         label: Gk = mk,
+         depth: Qk = 0,
+         isActive: hk,
+         canRename: ck,
+         onSelect: xk,
+         onRename: Hk,
+         onDelete: Jk,
+         canDelete: dk,
+         nested: Zk
```

#### 19. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L167-L171` → after: `L666-L680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L666-L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L666-L680) · [Before (L167-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L167-L171)

```diff
-       const {
-         t: qE
-       } = (0, lE.F)(), {
-         gameState: CE
-       } = (0, UE.m)(["gameState"]), LE = !XE && mE.items.cosmeticPacks.length > 0 && !(0, UE.h)(CE);
+       const jk = [];
+       ck && Hk && jk.push({
+         icon: "pen",
+         text: "codeEditor:rename",
+         onPointerDown: () => {
+           Hk(mk)
+         }
+       }), dk && Jk && jk.push({
+         icon: "xmark",
+         text: "general:delete",
+         onPointerDown: () => {
+           Jk(mk)
+         }
+       });
+       const Mk = zk(Qk);
```

#### 20. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L173-L184` → after: `L682-L692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L682-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L682-L692) · [Before (L173-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L173-L184)

```diff
-         className: "GiftOpeningButtons",
-         children: [XE && (0, oE.jsxs)(IE.f, {
-           className: "GiftOpeningButton",
-           touchPressOn: "pointerup",
-           onClick: OE,
-           children: [(0, oE.jsx)(cE.d, {
-             name: "rotate-right"
-           }), " ", qE("giftOpening:replay")]
-         }), LE && (0, oE.jsx)(IE.f, {
-           className: "GiftOpeningButton",
-           padDefaultFocus: !0,
-           touchPressOn: "pointerup",
+         className: Ck()("FileTreeItem", Mk.className, {
+           Active: hk,
+           Nested: Zk
+         }),
+         style: Mk.style,
+         children: [(0, Ek.jsx)(Ak, {
+           depth: Qk
+         }), (0, Ek.jsx)("button", {
+           type: "button",
+           className: "FileTreeItemName",
+           title: Gk === mk ? void 0 : mk,
```

#### 21. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L186-L189` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L694) · [Before (L186-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L186-L189)

```diff
-             (0, DE.reportAnalyticsClick)({
-               id: "gift.open_customise",
-               value: uE
-             }), (0, HE.i)(), pE()
+             xk(mk)
```

#### 22. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L191-L197` → after: `L696-L699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L696-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L696-L699) · [Before (L191-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L191-L197)

```diff
-           children: qE("general:customize")
-         }), (0, oE.jsx)(IE.f, {
-           className: "GiftOpeningButton",
-           padDefaultFocus: !LE,
-           touchPressOn: "pointerup",
-           onClick: pE,
-           children: qE(XE ? "giftOpening:back" : "giftOpening:done")
+           children: Gk
+         }), (0, Ek.jsx)(Fk, {
+           path: mk,
+           actions: jk
```

#### 23. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L201-L217` → after: `L703-L713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L703-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L703-L713) · [Before (L201-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L201-L217)

```diff
-     var iE = XE(38393);
-     const sE = {
-         1: "harp_pling",
-         2: "exp_levelup",
-         3: "trumpetFlare"
-       },
-       RE = {
-         wobble: "chestClose",
-         pop: "chestOpen",
-         sparkle: "exp_collect"
-       },
-       BE = {
-         wobble: .55,
-         pop: .8,
-         sparkle: .4,
-         sting: .7
- ... (1 more removed lines; see GitHub link above)
+     async function rk(kk) {
+       const mk = (0, Ik.c)(kk);
+       if (!mk || "" === kk[mk].trim()) return [];
+       const {
+         collectImportedWorldCodePluginNames: Qk
+       } = await Promise.all([Gk.e(362), Gk.e(363)]).then((() => Gk(54954)));
+       return (0, Kk.e)(Qk(kk))
+     }
+     var sk = Gk(42550),
+       km = Gk(745),
+       mm = Gk(1533);
```

#### 24. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L220` → after: `L716-L721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L716-L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L716-L721) · [Before (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L220)

```diff
-       return "sting" === EE ? sE[mE] : RE[EE]
+       const Gk = Object.keys(kk),
+         Qk = Object.keys(mk);
+       if (Gk.length !== Qk.length) return !1;
+       for (const hk of Gk)
+         if (!(hk in mk) || kk[hk] !== mk[hk]) return !1;
+       return !0
```

#### 25. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L224-L228` → after: `L725-L733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L725-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L725-L733) · [Before (L224-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L224-L228)

```diff
-       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       try {
-         iE.soundManager.play(fE(EE, mE), BE[EE]).rate(Math.pow(2, 2 * XE / 12))
-       } catch (uE) {
-         console.warn("[gift-opening] a sound failed to play", uE)
+       const Gk = [],
+         Qk = [],
+         hk = [];
+       for (const ck of Object.keys(mk)) ck in kk ? kk[ck] !== mk[ck] && hk.push(ck) : Gk.push(ck);
+       for (const ck of Object.keys(kk)) ck in mk || Qk.push(ck);
+       return Gk.sort(), Qk.sort(), hk.sort(), {
+         creates: Gk,
+         deletes: Qk,
+         updates: hk
```

#### 26. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L231` → after: `L736-L802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L736-L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L736-L802) · [Before (L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L231)

```diff
-     const gE = "cubic-bezier(0.22, 1, 0.36, 1)";
+ 
+     function hm(kk, mk) {
+       var Gk;
+       const Qk = {
+           ...kk
+         },
+         hk = (0, Ik.c)(mk),
+         ck = (0, Ik.c)(Qk);
+       if (Lk.h in Qk && Lk.i in Qk) {
+         const kk = null !== hk && void 0 !== hk ? hk : Lk.i,
+           Gk = kk === Lk.h ? Lk.i : Lk.h;
+         var xk;
+         if (!(kk in Qk)) Qk[kk] = null !== (xk = mk[kk]) && void 0 !== xk ? xk : "";
+         return delete Qk[Gk], Qk
+       }
+       var Hk;
+ ... (51 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L233-L234` → after: `L804-L841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L804-L841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L804-L841) · [Before (L233-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L233-L234)

```diff
-       constructor(EE, mE) {
-         this.parts = EE, this.options = mE, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
+       constructor(kk) {
+         this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, t … [truncated]
+       }
+       async writeLobbyFiles(kk) {
+         const mk = {
+             ...this.bridge.getLobbyFiles()
+           },
+           Gk = {
+             ...mk
+           };
+         for (const {
+             path: ck,
+             text: xk
+           }
+           of kk) Gk[ck] = xk;
+         if (!kk.every((kk => {
+ ... (22 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L236-L237` → after: `L843-L844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L843-L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L843-L844) · [Before (L236-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L236-L237)

```diff
-       setPhase(EE) {
-         this.phase = EE, this.options.onPhase(EE)
+       isLinked() {
+         return this.linked
```

#### 29. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L239-L240` → after: `L846-L849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L846-L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L846-L849) · [Before (L239-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L239-L240)

```diff
-       at(EE, mE) {
-         this.timers.push(setTimeout(mE, EE))
+       async linkFolder() {
+         if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
+         const kk = await (0, sk.u)(this.bridge.getStorageKey());
+         return !!kk && (this.handle = kk, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(kk), !0)
```

#### 30. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L242-L246` → after: `L851-L853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L851-L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L851-L853) · [Before (L242-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L242-L246)

```diff
-       animate(EE, mE, XE) {
-         this.animations.push(EE.animate(mE, {
-           fill: "forwards",
-           ...XE
-         }))
+       async unlinkFolder() {
+         const kk = this.bridge.getStorageKey();
+         this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, sk.b)(kk), this.bridge.onUnlinked()
```

#### 31. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L248-L249` → after: `L855-L858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L855-L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L855-L858) · [Before (L248-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L248-L249)

```diff
-       markOpened() {
-         this.opened || (this.opened = !0, this.options.onOpened())
+       async tryRestoreHandle() {
+         const kk = this.bridge.getStorageKey(),
+           mk = await (0, sk.q)(kk);
+         return !!mk && (!!await (0, sk.e)(mk, "readwrite") && (this.handle = mk, this.linked = !0, await (0, sk.D)(kk, mk), await this.scaffoldLocalTypes(mk), !0))
```

#### 32. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L251-L278` → after: `L860-L883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L860-L883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L860-L883) · [Before (L251-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L251-L278)

```diff
-       arrive() {
-         const {
-           timeline: EE,
-           reducedMotion: mE
-         } = this.options, XE = mE ? [{
-           opacity: 0
-         }, {
-           opacity: 1
-         }] : [{
-           transform: "translateY(-140%) scale(0.9)",
-           opacity: 0,
-           easing: "cubic-bezier(0.55, 0, 1, 0.45)"
-         }, {
-           transform: "translateY(0) scale(1.14, 0.86)",
-           opacity: 1,
-           offset: .68
- ... (12 more removed lines; see GitHub link above)
+       scaffoldLocalTypes(kk) {
+         let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bridge.getLobbyFiles();
+         return this.scaffoldingLocalTypes = this.scaffoldingLocalTypes.then((async () => {
+           try {
+             const Qk = (await rk(mk)).map((kk => Kk.f[kk])),
+               hk = Qk.map((kk => {
+                 var mk;
+                 return `${kk.name}:${Object.keys(null!==(mk=null===kk||void 0===kk?void 0:kk.files)&&void 0!==mk?mk:{}).sort().join(",")}`
+               })).join("\0");
+             if (this.scaffoldedPluginNamesKey === hk) return;
+             const {
+               ensureLocalBloxdTypes: ck
+             } = await Promise.all([Gk.e(117), Gk.e(360), Gk.e(367)]).then((() => Gk(54960)));
+             await ck(kk, Qk), this.scaffoldedPluginNamesKey = hk
+           } catch (Qk) {
+             console.error("[WorldCodeDirectorySync] Failed to scaffold local @bloxd types", Qk)
+ ... (8 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L280-L288` → after: `L885-L912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L885-L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L885-L912) · [Before (L280-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L280-L288)

```diff
-       tap() {
-         switch (this.phase) {
-           case "wait":
-             return void(this.options.reducedMotion ? this.openQuietly() : this.charge());
-           case "charge":
-             return this.clearTimers(), this.cancelAnimations(), void this.burst(this.options.timeline.burstAt);
-           case "reveal":
-           case "card":
-             return void this.skip()
+       async onLobbyFilesChanged(kk) {
+         this.handle && await this.scaffoldLocalTypes(this.handle, kk), this.running && this.handle && !this.applying && await this.applyRemoteTreeToDisk(kk)
+       }
+       async onDocTextChanged(kk, mk) {
+         if (!this.handle) return;
+         const Gk = [this.scaffoldLocalTypes(this.handle, {
+           ...this.bridge.getLobbyFiles(),
+           [kk]: mk
+         })];
+         this.running && (this.pendingDocText.set(kk, mk), Gk.push(this.flushDocTextToDisk())), await Promise.all(Gk)
+       }
+       async flushDocTextToDisk() {
+         if (this.flushingDocText || this.applying || !this.handle || 0 === this.pendingDocText.size) return;
+         const kk = this.handle;
+         this.flushingDocText = !0, this.applying = !0;
+         try {
+ ... (12 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L291-L308` → after: `L915-L916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L915-L916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L915-L916) · [Before (L291-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L291-L308)

```diff
-       openQuietly() {
-         this.setPhase("reveal"), this.markOpened(), this.animate(this.parts.body, [{
-           opacity: 1
-         }, {
-           opacity: 0
-         }], {
-           duration: 300
-         }), this.animate(this.parts.character, [{
-           opacity: 0,
-           transform: "scale(0.95)"
-         }, {
-           opacity: 1,
-           transform: "none"
-         }], {
-           duration: 300
-         }), KE("sting", this.options.tier), this.at(300, (() => {
- ... (2 more removed lines; see GitHub link above)
+       settleAfterApplying() {
+         this.flushDocTextToDisk(), this.recheckDiskFiles()
```

#### 35. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L310-L336` → after: `L918-L1036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L918-L1036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L918-L1036) · [Before (L310-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L310-L336)

```diff
-       charge() {
-         const {
-           timeline: EE,
-           tier: mE,
-           fx: XE
-         } = this.options;
-         this.setPhase("charge");
-         const uE = EE.wobbles,
-           OE = EE.burstAt,
-           pE = (EE.chargeMs - 80) / uE.length,
-           lE = [{
-             transform: "none",
-             offset: 0
-           }, {
-             transform: "scale(1.06, 0.92)",
-             offset: 80 / OE
- ... (11 more removed lines; see GitHub link above)
+       async recheckDiskFiles() {
+         if (this.running && this.handle && !this.applying && !this.recheckingDisk) {
+           this.recheckingDisk = !0;
+           try {
+             await this.onDiskFilesChanged(await (0, sk.w)(this.handle))
+           } catch (kk) {
+             console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", kk)
+           } finally {
+             this.recheckingDisk = !1
+           }
+         }
+       }
+       async runInitialReconcileAndSync() {
+         if (this.handle && !this.reconcileInFlight) {
+           this.reconcileInFlight = !0;
+           try {
+ ... (103 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L385-L390` → after: `L1040-L1051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1040-L1051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L1040-L1051) · [Before (L385-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L385-L390)

```diff
-       boxCentre() {
-         const EE = this.parts.box.getBoundingClientRect();
-         return {
-           x: EE.left + EE.width / 2,
-           y: EE.top + .45 * EE.height,
-           floorY: EE.bottom
+       beginWatch() {
+         this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, sk.F)(this.handle, (kk => {
+           this.onDiskFilesChanged(kk)
+         })), this.lobbyPollTimer = setInterval((() => {
+           this.pollRemoteLobbyFiles()
+         }), 2e3))
+       }
+       async pollRemoteLobbyFiles() {
+         if (this.running && !this.applying) try {
+           await this.bridge.pullLobbyFiles()
+         } catch (kk) {
+           console.error("[WorldCodeDirectorySync] Lobby poll failed", kk)
```

#### 37. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L393-L489` → after: `L1054-L1085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1054-L1085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L1054-L1085) · [Before (L393-L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L393-L489)

```diff
-       burst(EE) {
-         const {
-           timeline: mE,
-           tier: XE,
-           fx: uE
-         } = this.options;
-         if (this.popped) return;
-         this.popped = !0, this.markOpened();
-         const OE = mE => Math.max(0, mE - EE),
-           pE = {
-             duration: 620,
-             easing: gE
-           };
-         this.animate(this.parts.lid, [{
-           transform: "translateY(-0.36em)"
-         }, {
- ... (81 more removed lines; see GitHub link above)
+       async onDiskFilesChanged(kk) {
+         if (!this.running || !this.handle || this.applying) return;
+         if (!this.bridge.canEditCode()) return;
+         const mk = this.bridge.getLobbyFiles();
+         let Gk = hm(kk, this.lastSynced);
+         for (const ck in mk)
+           if ((0, tk.e)(ck) && Gk[ck] === sk.k) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
+         const Qk = Object.keys(Gk).filter((kk => (0, tk.e)(kk) && !(kk in mk)));
+         Qk.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
+         for (const ck of Object.keys(mk).filter(tk.e))(ck in Gk || Qk.length > 0 || !(ck in this.lastSynced)) && (Gk[ck] = tk.n);
+         if (!Gm(Gk, kk)) {
+           this.applying = !0;
+           try {
+             await this.persistEntryRepair(kk, Gk), Gk = hm(await (0, sk.w)(this.handle), this.lastSynced)
+           } finally {
+             this.applying = !1
+ ... (16 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L505-L539` → after: `L1088-L1130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1088-L1130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L1088-L1130) · [Before (L505-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L505-L539)

```diff
-       reveal() {
-         const {
-           timeline: EE,
-           tier: mE,
-           fx: XE
-         } = this.options;
-         this.setPhase("reveal"), this.animate(this.parts.character, [{
-           opacity: 0,
-           transform: "translateY(30%) scale(0.5)"
-         }, {
-           opacity: 1,
-           transform: "translateY(-4%) scale(1.08)",
-           offset: .6
-         }, {
-           opacity: 1,
-           transform: "none"
- ... (19 more removed lines; see GitHub link above)
+       async persistEntryRepair(kk, mk) {
+         if (this.handle) {
+           for (const Gk of Object.keys(kk)) Gk in mk || await (0, sk.z)(this.handle, Gk);
+           for (const [Gk, Qk] of Object.entries(mk)) kk[Gk] !== Qk && await (0, sk.M)(this.handle, Gk, Qk)
+         }
+       }
+       async applyRemoteTreeToDisk(kk) {
+         if (!this.handle) return;
+         const mk = this.lastLobbySeen;
+         if (null === mk) return void(this.lastLobbySeen = {
+           ...kk
+         });
+         const Gk = Object.keys(kk).filter((Gk => mk[Gk] !== kk[Gk])),
+           Qk = Object.keys(mk).filter((mk => !(mk in kk)));
+         if (0 !== Gk.length || 0 !== Qk.length) {
+           this.applying = !0;
+ ... (27 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L541-L543` → after: `L1132-L1141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1132-L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L1132-L1141) · [Before (L541-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L541-L543)

```diff
-       cancelAnimations() {
-         for (const EE of this.animations) EE.cancel();
-         this.animations = []
+       async renameLobbyEntryIfSwitched(kk, mk) {
+         const Gk = function(kk, mk) {
+           const Gk = (0, Ik.c)(kk),
+             Qk = (0, Ik.c)(mk);
+           return Gk && Qk && Gk !== Qk ? {
+             from: Gk,
+             to: Qk
+           } : null
+         }(kk, mk);
+         return !!Gk && (this.bridge.renameFile(Gk.from, Gk.to), await this.bridge.waitForLobbyPath(Gk.to, !0), !0)
```

#### 40. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L545-L547` → after: `L1143-L1167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1143-L1167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L1143-L1167) · [Before (L545-L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L545-L547)

```diff
-       clearTimers() {
-         for (const EE of this.timers) clearTimeout(EE);
-         this.timers = []
+       async applyLocalTreeToLobby(kk) {
+         var mk;
+         const Gk = this.bridge.getActivePath();
+         await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), kk);
+         const Qk = this.bridge.getLobbyFiles(),
+           hk = Qm(Qk, kk),
+           ck = cm(hk.deletes, Qk);
+         for (const dk of hk.creates)(0, tk.e)(dk) || (this.bridge.createFile(dk, {
+           focus: !1
+         }), await this.bridge.waitForLobbyPath(dk, !0));
+         for (const dk of ck)(0, tk.e)(dk) || (this.bridge.deleteFile(dk), await this.bridge.waitForLobbyPath(dk, !1));
+         if (!(0, Ik.c)(this.bridge.getLobbyFiles()) && !(0, Ik.c)(kk)) {
+           if (this.bridge.createFile(Lk.h, {
+               focus: !1
+             }), await this.bridge.waitForLobbyPath(Lk.h, !0), !this.handle) return;
+           await (0, sk.M)(this.handle, Lk.h, ""), kk = {
+ ... (9 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L549-L550` → after: `L1169-L1179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1169-L1179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L1169-L1179) · [Before (L549-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L549-L550)

```diff
-       dispose() {
-         this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
+       async pushDiskDeltaToLobby(kk, mk) {
+         const Gk = this.bridge.getActivePath(),
+           Qk = await this.renameLobbyEntryIfSwitched(mk, kk) ? this.bridge.getLobbyFiles() : mk,
+           hk = Qm(this.lastSynced, kk),
+           ck = cm(hk.deletes, Qk).filter((kk => kk in Qk));
+         for (const xk of hk.creates)(0, tk.e)(xk) || (xk in this.bridge.getLobbyFiles() || (this.bridge.createFile(xk, {
+           focus: !1
+         }), await this.bridge.waitForLobbyPath(xk, !0)), await xm(this.bridge, xk, kk[xk]));
+         for (const xk of ck)(0, tk.e)(xk) ? await this.bridge.deleteSchematic(xk) : (this.bridge.deleteFile(xk), await this.bridge.waitForLobbyPath(xk, !1));
+         for (const xk of hk.updates)(0, tk.e)(xk) || await xm(this.bridge, xk, kk[xk]);
+         Gk in this.bridge.getLobbyFiles() && this.bridge.getActivePath() !== Gk && await this.bridge.ensureJoined(Gk)
```

#### 42. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L553-L570` → after: `L1182-L1583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1182-L1583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L1182-L1583) · [Before (L553-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L553-L570)

```diff
-     var xE = XE(5062);
-     const NE = {
-       2: 500,
-       3: 1200
-     };
-     const FE = {
-       1: {
-         arriveMs: 450,
-         wobbles: [5, 9],
-         chargeMs: 500,
-         hitStopMs: 80,
-         revealAt: 700,
-         cardAt: 1050,
-         buttonsAt: 2400,
-         burstParticles: 50,
-         flashAlpha: .25,
- ... (2 more removed lines; see GitHub link above)
+     var Jm = Gk(1439);
+ 
+     function dm() {
+       const {
+         websocketUrl: kk,
+         gameNameWithVariation: mk,
+         lobbyName: Gk
+       } = Hk.gameBridge.latest("connectedGame");
+       return {
+         gsUrl: Jm.clientSideServerUrls.getHttpUrlFromWebSocketUrl(kk),
+         gameNameWithVariation: mk,
+         lobbyName: Gk
+       }
+     }
+     async function Zm(kk) {
+       const {
+ ... (386 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L572-L583` → after: `L1585-L1590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1585-L1590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L1585-L1590) · [Before (L572-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L572-L583)

```diff
-       2: {
-         arriveMs: 450,
-         wobbles: [4, 7, 11],
-         chargeMs: 720,
-         hitStopMs: 100,
-         revealAt: 950,
-         cardAt: 1300,
-         buttonsAt: 3e3,
-         burstParticles: 90,
-         flashAlpha: .35,
-         kickPx: 0,
-         rain: !1
+       wm = {
+         chat: "comment-dots",
+         console: "terminal",
+         worldView: "globe",
+         docs: "file-lines",
+         ai: "sparkle"
```

#### 44. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L585-L598` → after: `L1592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L1592) · [Before (L585-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L585-L598)

```diff
-       3: {
-         arriveMs: 450,
-         wobbles: [4, 8, 13],
-         chargeMs: 780,
-         hitStopMs: 140,
-         revealAt: 1050,
-         cardAt: 1450,
-         buttonsAt: 3400,
-         burstParticles: 140,
-         flashAlpha: .4,
-         kickPx: 4,
-         rain: !0
-       }
-     };
+       Em = ["left", "right", "top", "bottom"];
```

#### 45. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L603-L604` → after: `L1596-L1597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1596-L1597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L1596-L1597) · [Before (L603-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L603-L604)

```diff
-         ...mE,
-         burstAt: mE.chargeMs + mE.hitStopMs
+         ids: [kk],
+         active: kk
```

#### 46. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L608-L610` → after: `L1601-L1604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1601-L1604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L1601-L1604) · [Before (L608-L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L608-L610)

```diff
-       1: "#5ab8ff",
-       2: "#b673ff",
-       3: "#ffc83d"
+       left: [Ym("chat")],
+       right: [Ym("worldView"), Ym("docs"), Ym("ai")],
+       top: [],
+       bottom: [Ym("console")]
```

#### 47. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L613-L620` → after: `L1607-L1608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1607-L1608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L1607-L1608) · [Before (L613-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L613-L620)

```diff
-     function vE(EE, mE, XE) {
-       const uE = document.createElement("canvas"),
-         OE = Math.ceil(EE * mE);
-       uE.width = OE, uE.height = OE;
-       const pE = uE.getContext("2d");
-       return pE && XE(pE, OE), {
-         image: uE
-       }
+     function Km(kk) {
+       return "left" === kk || "right" === kk
```

#### 48. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L624-L626` → after: `L1612-L1630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1612-L1630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L1612-L1630) · [Before (L624-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L624-L626)

```diff
-       return vE(16, mE, ((mE, XE) => {
-         mE.fillStyle = EE, mE.fillRect(.3 * XE, 0, .4 * XE, XE)
-       }))
+       return Em.find((Gk => kk[Gk].some((kk => kk.ids.includes(mk)))))
+     }
+ 
+     function tm(kk, mk) {
+       return kk[bm(kk, mk)].find((kk => kk.ids.includes(mk)))
+     }
+ 
+     function Bm(kk, mk) {
+       return Object.fromEntries(Em.map((Gk => [Gk, kk[Gk].map(mk).filter((kk => kk.ids.length > 0))])))
+     }
+ 
+     function Nm(kk, mk) {
+       const Gk = kk.ids.indexOf(mk);
+       if (-1 === Gk) return kk;
+       const Qk = kk.ids.filter((kk => kk !== mk));
+       return {
+ ... (3 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L630-L632` → after: `L1634-L1642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1634-L1642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L1634-L1642) · [Before (L630-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L630-L632)

```diff
-       return vE(14, XE, ((XE, uE) => {
-         XE.fillStyle = mE, XE.fillRect(0, 0, uE, uE), XE.fillStyle = EE, XE.fillRect(0, 0, uE, .35 * uE)
-       }))
+       if ("join" in Gk) return Gk.join === mk ? kk : Bm(kk, (kk => {
+         const Qk = Nm(kk, mk);
+         return Qk.ids.includes(Gk.join) ? {
+           ids: [...Qk.ids, mk],
+           active: mk
+         } : Qk
+       }));
+       const Qk = Bm(kk, (kk => Nm(kk, mk)));
+       return Qk[Gk.dock].push(Ym(mk)), Qk
```

#### 50. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L636-L642` → after: `L1646-L1657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1646-L1657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L1646-L1657) · [Before (L636-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L636-L642)

```diff
-       return vE(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, mE, ((mE, XE) => {
-         const uE = XE / 2;
-         mE.fillStyle = EE, mE.beginPath();
-         for (let EE = 0; EE < 10; EE++) {
-           const XE = EE % 2 === 0 ? uE : .45 * uE,
-             OE = -Math.PI / 2 + EE * Math.PI / 5;
-           mE.lineTo(uE + Math.cos(OE) * XE, uE + Math.sin(OE) * XE)
+       return tm(kk, mk).active === mk ? kk : Bm(kk, (kk => kk.ids.includes(mk) ? {
+         ...kk,
+         active: mk
+       } : kk))
+     }
+ 
+     function zm(kk, mk) {
+       return Bm(kk, (kk => {
+         const Gk = kk.ids.filter((kk => mk.includes(kk)));
+         return {
+           ids: Gk,
+           active: Gk.includes(kk.active) ? kk.active : Gk[0]
```

#### 51. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L649-L652` → after: `L1663-L1666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1663-L1666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L1663-L1666) · [Before (L649-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L649-L652)

```diff
-       return vE(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, mE, ((mE, XE) => {
-         const uE = mE.createRadialGradient(XE / 2, XE / 2, 0, XE / 2, XE / 2, XE / 2);
-         uE.addColorStop(0, "rgba(255,255,255,1)"), uE.addColorStop(.25, EE), uE.addColorStop(1, "rgba(0,0,0,0)"), mE.fillStyle = uE, mE.fillRect(0, 0, XE, XE)
-       }))
+       return Em.every((Gk => kk[Gk].length === mk[Gk].length && kk[Gk].every(((kk, Qk) => {
+         const hk = mk[Gk][Qk];
+         return kk.active === hk.active && kk.ids.length === hk.ids.length && kk.ids.every(((kk, mk) => hk.ids[mk] === kk))
+       }))))
```

#### 52. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L654-L697` → after: `L1668-L1688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1668-L1688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L1668-L1688) · [Before (L654-L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L654-L697)

```diff
-     const rE = {
-       classic: EE => [nE("#e63946", EE), nE("#ffffff", EE), nE("#ffd166", EE), nE("#2a9d8f", EE), YE("#ffd166", EE, 14)],
-       blocks: EE => [VE("#6abe30", "#8a5a33", EE), VE("#8a5a33", "#6d4426", EE), VE("#9da3a6", "#7b8083", EE), VE("#7ff3f0", "#3fb7c0", EE)],
-       sweater: EE => [kE("#ffffff", EE, 18), kE("#dff3ff", EE, 12), YE("#ffffff", EE, 12)],
-       festive: EE => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((mE => function(EE, mE) {
-         return vE(26, mE, ((mE, XE) => {
-           mE.font = `${Math.round(.8*XE)}px sans-serif`, mE.textAlign = "center", mE.textBaseline = "middle", mE.fillText(EE, XE / 2, XE / 2 + .05 * XE)
-         }))
-       }(mE, EE)))
-     };
-     const ZE = {
-       classic: {
-         gravity: 1e3,
-         speed: [380, 760],
-         lifeMs: [1e3, 1500],
-         drag: .35,
- ... (28 more removed lines; see GitHub link above)
+     const ym = new im.e("codeEditorPanelDocks", Om, (function(kk) {
+       if ("object" !== typeof kk || null === kk) return null;
+       const mk = new Set,
+         Gk = Object.fromEntries(Em.map((Gk => {
+           const Qk = kk[Gk],
+             hk = (Array.isArray(Qk) ? Qk : []).flatMap((kk => {
+               if ("object" !== typeof kk || null === kk) return [];
+               const {
+                 ids: Gk,
+                 active: Qk
+               } = kk, hk = (Array.isArray(Gk) ? Gk : []).filter((kk => !(!Dm.includes(kk) || mk.has(kk)) && (mk.add(kk), !0)));
+               return 0 === hk.length ? [] : [{
+                 ids: hk,
+                 active: hk.includes(Qk) ? Qk : hk[0]
+               }]
+             }));
+ ... (5 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L700-L701` → after: `L1691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L1691) · [Before (L700-L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L700-L701)

```diff
-       let [mE, XE] = EE;
-       return mE + Math.random() * (XE - mE)
+       ym.set(Vm(ym.get(), kk))
```

#### 54. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L705` → after: `L1695-L1756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1695-L1756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L1695-L1756) · [Before (L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L705)

```diff
-       return EE[Math.floor(Math.random() * EE.length)]
+       let {
+         ids: mk,
+         front: Gk,
+         closers: Qk,
+         activate: hk,
+         onPress: ck,
+         consumeClick: xk
+       } = kk;
+       const {
+         t: Hk
+       } = (0, Rk.F)();
+       return (0, Ek.jsx)("div", {
+         className: "PanelTabStrip",
+         role: "tablist",
+         "data-pad-tabs": "2",
+         children: mk.map((kk => {
+ ... (46 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L707-L803` → after: `L1758-L1781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1758-L1781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L1758-L1781) · [Before (L707-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L707-L803)

```diff
-     class tE {
-       constructor(EE, mE) {
-         var XE, uE, OE;
-         this.canvas = EE, this.options = mE, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
-           const mE = Math.min(EE - this.lastAt, 50);
-           this.lastAt = EE, this.spawnLingering(mE), this.step(mE), this.draw();
-           const XE = EE < this.embersUntil || EE < this.rainUntil;
-           this.frame = this.particles.length > 0 || XE ? requestAnimationFrame(this.KI) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
-         }, this.context = EE.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, mE.phone ? 1.5 : 2), this.sprites = (XE = mE.wrap, uE = GE[mE.tier], OE = this.scale, {
-           burst: rE[XE](OE),
-           spark: kE(uE, OE),
-           rain: [YE("#ffc83d", OE, 16), nE("#ffc83d", OE), nE("#fff1b8", OE)]
-         }), this.resize()
-       }
-       resize() {
-         const {
- ... (81 more removed lines; see GitHub link above)
+     const rm = [
+         ["worldView", "max(18rem, 40%)"],
+         ["docs", "40%"],
+         ["ai", "max(18rem, 36%)"],
+         ["console", "max(18rem, 28%)"],
+         ["chat", "max(16rem, 24%)"]
+       ],
+       sm = ["ai", "docs"];
+ 
+     function kG(kk) {
+       return kk.includes("console") ? "max(10rem, 45%)" : kk.some((kk => sm.includes(kk))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
+     }
+ 
+     function mG(kk) {
+       let {
+         id: mk,
+ ... (8 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L805-L837` → after: `L1783-L1863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1783-L1863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L1783-L1863) · [Before (L805-L837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L805-L837)

```diff
-       }
-       linger(EE, mE, XE) {
-         const uE = performance.now();
-         this.embersX = EE, this.embersUntil = uE + mE, this.rainUntil = XE ? uE + Math.min(mE, 1800) : 0, this.wake()
-       }
-       spawnLingering(EE) {
-         const {
-           clientWidth: mE,
-           clientHeight: XE
-         } = this.canvas, uE = performance.now(), OE = (uE < this.embersUntil ? this.count(14) : 0) + (uE < this.rainUntil ? this.count(50) : 0);
-         for (this.spawnCarry += OE * EE / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, uE < this.rainUntil && Math.random() < .75 ? this.add({
-           sprite: aE(this.sprites.rain),
-           x: Math.random() * mE,
-           y: -20,
-           SF: 60 * (Math.random() - .5),
-           jF: dE([160, 320]),
- ... (17 more removed lines; see GitHub link above)
+       }), [Gk]), (0, Ek.jsx)("div", {
+         ref: ck,
+         className: Ck()("CodeEditorPanelSlot", {
+           Behind: !hk
+         }),
+         "data-panel-id": mk
+       })
+     }
+ 
+     function GG(kk) {
+       let {
+         dock: mk,
+         groups: Gk,
+         groupKey: Qk,
+         size: hk,
+         hostFor: ck,
+ ... (65 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L840-L842` → after: `L1887-L1905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1887-L1905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L1887-L1905) · [Before (L840-L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L840-L842)

```diff
-       clear() {
-         var EE;
-         this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (EE = this.context) || void 0 === EE || EE.clearRect(0, 0, this.canvas.width, this.canvas.height)
+     }
+ 
+     function HG(kk, mk) {
+       const {
+         left: Gk,
+         top: Qk,
+         width: hk,
+         height: ck
+       } = kk;
+       return mk ? {
+         left: Gk,
+         top: Qk + ck / 2,
+         width: hk,
+         height: ck / 2
+       } : {
+         left: Gk + hk / 2,
+ ... (3 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L844-L845` → after: `L1907-L1921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1907-L1921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L1907-L1921) · [Before (L844-L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L844-L845)

```diff
-       stop() {
-         this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
+     }
+ 
+     function JG(kk, mk) {
+       let {
+         main: Gk,
+         centre: Qk
+       } = mk;
+       if (Km(kk)) {
+         const mk = .3 * Qk.width;
+         return {
+           left: "left" === kk ? Qk.left : Qk.left + Qk.width - mk,
+           top: Gk.top,
+           width: mk,
+           height: Gk.height
+         }
```

#### 59. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L847-L848` → after: `L1923-L1928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1923-L1928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L1923-L1928) · [Before (L847-L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L847-L848)

```diff
-       wake() {
-         0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.KI), this.canvas.style.visibility = "visible")
+       const hk = .3 * Qk.height;
+       return {
+         left: Qk.left,
+         top: "top" === kk ? Qk.top : Qk.top + Qk.height - hk,
+         width: Qk.width,
+         height: hk
```

#### 60. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L850-L864` → after: `L1930-L1945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1930-L1945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L1930-L1945) · [Before (L850-L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L850-L864)

```diff
-       step(EE) {
-         const mE = EE / 1e3;
-         let XE = 0;
-         for (const uE of this.particles)
-           if (uE.ageMs += EE, !(uE.ageMs >= uE.lifeMs)) {
-             if ("converge" === uE.motion) {
-               const EE = uE.ageMs / uE.lifeMs,
-                 mE = EE * EE * EE;
-               uE.x = uE.fromX + (uE.toX - uE.fromX) * mE, uE.y = uE.fromY + (uE.toY - uE.fromY) * mE
-             } else {
-               const EE = Math.pow(1 - uE.drag, mE);
-               uE.SF *= EE, uE.jF = uE.jF * EE + uE.gravity * mE, uE.x += uE.SF * mE, uE.y += uE.jF * mE, uE.y > uE.floorY && uE.jF > 0 && (uE.y = uE.floorY, uE.jF *= -.35, uE.SF *= .6, uE.floorY = 1 / 0)
-             }
-             uE.rotation += uE.spin * mE, uE.flutter += uE.flutterSpeed * mE, this.particles[XE++] = uE
-           } this.particles.length = XE
+     }
+ 
+     function dG(kk, mk, Gk, Qk) {
+       return Km(kk) ? Gk.codeWidth + Qk - mk.width < 280 : Gk.code.height + Qk - mk.height < 160
+     }
+ 
+     function ZG(kk, mk, Gk) {
+       const [Qk, hk] = cG(mk), ck = kk.filter((kk => "worldView" !== kk));
+       let xk = null,
+         Hk = 1 / 0;
+       for (const Jk of ck.length > 0 ? ck : kk) {
+         const kk = Gk.groups[Jk];
+         if (kk) {
+           const [mk, Gk] = cG(kk), ck = Math.hypot(mk - Qk, Gk - hk);
+           ck < Hk && (xk = Jk, Hk = ck)
+         }
```

#### 61. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L866-L867` → after: `L1947-L2019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1947-L2019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L1947-L2019) · [Before (L866-L867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L866-L867)

```diff
-       draw() {
-         const EE = this.context;
+       return xk
+     }
+ 
+     function jG(kk, mk, Gk, Qk) {
+       const hk = zm(kk, mk),
+         ck = Em.flatMap((kk => hk[kk].filter((kk => !kk.ids.includes(Gk))).map((kk => kk.active)))),
+         xk = kk => hk[kk].filter((kk => kk.ids.some((kk => kk !== Gk)))).length + 1,
+         Hk = bm(kk, Gk),
+         Jk = 1 === hk[Hk].length && 1 === hk[Hk][0].ids.length && !!Qk.docks[Hk],
+         dk = kk => Jk && Km(kk) === Km(Hk) ? Km(kk) ? Qk.docks[Hk].width : Qk.docks[Hk].height : 0,
+         Zk = hk[Hk].some((kk => 1 === kk.ids.length && kk.ids[0] === Gk)),
+         jk = kk => {
+           const mk = Qk.docks[kk];
+           if (!mk || kk === Hk && Zk) return !1;
+           const ck = ((kk, mk) => {
+             const ck = hk[kk].findIndex((kk => kk.ids.includes("worldView"))),
+ ... (57 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L869-L883` → after: `L2021-L2033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2021-L2033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L2021-L2033) · [Before (L869-L883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L869-L883)

```diff
-           EE.setTransform(1, 0, 0, 1, 0, 0), EE.clearRect(0, 0, this.canvas.width, this.canvas.height);
-           for (const mE of this.particles) {
-             const XE = mE.ageMs / mE.lifeMs,
-               uE = "converge" === mE.motion ? .35 + .65 * XE : Math.min(1, 4 * (1 - XE)),
-               OE = mE.size,
-               pE = Math.cos(mE.rotation) * OE,
-               lE = Math.sin(mE.rotation) * OE,
-               UE = 0 === mE.flutterSpeed ? 1 : Math.cos(mE.flutter);
-             EE.globalAlpha = uE, EE.globalCompositeOperation = mE.additive ? "lighter" : "source-over", EE.setTransform(pE * UE, lE * UE, -lE, pE, mE.x * this.scale, mE.y * this.scale);
-             const {
-               image: DE
-             } = mE.sprite;
-             EE.drawImage(DE, -DE.width / 2, -DE.height / 2)
-           }
-           EE.globalAlpha = 1, EE.globalCompositeOperation = "source-over"
+           const [mk, Gk] = cG(kk);
+           Mk.push({
+             key: `tab-${pk}`,
+             kind: "tab",
+             arrow: null,
+             x: mk,
+             y: Gk,
+             place: {
+               join: pk
+             },
+             preview: kk,
+             keepsCodeRoom: !1
+           })
```

#### 63. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L887-L892` → after: `L2051-L2066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2051-L2066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L2051-L2066) · [Before (L887-L892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L887-L892)

```diff
-     var Em = XE(4160),
-       mm = XE(2091),
-       Xm = XE(2093),
-       um = XE(3283);
-     var Om = XE(4506);
-     const pm = 5e3;
+     const nG = {
+       left: {
+         name: "arrow-left"
+       },
+       right: {
+         name: "arrow-left",
+         flip: "horizontal"
+       },
+       top: {
+         name: "arrow-up"
+       },
+       bottom: {
+         name: "arrow-up",
+         flip: "vertical"
+       }
+     };
```

#### 64. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L896` → after: `L2070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L2070) · [Before (L896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L896)

```diff
-         request: mE
+         drag: mk
```

#### 65. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L901-L1133` → after: `L2075-L2109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2075-L2109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L2075-L2109) · [Before (L901-L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L901-L1133)

```diff
-         userContext: OE
-       } = (0, AE.d)(), {
-         gift: JE,
-         preview: bE
-       } = mE, {
-         isTouchScreen: HE
-       } = (0, UE.m)(["isTouchScreen"]), hE = function(EE) {
-         var mE;
-         const XE = xE.i.find((mE => mE.id === EE));
-         return null !== (mE = null === XE || void 0 === XE ? void 0 : XE.id) && void 0 !== mE ? mE : "classic"
-       }(JE.wrap), jE = (sE = JE.gems) >= NE[3] ? 3 : sE >= NE[2] ? 2 : 1;
-       var sE;
-       const RE = `${hE}:t${jE}`,
-         [BE] = (0, uE.useState)((() => function(EE, mE) {
-           const [XE] = EE.cosmeticPacks;
-           let uE = null;
- ... (217 more removed lines; see GitHub link above)
+         main: Qk,
+         guides: hk,
+         target: ck
+       } = mk, xk = kk => ({
+         left: kk.left - Qk.left,
+         top: kk.top - Qk.top,
+         width: kk.width,
+         height: kk.height
+       }), Hk = hk.some((kk => "compass" === kk.kind)), Jk = mk.x - Qk.left > Qk.width - 200;
+       return (0, Ek.jsxs)("div", {
+         className: "PanelDockGuides",
+         children: [ck && (0, Ek.jsx)("div", {
+           className: "PanelDockPreview",
+           style: xk(ck.preview)
+         }), Hk && (0, Ek.jsx)(nk.c, {
+           level: 2,
+ ... (19 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1135-L1142` → after: `L2111-L2125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2111-L2125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L2111-L2125) · [Before (L1135-L1142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L1135-L1142)

```diff
-           }), "done" === KE && (0, oE.jsx)(SE, {
-             gift: JE,
-             preview: bE,
-             analyticsValue: RE,
-             onReplay: () => {
-               vE(FE + 1)
-             },
-             onClose: Um
+           }, kk.key)
+         })), (0, Ek.jsxs)(nk.c, {
+           level: 2,
+           className: Ck()("PanelDockDragLabel", {
+             Left: Jk
+           }),
+           style: {
+             left: mk.x - Qk.left,
+             top: mk.y - Qk.top
+           },
+           children: [Gk(am[mk.id]), ck && "join" in ck.place && (0, Ek.jsx)("div", {
+             className: "PanelDockDragNote",
+             children: Gk(ck.keepsCodeRoom ? "codeEditorPanels:joinsForCode" : "codeEditorPanels:joins", {
+               group: Gk(am[ck.place.join])
+             })
```

#### 67. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1144` → after: `L2127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L2127) · [Before (L1144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L1144)

```diff
-         })
+         })]
```

#### 68. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1147-L1159` → after: `L2130-L2154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2130-L2154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L2130-L2154) · [Before (L1147-L1159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L1147-L1159)

```diff
-   },
-   38393: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       soundManager: () => SE,
-       soundVolumes: () => jE
-     });
-     var uE = XE(13259),
-       OE = XE(939),
-       pE = XE(7917),
-       lE = XE(13256),
-       UE = XE(38398),
-       DE = XE(38456),
-       qE = XE(3359);
+     var XG = Gk(60),
+       UG = Gk(2113),
+       gG = Gk(2300);
+ 
+     function lG(kk, mk) {
+       (0, Qk.useEffect)((() => {
+         if (!kk) return;
+         const Gk = kk => {
+           if ("Escape" === kk.key) {
+             if (!(0, UG.t)(mk)) return;
+             kk.stopPropagation(), kk.preventDefault(), mk()
+           } else Gk = kk.code, Object.entries(lk.A).some((kk => {
+             let [mk, Qk] = kk;
+             const hk = XG.f[mk];
+             return hk.includes("ui") && !hk.includes("core") && Qk.includes(Gk)
+           })) && !(0, gG.isTextEntry)(kk.target) && kk.preventDefault();
+ ... (9 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1162` → after: `L2157-L2168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2157-L2168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L2157-L2168) · [Before (L1162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L1162)

```diff
-       return EE === (0, qE.h)().iG ? (0, qE.h)().sG : EE
+       const {
+         left: mk,
+         top: Gk,
+         width: Qk,
+         height: hk
+       } = kk.getBoundingClientRect();
+       return {
+         left: mk,
+         top: Gk,
+         width: Qk,
+         height: hk
+       }
```

#### 70. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1164-L1183` → after: `L2170-L2196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2170-L2196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L2170-L2196) · [Before (L1164-L1183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L1164-L1183)

```diff
-     var IE = XE(475),
-       cE = XE.n(IE),
-       LE = XE(38453),
-       ME = XE(33),
-       eE = XE(25),
-       AE = XE(38407),
-       PE = XE(38410),
-       oE = XE(38414),
-       JE = XE(38422),
-       TE = XE(38427),
-       yE = XE(38439),
-       bE = XE(38446),
-       HE = XE(38448);
-     const hE = new Set(["note"]),
-       jE = {
-         gunHeadshot: .96,
- ... (4 more removed lines; see GitHub link above)
+ 
+     function qG(kk) {
+       var mk, Gk;
+       const Qk = pG(kk.querySelector(".CodeEditorCentreRow")),
+         hk = {
+           main: pG(kk),
+           centre: pG(kk.querySelector(".CodeEditorCentre")),
+           code: Qk,
+           codeWidth: Qk.width - (null !== (mk = null === (Gk = kk.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === Gk ? void 0 : Gk.getBoundingClientRect().width) && void 0 !== mk ? mk : 0),
+           docks: {},
+           groups: {}
+         };
+       for (const ck of kk.querySelectorAll("[data-dock]")) hk.docks[ck.dataset.dock] = pG(ck);
+       for (const ck of kk.querySelectorAll("[data-group-front]")) hk.groups[ck.dataset.groupFront] = pG(ck);
+       return hk
+     }
+ ... (11 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1185-L1225` → after: `L2198-L2240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2198-L2240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L2198-L2240) · [Before (L1185-L1225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L1185-L1225)

```diff
-     const zE = {
-       stop: () => zE,
-       fade: () => zE,
-       rate: () => zE,
-       stopsAtOnce: () => !1,
-       isAlive: () => !1,
-       getDurationMs: () => 0,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => zE,
-       setPannerAttr: () => zE,
-       setPosition: () => zE,
-       setMuffle: () => zE
-     };
-     class QE {
-       constructor(EE, mE) {
- ... (25 more removed lines; see GitHub link above)
+       const Hk = (0, Qk.useRef)(null),
+         Jk = (0, Qk.useRef)(!1);
+       lG(null !== hk, (0, Qk.useCallback)((() => {
+         var kk;
+         null === (kk = Hk.current) || void 0 === kk || kk.call(Hk)
+       }), []));
+       const dk = (0, Qk.useCallback)(((kk, mk) => {
+         if (0 !== mk.button || Hk.current) return;
+         mk.preventDefault();
+         const Gk = mk.currentTarget,
+           Qk = Gk.closest(".CodeEditorMainArea"),
+           {
+             pointerId: hk,
+             clientX: dk,
+             clientY: Zk
+           } = mk;
+ ... (27 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1227-L1230` → after: `L2242-L2245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2242-L2245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L2242-L2245) · [Before (L1227-L1230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L1227-L1230)

```diff
-           stopsAtOnce: () => this._howl.playing(mE) && !this._howl._playLock,
-           isAlive: () => {
-             const EE = this._howl._soundById(mE);
-             return !this._loadFailed && !!EE && !EE._ended
+           nk = mk => {
+             if (mk.pointerId !== hk) return;
+             const Gk = jk && MG(jk.guides, mk.clientX, mk.clientY);
+             Uk(), Xk(), Gk && xk.current.onDrop(kk, Gk.place, Gk.keepsCodeRoom)
```

#### 73. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1232-L1239` → after: `L2247-L2248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2247-L2248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L2247-L2248) · [Before (L1232-L1239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L1232-L1239)

```diff
-           getDurationMs: () => this._howl._soundById(mE) ? 1e3 * this._howl.duration(mE) / this._howl.rate(mE) : 0,
-           getVolume: () => XE * this._volumeMultiplier.getTotalMultipliedVal(),
-           getRelativeVolume: () => XE,
-           setRelativeVolume: EE => {
-             if (EE > 1) throw new Error("Volume should be <= 1");
-             XE = eE.e.get("soundOnFromAd") ? EE : 0;
-             const OE = this.liveHowl();
-             return OE && (0, lE.f)(OE, Math.min(1, XE * this._volumeMultiplier.getTotalMultipliedVal()), mE), uE
+           ek = kk => {
+             kk.pointerId === hk && gk()
```

#### 74. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1241-L1262` → after: `L2250-L2253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2250-L2253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L2250-L2253) · [Before (L1241-L1262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L1241-L1262)

```diff
-           setPannerAttr: EE => {
-             let {
-               coneInnerAngle: XE,
-               coneOuterAngle: OE = 360,
-               coneOuterGain: pE,
-               distanceModel: lE,
-               maxDistance: UE,
-               panningModel: DE,
-               refDistance: qE,
-               rolloffFactor: CE
-             } = EE;
-             return this._setPannerAttr({
-               id: mE,
-               coneInnerAngle: XE,
-               coneOuterAngle: OE,
-               coneOuterGain: pE,
- ... (6 more removed lines; see GitHub link above)
+           Xk = () => {
+             setTimeout((() => {
+               Jk.current = !1
+             }))
```

#### 75. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1264-L1266` → after: `L2255-L2256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2255-L2256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L2255-L2256) · [Before (L1264-L1266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L1264-L1266)

```diff
-           setPosition: EE => {
-             var XE;
-             return null === (XE = this.liveHowl()) || void 0 === XE || XE.pos(EE[2], EE[1], EE[0], mE), uE
+           Uk = () => {
+             Hk.current = null, window.removeEventListener("pointermove", Mk), window.removeEventListener("pointerup", nk), window.removeEventListener("lostpointercapture", ek), Gk.isConnected && Gk.hasPointerCapture(hk) && Gk.releasePointerCapture(hk), ck(null)
```

#### 76. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1268-L1287` → after: `L2258-L2268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2258-L2268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L2258-L2268) · [Before (L1268-L1287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L1268-L1287)

```diff
-           setMuffle: EE => {
-             const XE = this.liveHowl();
-             return XE && (0, HE.c)(XE, mE, EE), uE
-           }
-         };
-         return uE
-       }
-       liveHowl() {
-         return this._unloaded ? null : this._howl
-       }
-       loaded() {
-         return "loaded" === this._howl.state()
-       }
-       unloadOnceIdle() {
-         (0, lE.h)(this._howl, (() => {
-           this._unloaded = !0
- ... (4 more removed lines; see GitHub link above)
+           gk = () => {
+             Uk(), Jk.current && window.addEventListener("pointerup", Xk, {
+               once: !0
+             })
+           };
+         Hk.current = gk, Gk.setPointerCapture(hk), window.addEventListener("pointermove", Mk), window.addEventListener("pointerup", nk), window.addEventListener("lostpointercapture", ek)
+       }), []);
+       return {
+         drag: hk,
+         press: dk,
+         consumeClick: (0, Qk.useCallback)((() => Jk.current), [])
```

#### 77. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1289-L1314` → after: `L2270-L2277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2270-L2277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L2270-L2277) · [Before (L1289-L1314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L1289-L1314)

```diff
-       _setPannerAttr(EE) {
-         let {
-           id: mE,
-           coneInnerAngle: XE = 360,
-           coneOuterAngle: uE = 360,
-           coneOuterGain: OE = 0,
-           distanceModel: pE = "inverse",
-           maxDistance: lE = 1e3,
-           panningModel: UE = "HRTF",
-           refDistance: DE = LE.f,
-           rolloffFactor: qE = 1
-         } = EE;
-         const CE = this.liveHowl();
-         if (null === CE) return;
-         CE.pannerAttr({
-           coneOuterAngle: uE
- ... (10 more removed lines; see GitHub link above)
+     }
+ 
+     function oG() {
+       const kk = (0, Sm.i)(um.e),
+         [mk, Gk] = (0, im.y)(ym),
+         Qk = kk ? Om : mk,
+         hk = Am(Qk, Om) ? null : () => {
+           Gk(Om)
```

#### 78. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1316` → after: `L2279-L2283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2279-L2283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L2279-L2283) · [Before (L1316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L1316)

```diff
-         CE.pannerAttr(IE, mE)
+       return {
+         narrow: kk,
+         layout: Qk,
+         setLayout: Gk,
+         reset: hk
```

#### 79. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1319-L1338` → after: `L2286-L2316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2286-L2316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L2286-L2316) · [Before (L1319-L1338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L1319-L1338)

```diff
-     const SE = new class {
-       constructor() {
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new AE.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, ME.n.subscribe("appManagerUpdated|soundVolume", (EE => {
-           const mE = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
-           for (const XE of mE) XE.setGlobalVolume(EE)
-         }))
-       }
-       play(EE, mE) {
-         var XE;
-         let pE, lE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (XE = (0, qE.h)()) || void 0 === XE ? void 0 : XE.sG,
-           UE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : LE.d,
-           DE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : LE.f,
-           IE = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         var ME;
-         (0, qE.h)() ? pE = !!Array.isArray(lE) || CE(lE) !== (null === (ME = (0, qE.h)()) || void 0 === ME ? void 0 : ME.sG): pE = !1;
-         const eE = (0, uE.d)(EE),
- ... (4 more removed lines; see GitHub link above)
+ 
+     function RG(kk) {
+       const {
+         layout: mk
+       } = oG();
+       return function(kk, mk) {
+         const Gk = zm(kk, mk);
+         return Em.flatMap((kk => Gk[kk].map((kk => kk.active))))
+       }(mk, kk)
+     }
+ 
+     function PG(kk) {
+       let {
+         panels: mk,
+         worldExpanded: Gk,
+         children: hk
+ ... (15 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1340-L1366` → after: `L2318-L2323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2318-L2323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L2318-L2323) · [Before (L1340-L1366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L1340-L1366)

```diff
-         const oE = (0, qE.h)(),
-           JE = Array.isArray(lE) ? lE : oE.iW.Fy(lE),
-           TE = oE.iW.Fy(oE.sG);
-         if (!JE || cE().sqrDist(JE, TE) > UE * UE) return zE;
-         let yE;
-         if (!IE) {
-           if (!this.spatialVoices.admit({
-               group: hE.has(eE) ? null : (0, AE.j)(EE),
-               loudness: (0, AE.f)(mE, cE().YD(JE, TE), DE),
-               startMs: performance.now(),
-               getDurationMs: () => {
-                 var EE, mE;
-                 return null !== (EE = null === (mE = yE) || void 0 === mE ? void 0 : mE.getDurationMs()) && void 0 !== EE ? EE : 0
-               },
-               isAlive: () => {
-                 var EE, mE;
- ... (11 more removed lines; see GitHub link above)
+         return () => {
+           var kk, Gk;
+           for (const [Qk, hk, ck] of mk) Qk.scrollTop = hk, Qk.scrollLeft = ck;
+           null === (kk = Qk) || void 0 === kk || null === (Gk = kk()) || void 0 === Gk || Gk.focus({
+             preventScroll: !0
+           })
```

#### 81. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1368-L1391` → after: `L2325-L2409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2325-L2409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L2325-L2409) · [Before (L1368-L1391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L1368-L1391)

```diff
-         return yE = PE.play(IE), yE.setRelativeVolume(mE), yE.setPannerAttr({
-           refDistance: DE
-         }), yE.setPosition([JE[0], JE[1] + OE.f.QL * OE.f.playerEyeToHeightRatio, JE[2]]), !IE && (0, bE.i)() && (0, bE.h)(eE, EE, JE[0] - TE[0], JE[2] - TE[2]), yE
-       }
-       preload(EE) {
-         const mE = (0, uE.g)(EE) ? [EE] : (0, uE.n)(EE);
-         if (0 === mE.length) throw new Error(`Invalid sound name ${EE} (no sound has it or starts with it)`);
-         for (const XE of mE) this.loadSound(this.stereoSounds, XE)
-       }
-       preloadAtIdle(EE) {
-         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JE.e;
-         const XE = EE.filter((EE => !this.idlePreloads.has(EE)));
-         for (const OE of XE) this.idlePreloads.add(OE);
-         const uE = this.idlePreloadGeneration;
-         (0, oE.e)(XE, {
-           ...mE,
- ... (8 more removed lines; see GitHub link above)
+       }(Mk.values())), (0, Qk.useLayoutEffect)((() => {
+         var kk;
+         nk.current = Hk, null === (kk = ek.current) || void 0 === kk || kk.call(ek), ek.current = null
+       }), [Hk]);
+       const [Xk, Uk] = (0, Qk.useState)(null);
+       (0, Qk.useEffect)((() => {
+         if (!Xk) return;
+         const kk = setTimeout((() => {
+           Uk(null)
+         }), 5e3);
+         return () => {
+           clearTimeout(kk)
+         }
+       }), [Xk]);
+       const gk = (0, Qk.useCallback)(((kk, mk) => {
+           Uk({
+ ... (69 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1393-L1399` → after: `L2411-L2498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2411-L2498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L2411-L2498) · [Before (L1393-L1399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L1393-L1399)

```diff
-         })
-       }
-       loadSound(EE, mE) {
-         const XE = EE[mE];
-         if (XE) return XE;
-         const OE = this.makeSound(EE, mE);
-         for (const lE of null !== (pE = (0, uE.i)(mE)) && void 0 !== pE ? pE : []) {
+         }(uk),
+         wk = kk => uk[kk].length > 0 && (0, Ek.jsx)(GG, {
+           dock: kk,
+           groups: uk[kk],
+           groupKey: Dk,
+           size: ak[kk],
+           hostFor: ik,
+           closers: Sk,
+           worldExpanded: Gk,
+           movable: dk,
+           onPress: qk,
+           consumeClick: Pk,
+           activate: Fm,
+           hint: Xk
+         });
+       return (0, Ek.jsxs)(Ek.Fragment, {
+ ... (72 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1401-L1416` → after: `L2500-L2657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2500-L2657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L2500-L2657) · [Before (L1401-L1416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L1401-L1416)

```diff
-           EE[lE] || this.makeSound(EE, lE)
-         }
-         return OE
-       }
-       makeSound(EE, mE) {
-         (0, TE.d)(mE);
-         const XE = new QE(mE, eE.e.get("soundVolume"));
-         return EE[mE] = XE, XE
-       }
-       freeSoundsAfterGame() {
-         (0, yE.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
-       }
-       freeSounds() {
-         for (const EE of [this.stereoSounds, this.spatialSounds])
-           for (const [mE, XE] of Object.entries(EE)) !PE.c.has((0, uE.d)(mE)) && XE.loaded() && (XE.unloadOnceIdle(), delete EE[mE])
-       }
+           const ck = qm.n[Qk],
+             xk = mk.state.rules.find((kk => kk.key === ck));
+           return xk ? (0, Ek.jsx)(iG, {
+             label: kk("logs" === Qk ? "codeEditorConsole:logsInChat" : "codeEditorConsole:errorsInChat"),
+             hint: kk("codeEditorConsole:inChatHint"),
+             checked: null !== (hk = Gk.get(ck)) && void 0 !== hk ? hk : !0 === xk.value,
+             onChange: kk => {
+               Gk.hold(ck, kk, mk.send({
+                 type: "setRule",
+                 key: ck,
+                 value: kk
+               }, `rule:${ck}`))
+             }
+           }, ck) : null
+         }))
+       }) : null
+ ... (142 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1418` → after: `L2659-L7750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2659-L7750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/265.js#L2659-L7750) · [Before (L1418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/265.js#L1418)

```diff
-   }
+     const OG = "winterGameJamPopupShown",
+       KG = ["welcome", "docsOverview", "aiHelperOverview"];
+ 
+     function bG(kk) {
+       let {
+         onExport: mk
+       } = kk;
+       const {
+         t: Gk
+       } = (0, Rk.F)(), hk = (0, Qk.useRef)(null), ck = (0, Qk.useRef)(mk);
+       ck.current = mk;
+       const xk = () => {
+         EG.j.setItem(OG, !0), hk.current = function(kk) {
+           let {
+             onPublish: mk
+           } = kk;
+ ... (5076 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/266.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/266.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e)

#### 1. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/266.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/266.js#L2)

```diff
- export const ids = [264, 266];
+ export const ids = [266];
```

#### 2. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/266.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/266.js#L4)

```diff
-   41636: (EE, mE, XE) => {
+   38775: (kk, mk, Gk) => {
```

#### 3. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/266.js#L6-L7) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/266.js#L6-L7)

```diff
-       openTeamRace: () => Hm,
-       showTeamRaceResult: () => hm
+       getLatestPublishedUpdateLog: () => Hk,
+       updateLogsData: () => xk
```

#### 4. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L9-L490` → after: `L9-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L9-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/266.js#L9-L20) · [Before (L9-L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/266.js#L9-L490)

```diff
-     XE(4690), XE(38996), XE(38999);
-     var uE = XE(1392),
-       OE = XE.n(uE),
-       pE = XE(86),
-       lE = XE(1530),
-       UE = XE(1850),
-       DE = XE(5136),
-       qE = XE(38393),
-       CE = XE(38375),
-       IE = XE(4559),
-       cE = XE(4124),
-       LE = XE(1897),
-       ME = XE(3223),
-       eE = XE(1991),
-       AE = XE(1441),
-       PE = (XE(5226), XE(2714)),
- ... (466 more removed lines; see GitHub link above)
+     var Qk = Gk(215),
+       hk = Gk(439);
+     const ck = "\xa0\xa0\xa0\xa0",
+       xk = [{
+         author: "Slushie",
+         date: new Date("2026-12-16T15:45:00Z"),
+         title: "SuperGem Gift Cards \ud83c\udf81",
+         description: "Give SuperGems to any Bloxd player with a gift card!\n\n\ud83c\udf81 Anyone can buy one at bloxd.io/gift-card, no account needed\n\u26a1 The code arrives in seconds\n\ud83d\udc8e Got a code? Redeem it from the Store",
+         image: "gift_cards.jpg",
+         onClickImage: {
+           type: "custom",
+           id: "giftCards"
```

#### 5. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L492-L531` → after: `L22-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L22-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/266.js#L22-L79) · [Before (L492-L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/266.js#L492-L531)

```diff
-         children: [(0, RE.jsx)(VE, {
-           prizes: mE,
-           piece: XE
-         }), (0, RE.jsxs)("div", {
-           className: "TeamRaceTierText",
-           children: [(0, RE.jsx)("span", {
-             className: "TeamRaceTierRank SmallTextBold",
-             children: uE
-           }), (0, RE.jsx)("span", {
-             className: "TeamRaceTierPrize",
-             children: CE
-           })]
-         }), (0, RE.jsx)(LE.d, {
-           className: "TeamRaceTierZoom",
-           name: "magnifying-glass-plus"
-         }), pE && (0, RE.jsx)("span", {
- ... (24 more removed lines; see GitHub link above)
+         callToAction: {
+           color: "gold",
+           label: "See gift cards",
+           action: {
+             type: "custom",
+             id: "giftCards"
+           }
+         },
+         showIf: "giftCardsOnSale"
+       }, {
+         author: ["januaryboy", "Oliver"],
+         date: new Date("2026-12-16T15:00:00Z"),
+         title: "Infection: new Mall map \ud83d\udecd\ufe0f",
+         description: "The zombies have reached the shopping centre! Follow the arrows through a festive mall, past 7 checkpoints, to Santa's sleigh on the roof.\n\n\ud83e\udddf Zombies now start locked in a glass cage right next to the humans\n\u23f3 Watch the countdown, then run … [truncated]
+         image: "infection_mall.jpg",
+         onClickImage: {
+ ... (42 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L533-L534` → after: `L81-L2187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L81-L2187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/266.js#L81-L2187) · [Before (L533-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/266.js#L533-L534)

```diff
-         onClick: () => {
-           uE(), (0, oE.q)(void 0, "teamRaceHyperRank")
+         callToAction: {
+           color: "rainbow",
+           label: "Go to Store!",
+           action: {
+             type: "openMenu",
+             menu: hk.p.COSMETIC_SHOP
+           }
+         }
+       }, {
+         author: ["Oliver", "Harry", "AnxietreeDev"],
+         date: new Date("2026-12-04T11:00:00Z"),
+         title: "Gifting leaderboard \ud83c\udf81",
+         image: "season_gifting_leaderboard_top10.jpg",
+         onClickImage: {
+           type: "custom",
+           id: "seasonGifting"
+ ... (2091 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L536-L1076` → after: `L2189-L2255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2189-L2255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/266.js#L2189-L2255) · [Before (L536-L1076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/266.js#L536-L1076)

```diff
-         children: (0, RE.jsx)(Xm, {
-           labelKey: "teamRace:hyperAdds",
-           gems: OE.dailySuperGems
-         })
-       }) : null
-     }
- 
-     function Um(EE) {
-       let {
-         prizes: mE,
-         openPrize: XE
-       } = EE;
-       const {
-         t: uE
-       } = (0, lE.F)();
-       return (0, RE.jsx)(pm, {
- ... (525 more removed lines; see GitHub link above)
+         author: "Oliver",
+         callToAction: {
+           color: "blue",
+           label: "Get in on the Apple App Store",
+           action: {
+             type: "openAppStore",
+             store: "appStore",
+             placement: "update_log"
+           }
+         }
+       }, {
+         date: new Date("2025-07-03T13:00:00Z"),
+         title: "Jungle Update!",
+         description: "Jungle biomes can now be found in Bloxd! Explore the dense foliage to find jungle ruins, mango trees, wildcats and gorillas! You can tame wildcats with meat, and they'll get the zoomies if you feed them a very special plant... The gorillas may look friendly, … [truncated]
+         image: "jungle.jpg",
+         author: "Dirty Flea Sack",
+ ... (51 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1078-L1084` → after: `L2257-L2305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2257-L2305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/266.js#L2257-L2305) · [Before (L1078-L1084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/266.js#L1078-L1084)

```diff
-         onClick: () => {
-           XE(),
-             function(EE) {
-               bm((() => (0, RE.jsx)(zm, {
-                 opened: EE
-               })), !0)
-             }(mE)
+         author: "Oliver",
+         callToAction: {
+           color: "blue",
+           label: "Get in on Play Store",
+           action: {
+             type: "openAppStore",
+             store: "googlePlay",
+             placement: "update_log"
+           }
+         }
+       }, {
+         date: new Date("2025-05-30T12:00:00Z"),
+         title: "Knight Sword, Golem Pickaxe and Fur Armour!",
+         description: "A bunch of new items have dropped in Bloxd! Draugr Knights now carry a new sword - it's more powerful than a Diamond Sword, and it has knockback too! Golems now drop Golem Eyes, which can be used to craft a Golem Pickaxe. This special pickaxe has a chance to … [truncated]
+         image: "unique_tools_and_armour.jpg",
+         author: "Dirty Flea Sack"
+ ... (33 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1086-L1347` → after: `L2307-L2934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2307-L2934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/266.js#L2307-L2934) · [Before (L1086-L1347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/266.js#L1086-L1347)

```diff
-         children: [(0, RE.jsx)(LE.d, {
-           name: "ranking-star"
-         }), " ", OE("teamRace:leaderboard")]
-       })
-     }
- 
-     function im(EE) {
-       let {
-         race: mE,
-         close: XE
-       } = EE;
-       const {
-         t: uE
-       } = (0, lE.F)(), {
-         team: pE,
-         superGems: UE,
- ... (246 more removed lines; see GitHub link above)
+         author: "Oliver",
+         callToAction: {
+           color: "blue",
+           label: "Get in on Play Store",
+           action: {
+             type: "openAppStore",
+             store: "googlePlay",
+             placement: "update_log"
+           }
+         }
+       }, {
+         date: new Date("2025-05-02T12:00:00Z"),
+         title: "Frozen Badlands!",
+         description: "Hostile mobs have made their way to the surface... and they've brought a new biome with them - the Frozen Badlands! Explore this new biome to find a new tree type, new blocks, and new mobs. Pay special attention for the Draugr Knight, which will now spawn de … [truncated]
+         image: "frozen_badlands.jpg",
+         author: "Dirty Flea Sack",
+ ... (612 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1350-L1604` → after: `L2937-L2940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2937-L2940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/266.js#L2937-L2940) · [Before (L1350-L1604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/266.js#L1350-L1604)

```diff
-       return EE === (0, qE.h)().iG ? (0, qE.h)().sG : EE
-     }
-     var IE = XE(475),
-       cE = XE.n(IE),
-       LE = XE(38453),
-       ME = XE(33),
-       eE = XE(25),
-       AE = XE(38407),
-       PE = XE(38410),
-       oE = XE(38414),
-       JE = XE(38422),
-       TE = XE(38427),
-       yE = XE(38439),
-       bE = XE(38446),
-       HE = XE(38448);
-     const hE = new Set(["note"]),
- ... (239 more removed lines; see GitHub link above)
+       const mk = Date.now();
+       let Gk = null;
+       for (const Qk of xk) Qk.date.getTime() > mk || void 0 !== Qk.showIf || kk && !kk(Qk) || (!Gk || Qk.date.getTime() > Gk.date.getTime()) && (Gk = Qk);
+       return Gk
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/267.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/267.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8)

#### 1. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/267.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/267.js#L2)

```diff
- export const ids = [267];
+ export const ids = [267, 268];
```

#### 2. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/267.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/267.js#L4-L6)

```diff
-   38459: (EE, mE, XE) => {
-     XE.d(mE, {
-       encode: () => KE
+   38777: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       logProfilePictureLayerFailure: () => ck
```

#### 3. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L8-L241` → after: `L8-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L8-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/267.js#L8-L30) · [Before (L8-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/267.js#L8-L241)

```diff
-     var uE = (EE => (EE[EE.Border = -1] = "Border", EE[EE.Data = 0] = "Data", EE[EE.Function = 1] = "Function", EE[EE.Position = 2] = "Position", EE[EE.Timing = 3] = "Timing", EE[EE.Alignment = 4] = "Alignment", EE))(uE || {});
-     const OE = [1, 0],
-       pE = [2, 3],
-       lE = [3, 2],
-       UE = {
-         L: [0, 1],
-         M: OE,
-         Q: pE,
-         H: lE
-       },
-       DE = /^\d*$/,
-       qE = /^[A-Z0-9 $%*+./:-]*$/,
-       CE = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
-       IE = 1,
-       cE = 40,
-       LE = [
- ... (218 more removed lines; see GitHub link above)
+     var Qk = Gk(1561),
+       hk = Gk(38783);
+ 
+     function ck(kk, mk, Gk, ck) {
+       (0, Qk.logClientLineFromEveryPage)("profile picture layer failed to load", {
+         site: "profilePicture",
+         layer: kk,
+         src: mk,
+         outcome: Gk,
+         failures: String(ck),
+         ...(0, hk.deviceLogFields)()
+       })
+     }
+   },
+   38783: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L244-L255` → after: `L33-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L33-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/267.js#L33-L38) · [Before (L244-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/267.js#L244-L255)

```diff
-     function AE(EE, mE, XE) {
-       if (mE < 0 || mE > 31 || EE >>> mE !== 0) throw new RangeError("Value out of range");
-       for (let uE = mE - 1; uE >= 0; uE--) XE.push(EE >>> uE & 1)
-     }
- 
-     function PE(EE, mE) {
-       return 0 !== (EE >>> mE & 1)
-     }
-     class oE {
-       constructor(EE, mE, XE) {
-         if (this.mode = EE, this.numChars = mE, this.bitData = XE, mE < 0) throw new RangeError("Invalid argument");
-         this.bitData = XE.slice()
+     function xk() {
+       var kk;
+       return {
+         gpu: null !== (kk = (0, hk.A)()) && void 0 !== kk ? kk : "unknown",
+         deviceMemory: ck((0, Qk.v)()),
+         cores: ck(navigator.hardwareConcurrency)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/268.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/268.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658)

#### 1. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/268.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/268.js#L2)

```diff
- export const ids = [267, 268];
+ export const ids = [268];
```

#### 2. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/268.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/268.js#L4-L6)

```diff
-   38681: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => DE
+   38783: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       deviceLogFields: () => xk
```

#### 3. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L8-L12` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/268.js#L8-L9) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/268.js#L8-L12)

```diff
-     var uE = XE(5388),
-       OE = XE(1530),
-       pE = XE(5421),
-       lE = XE(1991),
-       UE = XE(1412);
+     var Qk = Gk(3117),
+       hk = Gk(948);
```

#### 4. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L15-L42` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/268.js#L12) · [Before (L15-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/268.js#L15-L42)

```diff
-       let {
-         text: mE,
-         shareLabel: XE
-       } = EE;
-       const {
-         t: DE
-       } = (0, OE.F)(), [qE, CE] = (0, pE.k)(), IE = void 0 !== XE && (0, pE.e)();
-       return (0, UE.jsxs)("div", {
-         className: "CopyTextRow",
-         children: [(0, UE.jsx)("div", {
-           className: "CopyTextRowText",
-           children: mE
-         }), (0, UE.jsx)(lE.f, {
-           className: "CopyTextRowButton",
-           onClick: () => {
-             IE ? (0, pE.g)(mE, {
- ... (12 more removed lines; see GitHub link above)
+       return "number" === typeof kk && Number.isFinite(kk) && kk > 0 ? String(kk) : "unknown"
```

#### 5. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L62-L214` → after: `L16-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L16-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/268.js#L16-L20) · [Before (L62-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/268.js#L62-L214)

```diff
-       const [EE, mE] = (0, uE.useState)((() => {
-         if ((0, IE.g)(window.location.hostname, (0, CE.r)())) return window.location.href;
-         const EE = (0, CE.v)();
-         return null !== EE ? (0, IE.n)(window.location.href, EE) : void 0
-       }));
-       return (0, uE.useEffect)((() => {
-         if (void 0 !== EE) return;
-         let XE = !0;
-         return async function() {
-           if ((0, pE.m)(lE.b.localDomain)) return lE.b.localDomain;
-           try {
-             const EE = await fetch(pE.e, {
-                 cache: "no-store"
-               }),
-               {
-                 addresses: mE
- ... (137 more removed lines; see GitHub link above)
+       var kk;
+       return {
+         gpu: null !== (kk = (0, hk.A)()) && void 0 !== kk ? kk : "unknown",
+         deviceMemory: ck((0, Qk.v)()),
+         cores: ck(navigator.hardwareConcurrency)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/269.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/269.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b)

#### 1. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/269.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/269.js#L2)

```diff
- export const ids = [269];
+ export const ids = [268, 269];
```

#### 2. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L4-L8` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L4-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/269.js#L4-L22) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/269.js#L4-L8)

```diff
-   38467: function(EE) {
-     var mE;
-     "undefined" !== typeof self && self, mE = function() {
-       return function(EE) {
-         var mE = {};
+   54524: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       CharacterPreview: () => qk
+     });
+     var Qk = Gk(1291),
+       hk = Gk.n(Qk),
+       ck = Gk(68),
+       xk = Gk(5760),
+       Hk = Gk(767),
+       Jk = Gk(4606),
+       dk = Gk(4504),
+       Zk = Gk(39215),
+       jk = Gk(5712),
+       Mk = Gk(4513),
+       nk = Gk(1561),
+       ek = Gk(4500),
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L10-L61` → after: `L24-L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L24-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/269.js#L24-L162) · [Before (L10-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/269.js#L10-L61)

```diff
-         function XE(uE) {
-           if (mE[uE]) return mE[uE].exports;
-           var OE = mE[uE] = {
-             i: uE,
-             l: !1,
-             exports: {}
-           };
-           return EE[uE].call(OE.exports, OE, OE.exports, XE), OE.l = !0, OE.exports
-         }
-         return XE.m = EE, XE.c = mE, XE.d = function(EE, mE, uE) {
-           XE.o(EE, mE) || Object.defineProperty(EE, mE, {
-             configurable: !1,
-             enumerable: !0,
-             get: uE
-           })
-         }, XE.n = function(EE) {
- ... (36 more removed lines; see GitHub link above)
+     function lk(kk, mk, Gk, Qk) {
+       let {
+         framing: hk,
+         owner: ck
+       } = Gk;
+       try {
+         (0, nk.logClientErrorFromEveryPage)(mk, {
+           site: "characterPreview",
+           step: kk,
+           framing: hk,
+           owner: ck,
+           client: Zk.g.client(),
+           ...null === Qk || void 0 === Qk ? void 0 : Qk()
+         })
+       } catch (xk) {
+         console.warn("Failed to log the character preview's failure", xk)
+ ... (123 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L63-L113` → after: `L164-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L164-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/269.js#L164-L167) · [Before (L63-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/269.js#L63-L113)

```diff
-         var OE = function() {
-           function EE(EE, mE, XE) {
-             this.primitive = EE, this.size = mE, this.generatorBase = XE, this.expTable = new Array(this.size), this.logTable = new Array(this.size);
-             for (var OE = 1, pE = 0; pE < this.size; pE++) this.expTable[pE] = OE, (OE *= 2) >= this.size && (OE = (OE ^ this.primitive) & this.size - 1);
-             for (pE = 0; pE < this.size - 1; pE++) this.logTable[this.expTable[pE]] = pE;
-             this.zero = new uE.default(this, Uint8ClampedArray.from([0])), this.one = new uE.default(this, Uint8ClampedArray.from([1]))
-           }
-           return EE.prototype.multiply = function(EE, mE) {
-             return 0 === EE || 0 === mE ? 0 : this.expTable[(this.logTable[EE] + this.logTable[mE]) % (this.size - 1)]
-           }, EE.prototype.inverse = function(EE) {
-             if (0 === EE) throw new Error("Can't invert 0");
-             return this.expTable[this.size - this.logTable[EE] - 1]
-           }, EE.prototype.buildMonomial = function(EE, mE) {
-             if (EE < 0) throw new Error("Invalid monomial degree less than 0");
-             if (0 === mE) return this.zero;
-             var XE = new Uint8ClampedArray(EE + 1);
- ... (35 more removed lines; see GitHub link above)
+         return {
+           updateCosmetic: kk,
+           setAllCosmetics(mk) {
+             for (const Qk of Hk.s) {
```

#### 5. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L115-L629` → after: `L169-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L169-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/269.js#L169-L176) · [Before (L115-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/269.js#L115-L629)

```diff
-               if (this.isZero()) return mE;
-               if (mE.isZero()) return this;
-               var OE = this.coefficients,
-                 pE = mE.coefficients;
-               OE.length > pE.length && (OE = (XE = [pE, OE])[0], pE = XE[1]);
-               for (var lE = new Uint8ClampedArray(pE.length), UE = pE.length - OE.length, DE = 0; DE < UE; DE++) lE[DE] = pE[DE];
-               for (DE = UE; DE < pE.length; DE++) lE[DE] = uE.addOrSubtractGF(OE[DE - UE], pE[DE]);
-               return new EE(this.field, lE)
-             }, EE.prototype.multiply = function(mE) {
-               if (0 === mE) return this.field.zero;
-               if (1 === mE) return this;
-               for (var XE = this.coefficients.length, uE = new Uint8ClampedArray(XE), OE = 0; OE < XE; OE++) uE[OE] = this.field.multiply(this.coefficients[OE], mE);
-               return new EE(this.field, uE)
-             }, EE.prototype.multiplyPoly = function(mE) {
-               if (this.isZero() || mE.isZero()) return this.field.zero;
-               for (var XE = this.coefficients, OE = XE.length, pE = mE.coefficients, lE = pE.length, UE = new Uint8ClampedArray(OE + lE - 1), DE = 0; DE < OE; DE++)
- ... (499 more removed lines; see GitHub link above)
+               kk(Qk, null !== (Gk = mk[Qk]) && void 0 !== Gk ? Gk : (0, Jk.c)(Qk))
+             }
+           },
+           isReady() {
+             var kk, mk;
+             return null !== (kk = null === (mk = Ok.current) || void 0 === mk ? void 0 : mk.isReady()) && void 0 !== kk && kk
+           },
+           resetCamera() {
```

#### 6. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L631-L733` → after: `L178-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L178-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/269.js#L178-L204) · [Before (L631-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/269.js#L631-L733)

```diff
-             if ((qE = EE.readBits(4)) >= 10) throw new Error("Invalid numeric value above 9");
-             XE.push(48 + qE), uE += qE.toString()
-           }
-           return {
-             bytes: XE,
-             text: uE
-           }
-         }! function(EE) {
-           EE.Numeric = "numeric", EE.Alphanumeric = "alphanumeric", EE.Byte = "byte", EE.Kanji = "kanji", EE.ECI = "eci"
-         }(uE = mE.Mode || (mE.Mode = {})),
-         function(EE) {
-           EE[EE.Terminator = 0] = "Terminator", EE[EE.Numeric = 1] = "Numeric", EE[EE.Alphanumeric = 2] = "Alphanumeric", EE[EE.Byte = 4] = "Byte", EE[EE.Kanji = 8] = "Kanji", EE[EE.ECI = 7] = "ECI"
-         }(OE || (OE = {}));
-         var DE = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", " ", "$", "%", "*", "+", "-", ".", "/", ":"];
- 
-         function qE(EE, mE) {
- ... (87 more removed lines; see GitHub link above)
+             null === (kk = Ok.current) || void 0 === kk || kk.resetCamera()
+           },
+           setOrbit(kk) {
+             var mk;
+             null === (mk = Ok.current) || void 0 === mk || mk.setOrbit(kk)
+           },
+           turnCamera(kk) {
+             var mk;
+             const Gk = dk.e[Rk];
+             null === (mk = Ok.current) || void 0 === mk || mk.setOrbit({
+               ...Gk,
+               yaw: Gk.yaw + kk
+             })
+           },
+           async ensureReadyForCapture(kk) {
+             var mk;
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L7808-L7862` → after: `L208-L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L208-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/269.js#L208-L221) · [Before (L7808-L7862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/269.js#L7808-L7862)

```diff
-       }, function(EE, mE, XE) {
-         Object.defineProperty(mE, "__esModule", {
-           value: !0
-         });
-         var uE = XE(1),
-           OE = XE(2);
-         mE.decode = function(EE, mE) {
-           var XE = new Uint8ClampedArray(EE.length);
-           XE.set(EE);
-           for (var pE = new uE.default(285, 256, 0), lE = new OE.default(pE, XE), UE = new Uint8ClampedArray(mE), DE = !1, qE = 0; qE < mE; qE++) {
-             var CE = lE.evaluateAt(pE.exp(qE + pE.generatorBase));
-             UE[UE.length - 1 - qE] = CE, 0 !== CE && (DE = !0)
-           }
-           if (!DE) return XE;
-           var IE = new OE.default(pE, UE),
-             cE = function(EE, mE, XE, uE) {
- ... (39 more removed lines; see GitHub link above)
+       }), [Pk, Rk, lm]), (0, ck.useEffect)((() => {
+         const kk = jk.e.register(Ck);
+         let mk = !0;
+         return (() => {
+           const kk = Zk.g.openCharacter(wk.current, Rk);
+           Ok.current = kk, bk.current = {}, Bk(0), kk.ready.then((() => {
+             mk && Ok.current === kk && (Nk.current++, Bk(Nk.current), km.current = sk.current, void 0 !== sk.current && kk.setZoom(sk.current), Vk.current())
+           })).catch((Gk => {
+             var Qk;
+             (console.error("Failed to set up the character preview", Gk), mk && Ok.current === kk) && (xm(!1), lk("setup", Gk, gm.current), null === (Qk = yk.current) || void 0 === Qk || Qk.call(yk))
+           }))
+         })(), () => {
+           mk = !1, kk();
+           Ok.current.close(), Ok.current = null
```

#### 8. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L7864-L9449` → after: `L223-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L223-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/269.js#L223-L238) · [Before (L7864-L9449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/269.js#L7864-L9449)

```diff
-       }, function(EE, mE, XE) {
-         Object.defineProperty(mE, "__esModule", {
-           value: !0
-         }), mE.VERSIONS = [{
-           infoBits: null,
-           versionNumber: 1,
-           alignmentPatternCenters: [],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 7,
-             ecBlocks: [{
-               numBlocks: 1,
-               dataCodewordsPerBlock: 19
-             }]
-           }, {
-             ecCodewordsPerBlock: 10,
-             ecBlocks: [{
- ... (1570 more removed lines; see GitHub link above)
+       }), []), (0, ck.useEffect)((() => {
+         Ok.current.setStill(Dk)
+       }), [Dk]), (0, ck.useEffect)((() => {
+         Ek <= 0 || Yk <= 0 || Ok.current.resize(Ek, Yk)
+       }), [Ek, Yk]), (0, ck.useEffect)((() => {
+         if (!Wk || km.current === uk) return;
+         km.current = uk;
+         const kk = Ok.current;
+         void 0 === uk ? (kk.resetCamera(), kk.setOrbit(dk.e[Rk])) : kk.setZoom(uk)
+       }), [uk, Wk, Rk]), (0, ck.useEffect)((() => {
+         if (0 === tk) return;
+         const kk = bk.current;
+         for (const mk of Hk.s) {
+           const Gk = null === Pk || void 0 === Pk ? void 0 : Pk[mk],
+             Qk = kk[mk];
+           Gk && Gk !== Qk ? Ok.current.setCosmetic(mk, Gk) : !Gk && Qk && Kk.current[mk] && Ok.current.setCosmetic(mk, Kk.current[mk])
```

#### 9. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L9451-L9501` → after: `L240-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L240-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/269.js#L240-L253) · [Before (L9451-L9501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/269.js#L9451-L9501)

```diff
-         mE.extract = function(EE, mE) {
-           for (var XE, pE, lE = function(EE, mE, XE, uE) {
-               var pE = OE(EE, mE, XE, uE);
-               return {
-                 a11: pE.a22 * pE.a33 - pE.a23 * pE.a32,
-                 a12: pE.a13 * pE.a32 - pE.a12 * pE.a33,
-                 a13: pE.a12 * pE.a23 - pE.a13 * pE.a22,
-                 a21: pE.a23 * pE.a31 - pE.a21 * pE.a33,
-                 a22: pE.a11 * pE.a33 - pE.a13 * pE.a31,
-                 a23: pE.a13 * pE.a21 - pE.a11 * pE.a23,
-                 a31: pE.a21 * pE.a32 - pE.a22 * pE.a31,
-                 a32: pE.a12 * pE.a31 - pE.a11 * pE.a32,
-                 a33: pE.a11 * pE.a22 - pE.a12 * pE.a21
-               }
-             }({
-               x: 3.5,
- ... (35 more removed lines; see GitHub link above)
+         bk.current = {
+           ...Pk
+         }, Gm.current = !0, lm()
+       }), [Pk, tk, lm]), (0, ck.useEffect)((() => {
+         Wk && Ok.current.playEmote(null !== Lk && void 0 !== Lk ? Lk : null)
+       }), [Lk, ik, Wk]), (0, ck.useEffect)((() => {
+         Wk && Ok.current.showScene(ak)
+       }), [ak, Wk]), (0, ck.useEffect)((() => {
+         Wk && 0 === mm.current && Ok.current.setNametag(null !== Tk && void 0 !== Tk ? Tk : null)
+       }), [Tk, Wk]), (0, ck.useEffect)((() => {
+         if (!Zm) return;
+         const kk = window.setTimeout(Mm, 500);
+         return () => {
+           window.clearTimeout(kk)
```

#### 10. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L9503-L9508` → after: `L255-L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L255-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/269.js#L255-L267) · [Before (L9503-L9508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/269.js#L9503-L9508)

```diff
-       }, function(EE, mE, XE) {
-         Object.defineProperty(mE, "__esModule", {
-           value: !0
-         });
-         var uE = function(EE, mE) {
-           return Math.sqrt(Math.pow(mE.x - EE.x, 2) + Math.pow(mE.y - EE.y, 2))
+       }), [Zm, Mm]), (0, ck.useEffect)((() => {
+         if (!Wk || null === Ik || Hm) return;
+         const kk = Ok.current,
+           {
+             pitch: mk,
+             radius: Gk
+           } = dk.e[Rk];
+         if (kk.setOrbit({
+             yaw: (0, Xk.s)(Ik),
+             pitch: mk,
+             radius: Gk
+           }), (0, Mk.c)()) return () => {
+           Ok.current === kk && kk.resetCamera()
```

#### 11. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L9510-L9537` → after: `L269-L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L269-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/269.js#L269-L279) · [Before (L9510-L9537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/269.js#L9510-L9537)

```diff
- 
-         function OE(EE) {
-           return EE.reduce((function(EE, mE) {
-             return EE + mE
-           }))
-         }
- 
-         function pE(EE, mE, XE, OE) {
-           var pE, lE, UE, DE, qE = [{
-               x: Math.floor(EE.x),
-               y: Math.floor(EE.y)
-             }],
-             CE = Math.abs(mE.y - EE.y) > Math.abs(mE.x - EE.x);
-           CE ? (pE = Math.floor(EE.y), lE = Math.floor(EE.x), UE = Math.floor(mE.y), DE = Math.floor(mE.x)) : (pE = Math.floor(EE.x), lE = Math.floor(EE.y), UE = Math.floor(mE.x), DE = Math.floor(mE.y));
-           for (var IE = Math.abs(UE - pE), cE = Math.abs(DE - lE), LE = Math.floor(-IE / 2), ME = pE < UE ? 1 : -1, eE = lE < DE ? 1 : -1, AE = !0, PE = pE, oE = lE; PE !== UE + ME; PE += ME) {
-             var JE = CE ? oE : PE,
- ... (12 more removed lines; see GitHub link above)
+         const Qk = performance.now();
+         let hk = 0;
+         const ck = xk => {
+           Ok.current === kk && (kk.setOrbit({
+             yaw: Ik + (xk - Qk) / 6e3 * 2 * Math.PI,
+             pitch: mk,
+             radius: Gk
+           }), hk = requestAnimationFrame(ck))
+         };
+         return hk = requestAnimationFrame(ck), () => {
+           cancelAnimationFrame(hk), Ok.current === kk && kk.resetCamera()
```

#### 12. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L9540-L9550` → after: `L304-L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L304-L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/269.js#L304-L306) · [Before (L9540-L9550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/269.js#L9540-L9550)

```diff
-         function lE(EE, mE, XE, uE) {
-           var OE, lE = mE.y - EE.y,
-             UE = mE.x - EE.x,
-             DE = pE(EE, mE, XE, Math.ceil(uE / 2)),
-             qE = pE(EE, {
-               x: EE.x - UE,
-               y: EE.y - lE
-             }, XE, Math.ceil(uE / 2)),
-             CE = DE.shift() + qE.shift() - 1;
-           return (OE = qE.concat(CE)).concat.apply(OE, DE)
-         }
+     function ck(kk) {
+       return "number" === typeof kk && Number.isFinite(kk) && kk > 0 ? String(kk) : "unknown"
+     }
```

#### 13. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L9552-L9561` → after: `L308-L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L308-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/269.js#L308-L323) · [Before (L9552-L9561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/269.js#L9552-L9561)

```diff
-         function UE(EE, mE) {
-           var XE = OE(EE) / OE(mE),
-             uE = 0;
-           return mE.forEach((function(mE, OE) {
-             uE += Math.pow(EE[OE] - mE * XE, 2)
-           })), {
-             averageSize: XE,
-             error: uE
-           }
-         }
+     function xk() {
+       var kk;
+       return {
+         gpu: null !== (kk = (0, hk.A)()) && void 0 !== kk ? kk : "unknown",
+         deviceMemory: ck((0, Qk.v)()),
+         cores: ck(navigator.hardwareConcurrency)
+       }
+     }
+   },
+   39223: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => ck,
+       d: () => dk
+     });
+     var Qk = Gk(2024),
+       hk = Gk(4504);
```

#### 14. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L9563-L9591` → after: `L325-L331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L325-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/269.js#L325-L331) · [Before (L9563-L9591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/269.js#L9563-L9591)

```diff
-         function DE(EE, mE, XE) {
-           try {
-             var uE = lE(EE, {
-                 x: -1,
-                 y: EE.y
-               }, XE, mE.length),
-               OE = lE(EE, {
-                 x: EE.x,
-                 y: -1
-               }, XE, mE.length),
-               pE = lE(EE, {
-                 x: Math.max(0, EE.x - EE.y) - 1,
-                 y: Math.max(0, EE.y - EE.x) - 1
-               }, XE, mE.length),
-               DE = lE(EE, {
-                 x: Math.min(XE.width, EE.x + EE.y) + 1,
- ... (13 more removed lines; see GitHub link above)
+     function ck(kk) {
+       var mk;
+       return {
+         ...hk.e.store,
+         yaw: hk.e.store.yaw + (null !== (mk = Qk.c[kk].previewYaw) && void 0 !== mk ? mk : 0)
+       }
+     }
```

#### 15. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L9593-L9600` → after: `L333-L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L333-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/269.js#L333-L367) · [Before (L9593-L9600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/269.js#L9593-L9600)

```diff
-         function qE(EE, mE) {
-           for (var XE = Math.round(mE.x); EE.get(XE, Math.round(mE.y));) XE--;
-           for (var uE = Math.round(mE.x); EE.get(uE, Math.round(mE.y));) uE++;
-           for (var OE = (XE + uE) / 2, pE = Math.round(mE.y); EE.get(Math.round(OE), pE);) pE--;
-           for (var lE = Math.round(mE.y); EE.get(Math.round(OE), lE);) lE++;
-           return {
-             x: OE,
-             y: (pE + lE) / 2
+     function xk(kk, mk) {
+       kk instanceof Promise ? kk.then(mk).catch((kk => {
+         console.error("Couldn't open the preview", kk)
+       })) : mk(kk)
+     }
+     class Hk {
+       constructor(kk) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, xk(kk, (kk => {
+           this.closed ? kk.close() : (this.opened = kk, null !== this.size && kk.resize(this.size.width, this.size.height), null !== this.view && kk.show(this.view))
+         }))
+       }
+       show(kk) {
+         var mk;
+         this.view = kk, null === (mk = this.opened) || void 0 === mk || mk.show(kk)
+       }
+       resize(kk, mk) {
+ ... (19 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L9604-L9825` → after: `L514-L517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L514-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/269.js#L514-L517) · [Before (L9604-L9825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/269.js#L9604-L9825)

```diff
-         function CE(EE, mE, XE, pE, UE) {
-           var qE, CE, IE;
-           try {
-             qE = function(EE, mE, XE, pE) {
-               var UE = (OE(lE(EE, XE, pE, 5)) / 7 + OE(lE(EE, mE, pE, 5)) / 7 + OE(lE(XE, EE, pE, 5)) / 7 + OE(lE(mE, EE, pE, 5)) / 7) / 4;
-               if (UE < 1) throw new Error("Invalid module size");
-               var DE = Math.round(uE(EE, mE) / UE),
-                 qE = Math.round(uE(EE, XE) / UE),
-                 CE = Math.floor((DE + qE) / 2) + 7;
-               switch (CE % 4) {
-                 case 0:
-                   CE++;
-                   break;
-                 case 2:
-                   CE--
-               }
- ... (206 more removed lines; see GitHub link above)
+     function ck(kk) {
+       return Qk.d.openMobLineup(kk)
+     }
+     Qk.d.setDefaultHost((() => new hk))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/270.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/270.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3)

#### 1. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L4-L39` → after: `L4-L11892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L4-L11892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/270.js#L4-L11892) · [Before (L4-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/270.js#L4-L39)

```diff
-   38476: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       PRESET_SOURCES: () => uE
-     });
-     const uE = {
-       low: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
-         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
-       },
-       high: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
- ... (20 more removed lines; see GitHub link above)
+   38785: function(module, __unused_webpack_exports, __webpack_require__) {
+     var n;
+     this || self, n = function() {
+       return function() {
+         var __webpack_modules__ = {
+             4264: function(kk, mk, Gk) {
+               kk.exports = Gk(7588)
+             },
+             5036: function(kk, mk, Gk) {
+               Gk(1719), Gk(5677), Gk(6394), Gk(5334), Gk(6969), Gk(2021), Gk(8328), Gk(2129);
+               var Qk = Gk(1287);
+               kk.exports = Qk.Promise
+             },
+             2582: function(kk, mk, Gk) {
+               Gk(1646), Gk(6394), Gk(2004), Gk(462), Gk(8407), Gk(2429), Gk(1172), Gk(8288), Gk(1274), Gk(8201), Gk(6626), Gk(3211), Gk(9952), Gk(15), Gk(9831), Gk(7521), Gk(2972), Gk(6956), Gk(5222), Gk(2257);
+               var Qk = Gk(1287);
+ ... (11873 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/271.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/271.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c)

#### 1. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/271.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/271.js#L4)

```diff
-   38482: (EE, mE, XE) => {
+   41982: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/271.js#L6-L8) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/271.js#L6-L7)

```diff
-       harnessPackFiles: () => lE,
-       harnessPresetPack: () => UE
+       isMoreOptionsInFooter: () => zk,
+       isOnboardingShort: () => Ak,
+       showOnboardingPopup: () => yk
```

#### 3. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L9` → after: `L10-L753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L10-L753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/271.js#L10-L753) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/271.js#L9)

```diff
-     const uE = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
+     var Qk = Gk(68),
+       hk = Gk(1291),
+       ck = Gk.n(hk),
+       xk = Gk(1424),
+       Hk = Gk(1520),
+       Jk = Gk(1757),
+       dk = Gk(2934),
+       Zk = Gk(1913),
+       jk = Gk(1533),
+       Mk = Gk(1111),
+       nk = Gk(6699),
+       ek = Gk(2024),
+       Xk = Gk(450),
+       Uk = Gk(2019),
+       gk = Gk(3305),
+       lk = Gk(1362),
+ ... (728 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L11-L67` → after: `L755-L790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L755-L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/271.js#L755-L790) · [Before (L11-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/271.js#L11-L67)

```diff
-       return [{
-         path: "pack.wgsl",
-         source: (await EE).default
-       }]
-     }
-     const pE = {
-       water: () => OE(Promise.resolve().then((function() {
-         var EE = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
-         throw EE.code = "MODULE_NOT_FOUND", EE
-       }))),
-       sway: () => OE(Promise.resolve().then((function() {
-         var EE = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
-         throw EE.code = "MODULE_NOT_FOUND", EE
-       }))),
-       crack: () => OE(Promise.resolve().then((function() {
-         var EE = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
- ... (41 more removed lines; see GitHub link above)
+       const mk = await jk(kk, "/index/name/random", {});
+       return Mk(mk) ? mk : "err" in mk ? nk(mk.err) : (kk.setPlayerName(mk.name), {
+         outcome: "changed",
+         name: mk.name
+       })
+     }
+     async function Xk(kk, mk) {
+       const Gk = await jk(kk, "/index/name/update", {
+         name: mk
+       });
+       return Mk(Gk) ? Gk : "err" in Gk ? nk(Gk.err) : Gk.nameExists ? {
+         outcome: "taken"
+       } : (kk.setPlayerName(mk), {
+         outcome: "changed",
+         name: mk
+       })
+ ... (20 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/272.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/272.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf)

#### 1. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/272.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/272.js#L4)

```diff
-   38491: (EE, mE, XE) => {
+   54518: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/272.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/272.js#L6-L7)

```diff
-       checkShaderPackPreset: () => OE,
-       parseShaderPack: () => pE
+       CharacterCustomisationUI: () => qm
```

#### 3. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L9` → after: `L8-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L8-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/272.js#L8-L129) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/272.js#L9)

```diff
-     var uE = XE(5735);
+     var Qk = Gk(68),
+       hk = Gk(3940),
+       ck = Gk(1355),
+       xk = Gk(1362),
+       Hk = Gk(1291),
+       Jk = Gk.n(Hk),
+       dk = Gk(767),
+       Zk = Gk(722),
+       jk = Gk(711),
+       Mk = Gk(439),
+       nk = Gk(1424),
+       ek = Gk(3305),
+       Xk = Gk(2024),
+       Uk = Gk(4606),
+       gk = Gk(7179),
+       lk = Gk(4969),
+ ... (106 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L12-L15` → after: `L132-L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L132-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/272.js#L132-L235) · [Before (L12-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/272.js#L12-L15)

```diff
-       if (!EE.has("shaderPackPreset")) return;
-       if (null === (0, uE.r)(EE)) throw new Error(`Unknown shaderPackPreset "${EE.get("shaderPackPreset")}" - use ${uE.d.join(", ")}`);
-       const mE = (0, uE.k)(EE);
-       if (void 0 !== mE) throw new Error(`shaderPackPreset= runs its own pack: drop ${mE}`)
+       let {
+         wornOutfit: mk,
+         onApply: Gk
+       } = kk;
+       const {
+         t: hk
+       } = (0, nk.F)(), {
+         accountId: xk,
+         data: Hk
+       } = (0, ak.h)(Kk, !1), {
+         userContext: dk
+       } = (0, ck.b)();
+ 
+       function Zk(kk) {
+         var Gk;
+         (0, gk.d)(null !== (Gk = Kk.getState().data) && void 0 !== Gk ? Gk : [], mk, kk) ? Ek.i.showMessage({
+ ... (88 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L20-L31` → after: `L335-L1186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L335-L1186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/272.js#L335-L1186) · [Before (L20-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/272.js#L20-L31)

```diff
-       const XE = EE.get("shaderPackUrl"),
-         OE = null !== (mE = EE.get("shaderPackMode")) && void 0 !== mE ? mE : "strict";
-       if (null === XE) {
-         if (EE.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
-         return null
-       }
-       if ("lite" !== EE.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
-       if (! function(EE) {
-           return "strict" === EE || "allow" === EE
-         }(OE)) throw new Error(`Unknown shaderPackMode "${OE}" - use strict or allow`);
-       const pE = (0, uE.n)(EE);
-       if (void 0 !== pE) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${pE.trim()}`);
+       const hk = (0, ek.h)(kk, mk);
+       if (void 0 === (null === hk || void 0 === hk ? void 0 : hk.colourGroup)) return null;
+       const ck = null === (Qk = Lk.b[hk.cosmeticPack].colourGroups) || void 0 === Qk ? void 0 : Qk[hk.colourGroup];
+       return !0 !== (null === ck || void 0 === ck ? void 0 : ck.showSwatchSelector) || Gk.has(fk(kk, mk)) ? null : ck
+     }
+ 
+     function km(kk, mk, Gk, Qk) {
+       return !(0, Fk.z)(kk, mk, Gk) || Qk && null !== (0, Fk.r)(kk, mk, Gk)
+     }
+ 
+     function mm(kk, mk, Gk, Qk) {
+       const hk = rk(kk, mk),
+         ck = [],
+         xk = Object.keys(ek.c[kk]).sort(((mk, Gk) => {
+           var Qk, hk, ck, xk;
+           return (null !== (Qk = null === (hk = (0, ek.h)(kk, mk)) || void 0 === hk ? void 0 : hk.clientIdx) && void 0 !== Qk ? Qk : 0) - (null !== (ck = null === (xk = (0, ek.h)(kk, Gk)) || void 0 === xk ? void 0 : xk.clientIdx) && void 0 !== ck ? ck : 0)
+ ... (836 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L33-L34` → after: `L1188-L1234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR1188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L1188-L1234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/272.js#L1188-L1234) · [Before (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/272.js#L33-L34)

```diff
-         url: XE,
-         mode: OE
+         whenSaved: async () => {
+           const mk = await ck.whenSaved();
+           return ck.failedSince(kk) ? "failed" : mk ? "saved" : "unsaved"
+         }
+       }
+     }
+ 
+     function Hk(kk, mk) {
+       for (const [Gk, Qk] of mk) kk.setPlayerCosmetics(Gk, Qk);
+       if (null === Qk.gameBridge.latest("connectedGame").websocketUrl) ck.save(kk, mk);
+       else
+         for (const [Gk, hk] of mk) Qk.gameBridge.send("updateMyCosmetic", {
+           Vk: Gk,
+           zk: hk
+         })
+     }
+ ... (31 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/273.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/273.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325)

#### 1. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/273.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/273.js#L2)

```diff
- export const ids = [273, 274];
+ export const ids = [273];
```

#### 2. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/273.js#L4-L8) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/273.js#L4-L7)

```diff
-   38512: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       reportJsMainStall: () => UE,
-       resetJsMainStallReport: () => DE
+   39309: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => qk,
+       g: () => Ck,
+       i: () => pk
```

#### 3. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L9-L15` → after: `L10-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L10-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/273.js#L10-L308) · [Before (L9-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/273.js#L9-L15)

```diff
-     var uE = XE(38517),
-       OE = XE(2433),
-       pE = XE(38522);
-     let lE = !1;
- 
-     function UE(EE, mE, XE, UE) {
-       lE || (lE = !0, (0, OE.reportClientError)("wasm_load", (0, pE.b)(EE, mE, XE, UE, (0, pE.c)()), "JS-mainStall", !0, uE.CAPPED_COUNTS_VISIT_CAP))
+     var Qk = Gk(1291),
+       hk = Gk.n(Qk),
+       ck = Gk(2031),
+       xk = Gk(711),
+       Hk = Gk(4143),
+       Jk = Gk(1424),
+       dk = Gk(2672),
+       Zk = Gk(1913),
+       jk = Gk(2786),
+       Mk = Gk(3231),
+       nk = Gk(3317),
+       ek = Gk(4684),
+       Xk = Gk(3942),
+       Uk = Gk(4904),
+       gk = Gk(5365),
+       lk = Gk(1322);
+ ... (283 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L19` → after: `L312-L471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L312-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/273.js#L312-L471) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/273.js#L19)

```diff
-       lE = !1
+       var kk;
+       null === (kk = Bk) || void 0 === kk || kk.tearDownNotification()
+     }
+     const zk = {
+       held: "gift",
+       claimed: "check",
+       claimable: "gift",
+       needsHyper: "lock",
+       locked: "lock"
+     };
+ 
+     function Ak(kk) {
+       var mk;
+       let {
+         reward: Gk,
+         rewardKey: hk,
+ ... (144 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L22` → after: `L474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/273.js#L474) · [Before (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/273.js#L22)

```diff
-   38522: (EE, mE, XE) => {
+   39300: (kk, mk, Gk) => {
```

#### 6. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L25` → after: `L477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/273.js#L477) · [Before (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/273.js#L25)

```diff
-       c: () => pE
+       e: () => jk
```

#### 7. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L27-L28` → after: `L479-L585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L479-L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/273.js#L479-L585) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/273.js#L27-L28)

```diff
-     var uE = XE(981),
-       OE = XE(38527);
+     Gk(5370);
+     var Qk = Gk(1935),
+       hk = Gk(4650),
+       ck = Gk(5175),
+       xk = Gk(5399),
+       Hk = Gk(4726),
+       Jk = Gk(5236),
+       dk = Gk(1322);
+ 
+     function Zk(kk, mk, Gk, Qk, hk) {
+       const xk = (0, dk.jsxs)(dk.Fragment, {
+         children: [(0, dk.jsx)("div", {
+           className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
+           children: (0, dk.jsx)(Jk.b, {
+             reward: Gk
+           })
+ ... (91 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L31-L37` → after: `L588-L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L588-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/273.js#L588-L604) · [Before (L31-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/273.js#L31-L37)

```diff
-       var EE;
-       return null !== (EE = (0, uE.z)()) && void 0 !== EE ? EE : "unknown"
-     }
- 
-     function lE(EE, mE, XE, uE, pE) {
-       const lE = null === mE ? "untimed" : `${Math.round(mE)} ms`;
-       return `frames stalled, ${XE}, gpu ${(0,OE.d)(pE)}, blocking ${lE}, drawn ${Math.round(EE)} ms apart, timers ${uE.timers}, timer gap ${Math.round(uE.longestGapMs)} ms`
+       const kk = ck.sendCount;
+       return {
+         whenSaved: async () => {
+           const mk = await ck.whenSaved();
+           return ck.failedSince(kk) ? "failed" : mk ? "saved" : "unsaved"
+         }
+       }
+     }
+ 
+     function Hk(kk, mk) {
+       for (const [Gk, Qk] of mk) kk.setPlayerCosmetics(Gk, Qk);
+       if (null === Qk.gameBridge.latest("connectedGame").websocketUrl) ck.save(kk, mk);
+       else
+         for (const [Gk, hk] of mk) Qk.gameBridge.send("updateMyCosmetic", {
+           Vk: Gk,
+           zk: hk
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L40-L80` → after: `L607-L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L607-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/273.js#L607-L608) · [Before (L40-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/273.js#L40-L80)

```diff
-   38517: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       CAPPED_COUNTS_VISIT_CAP: () => pE,
-       reportCappedWasmFailure: () => DE,
-       reportUncappedWasmFailure: () => UE,
-       reportWasmCrash: () => OE,
-       reportWasmFailure: () => lE
-     });
-     var uE = XE(2433);
- 
-     function OE(EE) {
-       (0, uE.reportClientError)("wasm_load", EE.message, EE.code)
-     }
-     const pE = uE.MAX_ERRORS_PER_VISIT - 4;
- 
-     function lE(EE, mE, XE, OE) {
- ... (25 more removed lines; see GitHub link above)
+   39316: () => {},
+   39319: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/274.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/274.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3)

#### 1. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/274.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/274.js#L2)

```diff
- export const ids = [274];
+ export const ids = [274, 275];
```

#### 2. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/274.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/274.js#L4)

```diff
-   38517: (EE, mE, XE) => {
+   38827: (kk, mk, Gk) => {
```

#### 3. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/274.js#L6) · [Before (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/274.js#L6-L10)

```diff
-       CAPPED_COUNTS_VISIT_CAP: () => pE,
-       reportCappedWasmFailure: () => DE,
-       reportUncappedWasmFailure: () => UE,
-       reportWasmCrash: () => OE,
-       reportWasmFailure: () => lE
+       GemsBought: () => Vk
```

#### 4. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L12` → after: `L8-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L8-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/274.js#L8-L52) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/274.js#L12)

```diff
-     var uE = XE(2433);
+     var Qk = Gk(68),
+       hk = Gk(1291),
+       ck = Gk.n(hk),
+       xk = Gk(1424),
+       Hk = Gk(4513),
+       Jk = Gk(38836),
+       dk = Gk(6948),
+       Zk = Gk(4204),
+       jk = Gk(5038),
+       Mk = Gk(3240),
+       nk = Gk(6090),
+       ek = Gk(4784),
+       Xk = Gk(4658),
+       Uk = Gk(4650),
+       gk = Gk(4664),
+       lk = Gk(1322);
+ ... (29 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L15-L21` → after: `L55-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L55-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/274.js#L55-L158) · [Before (L15-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/274.js#L15-L21)

```diff
-       (0, uE.reportClientError)("wasm_load", EE.message, EE.code)
-     }
-     const pE = uE.MAX_ERRORS_PER_VISIT - 4;
- 
-     function lE(EE, mE, XE, OE) {
-       (0, uE.reportClientError)(EE, mE, XE, !1, uE.MAX_ERRORS_PER_VISIT, {
-         context: OE
+       const mk = kk.getBoundingClientRect();
+       if (0 === mk.width || 0 === mk.height) return !1;
+       for (const Gk of document.elementsFromPoint(mk.left + mk.width / 2, mk.top + mk.height / 2))
+         if (null === Gk.closest(".GemsBoughtScreen")) {
+           if (kk.contains(Gk)) return !0;
+           if (!Ik(Gk)) return !1
+         } return !1
+     }
+     const ik = .9;
+ 
+     function Ik(kk) {
+       return !(kk instanceof HTMLImageElement || kk instanceof HTMLCanvasElement || kk instanceof HTMLVideoElement || kk instanceof HTMLIFrameElement || kk instanceof SVGElement) && [null, "::before", "::after"].every((mk => function(kk) {
+         var mk;
+         if ("none" !== kk.backgroundImage) return !1;
+         const Gk = null === (mk = /rgba?\(([^)]*)\)/.exec(kk.backgroundColor)) || void 0 === mk ? void 0 : mk[1].split(/[\s,/]+/).filter(Boolean)[3];
+         return "transparent" === kk.backgroundColor || void 0 !== Gk && Number(Gk) < ik
+ ... (88 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L24-L27` → after: `L161-L456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L161-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/274.js#L161-L456) · [Before (L24-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/274.js#L24-L27)

```diff
- 
-     function UE(EE, mE, XE, OE) {
-       (0, uE.reportClientError)(EE, mE, XE, !1, 1 / 0, {
-         context: OE
+     var vk = Gk(4777);
+     const Sk = 2600,
+       uk = 1900,
+       Dk = 260,
+       ak = 600,
+       wk = 600,
+       Ek = 600,
+       Yk = new Set(["Escape", "Enter", " "]),
+       Ok = 240,
+       Kk = 250,
+       bk = 580,
+       tk = 920,
+       Bk = 1200,
+       Nk = [
+         [-90, 1],
+         [-150, .9],
+ ... (280 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L30-L34` → after: `L459-L584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L459-L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/274.js#L459-L584) · [Before (L30-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/274.js#L30-L34)

```diff
- 
-     function DE(EE, mE, XE, OE) {
-       (0, uE.reportClientError)(EE, mE, XE, !1, pE, {
-         context: OE
-       })
+   },
+   38836: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       soundManager: () => gk,
+       soundVolumes: () => Xk
+     });
+     var Qk = Gk(13480),
+       hk = Gk(7847),
+       ck = Gk(13473),
+       xk = Gk(38839),
+       Hk = Gk(38873),
+       Jk = Gk(27),
+       dk = Gk(19),
+       Zk = Gk(38841),
+       jk = Gk(38843),
+       Mk = Gk(38849),
+ ... (110 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/275.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/275.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a)

#### 1. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/275.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/275.js#L4)

```diff
-   38621: (EE, mE, XE) => {
+   38836: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/275.js#L6-L7) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/275.js#L6-L7)

```diff
-       coreDevTools: () => OE,
-       devTools: () => pE
+       soundManager: () => gk,
+       soundVolumes: () => Xk
```

#### 3. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L9` → after: `L9-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L9-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/275.js#L9-L20) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/275.js#L9)

```diff
-     var uE = XE(1661);
+     var Qk = Gk(13480),
+       hk = Gk(7847),
+       ck = Gk(13473),
+       xk = Gk(38839),
+       Hk = Gk(38873),
+       Jk = Gk(27),
+       dk = Gk(19),
+       Zk = Gk(38841),
+       jk = Gk(38843),
+       Mk = Gk(38849),
+       nk = Gk(38858),
+       ek = Gk(38871);
```

#### 4. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L11-L22` → after: `L22-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L22-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/275.js#L22-L33) · [Before (L11-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/275.js#L11-L22)

```diff
-       tools: XE(38627).c,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
-       },
-       setAmbientLightIntensity: async () => {
-         throw new Error("This client can't set the ambient light")
-       },
-       capturePhoto: async () => {
-         throw new Error("No game is drawing yet")
-       },
-       snapshotNextFrame: async () => {
-         throw new Error("No game is drawing yet")
+       gunHeadshot: .96,
+       bulletShellBounce: .18,
+       firstPersonReload: .24,
+       thirdPersonReload: .08,
+       gunShot: .4
+     };
+     class Uk {
+       constructor(kk, mk) {
+         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Hk.g, this._volumeMultiplier.setMultiplierType("globalVolume", mk), this._howl = (0, xk.countDecodesAs)(new hk.Howl({
+           src: [...(0, Qk.q)(kk).src],
+           pool: 15
+         }), "sound")
```

#### 5. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L24` → after: `L35-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L35-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/275.js#L35-L74) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/275.js#L24)

```diff
-     };
+       play() {
+         const kk = this._howl.play(ck.c);
+         (0, ck.e)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), kk);
+         const mk = {
+           stop: () => {
+             var Gk;
+             return null === (Gk = this.liveHowl()) || void 0 === Gk || Gk.stop(kk), mk
+           },
+           fade: (Gk, Qk, hk) => {
+             var ck;
+             return null === (ck = this.liveHowl()) || void 0 === ck || ck.fade(Gk, Qk, hk, kk), mk
+           },
+           rate: Gk => {
+             var Qk;
+             return null === (Qk = this.liveHowl()) || void 0 === Qk || Qk.rate(Gk, kk), mk
+           },
+ ... (24 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L27` → after: `L77-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L77-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/275.js#L77-L79) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/275.js#L27)

```diff
-         this.host = OE
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Jk.l.subscribe("appManagerUpdated|soundVolume", (kk => {
+           for (const mk of Object.values(this.stereoSounds)) mk.setGlobalVolume(kk)
+         }))
```

#### 7. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L29-L30` → after: `L81-L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L81-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/275.js#L81-L83) · [Before (L29-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/275.js#L29-L30)

```diff
-       setHost(EE) {
-         this.host = null !== EE && void 0 !== EE ? EE : OE
+       play(kk, mk) {
+         const Gk = this.loadSound(this.stereoSounds, kk).play();
+         return Gk.setRelativeVolume(mk), Gk
```

#### 8. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L32-L33` → after: `L85-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L85-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/275.js#L85-L88) · [Before (L32-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/275.js#L32-L33)

```diff
-       supports(EE) {
-         return this.host.tools.has(EE)
+       preload(kk) {
+         const mk = (0, Qk.n)(kk) ? [kk] : (0, Qk.s)(kk);
+         if (0 === mk.length) throw new Error(`Invalid sound name ${kk} (no sound has it or starts with it)`);
+         for (const Gk of mk) this.loadSound(this.stereoSounds, Gk)
```

#### 9. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L35-L36` → after: `L90-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L90-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/275.js#L90-L106) · [Before (L35-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/275.js#L35-L36)

```diff
-       downloadScene(EE, mE) {
-         return this.host.downloadScene(EE, mE)
+       preloadAtIdle(kk) {
+         let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mk.f;
+         const Gk = kk.filter((kk => !this.idlePreloads.has(kk)));
+         for (const hk of Gk) this.idlePreloads.add(hk);
+         const Qk = this.idlePreloadGeneration;
+         (0, jk.d)(Gk, {
+           ...mk,
+           Nm: () => Qk !== this.idlePreloadGeneration,
+           fetchFile: kk => {
+             this.idlePreloads.delete(kk);
+             try {
+               return this.preload(kk), Promise.resolve()
+             } catch (mk) {
+               return Promise.reject(mk)
+             }
+           }
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L38-L39` → after: `L108-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L108-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/275.js#L108-L116) · [Before (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/275.js#L38-L39)

```diff
-       setAmbientLightIntensity(EE) {
-         return this.host.setAmbientLightIntensity(EE)
+       loadSound(kk, mk) {
+         const Gk = kk[mk];
+         if (Gk) return Gk;
+         const hk = this.makeSound(kk, mk);
+         for (const xk of null !== (ck = (0, Qk.o)(mk)) && void 0 !== ck ? ck : []) {
+           var ck;
+           kk[xk] || this.makeSound(kk, xk)
+         }
+         return hk
```

#### 11. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L41-L42` → after: `L118-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L118-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/275.js#L118-L121) · [Before (L41-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/275.js#L41-L42)

```diff
-       capturePhoto(EE, mE, XE) {
-         return this.host.capturePhoto(EE, mE, XE)
+       makeSound(kk, mk) {
+         (0, nk.e)(mk);
+         const Gk = new Uk(mk, dk.b.get("soundVolume"));
+         return kk[mk] = Gk, Gk
```
