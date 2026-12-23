# Changed — Bundle Modifications Report (Part 195 / 199)

- **Updated at**: `2026-12-24T02:02 JST`
- **Part**: `195 / 199` (**359** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 194](part-194.md) · [Part 196 →](part-196.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/main.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299 · continued)

- **File**: `bundles/preprod.bloxd.io/main.js` (2229 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78)

#### 497. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13800-L13801` → after: `L13136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R13136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L13136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L13136) · [Before (L13800-L13801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L13800-L13801)

```diff
-             for (const mk in kk) return !1;
-             return !0
+             return "inGame" === VV.status && !0 === VV.inMatch
```

#### 498. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13806-L13824` → after: `L13140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R13140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L13140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L13140) · [Before (L13806-L13824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L13806-L13824)

```diff
-             if (null === kk) return 0;
-             if ("" === kk.trim() || isNaN(kk)) return null;
-             for (let Gk = 0; Gk < kk.length; Gk++)
-               if ("Ee+-".includes(kk.at(Gk))) return null;
-             const mk = Number(kk);
-             return Number.isInteger(mk) && mk >= 0 && mk < 1e16 ? mk : null
-           }
-           const yk = 21,
-             Fk = /^[A-Za-z0-9_-]{21}$/;
- 
-           function fk(kk) {
-             return !!kk && kk.length === yk && Fk.test(kk)
-           }
-           const rk = ["Today", "This week", "All Time"];
- 
-           function sk(kk) {
- ... (3 more removed lines; see GitHub link above)
+             return "inGame" === VV.status && !0 === VV.lobbyFull
```

#### 499. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13826-L13836` → after: `L13142-L13172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R13142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L13142-L13172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L13142-L13172) · [Before (L13826-L13836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L13826-L13836)

```diff
- 
-           function km(kk) {
-             var mk;
-             return function(kk) {
-               return "object" === typeof kk && null !== kk && !Array.isArray(kk) && "content" in kk
-             }(kk) ? {
-               content: kk.content,
-               showBackground: null === (mk = kk.showBackground) || void 0 === mk || mk
-             } : {
-               content: null !== kk && void 0 !== kk ? kk : "",
-               showBackground: !0
+           FV.d(GV, {
+             D: () => lV,
+             F: () => MV,
+             G: () => LV,
+             K: () => KV,
+             L: () => IV,
+             N: () => RV,
+             O: () => gV,
+             P: () => YV,
+             Q: () => oV,
+             e: () => dV,
+             h: () => wV,
+             i: () => jV,
+             m: () => tV,
+             o: () => XV,
+             p: () => OV,
+ ... (15 more added lines; see GitHub link above)
```

#### 500. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13841-L13854` → after: `L13350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R13350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L13350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L13350) · [Before (L13841-L13854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L13841-L13854)

```diff
-             return 0 === kk.length
-           }
- 
-           function Gm(kk) {
-             return kk.length > 0 ? kk[(mk = kk, Math.floor(Math.random() * mk.length))] : void 0;
-             var mk
-           }
- 
-           function Qm(kk) {
-             return jm.fastATan2(kk[0], kk[2])
-           }
- 
-           function hm(kk) {
-             return `${kk} Spawn Orb`
+             return void 0 === VV || null === VV
```

#### 501. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13857-L13858` → after: `L13355-L13356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R13355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L13355-L13356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L13355-L13356) · [Before (L13857-L13858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L13857-L13858)

```diff
-           function cm(kk) {
-             return `${kk} Spawner Block`
+           function dV(VV, GV, FV) {
+             return [0 | Math.floor(VV / IV), 0 | Math.floor(GV / IV), 0 | Math.floor(FV / IV)]
```

#### 502. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13860-L13862` → after: `L13358-L13366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R13358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L13358-L13366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L13358-L13366) · [Before (L13860-L13862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L13860-L13862)

```diff
- 
-           function xm(kk, mk) {
-             return `Caught Mob ${kk.replaceAll(" ","_")} ${gk(mk)}`
+           XV = new Array(iV).fill(null), JSON.stringify(XV);
+           var XV;
+           const MV = kV.e * Number(atob("NQ==")) + Number(atob("MTM="));
+           async function LV(VV) {
+             return new Promise((GV => {
+               setTimeout((() => {
+                 GV()
+               }), VV)
+             }))
```

#### 503. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13864-L14083` → after: `L13368-L13458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R13368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L13368-L13458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L13368-L13458) · [Before (L13864-L14083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L13864-L14083)

```diff
-           const Hm = {
-             Deer: "A Doe Through The Green",
-             Cow: "Stampede",
-             Sheep: "Grant Wool",
-             Pig: "Unforgotten Pig",
-             Horse: "Sunbathed Gallope",
-             Camel: "Hump Day",
-             Wolf: "Dreaming Canine",
-             Wildcat: "Whiskers"
-           };
- 
-           function Jm(kk) {
-             return Hm[kk] ? Hm[kk] : `${kk} Painting`
-           }
- 
-           function dm(kk, mk) {
- ... (204 more removed lines; see GitHub link above)
+         }, , , , , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             e: () => kV
+           });
+           const kV = 896
+         }, , (VV, GV, FV) => {
+           FV.d(GV, {
+             $: () => FG,
+             $c: () => iG,
+             Bc: () => iV,
+             C: () => CV,
+             D: () => nV,
+             Db: () => mV,
+             Dc: () => jV,
+             G: () => MG,
+             Gb: () => wV,
+ ... (75 more added lines; see GitHub link above)
```

#### 504. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14086-L14101` → after: `L13461-L13507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R13461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L13461-L13507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L13461-L13507) · [Before (L14086-L14101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14086-L14101)

```diff
-               Yellow: [15, 15, 3],
-               White: [15, 15, 15],
-               Red: [15, 3, 3],
-               Purple: [9, 3, 12],
-               Pink: [15, 8, 10],
-               Orange: [15, 11, 3],
-               Magenta: [13, 5, 12],
-               Lime: [9, 15, 5],
-               "Light Gray": [9, 9, 9],
-               "Light Blue": [3, 11, 15],
-               Green: [9, 11, 4],
-               Gray: [5, 5, 5],
-               Cyan: [4, 14, 14],
-               Brown: [7, 4, 2],
-               Blue: [3, 3, 14],
-               Black: [2, 2, 2]
+               characters: "general:characters",
+               hat: "general:hat",
+               head: "general:hair",
+               body: "general:body",
+               hands: "general:hands",
+               legs: "general:legs",
+               shoes: "general:shoes",
+               eyebrows: "general:eyebrows",
+               eyes: "general:eyes",
+               skin: "general:skin",
+               back: "general:backCosmetic",
+               cape: "general:cape",
+               nameColour: "general:name",
+               profileEffect: "general:profileEffect",
+               emote: "general:emotes",
+               pet: "general:pet",
+ ... (31 more added lines; see GitHub link above)
```

#### 505. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14105-L14107` → after: `L13511-L13521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R13511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L13511-L13521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L13511-L13521) · [Before (L14105-L14107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14105-L14107)

```diff
-             let [mk, Gk, Qk] = kk;
-             mk = jm.clamp(Math.round(mk), 0, 255), Gk = jm.clamp(Math.round(Gk), 0, 255), Qk = jm.clamp(Math.round(Qk), 0, 255);
-             return "#" + ((mk << 16) + (Gk << 8) + Qk).toString(16).padStart(6, "0")
+             return "custom" === VV.type ? VV.text : "event" === VV.type ? [{
+               translationKey: "homePage:eventBadge"
+             }] : dV[VV.type]
+           }
+           const MV = ["Minigames", "Puzzle", "Escape", "Parkour", "Cool Parkour", "Two Player Parkour", "Clutch Parkour", "Challenging Parkour", "Progressive Parkour", "Themed Parkour", "Obby", "Tower", "Roleplay", "Arena", "Duels", "Shooting", "Survival", "Simulator", "Tycoon",  … [truncated]
+             LV = ["minigames", "pvp", "moddedSurvival", "simulator", "parkourObby", "pve", "horror", "roleplay", "other"],
+             jV = ["customGames", "minigames", "pvp", "moddedSurvival", "newCustomGames", "updatedCustomGames", "simulator", "parkourObby", "pve", "horror", "roleplay", "other", "boostedGames"],
+             RV = 7;
+ 
+           function eV(VV) {
+             return "customGames" === VV ? 2 : 1
```

#### 506. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14111-L14112` → after: `L13525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R13525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L13525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L13525) · [Before (L14111-L14112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14111-L14112)

```diff
-             const Gk = Lm(kk);
-             return ck().scale(Gk, Gk, mk), om(Gk)
+             return GV * eV(VV)
```

#### 507. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14115-L14118` → after: `L13528-L13529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R13528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L13528-L13529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L13528-L13529) · [Before (L14115-L14118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14115-L14118)

```diff
-           function Pm(kk, mk, Gk) {
-             const Qk = Lm(kk),
-               hk = Lm(mk);
-             return ck().lerp(Qk, Qk, hk, Gk), om(Qk)
+           function YV(VV) {
+             return "boostedGames" === VV
```

#### 508. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14122-L14124` → after: `L13533-L13538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R13533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L13533-L13538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L13533-L13538) · [Before (L14122-L14124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14122-L14124)

```diff
-             let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [0, 0, 0];
-             const Gk = parseInt(kk.substring(1), 16);
-             return ck().set(mk, Gk >> 16, Gk >> 8 & 255, 255 & Gk)
+             if ("customGames" === VV) return "Top Custom Games";
+             if ("newCustomGames" === VV) return "New Games";
+             if ("updatedCustomGames" === VV) return "Updated Games";
+             if ("boostedGames" === VV) return "Boosted Games";
+             const GV = AV[VV];
+             return GV.endsWith("games") ? GV : `${GV} Games`
```

#### 509. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14128` → after: `L13553-L13561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R13553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L13553-L13561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L13553-L13561) · [Before (L14128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14128)

```diff
-             return qm[`${pk(kk)}Team`]
+             return oV.filter((GV => OV[GV].categoryGroup === VV)).sort(((VV, GV) => OV[GV].positionFromEnd - OV[VV].positionFromEnd))
+           }
+ 
+           function qV(VV, GV) {
+             const {
+               categoryGroup: FV,
+               positionFromEnd: kV
+             } = OV[VV];
+             return gV(FV, GV) - 1 - kV
```

#### 510. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14132-L14133` → after: `L13579-L13580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R13579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L13579-L13580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L13579-L13580) · [Before (L14132-L14133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14132-L14133)

```diff
-             const mk = im(kk);
-             return mk || (console.error("No team colour found for team name:", pk(kk)), gk(pk(kk)))
+             var GV;
+             return null !== (GV = TV[VV]) && void 0 !== GV ? GV : VV
```

#### 511. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14137-L14139` → after: `L13584-L13588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R13584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L13584-L13588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L13584-L13588) · [Before (L14137-L14139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14137-L14139)

```diff
-             kk = pk(kk);
-             const mk = qm[`${kk}UiText`];
-             return mk || (console.error("No team UI-text colour found for team name:", kk), gk(kk))
+             const GV = VV.trim().toLowerCase();
+             return GV ? MV.filter((VV => {
+               const FV = cV(VV).toLowerCase();
+               return VV.toLowerCase().includes(GV) || FV.includes(GV)
+             })) : []
```

#### 512. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14142-L14143` → after: `L13591-L13611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R13591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L13591-L13611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L13591-L13611) · [Before (L14142-L14143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14142-L14143)

```diff
-             Green: "Lime"
-           };
+               parkourObby: ["Puzzle", "Escape", "Parkour", "Cool Parkour", "Obby", "Tower", "Two Player Parkour", "Clutch Parkour", "Challenging Parkour", "Progressive Parkour", "Themed Parkour"],
+               roleplay: ["Roleplay"],
+               pvp: ["Arena", "Duels", "Shooting"],
+               simulator: ["Simulator", "Tycoon", "Clicker"],
+               pve: ["Building", "Lucky Block", "PvE", "Adventure"],
+               minigames: ["Minigames"],
+               horror: ["Horror"],
+               moddedSurvival: ["Survival"],
+               other: ["Cool Build", "Other", "Racing", "Driving", "Holiday"]
+             },
+             BV = {};
+           for (const OG of LV)
+             for (const VV of aV[OG]) BV[VV] = OG;
+ 
+           function mV(VV) {
+             return BV[VV]
+ ... (5 more added lines; see GitHub link above)
```

#### 513. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14147` → after: `L13615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R13615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L13615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L13615) · [Before (L14147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14147)

```diff
-             return null !== (mk = Sm[kk]) && void 0 !== mk ? mk : kk
+             return (0, kV.h)(null !== (GV = null === VV || void 0 === VV ? void 0 : VV.color) && void 0 !== GV ? GV : null === VV || void 0 === VV ? void 0 : VV.colour)
```

#### 514. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14151-L14153` → after: `L13619-L13640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R13619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L13619-L13640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L13619-L13640) · [Before (L14151-L14153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14151-L14153)

```diff
-             for (const mk in Sm)
-               if (Sm[mk] === kk) return mk;
-             return kk
+             return "object" === typeof VV && "type" in VV && "ProgressBar" === VV.type
+           }
+ 
+           function EV(VV) {
+             return "object" === typeof VV && "type" in VV && "StyledKeyBinding" === VV.type
+           }
+           const uV = /\[\[([^[\]]+)\]\]/g;
+ 
+           function rV(VV) {
+             const GV = [];
+             let FV = 0;
+             for (const kV of VV.matchAll(uV)) kV.index > FV && GV.push(VV.slice(FV, kV.index)), GV.push({
+               icon: kV[1]
+             }), FV = kV.index + kV[0].length;
+             return FV < VV.length && GV.push(VV.slice(FV)), GV
+           }
+ ... (6 more added lines; see GitHub link above)
```

#### 515. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14156-L14161` → after: `L13643-L13648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R13643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L13643-L13648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L13643-L13648) · [Before (L14156-L14161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14156-L14161)

```diff
-               "Tier 1": qm.grayUiText,
-               "Tier 2": qm.greenUiText,
-               "Tier 3": qm.cyanUiText,
-               "Tier 4": qm.pinkUiText,
-               "Tier 5": qm.goldUiText,
-               None: "#ffffff"
+               creative: "Creative",
+               survival: "Survival",
+               peaceful: "Peaceful",
+               survivaladventure: "Survival Adventure",
+               peacefuladventure: "Peaceful Adventure",
+               spectator: "Spectator"
```

#### 516. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14164-L14170` → after: `L13651-L13682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R13651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L13651-L13682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L13651-L13682) · [Before (L14164-L14170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14164-L14170)

```diff
-               "Tier 1": 1,
-               "Tier 2": 1.27201964951,
-               "Tier 3": 1.27201964951 ** 2,
-               "Tier 4": 1.27201964951 ** 3,
-               "Tier 5": 1.27201964951 ** 4,
-               None: 0
-             };
+               creative: "/textures/games/classic_creative/bloxd_creative_thumbnail_small.jpg",
+               survival: "/textures/games/classic_survival/bloxd_survival_thumbnail_small.jpg",
+               peaceful: "/textures/games/classic/bloxd_peaceful_thumbnail_small.jpg",
+               survivaladventure: "/textures/games/classic_survival/bloxd_survival_thumbnail_small.jpg",
+               peacefuladventure: "/textures/games/classic/bloxd_peaceful_thumbnail_small.jpg",
+               spectator: "/textures/games/classic_creative/bloxd_creative_thumbnail_small.jpg"
+             },
+             SV = {
+               global: "Per Variation",
+               perLobby: "Per Lobby",
+               none: "None"
+             },
+             PV = {
+               default: "Default",
+               flat: "Flat",
+               twoDimensions: "One Block Wide",
+ ... (16 more added lines; see GitHub link above)
```

#### 517. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14173` → after: `L13685-L13785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R13685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L13685-L13785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L13685-L13785) · [Before (L14173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14173)

```diff
-             return wm["Tier 5"] / (wm[kk] || wm["Tier 1"])
+             return VV.flatMap((VV => "customGame" === VV.type ? [VV.preview] : []))
+           }
+           let bV = function(VV) {
+             return VV.LOCAL = "LOCAL", VV.PREPROD = "PREPROD", VV.PRODUCTION = "PRODUCTION", VV
+           }({});
+           const hV = "numTimesPlayed",
+             QV = "numTimesPlayedCrazyGamesNinetyNineNightsBundle",
+             VG = "useWebGpuV2",
+             GG = "useWebGpuV2OffReset",
+             FG = "fullPoseDetail",
+             kG = !0,
+             iG = "webGpuDeviceLost",
+             lG = "hasLoadedEngineBefore",
+             fG = "pendingHomepageLoadSeconds",
+             KG = {
+               discord: {
+ ... (85 more added lines; see GitHub link above)
```

#### 518. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14180` → after: `L13789-L13796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R13789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L13789-L13796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L13789-L13796) · [Before (L14180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14180)

```diff
-             return void 0 === mk ? kk : `${kk}_${mk}`
+             return [RG("appStore", VV, GV), RG("googlePlay", VV, GV), {
+               name: "Microsoft Store",
+               handle: "Bloxd.io for Windows",
+               url: "https://apps.microsoft.com/detail/9P0RJ8FFRG7H",
+               color: "#0078D4",
+               icon: "windows",
+               click: MG(VV, "microsoftStore")
+             }]
```

#### 519. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14183-L14184` → after: `L13810-L13813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R13810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L13810-L13813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L13810-L13813) · [Before (L14183-L14184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14183-L14184)

```diff
-           function tm(kk) {
-             return kk.split("_")[0]
+           function oG(VV, GV, FV) {
+             if (0 === VV.length) return null;
+             const kV = null === GV ? -1 : VV.indexOf(GV);
+             return -1 === kV ? 1 === FV ? VV[0] : VV[VV.length - 1] : VV[(kV + FV + VV.length) % VV.length]
```

#### 520. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14188-L14195` → after: `L13824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R13824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L13824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L13824) · [Before (L14188-L14195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14188-L14195)

```diff
-             const mk = kk.split("_");
-             if (!(mk.length <= 1)) return mk.slice(1).join("_")
-           }
-           let Nm;
- 
-           function Wm(kk, mk) {
-             var Gk, Qk, hk, ck;
-             return null !== (Gk = null === kk || void 0 === kk || null === (Qk = kk.attributes) || void 0 === Qk || null === (hk = Qk.customAttributes) || void 0 === hk || null === (ck = hk.enchantments) || void 0 === ck ? void 0 : ck[mk]) && void 0 !== Gk ? Gk : null
+             return "string" === typeof VV && VV.length <= iV && kV.test(VV)
```

#### 521. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14199-L14204` → after: `L13828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R13828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L13828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L13828) · [Before (L14199-L14204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14199-L14204)

```diff
-             const mk = null === kk || void 0 === kk ? void 0 : kk.split(" ");
-             if (mk) {
-               const kk = mk[mk.length - 1];
-               if (jk.e.includes(kk)) return kk
-             }
-             return null
+             return lV(VV) ? VV : void 0
```

#### 522. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14206-L14270` → after: `L13830-L13866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R13830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L13830-L13866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L13830-L13866) · [Before (L14206-L14270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14206-L14270)

```diff
- 
-           function zm(kk) {
-             return Jk.p - jk.e.length + jk.e.indexOf(kk)
-           }! function(kk) {
-             kk.getQuickChargeMultiplier = function(kk) {
-               const mk = Wm(kk, "Quick Charge");
-               return null === mk || mk <= 0 ? 1 : Math.max(1.2 ** -mk, .1)
-             }, kk.getArrowSpeedMultiplier = function(kk) {
-               const mk = Wm(kk, "Arrow Speed");
-               return null === mk || mk <= 0 ? 1 : (1.2 * mk + 1) ** .5
-             }, kk.getFirecrackerCooldownMultiplier = function(kk) {
-               const mk = Wm(kk, "Firecracker Cooldown");
-               return null === mk || mk <= 0 ? 1 : Math.max(.85 ** mk, .4)
-             }, kk.getFirecrackerBoostMultiplier = function(kk) {
-               const mk = Wm(kk, "Firecracker Boost");
-               return null === mk || mk <= 0 ? 1 : Math.min(1 + .15 * mk, 2)
- ... (49 more removed lines; see GitHub link above)
+         }, , , , , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             c: () => fV,
+             f: () => kV,
+             i: () => lV,
+             m: () => iV
+           });
+           const kV = "playerSchematic",
+             iV = "classic_worlds",
+             lV = "classic";
+           let fV = function(VV) {
+             return VV[VV.STANDARD = 0] = "STANDARD", VV[VV.DISCORD_GUILD = 1] = "DISCORD_GUILD", VV[VV.DISCORD_DM = 2] = "DISCORD_DM", VV
+           }({})
+         }, , , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             e: () => kV
+ ... (21 more added lines; see GitHub link above)
```

#### 523. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14272-L14291` → after: `L13868-L13883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R13868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L13868-L13883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L13868-L13883) · [Before (L14272-L14291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14272-L14291)

```diff
- 
-           function ym(kk, mk) {
-             const {
-               color: Gk,
-               colour: Qk,
-               ...hk
-             } = null !== mk && void 0 !== mk ? mk : {};
-             if (!Gk && !Qk) return {
-               ...kk,
-               ...hk
-             };
-             const {
-               color: ck,
-               colour: xk,
-               ...Hk
-             } = null !== kk && void 0 !== kk ? kk : {};
- ... (4 more removed lines; see GitHub link above)
+         }, , , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             c: () => kV
+           });
+           const kV = {
+             type: "Simulator",
+             title: "Fishing",
+             description: "A relaxing fishing game, set on a string of unique islands. Explore, catch fish, and discover the secrets of this mysterious land.",
+             smallPicture: "bloxd_fishing_thumbnail_small_v2",
+             largePicture: "bloxd_fishing_thumbnail_large_v2",
+             thumbnailUseLongRatio: !0,
+             badges: [],
+             useRejoinLastLobbyButton: !1,
+             additionalMetaTags: [],
+             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19",
+             shaderPackPolicy: "allow"
```

#### 524. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14293-L14311` → after: `L13885-L13952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R13885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L13885-L13952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L13885-L13952) · [Before (L14293-L14311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14293-L14311)

```diff
-           const Fm = new WeakMap;
- 
-           function fm(kk, mk, Gk) {
-             let Qk;
-             Qk = "getEngineStats" in kk ? kk.getEngineStats().blockMetadata : kk;
-             let hk = Fm.get(Qk);
-             if (!hk) {
-               const kk = new Set(Object.keys(Qk).map((kk => Qk[kk].id)));
-               kk.add(0), hk = {
-                 blockIds: [...kk],
-                 maxBlockId: Math.max(...kk)
-               }, Fm.set(Qk, hk)
-             }
-             const {
-               blockIds: ck,
-               maxBlockId: xk
- ... (3 more removed lines; see GitHub link above)
+         }, , , , , , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             e: () => kV
+           });
+           const kV = {
+             type: "Minigames",
+             title: "Minigames",
+             description: "Never-ending rapid-fire minigames! Who can get the highest win streak?",
+             smallPicture: "bloxd_arcadeMode_thumbnail_small_2",
+             largePicture: "bloxd_arcadeMode_thumbnail_large_2",
+             thumbnailUseLongRatio: !0,
+             badges: [{
+               type: "updated",
+               dateAdded: new Date("2026-02-03T13:00:00Z")
+             }],
+             useRejoinLastLobbyButton: !1,
+ ... (52 more added lines; see GitHub link above)
```

#### 525. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14315-L14320` → after: `L13956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R13956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L13956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L13956) · [Before (L14315-L14320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14315-L14320)

```diff
-             b: () => Jk,
-             d: () => xk,
-             g: () => ck,
-             k: () => hk,
-             l: () => Qk,
-             n: () => Hk
+             b: () => kV
```

#### 526. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14322-L14381` → after: `L13958-L13982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R13958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L13958-L13982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L13958-L13982) · [Before (L14322-L14381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14322-L14381)

```diff
-           const Qk = ["Amethite", "Magmasteel", "Rubellite", "Serpentite"],
-             hk = ["", " Fragment", " Pickaxe", " Axe", " Spade", " Sword", " Hoe", " Helmet", " Chestplate", " Leggings", " Boots", " Gauntlets", " Bow", " Crossbow", " Crossbow Charged", " Spear", " Dagger", " Boomerang", " Club", " Mace", " Whip"],
-             ck = Qk.map((kk => `${kk} Boomerang`)),
-             xk = ["Cursemetal", "Kingly Amethite", "Kingly Diamond"],
-             Hk = ["Sanguine", "Spectral", "Geo", "Astral"],
-             Jk = ["Voltplate", "Nova", "Jet", "Nova Jet"]
-         }, , , , , , (kk, mk, Gk) => {
-           var Qk = Gk(470);
-           kk.exports = {
-             EPSILON: Gk(476),
-             ZERO: Qk(),
-             create: Qk,
-             clone: Gk(481),
-             angle: Gk(484),
-             Ip: Gk(488),
-             copy: Gk(505),
- ... (44 more removed lines; see GitHub link above)
+           const kV = {
+             type: "Shooting",
+             title: "game:cubeWarfare",
+             description: "game:cubeWarfareDescription",
+             smallPicture: "bloxd_warfare_thumbnail_small_gun",
+             largePicture: "bloxd_warfare_thumbnail_large_gun",
+             thumbnailUseLongRatio: !1,
+             badges: [{
+               type: "updated",
+               dateAdded: new Date("2026-05-06T12:00:00Z")
+             }],
+             useRejoinLastLobbyButton: !1,
+             additionalMetaTags: [],
+             listedVariations: ["shooting_tdm", "shooting_ffa"],
+             variationThumbnailUseBigRatio: !0,
+             customLobbyCustomSchematicLimit: 10,
+ ... (9 more added lines; see GitHub link above)
```

#### 527. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14383-L14388` → after: `L13984-L14006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R13984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L13984-L14006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L13984-L14006) · [Before (L14383-L14388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14383-L14388)

```diff
-         }, , , , , , kk => {
-           kk.exports = 1e-6
-         }, , , , , kk => {
-           kk.exports = function(kk) {
-             var mk = new Float32Array(3);
-             return mk[0] = kk[0], mk[1] = kk[1], mk[2] = kk[2], mk
+         }, , , , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             d: () => kV
+           });
+           const kV = {
+             type: "Tower",
+             title: "game:evilTower",
+             description: "game:evilTowerDescription",
+             smallPicture: "bloxd_eviltower_thumbnail_small",
+             largePicture: "bloxd_eviltower_thumbnail_large",
+             thumbnailUseLongRatio: !1,
+             badges: [],
+             useRejoinLastLobbyButton: !1,
+             additionalMetaTags: [],
+             firebaseConfig: {
+               apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+ ... (7 more added lines; see GitHub link above)
```

#### 528. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14390-L14404` → after: `L14008-L14034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14008-L14034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14008-L14034) · [Before (L14390-L14404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14390-L14404)

```diff
-         }, , , (kk, mk, Gk) => {
-           kk.exports = function(kk, mk) {
-             var Gk = Qk(kk[0], kk[1], kk[2]),
-               xk = Qk(mk[0], mk[1], mk[2]);
-             hk(Gk, Gk), hk(xk, xk);
-             var Hk = ck(Gk, xk);
-             return Hk > 1 ? 0 : Math.acos(Hk)
-           };
-           var Qk = Gk(488),
-             hk = Gk(496),
-             ck = Gk(503)
-         }, , , , kk => {
-           kk.exports = function(kk, mk, Gk) {
-             var Qk = new Float32Array(3);
-             return Qk[0] = kk, Qk[1] = mk, Qk[2] = Gk, Qk
+         }, , , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             e: () => kV
+           });
+           const kV = {
+             type: "Survival",
+             title: "game:oneBlock",
+             description: "game:oneBlockDescription",
+             smallPicture: "bloxd_oneblock_thumbnail_small_1",
+             largePicture: "bloxd_oneblock_thumbnail_large_1",
+             thumbnailUseLongRatio: !0,
+             badges: [{
+               type: "updated",
+               dateAdded: new Date("2026-06-23T11:00:00Z")
+             }, {
+               type: "popular"
+ ... (11 more added lines; see GitHub link above)
```

#### 529. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14406-L14413` → after: `L14036-L14053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14036-L14053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14036-L14053) · [Before (L14406-L14413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14406-L14413)

```diff
-         }, , , , , , , , kk => {
-           kk.exports = function(kk, mk) {
-             var Gk = mk[0],
-               Qk = mk[1],
-               hk = mk[2],
-               ck = Gk * Gk + Qk * Qk + hk * hk;
-             ck > 0 && (ck = 1 / Math.sqrt(ck), kk[0] = mk[0] * ck, kk[1] = mk[1] * ck, kk[2] = mk[2] * ck);
-             return kk
+         }, , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             c: () => kV
+           });
+           const kV = {
+             type: "Adventure",
+             title: "Skyblock",
+             description: "game:skyblockDescription",
+             smallPicture: "skyblock_thumbnail_small",
+             largePicture: "skyblock_thumbnail_large",
+             canCreateCustomLobbies: !1,
+             thumbnailUseLongRatio: !0,
+             useRejoinLastLobbyButton: !1,
+             badges: [{
+               type: "updated",
+               dateAdded: FV(545).e
+ ... (2 more added lines; see GitHub link above)
```

#### 530. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14415-L14417` → after: `L14055-L14093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14055-L14093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14055-L14093) · [Before (L14415-L14417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14415-L14417)

```diff
-         }, , , , , , , kk => {
-           kk.exports = function(kk, mk) {
-             return kk[0] * mk[0] + kk[1] * mk[1] + kk[2] * mk[2]
+         }, , , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             b: () => kV,
+             e: () => iV
+           });
+           const kV = new Date("2026-10-16T14:00:00Z"),
+             iV = new Date("2026-11-02T14:00:00Z");
+           new Date("2026-11-06T15:00:00Z")
+         }, , , , , , , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             e: () => kV
+           });
+           const kV = {
+             type: "Arena",
+             title: "game:skyWars",
+             description: "game:skyWarsDescription",
+ ... (23 more added lines; see GitHub link above)
```

#### 531. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14419-L14421` → after: `L14095-L14110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14095-L14110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14095-L14110) · [Before (L14419-L14421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14419-L14421)

```diff
-         }, , kk => {
-           kk.exports = function(kk, mk) {
-             return kk[0] = mk[0], kk[1] = mk[1], kk[2] = mk[2], kk
+         }, , , , , , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             c: () => kV
+           });
+           const kV = {
+             type: "Building",
+             title: "game:plots",
+             description: "game:plotsDescription",
+             smallPicture: "bloxd_plots_thumbnail_small_1",
+             largePicture: "bloxd_plots_thumbnail_large_1",
+             thumbnailUseLongRatio: !1,
+             badges: [],
+             useRejoinLastLobbyButton: !0,
+             additionalMetaTags: [],
+             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19",
+             shaderPackPolicy: "allow"
```

#### 532. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14423-L14425` → after: `L14112-L14129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14112-L14129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14112-L14129) · [Before (L14423-L14425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14423-L14425)

```diff
-         }, , , , , , kk => {
-           kk.exports = function(kk, mk, Gk, Qk) {
-             return kk[0] = mk, kk[1] = Gk, kk[2] = Qk, kk
+         }, , , (VV, GV, FV) => {
+           FV.d(GV, {
+             e: () => kV
+           });
+           const kV = {
+             type: "Arena",
+             title: "game:pirates",
+             description: "game:piratesDescription",
+             smallPicture: "bloxd_pirates_thumbnail_small_2",
+             largePicture: "bloxd_pirates_thumbnail_large_2",
+             thumbnailUseLongRatio: !1,
+             badges: [{
+               type: "newMap",
+               dateAdded: new Date("2026-07-01T09:00:00Z")
+             }],
+             useRejoinLastLobbyButton: !1,
+ ... (2 more added lines; see GitHub link above)
```

#### 533. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14427-L14440` → after: `L14131-L14154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14131-L14154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14131-L14154) · [Before (L14427-L14440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14427-L14440)

```diff
-         }, , , , (kk, mk, Gk) => {
-           kk.exports = function(kk, mk) {
-             var Gk = kk[0],
-               hk = kk[1],
-               ck = kk[2],
-               xk = mk[0],
-               Hk = mk[1],
-               Jk = mk[2];
-             return Math.abs(Gk - xk) <= Qk * Math.max(1, Math.abs(Gk), Math.abs(xk)) && Math.abs(hk - Hk) <= Qk * Math.max(1, Math.abs(hk), Math.abs(Hk)) && Math.abs(ck - Jk) <= Qk * Math.max(1, Math.abs(ck), Math.abs(Jk))
-           };
-           var Qk = Gk(476)
-         }, , , , kk => {
-           kk.exports = function(kk, mk) {
-             return kk[0] === mk[0] && kk[1] === mk[1] && kk[2] === mk[2]
+         }, , , , , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             e: () => kV
+           });
+           const kV = {
+             type: "Arena",
+             title: "game:rocketSpleef",
+             description: "Fire rockets and be the last one standing",
+             smallPicture: "bloxd_rocketspleef_thumbnail_small_1",
+             largePicture: "bloxd_rocketspleef_thumbnail_large_1",
+             thumbnailUseLongRatio: !0,
+             badges: [],
+             useRejoinLastLobbyButton: !1,
+             additionalMetaTags: [],
+             customLobbyCustomSchematicLimit: 10,
+             firebaseConfig: {
+ ... (8 more added lines; see GitHub link above)
```

#### 534. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14442-L14444` → after: `L14156-L14171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14156-L14171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14156-L14171) · [Before (L14442-L14444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14442-L14444)

```diff
-         }, , , , , , , , , kk => {
-           kk.exports = function(kk, mk, Gk) {
-             return kk[0] = mk[0] + Gk[0], kk[1] = mk[1] + Gk[1], kk[2] = mk[2] + Gk[2], kk
+         }, , , , , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             c: () => kV
+           });
+           const kV = {
+             type: "Minigames",
+             title: "game:luckyTowers",
+             description: "Put the odds in your favour to be the last player standing!",
+             smallPicture: "bloxd_luckytowers_thumbnail_small_1",
+             largePicture: "bloxd_luckytowers_thumbnail_large_1",
+             videoPreview: "bloxd_luckytowers_preview_video",
+             thumbnailUseLongRatio: !1,
+             badges: [],
+             useRejoinLastLobbyButton: !1,
+             additionalMetaTags: [],
+             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 535. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14446-L14448` → after: `L14173-L14189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14173-L14189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14173-L14189) · [Before (L14446-L14448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14446-L14448)

```diff
-         }, , , , , , , , , kk => {
-           kk.exports = function(kk, mk, Gk) {
-             return kk[0] = mk[0] - Gk[0], kk[1] = mk[1] - Gk[1], kk[2] = mk[2] - Gk[2], kk
+         }, , , , , , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             b: () => kV
+           });
+           const kV = {
+             type: "Lucky Block",
+             title: "game:luckyBattlegrounds",
+             description: "game:luckyBattlegroundsDescription",
+             smallPicture: "bloxd_luckybattlegrounds_thumbnail_small_2",
+             largePicture: "bloxd_luckybattlegrounds_thumbnail_large_2",
+             videoPreview: "bloxd_luckybattlegrounds_preview_video",
+             thumbnailUseLongRatio: !1,
+             badges: [],
+             useRejoinLastLobbyButton: !1,
+             urlGameNameWithoutVariation: "luckyblockbattle",
+             additionalMetaTags: [],
+ ... (1 more added lines; see GitHub link above)
```

#### 536. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14451-L14460` → after: `L14192-L14217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14192-L14217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14192-L14217) · [Before (L14451-L14460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14451-L14460)

```diff
-           kk.exports = Gk(537)
-         }, , , , kk => {
-           kk.exports = function(kk, mk, Gk) {
-             return kk[0] = mk[0] * Gk[0], kk[1] = mk[1] * Gk[1], kk[2] = mk[2] * Gk[2], kk
-           }
-         }, , , , , , (kk, mk, Gk) => {
-           kk.exports = Gk(545)
-         }, , kk => {
-           kk.exports = function(kk, mk, Gk) {
-             return kk[0] = mk[0] / Gk[0], kk[1] = mk[1] / Gk[1], kk[2] = mk[2] / Gk[2], kk
+           FV.d(GV, {
+             d: () => kV
+           });
+           const kV = {
+             type: "Minigames",
+             title: "game:doodleCube",
+             description: "game:doodleCubeDescription",
+             smallPicture: "bloxd_doodle_thumbnail_small",
+             largePicture: "bloxd_doodle_thumbnail_large",
+             thumbnailUseLongRatio: !1,
+             badges: [],
+             useRejoinLastLobbyButton: !1,
+             additionalMetaTags: [],
+             listedVariations: ["doodle_solo", "doodle_duo"],
+             variationThumbnailUseBigRatio: !0,
+             firebaseConfig: {
+ ... (10 more added lines; see GitHub link above)
```

#### 537. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14462-L14466` → after: `L14219-L14244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14219-L14244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14219-L14244) · [Before (L14462-L14466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14462-L14466)

```diff
-         }, , , , , , (kk, mk, Gk) => {
-           kk.exports = Gk(553)
-         }, , , , , kk => {
-           kk.exports = function(kk, mk, Gk) {
-             return kk[0] = Math.min(mk[0], Gk[0]), kk[1] = Math.min(mk[1], Gk[1]), kk[2] = Math.min(mk[2], Gk[2]), kk
+         }, , , , , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             d: () => kV
+           });
+           const kV = {
+             type: "Roleplay",
+             title: "game:greenville",
+             description: "game:greenvilleDescription",
+             smallPicture: "bloxd_greenville_thumbnail_small_1",
+             largePicture: "bloxd_greenville_thumbnail_large_1",
+             thumbnailUseLongRatio: !1,
+             badges: [{
+               type: "updated",
+               dateAdded: new Date("2026-11-27T16:00:00Z")
+             }],
+             useRejoinLastLobbyButton: !1,
+ ... (10 more added lines; see GitHub link above)
```

#### 538. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14468-L14470` → after: `L14246-L14271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14246-L14271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14246-L14271) · [Before (L14468-L14470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14468-L14470)

```diff
-         }, , , , , , , , kk => {
-           kk.exports = function(kk, mk, Gk) {
-             return kk[0] = Math.max(mk[0], Gk[0]), kk[1] = Math.max(mk[1], Gk[1]), kk[2] = Math.max(mk[2], Gk[2]), kk
+         }, , , , , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             d: () => kV
+           });
+           const kV = {
+             type: "Arena",
+             title: "game:bedwars",
+             description: "",
+             smallPicture: "bloxd_bedwars_thumbnail_small_2",
+             largePicture: "bloxd_bedwars_thumbnail_large_2",
+             videoPreview: "bloxd_bedwars_preview_video_2",
+             thumbnailUseLongRatio: !0,
+             useRejoinLastLobbyButton: !1,
+             additionalMetaTags: [],
+             listedVariations: ["bedwars_4v4v4v4", "bedwars_trio", "bedwars_duo", "bedwars_solo", "bedwars_4v4", "bedwars_1v1"],
+             variationThumbnailUseBigRatio: !0,
+ ... (10 more added lines; see GitHub link above)
```

#### 539. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14472-L14474` → after: `L14273-L14294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14273-L14294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14273-L14294) · [Before (L14472-L14474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14472-L14474)

```diff
-         }, , , , , , , , , kk => {
-           kk.exports = function(kk, mk) {
-             return kk[0] = Math.floor(mk[0]), kk[1] = Math.floor(mk[1]), kk[2] = Math.floor(mk[2]), kk
+         }, , , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             b: () => kV
+           });
+           const kV = {
+             type: "Minigames",
+             title: "game:murderMystery",
+             description: "game:murderMysteryDescription",
+             smallPicture: "bloxd_mudermystery_thumbnail_small",
+             largePicture: "bloxd_mudermystery_thumbnail_large",
+             thumbnailUseLongRatio: !1,
+             badges: [],
+             useRejoinLastLobbyButton: !1,
+             additionalMetaTags: [],
+             firebaseConfig: {
+               apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+ ... (6 more added lines; see GitHub link above)
```

#### 540. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14476-L14478` → after: `L14296-L14310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14296-L14310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14296-L14310) · [Before (L14476-L14478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14476-L14478)

```diff
-         }, , , , kk => {
-           kk.exports = function(kk, mk) {
-             return kk[0] = Math.ceil(mk[0]), kk[1] = Math.ceil(mk[1]), kk[2] = Math.ceil(mk[2]), kk
+         }, , , (VV, GV, FV) => {
+           FV.d(GV, {
+             c: () => kV
+           });
+           const kV = {
+             type: "Parkour",
+             title: "game:hideAndSeek",
+             description: "game:hideAndSeekDescription",
+             smallPicture: "bloxd_hideandseek_thumbnail_small",
+             largePicture: "bloxd_hideandseek_thumbnail_large",
+             thumbnailUseLongRatio: !1,
+             badges: [],
+             useRejoinLastLobbyButton: !1,
+             additionalMetaTags: [],
+             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 541. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14480-L14482` → after: `L14312-L14356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14312-L14356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14312-L14356) · [Before (L14480-L14482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14480-L14482)

```diff
-         }, , , , , , , kk => {
-           kk.exports = function(kk, mk) {
-             return kk[0] = Math.round(mk[0]), kk[1] = Math.round(mk[1]), kk[2] = Math.round(mk[2]), kk
+         }, , , (VV, GV, FV) => {
+           FV.d(GV, {
+             c: () => kV,
+             e: () => iV
+           });
+           const kV = 40,
+             iV = {
+               type: "Survival",
+               title: "game:sandbox",
+               description: "",
+               smallPicture: "bloxd_peaceful_thumbnail_small",
+               thumbnailUseLongRatio: !1,
+               badges: [],
+               useRejoinLastLobbyButton: !0,
+               additionalMetaTags: [],
+               variationThumbnailUseBigRatio: !0,
+ ... (29 more added lines; see GitHub link above)
```

#### 542. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14484-L14486` → after: `L14358-L14372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14358-L14372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14358-L14372) · [Before (L14484-L14486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14484-L14486)

```diff
-         }, , , , kk => {
-           kk.exports = function(kk, mk, Gk) {
-             return kk[0] = mk[0] * Gk, kk[1] = mk[1] * Gk, kk[2] = mk[2] * Gk, kk
+         }, , , (VV, GV, FV) => {
+           FV.d(GV, {
+             d: () => kV
+           });
+           const kV = {
+             type: "Shooting",
+             title: "game:paintball",
+             description: "Paint the town red... or whatever colour you'd like!",
+             smallPicture: "bloxd_painball_thumbnail_small_1",
+             largePicture: "bloxd_painball_thumbnail_large_1",
+             thumbnailUseLongRatio: !0,
+             badges: [],
+             useRejoinLastLobbyButton: !1,
+             additionalMetaTags: [],
+             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 543. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14488-L14490` → after: `L14374-L14400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14374-L14400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14374-L14400) · [Before (L14488-L14490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14488-L14490)

```diff
-         }, , , , kk => {
-           kk.exports = function(kk, mk, Gk, Qk) {
-             return kk[0] = mk[0] + Gk[0] * Qk, kk[1] = mk[1] + Gk[1] * Qk, kk[2] = mk[2] + Gk[2] * Qk, kk
+         }, , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             c: () => kV
+           });
+           const kV = {
+             type: "Minigames",
+             title: "Natural Disaster",
+             description: "Be the last player standing in the apocalypse!",
+             largePicture: "bloxd_naturaldisasters_thumbnail_large",
+             smallPicture: "bloxd_naturaldisasters_thumbnail_small",
+             thumbnailUseLongRatio: !0,
+             badges: [{
+               type: "updated",
+               dateAdded: new Date("2025-09-12T09:00:00Z")
+             }, {
+               type: "newMap",
+ ... (11 more added lines; see GitHub link above)
```

#### 544. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14492-L14497` → after: `L14402-L14418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14402-L14418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14402-L14418) · [Before (L14492-L14497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14492-L14497)

```diff
-         }, , , , , , , kk => {
-           kk.exports = function(kk, mk) {
-             var Gk = mk[0] - kk[0],
-               Qk = mk[1] - kk[1],
-               hk = mk[2] - kk[2];
-             return Math.sqrt(Gk * Gk + Qk * Qk + hk * hk)
+         }, , , (VV, GV, FV) => {
+           FV.d(GV, {
+             e: () => kV
+           });
+           const kV = {
+             type: "Horror",
+             title: "game:ninetyNineNightsEscapeTheForest",
+             description: "game:ninetyNineNightsDescription",
+             smallPicture: "bloxd_99_nights_thumbnail_small_v4",
+             largePicture: "bloxd_99_nights_thumbnail_large_v4",
+             videoPreview: "bloxd_99_nights_preview_video_2",
+             thumbnailUseLongRatio: !0,
+             badges: [],
+             useRejoinLastLobbyButton: !1,
+             urlGameNameWithoutVariation: "escape-the-forest",
+             additionalMetaTags: [],
+ ... (1 more added lines; see GitHub link above)
```

#### 545. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14499-L14506` → after: `L14420-L14437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14420-L14437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14420-L14437) · [Before (L14499-L14506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14499-L14506)

```diff
-         }, , , , , (kk, mk, Gk) => {
-           kk.exports = Gk(607)
-         }, , , , , , kk => {
-           kk.exports = function(kk, mk) {
-             var Gk = mk[0] - kk[0],
-               Qk = mk[1] - kk[1],
-               hk = mk[2] - kk[2];
-             return Gk * Gk + Qk * Qk + hk * hk
+         }, , , , , , , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             d: () => kV
+           });
+           const kV = {
+             type: "PvE",
+             title: "Last Stand",
+             description: "Hold out for as long as possible against endless waves!",
+             smallPicture: "LastStandThumbnail1",
+             largePicture: "LastStandThumbnailLarge1",
+             thumbnailUseLongRatio: !1,
+             badges: [{
+               type: "updated",
+               dateAdded: new Date("2025-07-29T11:00:00Z")
+             }],
+             useRejoinLastLobbyButton: !1,
+ ... (2 more added lines; see GitHub link above)
```

#### 546. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14508-L14515` → after: `L14439-L14457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14439-L14457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14439-L14457) · [Before (L14508-L14515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14508-L14515)

```diff
-         }, , , , , (kk, mk, Gk) => {
-           kk.exports = Gk(618)
-         }, , , , , , , , kk => {
-           kk.exports = function(kk) {
-             var mk = kk[0],
-               Gk = kk[1],
-               Qk = kk[2];
-             return Math.sqrt(mk * mk + Gk * Gk + Qk * Qk)
+         }, , , (VV, GV, FV) => {
+           FV.d(GV, {
+             b: () => kV
+           });
+           const kV = {
+             type: "Parkour",
+             title: "game:rocketObby",
+             description: "Use rocket jumps to beat challenging maps!",
+             smallPicture: "bloxd_rocketobby_thumbnail_small_1",
+             largePicture: "bloxd_rocketobby_thumbnail_large_1",
+             thumbnailUseLongRatio: !1,
+             badges: [],
+             useRejoinLastLobbyButton: !1,
+             additionalMetaTags: [],
+             customLobbyCustomSchematicLimit: 1,
+             listedVariations: ["rocketParkour_sheep", "rocketParkour_january"],
+ ... (3 more added lines; see GitHub link above)
```

#### 547. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14517-L14524` → after: `L14459-L14475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14459-L14475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14459-L14475) · [Before (L14517-L14524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14517-L14524)

```diff
-         }, , , , , , , (kk, mk, Gk) => {
-           kk.exports = Gk(631)
-         }, , , , , , , kk => {
-           kk.exports = function(kk) {
-             var mk = kk[0],
-               Gk = kk[1],
-               Qk = kk[2];
-             return mk * mk + Gk * Gk + Qk * Qk
+         }, , , , , , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             d: () => kV
+           });
+           const kV = {
+             type: "Arena",
+             title: "Bridge Battle",
+             description: "Build your team's bridge the fastest! Sabotage the other team with RPGs",
+             smallPicture: "bloxd_bridgeBattle_thumbnail_small_2",
+             largePicture: "bloxd_bridgeBattle_thumbnail_large_2",
+             thumbnailUseLongRatio: !0,
+             badges: [{
+               type: "updated",
+               dateAdded: new Date("2026-01-29T10:00:00Z")
+             }],
+             useRejoinLastLobbyButton: !1,
+ ... (1 more added lines; see GitHub link above)
```

#### 548. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14527-L14530` → after: `L14478-L14497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14478-L14497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14478-L14497) · [Before (L14527-L14530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14527-L14530)

```diff
-           kk.exports = Gk(645)
-         }, , kk => {
-           kk.exports = function(kk, mk) {
-             return kk[0] = -mk[0], kk[1] = -mk[1], kk[2] = -mk[2], kk
+           FV.d(GV, {
+             b: () => kV
+           });
+           const kV = {
+             type: "Duels",
+             title: "game:1v1Fights",
+             description: "",
+             smallPicture: "bloxd_ranked_pvp_thumbnail_small",
+             largePicture: "bloxd_ranked_pvp_thumbnail_large",
+             thumbnailUseLongRatio: !0,
+             badges: [{
+               type: "ranked"
+             }],
+             useRejoinLastLobbyButton: !1,
+             additionalMetaTags: [],
+             listedVariations: ["duels", "duels_build", "duels_bed", "bridge"],
+ ... (4 more added lines; see GitHub link above)
```

#### 549. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14532-L14534` → after: `L14499-L14516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14499-L14516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14499-L14516) · [Before (L14532-L14534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14532-L14534)

```diff
-         }, , , , kk => {
-           kk.exports = function(kk, mk) {
-             return kk[0] = 1 / mk[0], kk[1] = 1 / mk[1], kk[2] = 1 / mk[2], kk
+         }, , , , , , , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             e: () => kV
+           });
+           const kV = {
+             type: "Tycoon",
+             title: "Tsunami Steal Brainrots",
+             description: "Get the best brainrots while avoiding the waves!",
+             smallPicture: "bloxd_tsunami_sixseven_thumbnail_small",
+             largePicture: "bloxd_tsunami_sixseven_thumbnail_large",
+             thumbnailUseLongRatio: !1,
+             badges: [{
+               type: "updated",
+               dateAdded: new Date("2026-03-24T12:00:00Z")
+             }],
+             useRejoinLastLobbyButton: !1,
+ ... (2 more added lines; see GitHub link above)
```

#### 550. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14536-L14544` → after: `L14518-L14532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14518-L14532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14518-L14532) · [Before (L14536-L14544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14536-L14544)

```diff
-         }, , , kk => {
-           kk.exports = function(kk, mk, Gk) {
-             var Qk = mk[0],
-               hk = mk[1],
-               ck = mk[2],
-               xk = Gk[0],
-               Hk = Gk[1],
-               Jk = Gk[2];
-             return kk[0] = hk * Jk - ck * Hk, kk[1] = ck * xk - Qk * Jk, kk[2] = Qk * Hk - hk * xk, kk
+         }, , (VV, GV, FV) => {
+           FV.d(GV, {
+             c: () => kV
+           });
+           const kV = {
+             type: "Simulator",
+             title: "Work at a Restaurant",
+             description: "Work at a restaurant, serving customers and cooking food!",
+             smallPicture: "bloxd_cooking_thumbnail_small",
+             largePicture: "bloxd_cooking_thumbnail_large",
+             thumbnailUseLongRatio: !0,
+             badges: [],
+             useRejoinLastLobbyButton: !1,
+             additionalMetaTags: [],
+             shaderPackPolicy: "allow"
```

#### 551. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14546-L14551` → after: `L14534-L14552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14534-L14552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14534-L14552) · [Before (L14546-L14551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14546-L14551)

```diff
-         }, , kk => {
-           kk.exports = function(kk, mk, Gk, Qk) {
-             var hk = mk[0],
-               ck = mk[1],
-               xk = mk[2];
-             return kk[0] = hk + Qk * (Gk[0] - hk), kk[1] = ck + Qk * (Gk[1] - ck), kk[2] = xk + Qk * (Gk[2] - xk), kk
+         }, , , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             e: () => kV
+           });
+           const kV = {
+             type: "PvE",
+             title: "DimensionZ",
+             description: " Deploy into intense PvPvE matches and loot valuable gear \u2014 but if you die, you lose it all. Extract safely to grow your base, stock up at the shop, and gear up for the next run.",
+             smallPicture: "extraction_thumbnail_small",
+             largePicture: "extraction_thumbnail_large",
+             canCreateCustomLobbies: !1,
+             thumbnailUseLongRatio: !0,
+             badges: [{
+               type: "updated",
+               dateAdded: new Date("2026-04-10T11:00:00Z")
+             }],
+ ... (3 more added lines; see GitHub link above)
```

#### 552. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14553-L14559` → after: `L14554-L14589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14554-L14589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14554-L14589) · [Before (L14553-L14559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14553-L14559)

```diff
-         }, , , , kk => {
-           kk.exports = function(kk, mk) {
-             mk = mk || 1;
-             var Gk = 2 * Math.random() * Math.PI,
-               Qk = 2 * Math.random() - 1,
-               hk = Math.sqrt(1 - Qk * Qk) * mk;
-             return kk[0] = Math.cos(Gk) * hk, kk[1] = Math.sin(Gk) * hk, kk[2] = Qk * mk, kk
+         }, , , , , , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             e: () => kV
+           });
+           const kV = {
+             type: "Minigames",
+             title: "Snowball Forts",
+             description: "Team Ice vs Team Snow! Freeze the other team with snowballs to push the line, build snow walls and thaw your friends.",
+             smallPicture: "snowball_forts_thumbnail_small",
+             largePicture: "snowball_forts_thumbnail_large",
+             thumbnailUseLongRatio: !0,
+             canCreateCustomLobbies: !1,
+             badges: [{
+               type: "event",
+               event: "jollyJim2026"
+             }, {
+ ... (20 more added lines; see GitHub link above)
```

#### 553. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14561-L14567` → after: `L14591-L14604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14591-L14604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14591-L14604) · [Before (L14561-L14567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14561-L14567)

```diff
-         }, , , , , , , kk => {
-           kk.exports = function(kk, mk, Gk) {
-             var Qk = mk[0],
-               hk = mk[1],
-               ck = mk[2],
-               xk = Gk[3] * Qk + Gk[7] * hk + Gk[11] * ck + Gk[15];
-             return xk = xk || 1, kk[0] = (Gk[0] * Qk + Gk[4] * hk + Gk[8] * ck + Gk[12]) / xk, kk[1] = (Gk[1] * Qk + Gk[5] * hk + Gk[9] * ck + Gk[13]) / xk, kk[2] = (Gk[2] * Qk + Gk[6] * hk + Gk[10] * ck + Gk[14]) / xk, kk
+         }, , , , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             c: () => kV
+           });
+           const kV = {
+             type: "Minigames",
+             title: "Simon Says",
+             description: "A simple Simon Says game.",
+             smallPicture: "bloxd_simon_says_thumbnail_small",
+             largePicture: "bloxd_simon_says_thumbnail_large",
+             thumbnailUseLongRatio: !0,
+             badges: [],
+             useRejoinLastLobbyButton: !1,
+             additionalMetaTags: []
```

#### 554. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14569-L14574` → after: `L14606-L14620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14606-L14620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14606-L14620) · [Before (L14569-L14574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14569-L14574)

```diff
-         }, , , , , kk => {
-           kk.exports = function(kk, mk, Gk) {
-             var Qk = mk[0],
-               hk = mk[1],
-               ck = mk[2];
-             return kk[0] = Qk * Gk[0] + hk * Gk[3] + ck * Gk[6], kk[1] = Qk * Gk[1] + hk * Gk[4] + ck * Gk[7], kk[2] = Qk * Gk[2] + hk * Gk[5] + ck * Gk[8], kk
+         }, , , , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             e: () => kV
+           });
+           const kV = {
+             type: "Minigames",
+             title: "game:knockout",
+             description: "game:knockoutDescription",
+             smallPicture: "bloxd_knockout_thumbnail_small",
+             largePicture: "bloxd_knockout_thumbnail_large",
+             thumbnailUseLongRatio: !0,
+             badges: [],
+             useRejoinLastLobbyButton: !1,
+             additionalMetaTags: [],
+             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 555. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14576-L14589` → after: `L14622-L14642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14622-L14642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14622-L14642) · [Before (L14576-L14589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14576-L14589)

```diff
-         }, , , , , , , kk => {
-           kk.exports = function(kk, mk, Gk) {
-             var Qk = mk[0],
-               hk = mk[1],
-               ck = mk[2],
-               xk = Gk[0],
-               Hk = Gk[1],
-               Jk = Gk[2],
-               dk = Gk[3],
-               Zk = dk * Qk + Hk * ck - Jk * hk,
-               jk = dk * hk + Jk * Qk - xk * ck,
-               Mk = dk * ck + xk * hk - Hk * Qk,
-               nk = -xk * Qk - Hk * hk - Jk * ck;
-             return kk[0] = Zk * dk + nk * -xk + jk * -Jk - Mk * -Hk, kk[1] = jk * dk + nk * -Hk + Mk * -xk - Zk * -Jk, kk[2] = Mk * dk + nk * -Jk + Zk * -Hk - jk * -xk, kk
+         }, , , , , , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             d: () => kV
+           });
+           const kV = {
+             type: "Shooting",
+             title: "game:clutch",
+             description: "game:clutchDescription",
+             smallPicture: "bloxd_clutch_thumbnail_small",
+             largePicture: "bloxd_clutch_thumbnail_large",
+             thumbnailUseLongRatio: !1,
+             badges: [{
+               type: "newMap",
+               dateAdded: new Date("2026-04-22T12:00:00Z")
+             }, {
+               type: "updated",
+ ... (5 more added lines; see GitHub link above)
```

#### 556. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14591-L14599` → after: `L14644-L14658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14644-L14658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14644-L14658) · [Before (L14591-L14599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14591-L14599)

```diff
-         }, , , , , , , kk => {
-           kk.exports = function(kk, mk, Gk, Qk) {
-             var hk = Gk[1],
-               ck = Gk[2],
-               xk = mk[1] - hk,
-               Hk = mk[2] - ck,
-               Jk = Math.sin(Qk),
-               dk = Math.cos(Qk);
-             return kk[0] = mk[0], kk[1] = hk + xk * dk - Hk * Jk, kk[2] = ck + xk * Jk + Hk * dk, kk
+         }, , , , , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             d: () => kV
+           });
+           const kV = {
+             type: "Roleplay",
+             title: "Dress Up",
+             description: "Express yourself! Dress up your character to match the theme, then strut the catwalk and get voted on by other players.",
+             smallPicture: "bloxd_dress_up_thumbnail_small",
+             largePicture: "bloxd_dress_up_thumbnail_large",
+             thumbnailUseLongRatio: !0,
+             useRejoinLastLobbyButton: !1,
+             additionalMetaTags: [],
+             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19",
+             shaderPackPolicy: "allow"
```

#### 557. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14601-L14609` → after: `L14660-L14678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14660-L14678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14660-L14678) · [Before (L14601-L14609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14601-L14609)

```diff
-         }, , kk => {
-           kk.exports = function(kk, mk, Gk, Qk) {
-             var hk = Gk[0],
-               ck = Gk[2],
-               xk = mk[0] - hk,
-               Hk = mk[2] - ck,
-               Jk = Math.sin(Qk),
-               dk = Math.cos(Qk);
-             return kk[0] = hk + Hk * Jk + xk * dk, kk[1] = mk[1], kk[2] = ck + Hk * dk - xk * Jk, kk
+         }, , , , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             c: () => kV
+           });
+           const kV = {
+             type: "Arena",
+             title: "Sky Islands",
+             urlGameNameWithoutVariation: "sky-islands",
+             description: "Explore floating islands, mine resources, and battle for diamonds and glory!",
+             smallPicture: "bloxd_sky_islands_thumbnail_small",
+             largePicture: "bloxd_sky_islands_thumbnail_large",
+             badges: [{
+               type: "updated",
+               dateAdded: new Date("2026-05-08T12:00:00Z")
+             }],
+             thumbnailUseLongRatio: !1,
+ ... (3 more added lines; see GitHub link above)
```

#### 558. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14611-L14619` → after: `L14680-L14696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14680-L14696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14680-L14696) · [Before (L14611-L14619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14611-L14619)

```diff
-         }, , , , , , kk => {
-           kk.exports = function(kk, mk, Gk, Qk) {
-             var hk = Gk[0],
-               ck = Gk[1],
-               xk = mk[0] - hk,
-               Hk = mk[1] - ck,
-               Jk = Math.sin(Qk),
-               dk = Math.cos(Qk);
-             return kk[0] = hk + xk * dk - Hk * Jk, kk[1] = ck + xk * Jk + Hk * dk, kk[2] = mk[2], kk
+         }, , , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             c: () => kV
+           });
+           const kV = {
+             type: "Simulator",
+             title: "Football",
+             description: "Two teams battle it out on the pitch!",
+             smallPicture: "bloxd_goalRush_thumbnail_small",
+             largePicture: "bloxd_goalRush_thumbnail_large",
+             thumbnailUseLongRatio: !0,
+             useRejoinLastLobbyButton: !1,
+             badges: [{
+               type: "updated",
+               dateAdded: new Date("2026-04-27T13:00:00Z")
+             }],
+ ... (1 more added lines; see GitHub link above)
```

#### 559. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14633-L14639` → after: `L14700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14700) · [Before (L14633-L14639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14633-L14639)

```diff
-             c: () => Zk,
-             f: () => ck,
-             g: () => Hk,
-             j: () => dk,
-             k: () => Qk,
-             l: () => xk,
-             o: () => hk
+             d: () => kV
```

#### 560. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14641-L14663` → after: `L14702-L14712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14702-L14712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14702-L14712) · [Before (L14641-L14663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14641-L14663)

```diff
-           const Qk = 30,
-             hk = {
-               id: "super",
-               rank: "super",
-               entitlementId: "super_rank",
-               premiumCurrencyPrice: 330,
-               cape: "super"
-             },
-             ck = {
-               id: "hyper",
-               rank: "hyper",
-               entitlementId: "hyper_rank",
-               premiumCurrencyPrice: 1600,
-               cape: "super"
-             },
-             xk = [hk, ck];
- ... (7 more removed lines; see GitHub link above)
+           const kV = {
+             type: "Simulator",
+             title: "Heroes vs Brainrots",
+             description: "Fight as heroes or brainrots in this free-for-all PvP arena.",
+             smallPicture: "bloxd_heroesvbrainrots_thumbnail_small",
+             largePicture: "bloxd_heroesvbrainrots_thumbnail_large",
+             thumbnailUseLongRatio: !0,
+             badges: [],
+             useRejoinLastLobbyButton: !1,
+             additionalMetaTags: [],
+             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 561. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14665-L14668` → after: `L14714-L14731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14714-L14731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14714-L14731) · [Before (L14665-L14668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14665-L14668)

```diff
- 
-           function dk(kk) {
-             var mk, Gk;
-             return null !== (mk = null === (Gk = xk.find((mk => mk.id === kk))) || void 0 === Gk ? void 0 : Gk.entitlementId) && void 0 !== mk ? mk : null
+         }, , , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             c: () => kV
+           });
+           const kV = {
+             type: "PvE",
+             title: "Core Defenders",
+             description: "Mine for resources, build turrets, and jump into the heat of battle to defend the core from waves of enemies!",
+             smallPicture: "bloxd_core_defenders_thumbnail_small",
+             largePicture: "bloxd_core_defenders_thumbnail_large",
+             thumbnailUseLongRatio: !0,
+             badges: [{
+               type: "newMap",
+               dateAdded: new Date("2026-05-20T14:00:00Z")
+             }],
+             useRejoinLastLobbyButton: !1,
+ ... (2 more added lines; see GitHub link above)
```

#### 562. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14670-L14672` → after: `L14733-L14748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14733-L14748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14733-L14748) · [Before (L14670-L14672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14670-L14672)

```diff
- 
-           function Zk(kk) {
-             return kk.includes("super") || kk.includes("hyper")
+         }, , , , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             d: () => kV
+           });
+           const kV = {
+             type: "Horror",
+             title: "game:containmentBreach",
+             description: "game:containmentBreachDescription",
+             smallPicture: "bloxd_containment_breach_thumbnail_small_red_eyes",
+             largePicture: "bloxd_containment_breach_thumbnail_large_red_eyes",
+             videoPreview: "bloxd_containment_breach_preview_video",
+             thumbnailUseLongRatio: !1,
+             badges: [],
+             useRejoinLastLobbyButton: !1,
+             urlGameNameWithoutVariation: "scpContainmentBreach",
+             additionalMetaTags: []
```

#### 563. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14676` → after: `L14752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14752) · [Before (L14676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14676)

```diff
-             e: () => Qk
+             c: () => kV
```

#### 564. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14678-L14694` → after: `L14754-L14765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14754-L14765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14754-L14765) · [Before (L14678-L14694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14678-L14694)

```diff
-           class Qk {
-             constructor(kk, mk) {
-               this.keyToValueTable = kk, this.valueToKeyTable = void 0;
-               const Gk = {};
-               for (const Qk in this.keyToValueTable) {
-                 const kk = this.keyToValueTable[Qk];
-                 if (void 0 !== Gk[kk]) throw new Error(`Duplicate value found in bi-directional table: ${String(kk)}`);
-                 Gk[kk] = "string" === mk ? Qk : Number(Qk)
-               }
-               this.valueToKeyTable = Gk
-             }
-             get(kk) {
-               return this.keyToValueTable[kk]
-             }
-             reverseGet(kk) {
-               return this.valueToKeyTable[kk]
- ... (1 more removed lines; see GitHub link above)
+           const kV = {
+             type: "Arena",
+             title: "PvP Civilisation",
+             description: "Climb the tier ladder by killing other players, become a PVP Pro and challenge the PVP God!",
+             smallPicture: "bloxd_pvp_civ_thumbnail_small",
+             largePicture: "bloxd_pvp_civ_thumbnail_large",
+             thumbnailUseLongRatio: !1,
+             badges: [],
+             useRejoinLastLobbyButton: !1,
+             urlGameNameWithoutVariation: "pvp-civilization",
+             additionalMetaTags: [],
+             canCreateCustomLobbies: !1
```

#### 565. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14698-L14706` → after: `L14769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14769) · [Before (L14698-L14706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14698-L14706)

```diff
-             c: () => nk,
-             g: () => Zk,
-             i: () => jk,
-             l: () => dk,
-             n: () => Jk,
-             o: () => ck,
-             p: () => Hk,
-             s: () => ek,
-             u: () => Qk
+             d: () => kV
```

#### 566. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14708-L14712` → after: `L14771-L14780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14771-L14780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14771-L14780) · [Before (L14708-L14712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14708-L14712)

```diff
-           const Qk = ["developer", "admin", "super", "hyper", "youtuber", "creatorLevel1", "creatorLevel2", "creatorLevel3"],
-             hk = ["creatorLevel1", "creatorLevel2", "creatorLevel3"];
- 
-           function ck(kk) {
-             return hk.includes(kk)
+           const kV = {
+             type: "Simulator",
+             title: "Eat To Grow",
+             description: "Eat blocks and players to become the biggest in the lobby!",
+             smallPicture: "eat_to_grow_thumbnail_small",
+             largePicture: "eat_to_grow_thumbnail_large",
+             thumbnailUseLongRatio: !0,
+             badges: [],
+             useRejoinLastLobbyButton: !1,
+             additionalMetaTags: []
```

#### 567. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14714-L14717` → after: `L14782-L14796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14782-L14796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14782-L14796) · [Before (L14714-L14717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14714-L14717)

```diff
-           const xk = new Set(["developer", "youtuber", ...hk]);
- 
-           function Hk(kk) {
-             return kk.some((kk => xk.has(kk)))
+         }, , , , , , (VV, GV, FV) => {
+           FV.d(GV, {
+             e: () => kV
+           });
+           const kV = {
+             type: "Horror",
+             title: "Backrooms",
+             description: "Delve into the endless yellow halls together and see how far you can get! You are not alone.",
+             smallPicture: "bloxd_backrooms_thumbnail_small",
+             largePicture: "bloxd_backrooms_thumbnail_large",
+             thumbnailUseLongRatio: !1,
+             badges: [],
+             useRejoinLastLobbyButton: !1,
+             urlGameNameWithoutVariation: "backrooms",
+             additionalMetaTags: []
```

#### 568. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14719-L14879` → after: `L14798-L14834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14798-L14834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14798-L14834) · [Before (L14719-L14879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14719-L14879)

```diff
-           const Jk = "hyper-rank-logo",
-             dk = {
-               developer: {
-                 icon: "wrench",
-                 mainRGB: "#a4a4a4",
-                 bracketRGB: "#cef3ff",
-                 chatTag: [{
-                   str: "Dev",
-                   strRGB: "#cef3ff"
-                 }],
-                 nameTag: {
-                   iconShadowRGB: "#838383"
-                 },
-                 visible: !0
-               },
-               admin: {
- ... (145 more removed lines; see GitHub link above)
+         }, , , (VV, GV, FV) => {
+           FV.d(GV, {
+             c: () => fV
+           });
+           var kV = FV(162),
+             iV = FV(153),
+             lV = FV(776);
+           const fV = {
+             localGameName: null,
+             devOnlyGameNames: ["testGym", "schematicTester"],
+             allowDuplicateIds: !1,
+             useLocalDatabase: !1,
+             useBillingSandbox: !1,
+             useBillingTestProjects: !1,
+             useFakeAppStores: !1,
+             greenlightChecksEnabled: !0,
+ ... (21 more added lines; see GitHub link above)
```

#### 569. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14881-L14889` → after: `L14836-L14866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14836-L14866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14836-L14866) · [Before (L14881-L14889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14881-L14889)

```diff
-         }, , , , , , , , (kk, mk, Gk) => {
-           function Qk(kk) {
-             return "noGamePlayed" === kk || "leftGame" === kk
-           }
- 
-           function hk(kk) {
-             return "inGame" === kk.status && !0 === kk.inMatch
-           }
- 
+             if (null !== fV.localCountry && !lV.e.includes(fV.localCountry)) throw new Error(`Set localCountry in packages/shared/src/localConfigValues.ts to a country code such as "GB", not ${String(fV.localCountry)}`)
+           }(function() {
+             {
+               const VV = FV(779);
+               for (const GV of VV.keys()) return VV(GV).localConfigValues
+             }
+           }()), {
+             NODE_ENV: "production",
+             PUBLIC_URL: "",
+             WDS_SOCKET_HOST: void 0,
+             WDS_SOCKET_PATH: void 0,
+             WDS_SOCKET_PORT: void 0,
+             FAST_REFRESH: !0,
+             REACT_APP_DEV_URLS: "false"
+           }.REACT_APP_BLOXD_LOCAL_DOMAIN && (fV.localDomain = {
+             NODE_ENV: "production",
+ ... (15 more added lines; see GitHub link above)
```

#### 570. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14891` → after: `L14868-L14869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14868-L14869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14868-L14869) · [Before (L14891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14891)

```diff
-             return "inGame" === kk.status && !0 === kk.lobbyFull
+             var GV = new Error("Cannot find module '" + VV + "'");
+             throw GV.code = "MODULE_NOT_FOUND", GV
```

#### 571. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14898-L14901` → after: `L14879-L14885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14879-L14885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14879-L14885) · [Before (L14898-L14901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14898-L14901)

```diff
-             K: () => gk,
-             L: () => lk,
-             N: () => qk,
-             b: () => Zk,
+             I: () => GG,
+             M: () => CV,
+             Q: () => UV,
+             U: () => iG,
+             X: () => TV,
+             Z: () => eV,
+             ab: () => uV,
```

#### 572. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14904` → after: `L14889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14889) · [Before (L14904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14904)

```diff
-             f: () => Rk,
+             eb: () => pV,
```

#### 573. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14906-L14908` → after: `L14891-L14894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14891-L14894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14891-L14894) · [Before (L14906-L14908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14906-L14908)

```diff
-             j: () => Ck,
-             k: () => Uk,
-             n: () => xk,
+             ib: () => tV,
+             l: () => DV,
+             lb: () => qV,
+             nb: () => BV,
```

#### 574. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14911-L15096` → after: `L14898-L14913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14898-L14913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14898-L14913) · [Before (L14911-L15096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L14911-L15096)

```diff
-             t: () => hk,
-             u: () => ck,
-             y: () => Mk
-           });
-           const xk = 3e5,
-             Hk = 9e5,
-             Jk = 3e4,
-             dk = 3e4;
-           class Zk extends Error {
-             constructor(kk, mk, Gk, Qk) {
-               let hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-                 ck = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
-               super(mk), this.httpCode = kk, this.errorMessageForUser = Gk, this.errorMessageTranslationParams = Qk, this.responseBody = hk, this.retryAfterMs = ck, this.name = "BadHttpCodeError"
-             }
-           }
-           let jk = function(kk) {
- ... (170 more removed lines; see GitHub link above)
+             w: () => YV
+           });
+           var kV = FV(491),
+             iV = FV(790),
+             lV = FV(146),
+             fV = FV(169),
+             KV = FV(167),
+             yV = FV(797),
+             IV = FV(472),
+             dV = FV(799),
+             XV = FV(448),
+             MV = FV(481),
+             LV = FV(479),
+             jV = FV(162);
+           const RV = 20,
+             eV = 1e6;
```

#### 575. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15099` → after: `L14916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14916) · [Before (L15099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15099)

```diff
-             return void 0 === kk || null === kk
+             return !(0, IV.E)((0, fV.Yc)(VV))
```

#### 576. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15104-L15105` → after: `L14919-L14920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14919-L14920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14919-L14920) · [Before (L15104-L15105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15104-L15105)

```diff
-           function Zk(kk, mk, Gk) {
-             return [0 | Math.floor(kk / dk), 0 | Math.floor(mk / dk), 0 | Math.floor(Gk / dk)]
+           function YV(VV) {
+             return "string" === typeof VV && "" !== VV && !gV(VV)
```

#### 577. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15107-L15115` → after: `L14922-L14933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14922-L14933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14922-L14933) · [Before (L15107-L15115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15107-L15115)

```diff
-           jk = new Array(hk).fill(null), JSON.stringify(jk);
-           var jk;
-           const Mk = Qk.c * Number(atob("NQ==")) + Number(atob("MTM="));
-           async function nk(kk) {
-             return new Promise((mk => {
-               setTimeout((() => {
-                 mk()
-               }), kk)
-             }))
+ 
+           function wV(VV) {
+             return (0, jV.g)(VV)
+           }
+ 
+           function oV(VV, GV) {
+             var FV, kV;
+             return !gV(GV) || null === (FV = null === (kV = (0, lV.q)(VV)) || void 0 === kV ? void 0 : kV.canJoinPublicRequestedLobbyName) || void 0 === FV || FV
+           }
+ 
+           function OV(VV) {
+             return iV.l.lobbyNameIsGuild(VV) ? kV.c.DISCORD_GUILD : iV.i.lobbyNameIsDm(VV) ? kV.c.DISCORD_DM : kV.c.STANDARD
```

#### 578. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15143` → after: `L14937-L14948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14937-L14948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14937-L14948) · [Before (L15143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15143)

```diff
-             return Zk((0, hk.wb)(kk))
+             if ("string" === typeof VV) {
+               VV = (VV = (VV = VV.replace(/\|/g, "")).replace(/ /g, "")).replace(/\u2800/g, "");
+               const iV = (0, fV.Yc)(VV);
+               if (null !== iV) {
+                 var GV, FV, kV;
+                 "-" === VV.charAt(0) && (VV = VV.substring(1));
+                 const lV = (null !== (GV = null === (FV = VV.match(/^0+\d/)) || void 0 === FV || null === (kV = FV[0]) || void 0 === kV ? void 0 : kV.length) && void 0 !== GV ? GV : 1) - 1;
+                 VV = `${"0".repeat(lV)}${iV}`
+               }
+               return VV.toLowerCase()
+             }
+             return VV
```

#### 579. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15148` → after: `L14957-L14962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14957-L14962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14957-L14962) · [Before (L15148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15148)

```diff
-             return null !== (mk = null === kk || void 0 === kk ? void 0 : kk.startsWith(Qk.f)) && void 0 !== mk && mk
+             if (AV(kV) || GV.push("Game name is not valid"), (0, lV.f)(kV) || GV.push("This game does not support creating custom lobbies"), VV.listedOptions.emojis && (iV = VV.listedOptions.emojis, /^[\p{Emoji}]{1,3}$/u.test(iV) || GV.push("You can only choose up to 3 emojis")), … [truncated]
+               const FV = VV.worldOptions.voidDeathHeight,
+                 kV = VV.worldOptions.worldBorder;
+               VV.worldOptions.voidDeathHeight && (FV < dV.K || FV > dV.I) && GV.push(`Void Death Height must be between ${dV.K} and ${dV.I}`), VV.worldOptions.worldBorder && (kV < dV.O || kV > dV.J) && GV.push(`World Border must be between ${dV.O} and ${dV.J}`), VV.worldOptions.w … [truncated]
+             }
+             return GV
```

#### 580. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15152` → after: `L14966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14966) · [Before (L15152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15152)

```diff
-             return kk && Zk(kk) && kk.split("|")[1] || null
+             return VV !== kV.m && (void 0 !== (0, jV.d)(lV.d, VV) || (0, KV.j)(VV))
```

#### 581. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15156` → after: `L14970-L14987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14970-L14987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14970-L14987) · [Before (L15156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15156)

```diff
-             return jk((0, hk.wb)(kk))
+             let GV;
+             try {
+               const FV = /^[a-z]+:\/\//i.test(VV) ? VV : `https://${VV}`;
+               GV = new URL(FV).hostname
+             } catch {
+               return null
+             }
+             const FV = GV.split(".");
+             if (3 !== FV.length) return null;
+             const [kV, iV, lV] = FV;
+             if (!/^[A-Za-z0-9-]+$/.test(kV)) return null;
+             const fV = Object.values(MV.c).find((VV => VV === `${iV}.${lV}`));
+             return void 0 === fV ? null : {
+               subDomain: kV,
+               domain: iV,
+               topLevelDomain: lV,
+ ... (2 more added lines; see GitHub link above)
```

#### 582. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15160` → after: `L14994-L15009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R14994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L14994-L15009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L14994-L15009) · [Before (L15160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15160)

```diff
-             return mk && mk !== ck ? `${Qk.f}|${kk}|${mk}` : `${Qk.f}|${kk}`
+             return VV.length < cV ? {
+               translationKey: "worldBuilder:nameTooShort",
+               params: {
+                 min: String(cV)
+               }
+             } : VV.length > pV ? {
+               translationKey: "worldBuilder:nameTooLong",
+               params: {
+                 max: String(pV)
+               }
+             } : GV && (0, yV.c)(VV).length < yV.w ? {
+               translationKey: "worldBuilder:nameNeedsLetters",
+               params: {
+                 min: String(yV.w)
+               }
+             } : null
```

#### 583. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15164` → after: `L15014-L15028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15014-L15028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15014-L15028) · [Before (L15164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15164)

```diff
-             return `classic_${nk(kk,mk)}`
+             function FV(GV) {
+               if (GV) {
+                 if (Array.isArray(GV))
+                   for (const VV of GV) FV(VV);
+                 if (GV.name && !mV.has(GV.type) && VV.add(GV.name), GV.type)
+                   if ("object" === typeof GV.type) FV(GV.type);
+                   else {
+                     if ("string" !== typeof GV.type) throw new Error(`Unknown schema type. typeof schema.type: ${typeof GV.type}. schema.type: ${GV.type}`);
+                     if ("record" === GV.type && GV.fields)
+                       for (const kV of GV.fields) kV.name && VV.add(kV.name), kV.type && FV(kV);
+                     "array" === GV.type && GV.items && FV(GV.items), "map" === GV.type && GV.values && FV(GV.values)
+                   }
+               }
+             }
+             for (const kV of Object.values(GV)) FV(kV)
```

#### 584. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15168` → after: `L15032-L15038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15032-L15038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15032-L15038) · [Before (L15168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15168)

```diff
-             return ek(kk)
+             return VV.replace(/\u2591/g, "")
+           }
+ 
+           function UV(VV, GV) {
+             let FV = GV;
+             for (const kV of VV) FV = Math.max(FV, kV);
+             return FV
```

#### 585. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15172` → after: `L15042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15042) · [Before (L15172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15172)

```diff
-             return "string" === typeof kk && Jk.test(kk)
+             return ArrayBuffer.isView(VV) && !(VV instanceof DataView)
```

#### 586. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15176-L15180` → after: `L15046-L15227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15046-L15227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15046-L15227) · [Before (L15176-L15180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15176-L15180)

```diff
-             let mk = kk;
-             if (kk.startsWith("classic_")) {
-               const Gk = (0, hk.wb)(kk);
-               if (!Gk) return null;
-               mk = Gk
+             if (JV(VV)) return [...VV];
+             if ("object" === typeof VV)
+               for (const GV in VV) VV[GV] = EV(VV[GV]);
+             return VV
+           }
+ 
+           function uV(VV) {
+             return VV.replace(/\W/g, "")
+           }
+           let rV;
+           var ZV, WV, vV, SV, PV, HV, nV, xV, sV;
+           const NV = [18, 0, 1, 216, 226, "a", 87, 7, 5, 219, "d", 8, 255, "length", "c", 179, 4, "undefined", void 0, 13, 2, 3, 63, 6, "fromCodePoint", 12, "push", "b", !1, !0, 225, 191, 213, "g", 91, 8191, 88, 14, "h", 59, 71, "e", 40, 138, "i", 34, 16, 47, 111];
+ 
+           function zV(...VV) {
+             return VV[NV[13]] = NV[2], typeof ZV[VV[NV[1]]] === NV[17] ? ZV[VV[NV[1]]] = function(...VV) {
+               for (QV(VV[NV[13]] = NV[2], VV[NV[5]] = 'anMKWiSARjkmCIQcTpPrsGFODoZXtEJgeBN:)62!;qbh<[uH9+=ldfV?(L>U{1,%~vw4@/*`$"#x_0y}.3z8^&5]|Y7', VV[-NV[0]] = "" + (VV[NV[1]] || ""), VV[-NV[4]] = VV[-NV[0]].length, VV[NV[10]] = [], VV[NV[8]] = NV[1], VV[NV[9]] = NV[1], VV[NV[7 … [truncated]
+ ... (166 more added lines; see GitHub link above)
```

#### 587. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15188-L15190` → after: `L15230-L15234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15230-L15234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15230-L15234) · [Before (L15188-L15190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15188-L15190)

```diff
- 
-           function lk(kk, mk, Gk) {
-             return `${kk}|${mk&&mk!==ck?mk:ck}|${Gk}`
+           KV.GUILD_LOBBY_NAME_PREFIX = "discord-guild";
+           const yV = {
+             [kV.b.LOCAL]: "http://localhost:3000/auth-callback/discord",
+             [kV.b.PREPROD]: "https://preprod.bloxd.io/auth-callback/discord",
+             [kV.b.PRODUCTION]: "https://bloxd.io/auth-callback/discord"
```

#### 588. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15192-L15205` → after: `L15236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15236) · [Before (L15192-L15205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15192-L15205)

```diff
-         }, , , (kk, mk, Gk) => {
-           Gk.d(mk, {
-             d: () => xk,
-             f: () => Qk,
-             i: () => ck,
-             l: () => hk
-           });
-           const Qk = "playerSchematic",
-             hk = "classic_worlds",
-             ck = "classic";
-           let xk = function(kk) {
-             return kk[kk.STANDARD = 0] = "STANDARD", kk[kk.DISCORD_GUILD = 1] = "DISCORD_GUILD", kk[kk.DISCORD_DM = 2] = "DISCORD_DM", kk
-           }({})
-         }, , , (kk, mk, Gk) => {
+         }, , , , , , , (VV, GV, FV) => {
```

#### 589. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15209` → after: `L15239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15239) · [Before (L15209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15209)

```diff
-             d: () => Zk,
+             f: () => LV,
```

#### 590. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15211-L15212` → after: `L15241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15241) · [Before (L15211-L15212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15211-L15212)

```diff
-             j: () => Jk,
-             k: () => dk,
+             l: () => KV,
```

#### 591. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15214` → after: `L15243-L15245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15243-L15245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15243-L15245) · [Before (L15214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15214)

```diff
-             q: () => ck
+             r: () => IV,
+             v: () => iV,
+             w: () => lV
```

#### 592. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15229` → after: `L15260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15260) · [Before (L15229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15229)

```diff
-             return mk.length >= ck ? mk : null
+             return GV.length >= lV ? GV : null
```

#### 593. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15233` → after: `L15264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15264) · [Before (L15233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15233)

```diff
-             return Gk ? `/${kk}/${mk}/${encodeURIComponent(Gk)}` : `/${kk}/${mk}`
+             return FV ? `/${VV}/${GV}/${encodeURIComponent(FV)}` : `/${VV}/${GV}`
```

#### 594. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15242` → after: `L15273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15273) · [Before (L15242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15242)

```diff
-             return kk.urlId ? Jk("player", kk.urlId, null !== (mk = Hk(kk.name)) && void 0 !== mk ? mk : kk.name) : `/player/${encodeURIComponent(kk.name)}`
+             return VV.urlId ? yV("player", VV.urlId, null !== (GV = KV(VV.name)) && void 0 !== GV ? GV : VV.name) : `/player/${encodeURIComponent(VV.name)}`
```

#### 595. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15267` → after: `L15298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15298) · [Before (L15267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15267)

```diff
-         }, , , , (kk, mk, Gk) => {
+         }, , (VV, GV, FV) => {
```

#### 596. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15269-L15270` → after: `L15300-L15303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15300-L15303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15300-L15303) · [Before (L15269-L15270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15269-L15270)

```diff
-             D: () => hk,
-             G: () => nk,
+             B: () => iV,
+             F: () => LV,
+             H: () => yV,
+             I: () => wV,
```

#### 597. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15273` → after: `L15306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15306) · [Before (L15273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15273)

```diff
-             M: () => gk,
+             O: () => eV,
```

#### 598. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15275-L15282` → after: `L15308-L15313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15308-L15313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15308-L15313) · [Before (L15275-L15282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15275-L15282)

```diff
-             U: () => Uk,
-             V: () => Zk,
-             W: () => xk,
-             d: () => Hk,
-             h: () => ek,
-             i: () => Xk,
-             l: () => jk,
-             n: () => ck,
+             R: () => fV,
+             b: () => KV,
+             c: () => jV,
+             f: () => RV,
+             j: () => XV,
+             k: () => lV,
```

#### 599. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15284-L15286` → after: `L15315-L15317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15315-L15317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15315-L15317) · [Before (L15284-L15286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15284-L15286)

```diff
-             s: () => dk,
-             v: () => qk,
-             z: () => Qk
+             p: () => IV,
+             t: () => oV,
+             x: () => kV
```

#### 600. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15299` → after: `L15330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15330) · [Before (L15299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15299)

```diff
-               return null !== (Qk = null === kk || void 0 === kk ? void 0 : kk[Gk]) && void 0 !== Qk ? Qk : ""
+               return null !== (kV = null === VV || void 0 === VV ? void 0 : VV[FV]) && void 0 !== kV ? kV : ""
```

#### 601. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15324` → after: `L15355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15355) · [Before (L15324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15324)

```diff
-         }, , , , (kk, mk, Gk) => {
+         }, , , , , , , (VV, GV, FV) => {
```

#### 602. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15326` → after: `L15357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15357) · [Before (L15326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15326)

```diff
-             e: () => Qk
+             c: () => kV
```

#### 603. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15329` → after: `L15360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15360) · [Before (L15329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15329)

```diff
-         }, , , , , , , , , (kk, mk, Gk) => {
+         }, , , , , , , (VV, GV, FV) => {
```

#### 604. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15361` → after: `L15392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15392) · [Before (L15361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15361)

```diff
-         }, , , , , , , (kk, mk, Gk) => {
+         }, , , , (VV, GV, FV) => {
```

#### 605. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15366-L15367` → after: `L15396-L15397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15396-L15397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15396-L15397) · [Before (L15366-L15367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15366-L15367)

```diff
-             J: () => pk,
-             L: () => gk,
+             I: () => lV.o,
+             M: () => OV,
```

#### 606. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15369-L15370` → after: `L15399-L15403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15399-L15403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15399-L15403) · [Before (L15369-L15370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15369-L15370)

```diff
-             P: () => Ck,
-             c: () => Hk,
+             Q: () => YV,
+             R: () => gV,
+             T: () => tV,
+             U: () => oV,
+             b: () => KV,
```

#### 607. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15372-L15374` → after: `L15405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15405) · [Before (L15372-L15374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15372-L15374)

```diff
-             h: () => Zk,
-             i: () => Xk,
-             m: () => ek,
+             j: () => dV,
```

#### 608. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15376-L15377` → after: `L15407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15407) · [Before (L15376-L15377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15376-L15377)

```diff
-             o: () => dk,
-             q: () => jk,
+             r: () => jV,
```

#### 609. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15379-L15380` → after: `L15409-L15410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15409-L15410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15409-L15410) · [Before (L15379-L15380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15379-L15380)

```diff
-             v: () => xk,
-             y: () => ck.l
+             u: () => IV,
+             y: () => XV
```

#### 610. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15382` → after: `L15412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15412) · [Before (L15382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15382)

```diff
-           var Qk = Gk(113),
+           var kV = FV(124),
```

#### 611. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15384` → after: `L15414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15414) · [Before (L15384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15384)

```diff
-             ck = Gk(796);
+             lV = FV(825);
```

#### 612. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15388` → after: `L15418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15418) · [Before (L15388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15388)

```diff
-             return null !== (kk = navigator.gpu) && void 0 !== kk ? kk : null
+             return null !== (VV = navigator.gpu) && void 0 !== VV ? VV : null
```

#### 613. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15392` → after: `L15422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15422) · [Before (L15392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15392)

```diff
-               return kk ? await (0, ck.h)(kk) : null
+               return VV ? await (0, lV.k)(VV) : null
```

#### 614. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15394` → after: `L15424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15424) · [Before (L15394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15394)

```diff
-               return console.error(`Couldn't get a WebGPU adapter to ${mk}.`, Gk), null
+               return console.error(`Couldn't get a WebGPU adapter to ${GV}.`, FV), null
```

#### 615. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15416` → after: `L15446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15446) · [Before (L15416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15416)

```diff
-             return Mk(kk, "gen-12lp", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (mk = null === (Gk = globalThis.navigator) || void 0 === Gk ? void 0 : Gk.userAgent) && void 0 !== mk ? mk : "")
+             return MV(VV, "gen-12lp", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (GV = null === (FV = globalThis.navigator) || void 0 === FV ? void 0 : FV.userAgent) && void 0 !== GV ? GV : "")
```

#### 616. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15425` → after: `L15455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15455) · [Before (L15425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15425)

```diff
-             return Mk(kk, "gen-9", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (mk = null === (Gk = globalThis.navigator) || void 0 === Gk ? void 0 : Gk.userAgent) && void 0 !== mk ? mk : "")
+             return MV(VV, "gen-9", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (GV = null === (FV = globalThis.navigator) || void 0 === FV ? void 0 : FV.userAgent) && void 0 !== GV ? GV : "")
```

#### 617. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15430` → after: `L15460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15460) · [Before (L15430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15430)

```diff
-             let Qk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (mk = null === (Gk = globalThis.navigator) || void 0 === Gk ? void 0 : Gk.userAgent) && void 0 !== mk ? mk : "";
+             let kV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (GV = null === (FV = globalThis.navigator) || void 0 === FV ? void 0 : FV.userAgent) && void 0 !== GV ? GV : "";
```

#### 618. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15440` → after: `L15470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15470) · [Before (L15440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15440)

```diff
-             let Qk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (mk = null === (Gk = globalThis.navigator) || void 0 === Gk ? void 0 : Gk.userAgent) && void 0 !== mk ? mk : "";
+             let kV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (GV = null === (FV = globalThis.navigator) || void 0 === FV ? void 0 : FV.userAgent) && void 0 !== GV ? GV : "";
```

#### 619. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15450` → after: `L15479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15479) · [Before (L15450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15450)

```diff
-         }, , , , , , , , , (kk, mk, Gk) => {
+         }, , , , , , , , (VV, GV, FV) => {
```

#### 620. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15453-L15456` → after: `L15482-L15485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15482-L15485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15482-L15485) · [Before (L15453-L15456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15453-L15456)

```diff
-             d: () => ck,
-             g: () => Hk,
-             h: () => dk,
-             l: () => hk
+             f: () => lV,
+             i: () => KV,
+             k: () => IV,
+             o: () => iV
```

#### 621. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15458` → after: `L15487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15487) · [Before (L15458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15458)

```diff
-           var Qk = Gk(799);
+           var kV = FV(829);
```

#### 622. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15465` → after: `L15494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15494) · [Before (L15465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15465)

```diff
-               powerPreference: Qk.e
+               powerPreference: kV.d
```

#### 623. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15470` → after: `L15499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15499) · [Before (L15470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15470)

```diff
-                 powerPreference: Qk.e,
+                 powerPreference: kV.d,
```

#### 624. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15486` → after: `L15515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15515) · [Before (L15486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15486)

```diff
-               (0, Qk.K)(kk, mk, Zk)
+               (0, kV.J)(VV, GV, dV)
```

#### 625. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15500-L15501` → after: `L15529-L15530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15529-L15530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15529-L15530) · [Before (L15500-L15501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15500-L15501)

```diff
-               vendor: null !== (mk = null === (Gk = kk.info) || void 0 === Gk ? void 0 : Gk.vendor) && void 0 !== mk ? mk : "",
-               architecture: null !== (Qk = null === (hk = kk.info) || void 0 === hk ? void 0 : hk.architecture) && void 0 !== Qk ? Qk : ""
+               vendor: null !== (GV = null === (FV = VV.info) || void 0 === FV ? void 0 : FV.vendor) && void 0 !== GV ? GV : "",
+               architecture: null !== (kV = null === (iV = VV.info) || void 0 === iV ? void 0 : iV.architecture) && void 0 !== kV ? kV : ""
```

#### 626. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15507` → after: `L15536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15536) · [Before (L15507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15507)

```diff
-             return /swiftshader/i.test(`${null!==(mk=null===(Gk=kk.info)||void 0===Gk?void 0:Gk.vendor)&&void 0!==mk?mk:""} ${null!==(Qk=null===(hk=kk.info)||void 0===hk?void 0:hk.architecture)&&void 0!==Qk?Qk:""}`)
+             return /swiftshader/i.test(`${null!==(GV=null===(FV=VV.info)||void 0===FV?void 0:FV.vendor)&&void 0!==GV?GV:""} ${null!==(kV=null===(iV=VV.info)||void 0===iV?void 0:iV.architecture)&&void 0!==kV?kV:""}`)
```

#### 627. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15512` → after: `L15541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15541) · [Before (L15512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15512)

```diff
-             return null !== (mk = null !== (Gk = null === (Qk = kk.info) || void 0 === Qk ? void 0 : Qk.isFallbackAdapter) && void 0 !== Gk ? Gk : kk.isFallbackAdapter) && void 0 !== mk && mk
+             return null !== (GV = null !== (FV = null === (kV = VV.info) || void 0 === kV ? void 0 : kV.isFallbackAdapter) && void 0 !== FV ? FV : VV.isFallbackAdapter) && void 0 !== GV && GV
```

#### 628. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15518` → after: `L15547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15547) · [Before (L15518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15518)

```diff
-         }, , , (kk, mk, Gk) => {
+         }, , , , (VV, GV, FV) => {
```

#### 629. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15520-L15521` → after: `L15549-L15550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15549-L15550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15549-L15550) · [Before (L15520-L15521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15520-L15521)

```diff
-             A: () => Zk,
-             D: () => pk,
+             B: () => wV,
+             E: () => yV,
```

#### 630. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15524-L15527` → after: `L15553-L15556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15553-L15556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15553-L15556) · [Before (L15524-L15527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15524-L15527)

```diff
-             K: () => gk,
-             N: () => Uk,
-             e: () => Lk,
-             i: () => Pk,
+             L: () => eV,
+             d: () => AV,
+             h: () => qV,
+             k: () => OV,
```

#### 631. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15529-L15531` → after: `L15558-L15560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15558-L15560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15558-L15560) · [Before (L15529-L15531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15529-L15531)

```diff
-             p: () => qk,
-             r: () => lk,
-             v: () => dk,
+             q: () => YV,
+             s: () => IV,
+             w: () => XV,
```

#### 632. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15556` → after: `L15585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15585) · [Before (L15556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15556)

```diff
-                     vendor: null !== (Gk = kk.getParameter(null !== (Qk = null === Jk || void 0 === Jk ? void 0 : Jk.UNMASKED_VENDOR_WEBGL) && void 0 !== Qk ? Qk : kk.VENDOR)) && void 0 !== Gk ? Gk : "",
+                     vendor: null !== (FV = VV.getParameter(null !== (kV = null === yV || void 0 === yV ? void 0 : yV.UNMASKED_VENDOR_WEBGL) && void 0 !== kV ? kV : VV.VENDOR)) && void 0 !== FV ? FV : "",
```

#### 633. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15583` → after: `L15612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15612) · [Before (L15583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15583)

```diff
-             return hk ? Qk : void 0
+             return iV ? kV : void 0
```

#### 634. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15610` → after: `L15639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15639) · [Before (L15610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15610)

```diff
-             return hk && null !== (kk = Qk) && void 0 !== kk && kk.renderer ? Qk : Mk
+             return iV && null !== (VV = kV) && void 0 !== VV && VV.renderer ? kV : MV
```

#### 635. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15627` → after: `L15656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15656) · [Before (L15627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15627)

```diff
-             Xk ??= null !== (mk = null === (Gk = kk.getSupportedExtensions()) || void 0 === Gk ? void 0 : Gk.includes("KHR_parallel_shader_compile")) && void 0 !== mk ? mk : null
+             RV ??= null !== (GV = null === (FV = VV.getSupportedExtensions()) || void 0 === FV ? void 0 : FV.includes("KHR_parallel_shader_compile")) && void 0 !== GV ? GV : null
```

#### 636. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15647` → after: `L15676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15676) · [Before (L15647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15647)

```diff
-         }, , , (kk, mk, Gk) => {
+         }, , (VV, GV, FV) => {
```

#### 637. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15650-L15654` → after: `L15680-L15683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15680-L15683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15680-L15683) · [Before (L15650-L15654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15650-L15654)

```diff
-             E: () => Rk,
-             b: () => Uk,
-             c: () => Mk,
-             g: () => Lk,
-             k: () => Pk,
+             D: () => tV,
+             e: () => eV,
+             i: () => MV,
+             l: () => AV,
```

#### 638. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15657-L15660` → after: `L15687-L15689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15687-L15689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15687-L15689) · [Before (L15657-L15660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15657-L15660)

```diff
-             q: () => pk,
-             t: () => lk,
-             w: () => nk,
-             y: () => ik
+             p: () => wV,
+             s: () => YV,
+             w: () => LV
```

#### 639. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15662-L15664` → after: `L15691-L15693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15691-L15693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15691-L15693) · [Before (L15662-L15664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15662-L15664)

```diff
-           var Qk = Gk(820),
-             hk = Gk(808),
-             ck = Gk(39);
+           var kV = FV(855),
+             iV = FV(838),
+             lV = FV(36);
```

#### 640. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15707` → after: `L15736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15736) · [Before (L15707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15707)

```diff
-             return Qk.s.includes(kk) ? kk : null
+             return kV.n.includes(VV) ? VV : null
```

#### 641. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15712` → after: `L15741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15741) · [Before (L15712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15712)

```diff
-             return "number" === typeof kk && Number.isFinite(kk) ? kk : 0
+             return "number" === typeof VV && Number.isFinite(VV) ? VV : 0
```

#### 642. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15726` → after: `L15755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15755) · [Before (L15726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15726)

```diff
-             let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hk.d.old_intel_webgpu_v1,
+             let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : iV.e.old_intel_webgpu_v1,
```

#### 643. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15741` → after: `L15770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15770) · [Before (L15741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15741)

```diff
-         }, , , , , , (kk, mk, Gk) => {
+         }, , , , , , , (VV, GV, FV) => {
```

#### 644. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15743-L15746` → after: `L15772-L15775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15772-L15775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15772-L15775) · [Before (L15743-L15746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15743-L15746)

```diff
-             d: () => Hk,
-             f: () => Mk,
-             i: () => Jk,
-             j: () => jk
+             e: () => KV,
+             h: () => MV,
+             k: () => yV,
+             m: () => XV
```

#### 645. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15748-L15750` → after: `L15777-L15779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15777-L15779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15777-L15779) · [Before (L15748-L15750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15748-L15750)

```diff
-           var Qk = Gk(813),
-             hk = Gk(39),
-             ck = Gk(818);
+           var kV = FV(840),
+             iV = FV(36),
+             lV = FV(846);
```

#### 646. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15754` → after: `L15783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15783) · [Before (L15754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15754)

```diff
-               const Gk = ck.Pb[kk].bucketWeights;
+               const FV = lV.Qb[VV].bucketWeights;
```

#### 647. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15757` → after: `L15786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15786) · [Before (L15757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15757)

```diff
-               const mk = `ab_p_${kk}`;
+               const GV = `ab_p_${VV}`;
```

#### 648. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15762` → after: `L15791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15791) · [Before (L15762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15762)

```diff
-                 console.error(`Failed to parse user percentile for "${kk}", defaulting to a random percentile:`, Qk)
+                 console.error(`Failed to parse user percentile for "${VV}", defaulting to a random percentile:`, kV)
```

#### 649. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15769` → after: `L15798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15798) · [Before (L15769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15769)

```diff
-             for (const mk in ck.Pb) kk[mk] = xk(mk);
+             for (const GV in lV.Qb) VV[GV] = fV(GV);
```

#### 650. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15774` → after: `L15803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15803) · [Before (L15774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15774)

```diff
-             const mk = ck.Pb[kk].bucketWeights;
+             const GV = lV.Qb[VV].bucketWeights;
```

#### 651. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15783` → after: `L15812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15812) · [Before (L15783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15783)

```diff
-             return `ab_exposed_${kk}`
+             return `ab_exposed_${VV}`
```

#### 652. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15793` → after: `L15822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15822) · [Before (L15793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15793)

```diff
-         }, , , , , (kk, mk, Gk) => {
+         }, , (VV, GV, FV) => {
```

#### 653. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15800` → after: `L15829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15829) · [Before (L15800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15800)

```diff
-             throw new Error(`Failed to determine A/B testing bucket: test key=${Gk} user percentile=${mk} bucket weights=${JSON.stringify(kk)}`)
+             throw new Error(`Failed to determine A/B testing bucket: test key=${FV} user percentile=${GV} bucket weights=${JSON.stringify(VV)}`)
```

#### 654. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15805` → after: `L15834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15834) · [Before (L15805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15805)

```diff
-         }, , , , , (kk, mk, Gk) => {
+         }, , , , , , (VV, GV, FV) => {
```

#### 655. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15810` → after: `L15839-L15840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15839-L15840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15839-L15840) · [Before (L15810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15810)

```diff
-             C: () => tk,
+             B: () => CV,
+             Cb: () => DV,
```

#### 656. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15818-L15821` → after: `L15849-L15850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15849-L15850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15849-L15850) · [Before (L15818-L15821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15818-L15821)

```diff
-             Kb: () => Jk,
-             Lb: () => hk,
-             Nb: () => Zk,
-             O: () => Pk,
+             Mb: () => iV,
+             N: () => MV,
```

#### 657. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15829` → after: `L15857-L15858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15857-L15858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15857-L15858) · [Before (L15829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15829)

```diff
-             Z: () => Lk,
+             W: () => wV,
+             Y: () => oV,
```

#### 658. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15831-L15833` → after: `L15860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15860) · [Before (L15831-L15833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15831-L15833)

```diff
-             bb: () => lk,
-             cb: () => Ik,
-             e: () => ck,
+             d: () => lV,
```

#### 659. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15835-L15838` → after: `L15862-L15867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15862-L15867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15862-L15867) · [Before (L15835-L15838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15835-L15838)

```diff
-             h: () => Sk,
-             hb: () => Xk,
-             l: () => vk,
-             lb: () => jk,
+             fb: () => YV,
+             g: () => pV,
+             i: () => cV,
+             jb: () => TV,
+             kb: () => RV,
+             m: () => mV,
```

#### 660. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15840-L15841` → after: `L15869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15869) · [Before (L15840-L15841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15840-L15841)

```diff
-             n: () => ak,
-             p: () => Dk,
+             nb: () => KV,
```

#### 661. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15843` → after: `L15871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15871) · [Before (L15843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15843)

```diff
-             qb: () => dk,
+             rb: () => IV,
```

#### 662. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15845-L15846` → after: `L15873-L15874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15873-L15874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15873-L15874) · [Before (L15845-L15846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15845-L15846)

```diff
-             t: () => Ok,
-             ub: () => Uk,
+             sb: () => eV,
+             vb: () => fV,
```

#### 663. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15935` → after: `L15960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15960) · [Before (L15935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15935)

```diff
-                 ccuAnalyticsOtherLabels: ["CZ", "XZ"]
+                 ccuAnalyticsOtherLabels: ["ld", "hI"]
```

#### 664. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15955` → after: `L15980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R15980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L15980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L15980) · [Before (L15955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15955)

```diff
-                 ccuAnalyticsOtherLabels: ["CZ", "XZ"]
+                 ccuAnalyticsOtherLabels: ["ld", "hI"]
```

#### 665. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15975` → after: `L16000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16000) · [Before (L15975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15975)

```diff
-                 ccuAnalyticsOtherLabels: ["CZ", "XZ"],
+                 ccuAnalyticsOtherLabels: ["ld", "hI"],
```

#### 666. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15996` → after: `L16021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16021) · [Before (L15996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L15996)

```diff
-                 ccuAnalyticsOtherLabels: ["CZ", "XZ"],
+                 ccuAnalyticsOtherLabels: ["ld", "hI"],
```

#### 667. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16017` → after: `L16042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16042) · [Before (L16017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L16017)

```diff
-                 ccuAnalyticsOtherLabels: ["CZ", "XZ"],
+                 ccuAnalyticsOtherLabels: ["ld", "hI"],
```

#### 668. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16038` → after: `L16063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16063) · [Before (L16038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L16038)

```diff
-                 ccuAnalyticsOtherLabels: ["CZ", "XZ"],
+                 ccuAnalyticsOtherLabels: ["ld", "hI"],
```

#### 669. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16059` → after: `L16084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16084) · [Before (L16059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L16059)

```diff
-                 ccuAnalyticsOtherLabels: ["CZ", "XZ"],
+                 ccuAnalyticsOtherLabels: ["ld", "hI"],
```

#### 670. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16085` → after: `L16110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16110) · [Before (L16085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L16085)

```diff
-                 ccuAnalyticsOtherLabels: ["CZ", "XZ"],
+                 ccuAnalyticsOtherLabels: ["ld", "hI"],
```

#### 671. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16106` → after: `L16131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16131) · [Before (L16106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L16106)

```diff
-                 ccuAnalyticsOtherLabels: ["CZ", "XZ"],
+                 ccuAnalyticsOtherLabels: ["ld", "hI"],
```

#### 672. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16128` → after: `L16153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16153) · [Before (L16128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L16128)

```diff
-                 ccuAnalyticsOtherLabels: ["CZ", "XZ"],
+                 ccuAnalyticsOtherLabels: ["ld", "hI"],
```

#### 673. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16150` → after: `L16175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16175) · [Before (L16150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L16150)

```diff
-                 ccuAnalyticsOtherLabels: ["CZ"],
+                 ccuAnalyticsOtherLabels: ["ld"],
```

#### 674. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16182` → after: `L16207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16207) · [Before (L16182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L16182)

```diff
-                 ccuAnalyticsOtherLabels: ["nZ"],
+                 ccuAnalyticsOtherLabels: ["zI"],
```

#### 675. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16204` → after: `L16229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16229) · [Before (L16204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L16204)

```diff
-                 ccuAnalyticsOtherLabels: ["gZ"]
+                 ccuAnalyticsOtherLabels: ["Vd"]
```

#### 676. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16224` → after: `L16249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16249) · [Before (L16224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L16224)

```diff
-                 ccuAnalyticsOtherLabels: ["pZ", "site_used"],
+                 ccuAnalyticsOtherLabels: ["Fd", "site_used"],
```

#### 677. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16245` → after: `L16270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16270) · [Before (L16245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L16245)

```diff
-                 ccuAnalyticsOtherLabels: ["pZ", "site_used"],
+                 ccuAnalyticsOtherLabels: ["Fd", "site_used"],
```

#### 678. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16271` → after: `L16296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16296) · [Before (L16271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L16271)

```diff
-                 ccuAnalyticsOtherLabels: ["pZ", "site_used"],
+                 ccuAnalyticsOtherLabels: ["Fd", "site_used"],
```

#### 679. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16340` → after: `L16365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16365) · [Before (L16340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L16340)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "nZ"],
+                 ccuAnalyticsOtherLabels: ["site_used", "zI"],
```

#### 680. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16372` → after: `L16397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16397) · [Before (L16372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L16372)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "nZ"],
+                 ccuAnalyticsOtherLabels: ["site_used", "zI"],
```

#### 681. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16394` → after: `L16419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16419) · [Before (L16394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L16394)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "nZ"],
+                 ccuAnalyticsOtherLabels: ["site_used", "zI"],
```

#### 682. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16416` → after: `L16441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16441) · [Before (L16416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L16416)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "nZ"],
+                 ccuAnalyticsOtherLabels: ["site_used", "zI"],
```

#### 683. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16438` → after: `L16463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16463) · [Before (L16438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L16438)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "nZ"],
+                 ccuAnalyticsOtherLabels: ["site_used", "zI"],
```

#### 684. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16460` → after: `L16485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16485) · [Before (L16460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L16460)

```diff
-                 ccuAnalyticsOtherLabels: ["VZ"],
+                 ccuAnalyticsOtherLabels: ["Cd"],
```

#### 685. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16482` → after: `L16507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16507) · [Before (L16482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L16482)

```diff
-                 ccuAnalyticsOtherLabels: ["VZ"],
+                 ccuAnalyticsOtherLabels: ["Cd"],
```

#### 686. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16509` → after: `L16534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16534) · [Before (L16509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L16509)

```diff
-                 ccuAnalyticsOtherLabels: ["nZ"],
+                 ccuAnalyticsOtherLabels: ["zI"],
```

#### 687. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16579` → after: `L16604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16604) · [Before (L16579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L16579)

```diff
-                 ccuAnalyticsOtherLabels: ["nZ"],
+                 ccuAnalyticsOtherLabels: ["zI"],
```

#### 688. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16601` → after: `L16626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16626) · [Before (L16601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L16601)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "nZ"],
+                 ccuAnalyticsOtherLabels: ["site_used", "zI"],
```

#### 689. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16712` → after: `L16737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16737) · [Before (L16712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L16712)

```diff
-                 ccuAnalyticsOtherLabels: ["VZ"],
+                 ccuAnalyticsOtherLabels: ["Cd"],
```

#### 690. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16734` → after: `L16759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16759) · [Before (L16734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L16734)

```diff
-                 ccuAnalyticsOtherLabels: ["VZ"],
+                 ccuAnalyticsOtherLabels: ["Cd"],
```

#### 691. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16809` → after: `L16834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16834) · [Before (L16809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L16809)

```diff
-                 ccuAnalyticsOtherLabels: ["nZ"],
+                 ccuAnalyticsOtherLabels: ["zI"],
```

#### 692. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16836` → after: `L16861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16861) · [Before (L16836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L16836)

```diff
-                 ccuAnalyticsOtherLabels: ["nZ"],
+                 ccuAnalyticsOtherLabels: ["zI"],
```

#### 693. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16880` → after: `L16905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16905) · [Before (L16880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L16880)

```diff
-                 ccuAnalyticsOtherLabels: ["nZ"],
+                 ccuAnalyticsOtherLabels: ["zI"],
```

#### 694. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16923` → after: `L16948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16948) · [Before (L16923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L16923)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "nZ"],
+                 ccuAnalyticsOtherLabels: ["site_used", "zI"],
```

#### 695. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16945` → after: `L16970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16970) · [Before (L16945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L16945)

```diff
-                 ccuAnalyticsOtherLabels: ["nZ"],
+                 ccuAnalyticsOtherLabels: ["zI"],
```

#### 696. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16967` → after: `L16992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L16992) · [Before (L16967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L16967)

```diff
-                 ccuAnalyticsOtherLabels: ["CZ", "XZ"],
+                 ccuAnalyticsOtherLabels: ["ld", "hI"],
```

#### 697. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16988` → after: `L17013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17013) · [Before (L16988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L16988)

```diff
-                 ccuAnalyticsOtherLabels: ["CZ", "XZ"],
+                 ccuAnalyticsOtherLabels: ["ld", "hI"],
```

#### 698. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17036` → after: `L17061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17061) · [Before (L17036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17036)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "nZ"],
+                 ccuAnalyticsOtherLabels: ["site_used", "zI"],
```

#### 699. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17058` → after: `L17083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17083) · [Before (L17058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17058)

```diff
-                 ccuAnalyticsOtherLabels: ["VZ"],
+                 ccuAnalyticsOtherLabels: ["Cd"],
```

#### 700. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17080` → after: `L17105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17105) · [Before (L17080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17080)

```diff
-                 ccuAnalyticsOtherLabels: ["XZ", "site_used"],
+                 ccuAnalyticsOtherLabels: ["hI", "site_used"],
```

#### 701. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17107` → after: `L17132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17132) · [Before (L17107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17107)

```diff
-                 ccuAnalyticsOtherLabels: ["CZ", "XZ"],
+                 ccuAnalyticsOtherLabels: ["ld", "hI"],
```

#### 702. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17128` → after: `L17153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17153) · [Before (L17128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17128)

```diff
-                 ccuAnalyticsOtherLabels: ["nZ"],
+                 ccuAnalyticsOtherLabels: ["zI"],
```

#### 703. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17151` → after: `L17176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17176) · [Before (L17151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17151)

```diff
-                 ccuAnalyticsOtherLabels: ["nZ"],
+                 ccuAnalyticsOtherLabels: ["zI"],
```

#### 704. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17221` → after: `L17246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17246) · [Before (L17221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17221)

```diff
-                 ccuAnalyticsOtherLabels: ["CZ", "XZ"],
+                 ccuAnalyticsOtherLabels: ["ld", "hI"],
```

#### 705. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17265` → after: `L17290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17290) · [Before (L17265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17265)

```diff
-                 ccuAnalyticsOtherLabels: ["XZ"],
+                 ccuAnalyticsOtherLabels: ["hI"],
```

#### 706. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17287` → after: `L17312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17312) · [Before (L17287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17287)

```diff
-                 ccuAnalyticsOtherLabels: ["XZ"],
+                 ccuAnalyticsOtherLabels: ["hI"],
```

#### 707. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17309` → after: `L17334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17334) · [Before (L17309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17309)

```diff
-                 ccuAnalyticsOtherLabels: ["nZ"],
+                 ccuAnalyticsOtherLabels: ["zI"],
```

#### 708. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17331` → after: `L17356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17356) · [Before (L17331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17331)

```diff
-                 ccuAnalyticsOtherLabels: ["CZ", "XZ"],
+                 ccuAnalyticsOtherLabels: ["ld", "hI"],
```

#### 709. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17372` → after: `L17397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17397) · [Before (L17372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17372)

```diff
-                 ccuAnalyticsOtherLabels: ["VZ"],
+                 ccuAnalyticsOtherLabels: ["Cd"],
```

#### 710. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17378` → after: `L17403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17403) · [Before (L17378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17378)

```diff
-                 summary: "On iOS 15 Safari and app pages, whether linking shaders one at a time lets more players reach the world.",
+                 summary: "Stopped 12-23: whether linking shaders one at a time gets more iOS 15 players into the world; it didn't, so as before.",
```

#### 711. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17390` → after: `L17415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17415) · [Before (L17390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17390)

```diff
-                   serial: 1,
+                   serial: 0,
```

#### 712. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17415` → after: `L17440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17440) · [Before (L17415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17415)

```diff
-                 ccuAnalyticsOtherLabels: ["VZ"],
+                 ccuAnalyticsOtherLabels: ["Cd"],
```

#### 713. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17498` → after: `L17523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17523) · [Before (L17498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17498)

```diff
-                 ccuAnalyticsOtherLabels: ["pZ"],
+                 ccuAnalyticsOtherLabels: ["Fd"],
```

#### 714. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17540` → after: `L17565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17565) · [Before (L17540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17540)

```diff
-                 ccuAnalyticsOtherLabels: ["nZ"],
+                 ccuAnalyticsOtherLabels: ["zI"],
```

#### 715. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17562-L17584` → after: `L17587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17587) · [Before (L17562-L17584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17562-L17584)

```diff
-                 ccuAnalyticsOtherLabels: ["VZ"],
-                 extraLabelValues: [ik],
-                 primaryMetric: "visit_play_minutes"
-               },
-               ios_model_reserve_v1: {
-                 name: "Model worker memory reserve on iOS",
-                 summary: "On iPhones and iPads, whether reserving each 3D model worker's memory at its start, not as it grows, cuts crashes.",
-                 arms: {
-                   reserve: {
-                     label: "Reserve up front",
-                     description: "Each 3D model worker takes its memory once at its start; nothing looks different."
-                   },
-                   control: {
-                     label: "Grow as needed (current)",
-                     description: "Each 3D model worker grows its memory as models build, as before."
-                   }
- ... (7 more removed lines; see GitHub link above)
+                 ccuAnalyticsOtherLabels: ["Cd"],
```

#### 716. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17590` → after: `L17593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17593) · [Before (L17590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17590)

```diff
-                 summary: "On standard-density desktops, whether letting a slow graphics chip draw at 75% resolution keeps frame rate up without blur.",
+                 summary: "On standard-density desktops, whether slow tabs should drop to 75% resolution, only clearly graphics-limited ones, or none.",
```

#### 717. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17594` → after: `L17597-L17601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17597-L17601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17597-L17601) · [Before (L17594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17594)

```diff
-                     description: "When frames drop and fewer pixels help, the game draws at 75% resolution, never lower."
+                     description: "When frames drop, the game tries 75% resolution and keeps it where fewer pixels help, never lower."
+                   },
+                   floor075_gpu: {
+                     label: "75% only if graphics-limited",
+                     description: "The same, tried only where the game's timer shows the graphics chip busy half the time or more."
```

#### 718. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17602` → after: `L17609-L17610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17609-L17610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17609-L17610) · [Before (L17602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17602)

```diff
-                   floor075: 0,
+                   floor075: 1,
+                   floor075_gpu: 1,
```

#### 719. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17606-L17627` → after: `L17614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17614) · [Before (L17606-L17627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17606-L17627)

```diff
-                 ccuAnalyticsOtherLabels: ["CZ", "XZ"],
-                 extraLabelValues: [Ek],
-                 primaryMetric: "visit_play_minutes"
-               },
-               ios26_webgpu_loss_v1: {
-                 name: "Keep WebGPU after a hidden iOS 26 GPU loss",
-                 summary: "On iOS 26 WebGPU, whether restoring in place after a graphics loss on a hidden page, not reloading on WebGL2, cuts reloads.",
-                 arms: {
-                   fix: {
-                     label: "Restore hidden losses in place",
-                     description: "A graphics loss while the page was hidden restores in place; the game keeps WebGPU."
-                   },
-                   control: {
-                     label: "As before (current)",
-                     description: "A second graphics loss reloads the page onto WebGL2, hidden or not."
-                   }
- ... (6 more removed lines; see GitHub link above)
+                 ccuAnalyticsOtherLabels: ["ld", "hI"],
```

#### 720. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17649` → after: `L17636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17636) · [Before (L17649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17649)

```diff
-                 ccuAnalyticsOtherLabels: ["CZ", "XZ"],
+                 ccuAnalyticsOtherLabels: ["ld", "hI"],
```

#### 721. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17670` → after: `L17657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17657) · [Before (L17670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17670)

```diff
-                 ccuAnalyticsOtherLabels: ["VZ"],
+                 ccuAnalyticsOtherLabels: ["Cd"],
```

#### 722. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17692` → after: `L17679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17679) · [Before (L17692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17692)

```diff
-                 ccuAnalyticsOtherLabels: ["CZ", "XZ"],
+                 ccuAnalyticsOtherLabels: ["ld", "hI"],
```

#### 723. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17713` → after: `L17700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17700) · [Before (L17713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17713)

```diff
-                 ccuAnalyticsOtherLabels: ["CZ", "XZ"],
+                 ccuAnalyticsOtherLabels: ["ld", "hI"],
```

#### 724. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17735` → after: `L17722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17722) · [Before (L17735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17735)

```diff
-                 ccuAnalyticsOtherLabels: ["CZ", "XZ"],
+                 ccuAnalyticsOtherLabels: ["ld", "hI"],
```

#### 725. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17778` → after: `L17765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17765) · [Before (L17778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17778)

```diff
-                 ccuAnalyticsOtherLabels: ["VZ"],
+                 ccuAnalyticsOtherLabels: ["Cd"],
```

#### 726. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17821` → after: `L17808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17808) · [Before (L17821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17821)

```diff
-                 ccuAnalyticsOtherLabels: ["CZ"],
+                 ccuAnalyticsOtherLabels: ["ld"],
```

#### 727. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17860-L17861` → after: `L17847-L17870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17847-L17870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17847-L17870) · [Before (L17860-L17861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17860-L17861)

```diff
-                   compat: 0,
-                   control: 100
+                   compat: 0,
+                   control: 100
+                 },
+                 recordCcuAnalytics: !0,
+                 ccuAnalyticsOtherLabels: ["ld"],
+                 extraLabelValues: [pV],
+                 primaryMetric: "visit_play_minutes"
+               },
+               lobby_promo_v1: {
+                 name: "Infernal skin in lobbies",
+                 summary: "Whether showing the Infernal skin in game lobbies slows the game down.",
+                 arms: {
+                   display: {
+                     label: "Skin shown",
+                     description: "The Infernal skin stands behind the spawn in game lobbies."
+                   },
+ ... (8 more added lines; see GitHub link above)
```

#### 728. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17864-L17865` → after: `L17873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17873) · [Before (L17864-L17865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17864-L17865)

```diff
-                 ccuAnalyticsOtherLabels: ["CZ"],
-                 extraLabelValues: [Sk],
+                 ccuFromExposure: !0,
```

#### 729. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17869` → after: `L17877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17877) · [Before (L17869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17869)

```diff
-         }, , (kk, mk, Gk) => {
+         }, , , , , , , , , (VV, GV, FV) => {
```

#### 730. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17871-L17872` → after: `L17879-L17880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17879-L17880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17879-L17880) · [Before (L17871-L17872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17871-L17872)

```diff
-             C: () => ck,
-             e: () => Qk,
+             d: () => kV,
+             g: () => iV,
```

#### 731. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17874-L17876` → after: `L17882-L17884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17882-L17884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17882-L17884) · [Before (L17874-L17876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17874-L17876)

```diff
-             k: () => Jk,
-             o: () => Hk,
-             s: () => xk,
+             m: () => KV,
+             n: () => fV,
+             p: () => dV,
```

#### 732. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17878-L17879` → after: `L17886-L17887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17886-L17887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17886-L17887) · [Before (L17878-L17879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17878-L17879)

```diff
-             x: () => dk,
-             y: () => jk
+             v: () => XV,
+             z: () => lV
```

#### 733. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17886-L17900` → after: `L17894-L17908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17894-L17908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17894-L17908) · [Before (L17886-L17900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17886-L17900)

```diff
-               operatingSystem: "gZ",
-               platformType: "nZ",
-               gpuVendor: "eZ",
-               gpuFamily: "oZ",
-               softwareRenderer: "YZ",
-               iosDeviceClass: "VZ",
-               deviceMemory: "BZ",
-               screenResolutionBand: "AZ",
-               refreshHzBand: "WZ",
-               renderBackend: "XZ",
-               webgpuFallbackReason: "DZ",
-               antiAliasing: "zZ",
-               shaderPackActive: "vZ",
-               shaderPackShadows: "KZ",
-               gpuClass: "CZ"
+               operatingSystem: "Vd",
+               platformType: "zI",
+               gpuVendor: "bI",
+               gpuFamily: "fd",
+               softwareRenderer: "od",
+               iosDeviceClass: "Cd",
+               deviceMemory: "pd",
+               screenResolutionBand: "Jd",
+               refreshHzBand: "Dd",
+               renderBackend: "hI",
+               webgpuFallbackReason: "ed",
+               antiAliasing: "Ud",
+               shaderPackActive: "Ld",
+               shaderPackShadows: "qd",
+               gpuClass: "ld"
```

#### 734. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17906` → after: `L17914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17914) · [Before (L17906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17906)

```diff
-         }, , (kk, mk, Gk) => {
+         }, , , , , , , (VV, GV, FV) => {
```

#### 735. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17924-L17930` → after: `L17932-L17938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17932-L17938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L17932-L17938) · [Before (L17924-L17930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L17924-L17930)

```diff
-           var Qk = Gk(871),
-             hk = Gk(730),
-             ck = Gk(39),
-             xk = Gk(119),
-             Hk = Gk(826),
-             Jk = Gk(862),
-             dk = Gk(865);
+           var kV = FV(904),
+             iV = FV(453),
+             lV = FV(36),
+             fV = FV(130),
+             KV = FV(865),
+             yV = FV(897),
+             IV = FV(899);
```

#### 736. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18111-L18112` → after: `L18119-L18120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18119-L18120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L18119-L18120) · [Before (L18111-L18112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L18111-L18112)

```diff
-             Xk = hk.G.filter((kk => nk[kk].enabled)),
-             Uk = hk.L.filter((kk => ek[kk].enabled)),
+             RV = iV.N.filter((VV => LV[VV].enabled)),
+             eV = iV.P.filter((VV => jV[VV].enabled)),
```

#### 737. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18118` → after: `L18126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L18126) · [Before (L18118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L18118)

```diff
-             return hk.k.includes(kk) && nk[kk].enabled
+             return iV.t.includes(VV) && LV[VV].enabled
```

#### 738. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18126` → after: `L18134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L18134) · [Before (L18126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L18126)

```diff
-               return ck.l.setItem(pk, kk), kk
+               return lV.m.setItem(wV, VV), VV
```

#### 739. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18132` → after: `L18140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L18140) · [Before (L18132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L18132)

```diff
-               if (null !== (Gk = null === (Qk = nk[kk]) || void 0 === Qk ? void 0 : Qk.enabled) && void 0 !== Gk && Gk) return qk(kk) ? ck.l.setItem(pk, kk) : ck.l.removeItem(pk), kk;
+               if (null !== (FV = null === (kV = LV[VV]) || void 0 === kV ? void 0 : kV.enabled) && void 0 !== FV && FV) return oV(VV) ? lV.m.setItem(wV, VV) : lV.m.removeItem(wV), VV;
```

#### 740. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18135-L18136` → after: `L18143-L18144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18143-L18144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L18143-L18144) · [Before (L18135-L18136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L18135-L18136)

```diff
-             const hk = ck.l.getItem(pk);
-             if (qk(hk)) return console.info(`Site used is ${hk}, kept from this tab's entry URL`), hk;
+             const iV = lV.m.getItem(wV);
+             if (oV(iV)) return console.info(`Site used is ${iV}, kept from this tab's entry URL`), iV;
```

#### 741. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18142` → after: `L18150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L18150) · [Before (L18142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L18142)

```diff
-             return Zk().includes("discord") && !Zk().includes("/auth-callback/discord") && (kk = "discord"), (Zk().includes("coolmathgames") || xk.currentUrl.hasSearchParam("coolmath")) && (kk = "coolmathgames"), Zk().includes("gx.games") && (kk = "gxGames"), console.info(`Site u … [truncated]
+             return dV().includes("discord") && !dV().includes("/auth-callback/discord") && (VV = "discord"), (dV().includes("coolmathgames") || fV.currentUrl.hasSearchParam("coolmath")) && (VV = "coolmathgames"), dV().includes("gx.games") && (VV = "gxGames"), console.info(`Site u … [truncated]
```

#### 742. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18165` → after: `L18173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L18173) · [Before (L18165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L18165)

```diff
-               return !(Mk(kk) || -1 !== kk.indexOf("localhost:") || -1 !== kk.indexOf("https://bloxdhop") || -1 !== kk.indexOf("https://www.bloxdhop") || -1 !== kk.indexOf("bloxd.io") || -1 !== kk.indexOf("192.168") || !(0, Jk.f)() && (0, Qk.l)(function(kk) {
+               return !(MV(VV) || -1 !== VV.indexOf("localhost:") || -1 !== VV.indexOf("https://bloxdhop") || -1 !== VV.indexOf("https://www.bloxdhop") || -1 !== VV.indexOf("bloxd.io") || -1 !== VV.indexOf("192.168") || !(0, yV.g)() && (0, kV.n)(function(VV) {
```

#### 743. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18189` → after: `L18197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L18197) · [Before (L18189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L18189)

```diff
-         }, , , , (kk, mk, Gk) => {
+         }, , , (VV, GV, FV) => {
```

#### 744. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18192-L18193` → after: `L18200-L18201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18200-L18201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L18200-L18201) · [Before (L18192-L18193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L18192-L18193)

```diff
-             g: () => Zk,
-             h: () => dk
+             f: () => dV,
+             g: () => IV
```

#### 745. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18195-L18196` → after: `L18203-L18204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18203-L18204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L18203-L18204) · [Before (L18195-L18196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L18195-L18196)

```diff
-           var Qk = Gk(831),
-             hk = Gk(840);
+           var kV = FV(873),
+             iV = FV(876);
```

#### 746. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18210-L18211` → after: `L18218-L18219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18218-L18219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L18218-L18219) · [Before (L18210-L18211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L18210-L18211)

```diff
-                 const Gk = hk.h.safeParse(mk[hk.c]);
-                 return Gk.success ? Gk.data : (console.warn(`App bridge: the app's injected hello is invalid: ${Qk.U(Gk.error)}`), null)
+                 const FV = iV.i.safeParse(GV[iV.c]);
+                 return FV.success ? FV.data : (console.warn(`App bridge: the app's injected hello is invalid: ${kV.V(FV.error)}`), null)
```

#### 747. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18238` → after: `L18246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L18246) · [Before (L18238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L18238)

```diff
-         }, , , , , (kk, mk, Gk) => {
+         }, , , , , , , , (VV, GV, FV) => {
```

#### 748. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18240` → after: `L18248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L18248) · [Before (L18240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L18240)

```diff
-             b: () => gG,
+             d: () => RF,
```

#### 749. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18242-L18244` → after: `L18250-L18252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18250-L18252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L18250-L18252) · [Before (L18242-L18244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L18242-L18244)

```diff
-             h: () => tm,
-             k: () => pG,
-             n: () => GG,
+             i: () => ZG,
+             m: () => gF,
+             p: () => VF,
```

#### 750. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18248-L18252` → after: `L18257-L18260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18257-L18260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L18257-L18260) · [Before (L18248-L18252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L18248-L18252)

```diff
-             y: () => um,
-             A: () => Dm,
-             D: () => XG,
-             F: () => Km,
-             J: () => Fm,
+             C: () => mG,
+             E: () => LF,
+             I: () => uG,
+             K: () => sG,
```

#### 751. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18255-L18256` → after: `L18263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L18263) · [Before (L18255-L18256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L18255-L18256)

```diff
-             S: () => CG,
-             U: () => wk,
+             R: () => wF,
```

#### 752. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18258-L18260` → after: `L18265-L18267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18265-L18267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L18265-L18267) · [Before (L18258-L18260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L18258-L18260)

```diff
-             Y: () => RG,
-             $: () => am,
-             cb: () => fm,
+             Z: () => FF,
+             bb: () => OF,
+             db: () => DG,
```

#### 753. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18263-L18264` → after: `L18271-L18272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18271-L18272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L18271-L18272) · [Before (L18263-L18264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L18263-L18264)

```diff
-             lb: () => kG,
-             pb: () => Nm
+             mb: () => hG,
+             ob: () => vG
```

#### 754. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18293` → after: `L18301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L18301) · [Before (L18293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L18293)

```diff
-               const hk = Gk?.Parent ? new ck : this;
+               const iV = FV?.Parent ? new lV : this;
```

#### 755. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18316` → after: `L18324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L18324) · [Before (L18316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L18316)

```diff
-               super(`Encountered unidirectional transform during encode: ${kk}`), this.name = "ZodEncodeError"
+               super(`Encountered unidirectional transform during encode: ${VV}`), this.name = "ZodEncodeError"
```

#### 756. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18464` → after: `L18472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L18472) · [Before (L18464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L18464)

```diff
-             return "string" === typeof kk ? kk : kk?.message
+             return "string" === typeof VV ? VV : VV?.message
```

#### 757. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18502` → after: `L18510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L18510) · [Before (L18502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L18502)

```diff
-             for (const Qk of Gk) "number" === typeof Qk ? mk.push(`[${Qk}]`) : "symbol" === typeof Qk ? mk.push(`[${JSON.stringify(String(Qk))}]`) : /[^\w$]/.test(Qk) ? mk.push(`[${JSON.stringify(Qk)}]`) : (mk.length && mk.push("."), mk.push(Qk));
+             for (const kV of FV) "number" === typeof kV ? GV.push(`[${kV}]`) : "symbol" === typeof kV ? GV.push(`[${JSON.stringify(String(kV))}]`) : /[^\w$]/.test(kV) ? GV.push(`[${JSON.stringify(kV)}]`) : (GV.length && GV.push("."), GV.push(kV));
```

#### 758. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18509` → after: `L18517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L18517) · [Before (L18509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L18509)

```diff
-             for (const Qk of Gk) mk.push(`\u2716 ${Qk.message}`), Qk.path?.length && mk.push(`  \u2192 at ${ak(Qk.path)}`);
+             for (const kV of FV) GV.push(`\u2716 ${kV.message}`), kV.path?.length && GV.push(`  \u2192 at ${CV(kV.path)}`);
```

#### 759. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18754` → after: `L18762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L18762) · [Before (L18754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L18754)

```diff
-               sk.init(kk, mk), kk._zod.pattern = [...kk?._zod.bag?.patterns ?? []].pop() ?? (Gk = kk._zod.bag, new RegExp(`^${Gk?`[\\s\\S]{${Gk?.minimum??0},${Gk?.maximum??""}}`:"[\\s\\S]*"}$`)), kk._zod.parse = (Gk, Qk) => {
+               hV.init(VV, GV), VV._zod.pattern = [...VV?._zod.bag?.patterns ?? []].pop() ?? (FV = VV._zod.bag, new RegExp(`^${FV?`[\\s\\S]{${FV?.minimum??0},${FV?.maximum??""}}`:"[\\s\\S]*"}$`)), VV._zod.parse = (FV, kV) => {
```

#### 760. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18848` → after: `L18856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L18856) · [Before (L18848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L18848)

```diff
-               if (!kk.shape?.[hk]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${hk}": expected a Zod schema`);
+               if (!VV.shape?.[iV]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${iV}": expected a Zod schema`);
```

#### 761. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18959` → after: `L18967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L18967) · [Before (L18959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L18959)

```diff
-                 return new RegExp(`^(${kk.map((kk=>Mk(kk.source))).join("|")})$`)
+                 return new RegExp(`^(${VV.map((VV=>MV(VV.source))).join("|")})$`)
```

#### 762. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18989` → after: `L18997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L18997) · [Before (L18989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L18989)

```diff
-                 if (!Qk || 0 === Object.keys(Qk).length) throw new Error(`Invalid discriminated union option at index "${mk.options.indexOf(Gk)}"`);
+                 if (!kV || 0 === Object.keys(kV).length) throw new Error(`Invalid discriminated union option at index "${GV.options.indexOf(FV)}"`);
```

#### 763. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19002` → after: `L19010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19010) · [Before (L19002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19002)

```diff
-                 if (!kk || 0 === kk.size) throw new Error(`Invalid discriminated union option at index "${mk.options.indexOf(Qk)}"`);
+                 if (!VV || 0 === VV.size) throw new Error(`Invalid discriminated union option at index "${GV.options.indexOf(kV)}"`);
```

#### 764. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19004` → after: `L19012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19012) · [Before (L19004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19004)

```diff
-                   if (Gk.has(mk)) throw new Error(`Duplicate discriminator value "${String(mk)}"`);
+                   if (FV.has(GV)) throw new Error(`Duplicate discriminator value "${String(GV)}"`);
```

#### 765. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19106` → after: `L19114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19114) · [Before (L19106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19106)

```diff
-               kk._zod.values = Qk, kk._zod.pattern = new RegExp(`^(${Gk.filter((kk=>qk.has(typeof kk))).map((kk=>"string"===typeof kk?Ck(kk):kk.toString())).join("|")})$`), kk._zod.parse = (mk, hk) => {
+               VV._zod.values = kV, VV._zod.pattern = new RegExp(`^(${FV.filter((VV=>oV.has(typeof VV))).map((VV=>"string"===typeof VV?OV(VV):VV.toString())).join("|")})$`), VV._zod.parse = (GV, iV) => {
```

#### 766. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19119` → after: `L19127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19127) · [Before (L19119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19119)

```diff
-               kk._zod.values = Gk, kk._zod.pattern = new RegExp(`^(${mk.values.map((kk=>"string"===typeof kk?Ck(kk):kk?Ck(kk.toString()):String(kk))).join("|")})$`), kk._zod.parse = (Qk, hk) => {
+               VV._zod.values = FV, VV._zod.pattern = new RegExp(`^(${GV.values.map((VV=>"string"===typeof VV?OV(VV):VV?OV(VV.toString()):String(VV))).join("|")})$`), VV._zod.parse = (kV, iV) => {
```

#### 767. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19134` → after: `L19142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19142) · [Before (L19134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19134)

```diff
-                   return (xk instanceof Promise ? xk : Promise.resolve(xk)).then((kk => (Gk.value = kk, Gk)))
+                   return (fV instanceof Promise ? fV : Promise.resolve(fV)).then((VV => (FV.value = VV, FV)))
```

#### 768. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19150` → after: `L19158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19158) · [Before (L19150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19150)

```diff
-                 return kk ? new RegExp(`^(${Mk(kk.source)})?$`) : void 0
+                 return VV ? new RegExp(`^(${MV(VV.source)})?$`) : void 0
```

#### 769. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19156` → after: `L19164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19164) · [Before (L19156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19156)

```diff
-                 return void 0 === kk.value ? kk : mk.innerType._zod.run(kk, Gk)
+                 return void 0 === VV.value ? VV : GV.innerType._zod.run(VV, FV)
```

#### 770. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19162-L19163` → after: `L19170-L19171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19170-L19171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19170-L19171) · [Before (L19162-L19163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19162-L19163)

```diff
-                 return kk ? new RegExp(`^(${Mk(kk.source)}|null)$`) : void 0
-               })), ek(kk._zod, "values", (() => mk.innerType._zod.values ? new Set([...mk.innerType._zod.values, null]) : void 0)), kk._zod.parse = (kk, Gk) => null === kk.value ? kk : mk.innerType._zod.run(kk, Gk)
+                 return VV ? new RegExp(`^(${MV(VV.source)}|null)$`) : void 0
+               })), jV(VV._zod, "values", (() => GV.innerType._zod.values ? new Set([...GV.innerType._zod.values, null]) : void 0)), VV._zod.parse = (VV, FV) => null === VV.value ? VV : GV.innerType._zod.run(VV, FV)
```

#### 771. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19216` → after: `L19224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19224) · [Before (L19216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19216)

```diff
-                 hk = mk.wj(Qk);
+                 iV = GV.cX(kV);
```

#### 772. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19273` → after: `L19281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19281) · [Before (L19273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19273)

```diff
-                 return Object.keys(Qk).length ? Qk : void 0
+                 return Object.keys(kV).length ? kV : void 0
```

#### 773. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19509` → after: `L19517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19517) · [Before (L19509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19509)

```diff
-               values: Array.isArray(kk) ? kk : [kk],
+               values: Array.isArray(VV) ? VV : [VV],
```

#### 774. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19567` → after: `L19575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19575) · [Before (L19567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19567)

```diff
-               catchValue: "function" === typeof mk ? mk : () => mk
+               catchValue: "function" === typeof GV ? GV : () => GV
```

#### 775. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19590` → after: `L19598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19598) · [Before (L19590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19590)

```diff
-                 wj: mk,
+                 cX: GV,
```

#### 776. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19595` → after: `L19603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19603) · [Before (L19595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19595)

```diff
-         }, , , , , , , , , (kk, mk, Gk) => {
+         }, , , (VV, GV, FV) => {
```

#### 777. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19598-L19601` → after: `L19606-L19609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19606-L19609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19606-L19609) · [Before (L19598-L19601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19598-L19601)

```diff
-             d: () => Zk,
-             h: () => dk,
-             j: () => nk,
-             n: () => jk
+             g: () => dV,
+             i: () => IV,
+             k: () => LV,
+             l: () => XV
```

#### 778. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19603-L19606` → after: `L19611-L19614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19611-L19614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19611-L19614) · [Before (L19603-L19606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19603-L19606)

```diff
-           var Qk = Gk(831),
-             hk = Gk(847),
-             ck = Gk(853);
-           const xk = Qk.J({
+           var kV = FV(873),
+             iV = FV(883),
+             lV = FV(892);
+           const fV = kV.K({
```

#### 779. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19608-L19610` → after: `L19616-L19618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19616-L19618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19616-L19618) · [Before (L19608-L19610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19608-L19610)

```diff
-               notificationCanAsk: Qk.h(),
-               pushToken: Qk.D(Qk.eb()),
-               privacyOptionsRequired: Qk.D(Qk.h())
+               notificationCanAsk: kV.i(),
+               pushToken: kV.E(kV.hb()),
+               privacyOptionsRequired: kV.E(kV.i())
```

#### 780. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19612-L19613` → after: `L19620-L19621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19620-L19621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19620-L19621) · [Before (L19612-L19613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19612-L19613)

```diff
-             Hk = Qk.J({
-               protocol: Qk.F(),
+             KV = kV.K({
+               protocol: kV.I(),
```

#### 781. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19615-L19617` → after: `L19623-L19625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19623-L19625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19623-L19625) · [Before (L19615-L19617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19615-L19617)

```diff
-               appVersion: Qk.eb(),
-               build: Qk.eb(),
-               capabilities: Qk.V(Qk.eb(), Qk.F())
+               appVersion: kV.hb(),
+               build: kV.hb(),
+               capabilities: kV.Z(kV.hb(), kV.I())
```

#### 782. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19619-L19620` → after: `L19627-L19628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19627-L19628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19627-L19628) · [Before (L19619-L19620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19619-L19620)

```diff
-             Jk = Qk.N(Qk.D(ck.f)),
-             dk = Qk.t(Hk, {
+             yV = kV.N(kV.E(lV.e)),
+             IV = kV.r(KV, {
```

#### 783. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19623` → after: `L19631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19631) · [Before (L19623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19623)

```diff
-             Zk = Qk.t(Hk, {
+             dV = kV.r(KV, {
```

#### 784. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19627-L19629` → after: `L19635-L19637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19635-L19637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19635-L19637) · [Before (L19627-L19629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19627-L19629)

```diff
-             jk = Qk.J({
-               protocols: Qk.e(Qk.F()),
-               webVersion: Qk.eb()
+             XV = kV.K({
+               protocols: kV.e(kV.I()),
+               webVersion: kV.hb()
```

#### 785. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19640` → after: `L19648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19648) · [Before (L19640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19640)

```diff
-             h: () => ck,
+             i: () => lV,
```

#### 786. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19643-L19648` → after: `L19651-L19656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19651-L19656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19651-L19656) · [Before (L19643-L19648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19643-L19648)

```diff
-           var Qk = Gk(831);
-           const hk = Qk.J({
-               top: Qk.F(),
-               right: Qk.F(),
-               bottom: Qk.F(),
-               left: Qk.F()
+           var kV = FV(873);
+           const iV = kV.K({
+               top: kV.I(),
+               right: kV.I(),
+               bottom: kV.I(),
+               left: kV.I()
```

#### 787. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19651` → after: `L19659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19659) · [Before (L19651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19651)

```diff
-               setOrientation: Qk.J({
+               setOrientation: kV.K({
```

#### 788. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19658` → after: `L19666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19666) · [Before (L19658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19658)

```diff
-         }, , , , , , (kk, mk, Gk) => {
+         }, , , , , , , , , (VV, GV, FV) => {
```

#### 789. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19660-L19661` → after: `L19668-L19669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19668-L19669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19668-L19669) · [Before (L19660-L19661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19660-L19661)

```diff
-             e: () => ck,
-             f: () => hk
+             c: () => lV,
+             e: () => iV
```

#### 790. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19663-L19667` → after: `L19671-L19675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19671-L19675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19671-L19675) · [Before (L19663-L19667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19663-L19667)

```diff
-           var Qk = Gk(831);
-           const hk = Qk.J({
-               token: Qk.eb(),
-               fromRecovery: Qk.h(),
-               accountId: Qk.N(Qk.eb())
+           var kV = FV(873);
+           const iV = kV.K({
+               token: kV.hb(),
+               fromRecovery: kV.i(),
+               accountId: kV.N(kV.hb())
```

#### 791. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19671-L19674` → after: `L19679-L19682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19679-L19682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19679-L19682) · [Before (L19671-L19674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19671-L19674)

```diff
-                 params: Qk.J({
-                   token: Qk.D(Qk.eb()),
-                   fromRecovery: Qk.h(),
-                   accountId: Qk.N(Qk.eb())
+                 params: kV.K({
+                   token: kV.E(kV.hb()),
+                   fromRecovery: kV.i(),
+                   accountId: kV.N(kV.hb())
```

#### 792. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19676` → after: `L19684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19684) · [Before (L19676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19676)

```diff
-                 result: Qk.J({}),
+                 result: kV.K({}),
```

#### 793. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19680` → after: `L19688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19688) · [Before (L19680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19680)

```diff
-         }, , , , , , , , , (kk, mk, Gk) => {
+         }, , , , , (VV, GV, FV) => {
```

#### 794. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19697-L19698` → after: `L19705-L19706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19705-L19706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19705-L19706) · [Before (L19697-L19698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19697-L19698)

```diff
-             b: () => Qk,
-             f: () => hk
+             d: () => kV,
+             g: () => iV
```

#### 795. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19700` → after: `L19708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19708) · [Before (L19700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19700)

```diff
-         }, , , (kk, mk, Gk) => {
+         }, , (VV, GV, FV) => {
```

#### 796. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19703` → after: `L19711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19711) · [Before (L19703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19703)

```diff
-             c: () => ck
+             d: () => lV
```

#### 797. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19714` → after: `L19722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19722) · [Before (L19714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19714)

```diff
-         }, , , , , , (kk, mk, Gk) => {
+         }, , , , , (VV, GV, FV) => {
```

#### 798. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19716-L19717` → after: `L19724-L19726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19724-L19726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19724-L19726) · [Before (L19716-L19717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19716-L19717)

```diff
-             e: () => hk,
-             f: () => ck,
+             B: () => IV,
+             c: () => iV,
+             g: () => lV,
```

#### 799. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19722-L19724` → after: `L19730-L19732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19730-L19732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19730-L19732) · [Before (L19722-L19724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19722-L19724)

```diff
-             q: () => ek,
-             t: () => Jk,
-             u: () => dk
+             r: () => LV,
+             u: () => jV,
+             x: () => yV
```

#### 800. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19726` → after: `L19734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19734) · [Before (L19726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19726)

```diff
-           var Qk = Gk(420);
+           var kV = FV(770);
```

#### 801. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19735-L19736` → after: `L19743-L19744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19743-L19744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19743-L19744) · [Before (L19735-L19736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19735-L19736)

```diff
-               dk = null !== (mk = null === (Gk = Jk.get(ck)) || void 0 === Gk ? void 0 : Gk.trim()) && void 0 !== mk ? mk : "",
-               Zk = null !== (Qk = null === (hk = Jk.get(xk)) || void 0 === hk ? void 0 : hk.trim()) && void 0 !== Qk ? Qk : "";
+               IV = null !== (GV = null === (FV = yV.get(lV)) || void 0 === FV ? void 0 : FV.trim()) && void 0 !== GV ? GV : "",
+               dV = null !== (kV = null === (iV = yV.get(fV)) || void 0 === iV ? void 0 : iV.trim()) && void 0 !== kV ? kV : "";
```

#### 802. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19744` → after: `L19752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19752) · [Before (L19744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19744)

```diff
-             return `?${new URLSearchParams({[ck]:kk.host,[xk]:kk.key}).toString()}`
+             return `?${new URLSearchParams({[lV]:VV.host,[fV]:VV.key}).toString()}`
```

#### 803. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19764` → after: `L19772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19772) · [Before (L19764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19764)

```diff
-             let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Qk.e.localDomain,
+             let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kV.c.localDomain,
```

#### 804. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19766` → after: `L19774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19774) · [Before (L19766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19766)

```diff
-             return null !== mk && Zk(kk) && jk(mk) ? mk : kk
+             return null !== GV && dV(VV) && XV(GV) ? GV : VV
```

#### 805. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19770` → after: `L19778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19778) · [Before (L19770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19770)

```diff
-             let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qk.e.localDomain,
+             let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kV.c.localDomain,
```

#### 806. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19774` → after: `L19782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19782) · [Before (L19774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19774)

```diff
-             return Zk(ck) ? `${nk(mk,Gk)}${kk.slice(ck.length)}` : kk
+             return dV(lV) ? `${LV(GV,FV)}${VV.slice(lV.length)}` : VV
```

#### 807. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19777-L19778` → after: `L19785-L19786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19785-L19786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19785-L19786) · [Before (L19777-L19778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19777-L19778)

```diff
-           String.raw`(?:10(?:\.${Xk}){3}|172\.(?:1[6-9]|2\d|3[01])(?:\.${Xk}){2}|192\.168(?:\.${Xk}){2})`
-         }, , , (kk, mk, Gk) => {
+           String.raw`(?:10(?:\.${RV}){3}|172\.(?:1[6-9]|2\d|3[01])(?:\.${RV}){2}|192\.168(?:\.${RV}){2})`
+         }, , (VV, GV, FV) => {
```

#### 808. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19780` → after: `L19788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19788) · [Before (L19780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19780)

```diff
-             c: () => Jk
+             d: () => yV
```

#### 809. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19782-L19785` → after: `L19790-L19793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19790-L19793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19790-L19793) · [Before (L19782-L19785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19782-L19785)

```diff
-           var Qk = Gk(840),
-             hk = Gk(826),
-             ck = Gk(39),
-             xk = Gk(119);
+           var kV = FV(876),
+             iV = FV(865),
+             lV = FV(36),
+             fV = FV(130);
```

#### 810. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19790` → after: `L19798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19798) · [Before (L19790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19790)

```diff
-               xk.currentUrl.removeSearchParam(Hk), kk ? ck.l.setItem(Hk, "1") : ck.l.removeItem(Hk)
+               fV.currentUrl.removeSearchParam(KV), VV ? lV.m.setItem(KV, "1") : lV.m.removeItem(KV)
```

#### 811. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19793` → after: `L19801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19801) · [Before (L19793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19793)

```diff
-             return null !== kk ? (0, Qk.j)(kk, "appCheck") : !!(0, hk.g)() || "1" === ck.l.getItem(Hk) && void 0 !== window.ReactNativeWebView
+             return null !== VV ? (0, kV.k)(VV, "appCheck") : !!(0, iV.f)() || "1" === lV.m.getItem(KV) && void 0 !== window.ReactNativeWebView
```

#### 812. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19795` → after: `L19803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19803) · [Before (L19795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19795)

```diff
-         }, , , , , , (kk, mk, Gk) => {
+         }, , , , , , , (VV, GV, FV) => {
```

#### 813. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19801-L19803` → after: `L19808-L19811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19808-L19811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19808-L19811) · [Before (L19801-L19803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19801-L19803)

```diff
-             i: () => ek,
-             k: () => Xk,
-             m: () => nk
+             l: () => MV,
+             n: () => jV,
+             p: () => RV,
+             s: () => LV
```

#### 814. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19805` → after: `L19813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19813) · [Before (L19805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19805)

```diff
-           var Qk = Gk(885);
+           var kV = FV(922);
```

#### 815. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19822` → after: `L19830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19830) · [Before (L19822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19822)

```diff
-             const mk = `${kk.vendor} ${kk.renderer}`;
+             const GV = `${VV.vendor} ${VV.renderer}`;
```

#### 816. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19827` → after: `L19835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19835) · [Before (L19827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19827)

```diff
-             return "vm" === kk || Qk.k.includes(kk)
+             return "vm" === VV || kV.h.includes(VV)
```

#### 817. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19837-L19838` → after: `L19845-L19846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19845-L19846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19845-L19846) · [Before (L19837-L19838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19837-L19838)

```diff
-             (null !== (Gk = kk.antiAliasing) && void 0 !== Gk ? Gk : mk.antiAliasing) && mk.antiAliasing && (hk.antiAliasing = kk.antiAliasing);
-             const ck = null !== (Qk = kk.pixelScale) && void 0 !== Qk ? Qk : mk.pixelScale;
+             (null !== (FV = VV.antiAliasing) && void 0 !== FV ? FV : GV.antiAliasing) && GV.antiAliasing && (iV.antiAliasing = VV.antiAliasing);
+             const lV = null !== (kV = VV.pixelScale) && void 0 !== kV ? kV : GV.pixelScale;
```

#### 818. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19845-L19846` → after: `L19853-L19854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19853-L19854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19853-L19854) · [Before (L19845-L19846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19845-L19846)

```diff
-             void 0 !== mk.antiAliasing && kk.antiAliasing === nk.antiAliasing && (Qk.antiAliasing = null !== (hk = mk.antiAliasing) && void 0 !== hk ? hk : Gk.antiAliasing);
-             void 0 !== mk.pixelScale && kk.pixelScale === nk.pixelScale && (Qk.pixelScale = null !== (ck = mk.pixelScale) && void 0 !== ck ? ck : Gk.pixelScale);
+             void 0 !== GV.antiAliasing && VV.antiAliasing === LV.antiAliasing && (kV.antiAliasing = null !== (iV = GV.antiAliasing) && void 0 !== iV ? iV : FV.antiAliasing);
+             void 0 !== GV.pixelScale && VV.pixelScale === LV.pixelScale && (kV.pixelScale = null !== (lV = GV.pixelScale) && void 0 !== lV ? lV : FV.pixelScale);
```

#### 819. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19849` → after: `L19857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19857) · [Before (L19849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19849)

```diff
-         }, , , , , (kk, mk, Gk) => {
+         }, , , , , , , , , (VV, GV, FV) => {
```

#### 820. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19852-L19853` → after: `L19860-L19861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19860-L19861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19860-L19861) · [Before (L19852-L19853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19852-L19853)

```diff
-             D: () => gk,
-             F: () => hk,
+             B: () => iV,
+             E: () => fV,
```

#### 821. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19856-L19858` → after: `L19864-L19866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19864-L19866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19864-L19866) · [Before (L19856-L19858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19856-L19858)

```diff
-             J: () => Xk,
-             c: () => Mk,
-             g: () => jk,
+             b: () => MV,
+             d: () => XV,
+             h: () => YV,
```

#### 822. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19860` → after: `L19868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19868) · [Before (L19860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19860)

```diff
-             m: () => Jk,
+             n: () => IV,
```

#### 823. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19864-L19865` → after: `L19873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19873) · [Before (L19864-L19865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19864-L19865)

```diff
-             v: () => Hk,
-             y: () => nk
+             w: () => eV
```

#### 824. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19886` → after: `L19894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19894) · [Before (L19886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19886)

```diff
-         }, , , , , , , , (kk, mk, Gk) => {
+         }, , , , , , , (VV, GV, FV) => {
```

#### 825. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19889-L19890` → after: `L19897-L19898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19897-L19898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19897-L19898) · [Before (L19889-L19890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19889-L19890)

```diff
-             d: () => Qk,
-             f: () => ck
+             e: () => kV,
+             g: () => lV
```

#### 826. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19898-L19899` → after: `L19906-L19907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19906-L19907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19906-L19907) · [Before (L19898-L19899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19898-L19899)

```diff
-               return Qk.includes(kk) ? kk : null
-             }(kk)) && void 0 !== mk ? mk : "all"
+               return kV.includes(VV) ? VV : null
+             }(VV)) && void 0 !== GV ? GV : "all"
```

#### 827. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19901` → after: `L19909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19909) · [Before (L19901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19901)

```diff
-         }, , , , , (kk, mk, Gk) => {
+         }, , (VV, GV, FV) => {
```

#### 828. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19904-L19906` → after: `L19912-L19916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19912-L19916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19912-L19916) · [Before (L19904-L19906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19904-L19906)

```diff
-             E: () => Mk,
-             I: () => lk,
-             M: () => Jk,
+             B: () => MV,
+             D: () => YV,
+             G: () => yV,
+             J: () => XV,
+             L: () => fV,
```

#### 829. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19909-L19911` → after: `L19919-L19920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19919-L19920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19919-L19920) · [Before (L19909-L19911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19909-L19911)

```diff
-             U: () => Uk,
-             Y: () => gk,
-             Z: () => dk,
+             V: () => IV,
+             c: () => OV,
```

#### 830. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19914-L19916` → after: `L19923-L19924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19923-L19924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19923-L19924) · [Before (L19914-L19916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19914-L19916)

```diff
-             l: () => ck,
-             n: () => ek,
-             p: () => Zk,
+             k: () => jV,
+             m: () => dV,
```

#### 831. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19919-L19920` → after: `L19927-L19928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19927-L19928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19927-L19928) · [Before (L19919-L19920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19919-L19920)

```diff
-             t: () => pk,
-             w: () => Rk
+             w: () => wV,
+             x: () => tV
```

#### 832. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19922-L19923` → after: `L19930-L19931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19930-L19931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19930-L19931) · [Before (L19922-L19923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19922-L19923)

```diff
-           var Qk = Gk(893),
-             hk = Gk(902);
+           var kV = FV(929),
+             iV = FV(940);
```

#### 833. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19925` → after: `L19933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19933) · [Before (L19925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19925)

```diff
-             xk = [...Qk.d, "_unloaded"],
+             fV = [...kV.e, "_unloaded"],
```

#### 834. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19943` → after: `L19951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19951) · [Before (L19943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19943)

```diff
-             return hk.H.some((mk => mk === kk))
+             return iV.N.some((GV => GV === VV))
```

#### 835. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19945` → after: `L19953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19953) · [Before (L19945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19945)

```diff
-         }, , , , (kk, mk, Gk) => {
+         }, , , , , , , , , (VV, GV, FV) => {
```

#### 836. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19947` → after: `L19955-L19956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19955-L19956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19955-L19956) · [Before (L19947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19947)

```diff
-             Ab: () => vk,
+             C: () => IV,
+             Cb: () => VG,
```

#### 837. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19954-L19955` → after: `L19961-L19962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19961-L19962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19961-L19962) · [Before (L19954-L19955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19954-L19955)

```diff
-             I: () => qm,
-             Jb: () => Jm,
+             Hb: () => qV,
+             Ib: () => wV,
```

#### 838. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19964` → after: `L19970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19970) · [Before (L19964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19964)

```diff
-             Sb: () => Yk,
+             S: () => KV,
```

#### 839. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19967-L19970` → after: `L19977-L19985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19977-L19985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19977-L19985) · [Before (L19967-L19970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19967-L19970)

```diff
-             Y: () => Um,
-             _: () => am,
-             cb: () => Lm,
-             e: () => km,
+             Z: () => DG,
+             Zb: () => HV,
+             ab: () => jV,
+             ac: () => fV,
+             bb: () => MV,
+             c: () => kG,
+             db: () => mG,
+             ec: () => cG,
+             f: () => WV,
```

#### 840. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19973-L19974` → after: `L19991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19991) · [Before (L19973-L19974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19973-L19974)

```diff
-             jb: () => em,
-             k: () => om,
+             ib: () => PG,
```

#### 841. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19976-L19979` → after: `L19993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19993) · [Before (L19976-L19979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19976-L19979)

```diff
-             mb: () => Dm,
-             n: () => nk,
-             nb: () => lm,
-             ob: () => Xm,
+             m: () => uG,
```

#### 842. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19984-L19985` → after: `L19997-L19998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19997-L19998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L19997-L19998) · [Before (L19984-L19985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19984-L19985)

```diff
-             u: () => um,
-             ub: () => Pk,
+             t: () => HG,
+             tb: () => xG,
```

#### 843. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19987` → after: `L20000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L20000) · [Before (L19987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19987)

```diff
-             w: () => dk,
+             vb: () => CG,
```

#### 844. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19993-L19995` → after: `L20006-L20008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20006-L20008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L20006-L20008) · [Before (L19993-L19995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19993-L19995)

```diff
-           var Qk = Gk(730),
-             hk = Gk(885),
-             ck = Gk(820);
+           var kV = FV(453),
+             iV = FV(922),
+             lV = FV(855);
```

#### 845. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19997` → after: `L20010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L20010) · [Before (L19997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L19997)

```diff
-               clientArm: "FZ",
+               clientArm: "ud",
```

#### 846. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20012` → after: `L20025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L20025) · [Before (L20012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L20012)

```diff
-             nk = (new RegExp(`^[A-Za-z0-9_.-]{0,${Mk}}$`), /^[a-z0-9.-]{0,253}$/),
+             LV = (new RegExp(`^[A-Za-z0-9_.-]{0,${MV}}$`), /^[a-z0-9.-]{0,253}$/),
```

#### 847. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20014-L20015` → after: `L20027-L20028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20027-L20028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L20027-L20028) · [Before (L20014-L20015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L20014-L20015)

```diff
-             Xk = ["shop.buy_pack", "shop.gift_pack", "shop.buy_premium_currency", "shop.gem_pack_sub", "creator_purchase.confirm", "creator_purchase.decline", "creator_purchase.bundle_suggestion", "creator_purchase.open_membercores", "creator_purchase.back_to_join", "creator_purc … [truncated]
-             Uk = ["cached", "a", "b", "a_b", "a_retry_a", "a_retry_b", "appCheck", "appCheck_b", ...["failed", "error", "timeout", "late", "refused"].map((kk => `appCheck_b_${kk}`))],
+             RV = ["shop.buy_pack", "shop.gift_pack", "shop.buy_premium_currency", "shop.gem_pack_sub", "creator_purchase.confirm", "creator_purchase.decline", "creator_purchase.bundle_suggestion", "creator_purchase.open_membercores", "creator_purchase.back_to_join", "creator_purc … [truncated]
+             eV = ["cached", "a", "b", "a_b", "a_retry_a", "a_retry_b", "appCheck", "appCheck_b", ...["failed", "error", "timeout", "late", "refused"].map((VV => `appCheck_b_${VV}`))],
```

#### 848. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20028` → after: `L20041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L20041) · [Before (L20028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L20028)

```diff
-             Sk = [...lk.flatMap((kk => [`${pk}:${kk}:popup`, `${pk}:${kk}:click`, `${qk}:${kk}`, ...gk.map((mk => `${qk}:${kk}:${mk}`))])), ...Ck.map((kk => `${Rk}:${kk}`)), Pk, ...Ck.flatMap((kk => ik.flatMap((mk => Ik.map((Gk => `${Lk}:${kk}:${mk}:${Gk}`)))))), ...Tk.flatMap((k … [truncated]
+             BV = [...YV.flatMap((VV => [`${wV}:${VV}:popup`, `${wV}:${VV}:click`, `${oV}:${VV}`, ...gV.map((GV => `${oV}:${VV}:${GV}`))])), ...OV.map((VV => `${tV}:${VV}`)), qV, ...OV.flatMap((VV => TV.flatMap((GV => cV.map((FV => `${AV}:${VV}:${GV}:${FV}`)))))), ...pV.flatMap((V … [truncated]
```

#### 849. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20031` → after: `L20044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L20044) · [Before (L20031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L20031)

```diff
-             ak = uk.flatMap((kk => Dk.map((mk => `${kk}:${mk}`)))),
+             CV = mV.flatMap((VV => DV.map((GV => `${VV}:${GV}`)))),
```

#### 850. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20035` → after: `L20048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L20048) · [Before (L20035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L20035)

```diff
-             }, ((kk, mk) => `queued_${mk}`));
+             }, ((VV, GV) => `queued_${GV}`));
```

#### 851. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20038` → after: `L20051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L20051) · [Before (L20038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L20038)

```diff
-             return `queued_${Math.min(kk,wk)}`
+             return `queued_${Math.min(VV,UV)}`
```

#### 852. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20051-L20053` → after: `L20064-L20066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20064-L20066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L20064-L20066) · [Before (L20051-L20053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L20051-L20053)

```diff
-             Bk = ["ok", "fetch", "timeout", "integrity", "compile", "call", ...tk.flatMap((kk => [`instantiate_${kk}`, `core_${kk}`]))],
-             Nk = Kk.flatMap((kk => bk.flatMap((mk => Ok.map((Gk => `${kk}:${mk}:${Gk}`)))))),
-             Wk = Bk.flatMap((kk => Ok.map((mk => `${kk}:${mk}`)))),
+             vV = ["ok", "fetch", "timeout", "integrity", "compile", "call", ...WV.flatMap((VV => [`instantiate_${VV}`, `core_${VV}`]))],
+             SV = rV.flatMap((VV => ZV.flatMap((GV => uV.map((FV => `${VV}:${GV}:${FV}`)))))),
+             PV = vV.flatMap((VV => uV.map((GV => `${VV}:${GV}`)))),
```

#### 853. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20055` → after: `L20068-L20072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20068-L20072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L20068-L20072) · [Before (L20055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L20055)

```diff
-             zk = ["phase_chunk", "phase_start", "phase_pack_begin", "phase_pack", "phase_gate", "phase_ahead_sent", "phase_ahead_arrived", "phase_ahead_answered", "phase_prepared", "phase_join_started", "phase_libs", "phase_own_arrived", "phase_own_answered", "phase_taken"],
+             nV = ["held_n", "held_none"],
+             xV = ["warm_on", "warm_off", "warm_app", "warm_none"],
+             sV = "one_at_a_time",
+             NV = nV.flatMap((VV => [...xV, sV].map((GV => `${VV}:${GV}`)))),
+             zV = (new RegExp(`^(${["last","late","left"].join("|")}):[a-z][a-z0-9-]{0,47}$`), ["phase_chunk", "phase_start", "phase_pack_begin", "phase_pack", "phase_gate", "phase_ahead_sent", "phase_ahead_arrived", "phase_ahead_answered", "phase_prepared", "phase_join_started",  … [truncated]
```

#### 854. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20057` → after: `L20074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L20074) · [Before (L20057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L20057)

```diff
-             yk = ["blocked", "blocked_ipv6", "direct_reachable", "cf_unreachable", "cf_join", "cf_join_failed", ...Ak.map((kk => `cf_join_failed:${kk}`)), "cf_join_refused", "cf_join_left", "alias_recovery_on", "alias_recovery_holdout", "cf_failed_since_route", "cf_retry_joined", … [truncated]
+             hV = ["blocked", "blocked_ipv6", "direct_reachable", "cf_unreachable", "cf_join", "cf_join_failed", ...bV.map((VV => `cf_join_failed:${VV}`)), "cf_join_refused", "cf_join_left", "alias_recovery_on", "alias_recovery_holdout", "cf_failed_since_route", "cf_retry_joined", … [truncated]
```

#### 855. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20064` → after: `L20081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/main.js#L20081) · [Before (L20064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/main.js#L20064)

```diff
-             Gm = rk.flatMap((kk => sk.flatMap((mk => mm.map((Gk => `${kk}:${mk}:${Gk}`)))))),
+             lG = GG.flatMap((VV => FG.flatMap((GV => iG.map((FV => `${VV}:${GV}:${FV}`)))))),
```
