# Changed — Bundle Modifications Report (Part 007 / 087)

- **Updated at**: `2026-12-25T00:02 JST`
- **Part**: `7 / 87` (**311** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 006](part-006.md) · [Part 008 →](part-008.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/100.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/bloxd.io/chunks/js/100.js` (1633 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13)

#### 1630. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15720-L15722` → after: `L9928-L9940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9928-L9940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9928-L9940) · [Before (L15720-L15722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/100.js#L15720-L15722)

```diff
-       WV = {
-         ...ZV,
-         altActionable: !0
+       type: "Item",
+       textureInfo: "core_tier_5",
+       weight: 1,
+       heldItemScale: 1,
+       stackable: !0,
+       showInCreativeInven: !1
+     };
+     for (const [wi, Bi, Li, Ci] of [
+         ["Jet Chestplate", "jetChestplate", "jetpack", 0],
+         ["Nova Jet Chestplate", "novaJetChestplate", "nova_jetpack", .27]
+       ]) Ei[wi] = {
+       displayName: {
+         translationKey: `item:${Bi}`
```

#### 1631. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15724-L15850` → after: `L9942-L10145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9942-L10145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9942-L10145) · [Before (L15724-L15850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/100.js#L15724-L15850)

```diff
-       vV = {
-         ttb: 5e11,
-         drops: null
-       };
- 
-     function SV(VV, GV, FV, kV) {
-       return {
-         [VV]: GV,
-         [`${VV}|meta|rot1|${FV}`]: {
-           ...GV,
-           ...kV
-         }
-       }
-     }
- 
-     function PV(VV, GV, FV) {
- ... (111 more removed lines; see GitHub link above)
+       description: {
+         translationKey: `item:${Bi}Description`
+       },
+       type: "Armour",
+       textureInfo: Li,
+       weight: 1,
+       heldItemScale: 1,
+       stackable: !1,
+       armourReduction: Ci,
+       showInCreativeInven: !1
+     };
+     for (const [wi, Bi] of [
+         ["Helmet", .15],
+         ["Chestplate", .27],
+         ["Gauntlets", .13],
+         ["Leggings", .21],
+ ... (188 more added lines; see GitHub link above)
```

#### 1632. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15852-L16715` → after: `L10147-L10153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R10147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L10147-L10153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L10147-L10153) · [Before (L15852-L16715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/100.js#L15852-L16715)

```diff
-         textureInfo: VV,
-         texturePerSide: GV
-       } = kG(!0);
-       return HV("_Collider Focus", "Running", rV("collider", VV, {
-         altActionable: !0,
-         drops: null,
-         fC: [8, 3, 8]
-       }), [GV, GV, GV, GV])
-     }
- 
-     function KG() {
-       const VV = "wireless_terminal_top[rot[1";
-       return PV("Wireless Terminal", rV("wirelessTerminal", ["wireless_terminal_front", VV, ...uV("wireless_terminal_top"), "wireless_terminal_bottom", VV], {
-         altActionable: !0,
-         fC: [2, 6, 3]
-       }), fV.o)
- ... (848 more removed lines; see GitHub link above)
+         harvests: ui,
+         level: Ui
+       } = Ei[ii];
+       if ("rock" === ui && void 0 !== Ui)
+         for (let ei = 0; ei <= Ui; ei++) {
+           const ui = xi[ei];
+           (void 0 === ui || Ui < Ei[ui].level) && (xi[ei] = ii)
```

#### 1633. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16717-L17160` → after: `L10155-L10163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R10155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L10155-L10163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L10155-L10163) · [Before (L16717-L17160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/100.js#L16717-L17160)

```diff
-       }
-       return GV
-     }
- 
-     function ZV(VV, GV, FV) {
-       const kV = {};
-       for (const [iV, lV] of Object.entries(VV)) {
-         const VV = tV(iV),
-           fV = EV(VV, lV);
-         for (const lV of GV)
-           for (const GV of qV(iV) ? [0] : CV) {
-             kV[pV(VV, yV, lV | GV, null === FV || void 0 === FV ? void 0 : FV(lV))] = {
-               ...fV,
-               fW: DV.get(lV)
-             }
-           }
- ... (428 more removed lines; see GitHub link above)
+     }))], (() => {
+       Mi = oi, bi = Fi, Ji = xi
+     }), "itemDefinitions");
+     let Mi = (0, li.k)(oi, Ai),
+       bi = (0, li.k)(Fi, Ai),
+       Ji = (0, li.k)(xi, Ai);
+     (0, li.m)() ? (0, li.g)(Ai, {
+       after: mi.f
+     }) : Ai.finish()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/101.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/101.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8)

#### 1. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/101.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/101.js#L4)

```diff
-   9939: (VV, GV, FV) => {
+   10077: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L6` → after: `L6-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L6-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/101.js#L6-L18) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/101.js#L6)

```diff
-       c: () => kV
+       C: () => Xi,
+       D: () => Zi,
+       H: () => Ii,
+       I: () => Pi,
+       e: () => ei,
+       g: () => Ri,
+       i: () => Qi,
+       m: () => Gi,
+       n: () => zi,
+       p: () => li,
+       t: () => mi,
+       x: () => Wi,
+       y: () => Di
```

#### 3. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8` → after: `L20-L17160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L20-L17160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/101.js#L20-L17160) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/101.js#L8)

```diff
-     const kV = ["Boat", "Obsidian Boat", "Hovercraft", "Yellow Kart", "White Kart", "Red Kart", "Purple Kart", "Pink Kart", "Orange Kart", "Magenta Kart", "Lime Kart", "Light Gray Kart", "Light Blue Kart", "Green Kart", "Gray Kart", "Cyan Kart", "Brown Kart", "Blue Kart", "Black  … [truncated]
+     const ei = 55 == Ui.j ? ["Conveyor Belt", "Splitter", "Sorting Gate", "Belt Loader", "Fast Belt", "Belt Lift", "Belt Drop", "Belt Tunnel", "Express Belt", "Fast Loader"] : null,
+       Ri = .002,
+       Wi = 2,
+       mi = 3,
+       li = .5,
+       Gi = 200;
+ 
+     function Ii(ii, ui, Ui) {
+       let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ri;
+       return Math.max(0, Math.min((Ui - ii) * ei, ui))
+     }
+ 
+     function vi(ii, ui, Ui) {
+       let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ri;
+       const Wi = [];
+       let mi = ui;
+ ... (17125 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/102.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/102.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4)

#### 1. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L4-L340` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/102.js#L4-L8) · [Before (L4-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/102.js#L4-L340)

```diff
-   9946: (VV, GV, FV) => {
-     if (FV.d(GV, {
-         b: () => yV,
-         c: () => iV,
-         e: () => fV,
-         f: () => lV,
-         i: () => OV,
-         m: () => gV
-       }), 54 == FV.j) var kV = FV(9951);
-     const iV = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
-       lV = ["Blade", "Guard", "Handle"],
-       fV = {
-         Wood: {
-           material: "Wood",
-           baseSword: "Wood Sword",
-           value: 1,
- ... (321 more removed lines; see GitHub link above)
+   10146: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => ei
+     });
+     const ei = ["Boat", "Obsidian Boat", "Hovercraft", "Yellow Kart", "White Kart", "Red Kart", "Purple Kart", "Pink Kart", "Orange Kart", "Magenta Kart", "Lime Kart", "Light Gray Kart", "Light Blue Kart", "Green Kart", "Gray Kart", "Cyan Kart", "Brown Kart", "Blue Kart", "Black  … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/103.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/103.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e)

#### 1. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L4-L35` → after: `L4-L339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L4-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/103.js#L4-L339) · [Before (L4-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/103.js#L4-L35)

```diff
-   9958: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => yV,
-       h: () => iV,
-       j: () => kV,
-       l: () => IV,
-       p: () => dV,
-       s: () => lV,
-       t: () => fV
-     });
-     const kV = 54 == FV.j ? [0, -.55, .15] : null,
-       iV = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];
- 
-     function lV(VV) {
-       return `Car Dash ${VV} Silhouette`
-     }
- ... (16 more removed lines; see GitHub link above)
+   10152: (ii, ui, Ui) => {
+     if (Ui.d(ui, {
+         b: () => Gi,
+         e: () => Ri,
+         i: () => mi,
+         k: () => Wi,
+         n: () => Oi,
+         o: () => zi
+       }), 55 == Ui.j) var ei = Ui(10161);
+     const Ri = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
+       Wi = ["Blade", "Guard", "Handle"],
+       mi = {
+         Wood: {
+           material: "Wood",
+           baseSword: "Wood Sword",
+           value: 1,
+ ... (320 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/104.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/104.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9)

#### 1. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/104.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/104.js#L4)

```diff
-   7670: (VV, GV, FV) => {
+   10168: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6-L9` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/104.js#L6-L8) · [Before (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/104.js#L6-L9)

```diff
-       d: () => RF,
-       e: () => VF,
-       g: () => bG,
-       h: () => CG,
+       b: () => Gi,
+       f: () => Ri,
+       j: () => ei,
```

#### 3. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L11-L12` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L10-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/104.js#L10-L12) · [Before (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/104.js#L11-L12)

```diff
-       l: () => LF,
-       m: () => WG
+       o: () => vi,
+       s: () => Wi,
+       v: () => mi
```

#### 4. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L14-L50` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/104.js#L14-L15) · [Before (L14-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/104.js#L14-L50)

```diff
-     var kV = FV(3374);
-     const iV = Function.prototype.toString,
-       lV = RegExp.prototype.exec,
-       fV = Reflect.apply,
-       KV = Function.prototype.call,
-       yV = Function.prototype.apply,
-       IV = Function.prototype.bind,
-       dV = Object.defineProperty,
-       XV = Uint8Array;
-     let MV, LV;
-     try {
-       MV = globalThis.crypto, LV = void 0 === MV || null === MV ? void 0 : MV.getRandomValues
-     } catch {}
-     const jV = "bloxdBindApply";
-     let RV;
-     try {
- ... (21 more removed lines; see GitHub link above)
+     const ei = 55 == Ui.j ? [0, -.55, .15] : null,
+       Ri = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];
```

#### 5. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L52-L103` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L17-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/104.js#L17-L18) · [Before (L52-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/104.js#L52-L103)

```diff
-     function cV(VV, GV) {
-       return VV === `function ${GV}() { [native code] }` || VV === `function ${GV}() {\n    [native code]\n}`
-     }
-     const pV = 0,
-       aV = 1,
-       BV = 2;
-     let mV = pV;
- 
-     function DV(VV, GV, FV) {
-       if (mV === BV && qV === wV && ! function() {
-           const VV = tV;
-           return TV >= gV && (AV(LV, MV, [VV]), TV = 0), VV[TV++] < 256 / eV
-         }()) return function(VV, GV, FV) {
-         return AV(VV, GV, FV ?? 0)
-       }(...arguments);
-       if (mV === pV || qV === oV) return fV(VV, GV, FV);
- ... (36 more removed lines; see GitHub link above)
+     function Wi(ii) {
+       return `Car Dash ${ii} Silhouette`
```

#### 6. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L107-L137` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/104.js#L22) · [Before (L107-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/104.js#L107-L137)

```diff
-       CV = VV >= 3 ? DV : fV, mV = VV % 3
-     }
-     const uV = Function.prototype.toString,
-       rV = Object.getOwnPropertyDescriptor,
-       ZV = Object.prototype.hasOwnProperty,
-       WV = RegExp.prototype.exec,
-       vV = TextEncoder.prototype.encodeInto,
-       SV = String.prototype.startsWith,
-       PV = Number.prototype.toString,
-       HV = WeakMap.prototype.get,
-       nV = WeakMap.prototype.set,
-       xV = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
-       sV = new TextEncoder,
-       NV = new Uint8Array(1024),
-       zV = 9999999,
-       bV = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
- ... (15 more removed lines; see GitHub link above)
+       return li(Wi(ii))
```

#### 7. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L141-L146` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/104.js#L26) · [Before (L141-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/104.js#L141-L146)

```diff
-       if (VV.length < 2 || "w" !== VV[0] || "b" !== VV[1]) return null;
-       if (2 === VV.length) return "load";
-       if (3 === VV.length || ":" !== VV[2]) return null;
-       let GV = 3;
-       for (; GV < VV.length && ":" !== VV[GV];) GV++;
-       return GV === VV.length ? "load" : kG(VV, GV + 1, "ahead") ? "ahead" : kG(VV, GV + 1, "reload") ? "reload" : "optional"
+       return `INTERNAL_MESH_Dash ${ii.replace(/^Car Dash /,"")}`
```

#### 8. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L149-L153` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/104.js#L30-L31) · [Before (L149-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/104.js#L149-L153)

```diff
-     function kG(VV, GV, FV) {
-       if (VV.length - GV !== FV.length) return !1;
-       for (let kV = 0; kV < FV.length; kV++)
-         if (VV[GV + kV] !== FV[kV]) return !1;
-       return !0
+     function Ii(ii) {
+       return `Car Dash Driver ${ii}`
```

#### 9. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L157-L498` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/104.js#L35) · [Before (L157-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/104.js#L157-L498)

```diff
-       return "load" === FG(VV)
-     }
-     const lG = Function.prototype.toString,
-       fG = Object.getOwnPropertyDescriptor,
-       KG = RegExp.prototype.exec,
-       yG = Object.prototype.hasOwnProperty,
-       IG = Set.prototype.has,
-       dG = WeakMap.prototype.get,
-       XG = WeakMap.prototype.set,
-       MG = Reflect.get,
-       LG = Object.getPrototypeOf,
-       jG = Date.now,
-       RG = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;
- 
-     function eG(VV, GV, FV) {
-       return {
- ... (326 more removed lines; see GitHub link above)
+       return li(Ii(ii))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/105.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/105.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8)

#### 1. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L2)

```diff
- export const ids = [105, 281, 282];
+ export const ids = [105];
```

#### 2. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L4)

```diff
-   39251: (VV, GV, FV) => {
+   7858: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L9-L21` → after: `L11-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L11-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L11-L50) · [Before (L9-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L9-L21)

```diff
-       o: () => lV
-     });
-     var kV = FV(169),
-       iV = FV(39253);
- 
-     function lV(VV) {
-       return Object.entries(VV).sort(((VV, GV) => GV[1] - VV[1]))
-     }
- 
-     function fV(VV, GV) {
-       var FV, kV;
-       return null !== (FV = null === GV || void 0 === GV || null === (kV = GV[VV]) || void 0 === kV ? void 0 : kV.icon) && void 0 !== FV ? FV : `${VV} Enchantment`
-     }
+       p: () => XU,
+       r: () => xu
+     });
+     var ei = Ui(3390);
+     const Ri = Function.prototype.toString,
+       Wi = RegExp.prototype.exec,
+       mi = Reflect.apply,
+       li = Function.prototype.call,
+       Gi = Function.prototype.apply,
+       Ii = Function.prototype.bind,
+       vi = Object.defineProperty,
+       Si = Uint8Array;
+     let Pi, Di;
+     try {
+       Pi = globalThis.crypto, Di = void 0 === Pi || null === Pi ? void 0 : Pi.getRandomValues
+     } catch {}
+ ... (24 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L24-L25` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L53) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L24-L25)

```diff
-       var FV;
-       return `${VV}\xa0${null!==(FV=(0,kV.A)(GV))&&void 0!==FV?FV:GV}`
+       return ii === `function ${ui}() { [native code] }` || ii === `function ${ui}() {\n    [native code]\n}`
```

#### 5. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L29-L58` → after: `L61-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L61-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L61-L86) · [Before (L29-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L29-L58)

```diff
-       const yV = lV(GV),
-         IV = (0, kV.lb)(VV);
-       IV.push(VV ? "\n\n" : "\n");
-       for (const [kV, iV] of yV) IV.push({
-         icon: fV(kV, FV),
-         style: {
-           fontSize: "1.5rem"
-         }
-       }), IV.push({
-         str: `${KV(kV,iV)}\n`
-       });
-       IV.push({
-         str: "\n"
-       });
-       for (const [kV, lV] of yV) {
-         var dV, XV;
- ... (14 more removed lines; see GitHub link above)
+       if (Vi === ni && Ti === di && ! function() {
+           const ii = ti;
+           return gi >= zi && (qi(Di, Pi, [ii]), gi = 0), ii[gi++] < 256 / Qi
+         }()) return function(ii, ui, Ui) {
+         return qi(ii, ui, Ui ?? 0)
+       }(...arguments);
+       if (Vi === ki || Ti === si) return mi(ii, ui, Ui);
+       let ei;
+       Vi = ki;
+       try {
+         Ti === Yi && (Ti = Oi, Ti = function() {
+           const ii = mi(Ri, mi, []);
+           if (ri(ii, "apply")) return si;
+           if (null === mi(Wi, /\(\.\.\.arguments\)/, [ii]) && null === mi(Wi, /^function\s*\(\.\.\.[\w$]+\)/, [ii])) return si;
+           if ("function" !== typeof Xi || "function" !== typeof li || "function" !== typeof Gi || "function" !== typeof Ii || "function" !== typeof vi || "function" !== typeof Di || "function" !== typeof Si || !ri(mi(Ri, li, []), "call") || !ri(mi(Ri, Gi, []), "apply") || !ri(mi( … [truncated]
+           const ui = Xi,
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L60-L103` → after: `L88-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L88-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L88-L91) · [Before (L60-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L60-L103)

```diff
-         }), IV.push({
-           str: "\n"
-         })
-       }
-       return IV
-     }
-   },
-   39322: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => RV,
-       e: () => XV,
-       i: () => MV,
-       l: () => dV,
-       n: () => gV,
-       q: () => jV,
-       s: () => LV,
- ... (28 more removed lines; see GitHub link above)
+           return qi = ui, di
+         }()), ei = mi(ii, ui, Ui)
+       } catch (Zi) {
+         throw Ti = si, Zi
```

#### 7. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L105` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L93) · [Before (L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L105)

```diff
-       return iV
+       return Vi = ni, ei
```

#### 8. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L107` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L95) · [Before (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L107)

```diff
-     const RV = 15;
+     let Ei = mi;
```

#### 9. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L109-L110` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L97-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L97-L98) · [Before (L109-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L109-L110)

```diff
-     function eV(VV, GV, FV) {
-       return FV || !VV && !GV ? "still" : VV && GV ? "glint_animated" : VV ? "glint" : "animated"
+     function fi() {
+       return (Ei === mi ? 0 : 3) + Vi
```

#### 10. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L113-L114` → after: `L101-L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L101-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L101-L103) · [Before (L113-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L113-L114)

```diff
-     function gV(VV) {
-       return VV.some((VV => VV >>> 16 > 0))
+     function Ni() {
+       const ii = fi();
+       return Ei = mi, ii
```

#### 11. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L118-L128` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L107) · [Before (L118-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L118-L128)

```diff
-       const GV = void 0 !== VV.pet && null !== (0, KV.h)(VV.pet),
-         FV = void 0 !== VV.aura && null !== (0, KV.g)(VV.aura);
-       return !(!GV && !FV) || iV.p.some((GV => {
-         var FV, kV;
-         const iV = VV[GV],
-           KV = void 0 === iV || null === (FV = (0, lV.f)(GV, iV)) || void 0 === FV ? void 0 : FV.attachments;
-         return null !== (kV = null === KV || void 0 === KV ? void 0 : KV.some((VV => {
-           var GV;
-           return void 0 !== VV.animation || void 0 !== (0, fV.b)(null !== (GV = VV.texture) && void 0 !== GV ? GV : VV.modelGlb)
-         }))) && void 0 !== kV && kV
-       }))
+       Ei = ii >= 3 ? Hi : mi, Vi = ii % 3
```

#### 12. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L132-L168` → after: `L126-L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L126-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L126-L132) · [Before (L132-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L132-L168)

```diff
-       var GV, FV;
-       const kV = null === VV || void 0 === VV || null === (GV = VV.attributes) || void 0 === GV || null === (FV = GV.customAttributes) || void 0 === FV ? void 0 : FV.enchantmentTier,
-         iV = "string" === typeof kV ? /^Tier ([1-5])$/.exec(kV) : null;
-       return null === iV ? 0 : Number(iV[1])
-     }
-   },
-   39257: (VV, GV, FV) => {
-     FV.d(GV, {
-       B: () => eV,
-       d: () => jV,
-       h: () => qV,
-       l: () => OV,
-       o: () => XV,
-       p: () => MV,
-       q: () => tV,
-       r: () => RV,
- ... (21 more removed lines; see GitHub link above)
+       if ("function" !== typeof ii) return "#a0.0";
+       const ui = Ei(Mi, iu, [ii]);
+       if (void 0 !== ui) return ui;
+       const Ui = Ei(Ki, ii, []),
+         ei = Ui.length > Li ? Li : Ui.length,
+         Ri = `#${function(ii,ui){const Ui=Ei(Fi,Ji,[ui]);if(null===Ui)return"s";const ei=Ui[1];if("ProxyObject"===ei)return"p";if(""!==ei)return Ei(ai,ei,["bound "])?"b":"n";try{const ui=ci(ii,"name"),Ui=void 0!==ui&&Ei(oi,ui,["value"])?ui.value:void 0;return"string"===typeof Ui& … [truncated]
+       return Ei(bi, iu, [ii, Ri]), Ri
```

#### 13. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L172-L185` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L137) · [Before (L172-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L172-L185)

```diff
-       return VV.creative && !VV.chest && GV >= VV.player.length
-     }
- 
-     function LV(VV, GV) {
-       var FV, iV;
-       const lV = VV.player.length;
-       if (GV >= lV || !VV.chest) return [0, lV - kV.e.length];
-       const [fV, KV] = null !== (FV = null === (iV = (0, yV.e)(VV.chest.type)) || void 0 === iV ? void 0 : iV.quickMoveRange) && void 0 !== FV ? FV : [0, VV.chest.numSlots];
-       return [lV + fV, lV + KV]
-     }
- 
-     function jV(VV) {
-       var GV;
-       return null !== (GV = VV.amount) && void 0 !== GV ? GV : 0
+       return "load" === ui ? `wb:${ii}` : `wb:${ii}:${ui}`
```

#### 14. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L189` → after: `L141-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L141-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L141-L146) · [Before (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L189)

```diff
-       return 0 === VV.button || void 0 === VV.button
+       if (ii.length < 2 || "w" !== ii[0] || "b" !== ii[1]) return null;
+       if (2 === ii.length) return "load";
+       if (3 === ii.length || ":" !== ii[2]) return null;
+       let ui = 3;
+       for (; ui < ii.length && ":" !== ii[ui];) ui++;
+       return ui === ii.length ? "load" : Wu(ii, ui + 1, "ahead") ? "ahead" : Wu(ii, ui + 1, "reload") ? "reload" : "optional"
```

#### 15. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L192-L193` → after: `L149-L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L149-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L149-L153) · [Before (L192-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L192-L193)

```diff
-     function eV(VV) {
-       return !!VV.shiftKey
+     function Wu(ii, ui, Ui) {
+       if (ii.length - ui !== Ui.length) return !1;
+       for (let ei = 0; ei < Ui.length; ei++)
+         if (ii[ui + ei] !== Ui[ei]) return !1;
+       return !0
```

#### 16. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L197-L205` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L157) · [Before (L197-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L197-L205)

```diff
-       return "touches" in VV || "touch" === VV.pointerType || "pen" === VV.pointerType
-     }
-     const YV = new Set,
-       wV = 50;
- 
-     function oV(VV, GV) {
-       var FV;
-       const kV = null === (FV = VV[GV]) || void 0 === FV ? void 0 : FV.displayName;
-       return (0, lV.E)(kV) ? "string" !== typeof GV ? "" : (!YV.has(GV) && YV.size < wV && (YV.add(GV), console.warn(`No item called "${GV}", so its hover shows the name as given`)), GV) : kV
+       return "load" === Ru(ii)
```

#### 17. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L422-L438` → after: `L173-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L173-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L173-L177) · [Before (L422-L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L422-L438)

```diff
-         name: pV,
-         desc: mV,
-         fontStyle: null !== (qV = AV.customAttributes) && void 0 !== qV && qV.author ? "italic" : "normal"
-       }
-     }
- 
-     function tV(VV, GV, FV, kV) {
-       const iV = XV(VV, FV),
-         lV = XV(VV, kV);
-       if (!iV) return !1;
-       const fV = GV[iV.name].armourReduction,
-         KV = GV[lV.name].armourReduction;
-       if (KV === fV) {
-         var yV, IV, dV, MV;
-         const VV = null !== (yV = null === (IV = iV.attributes.customAttributes) || void 0 === IV ? void 0 : IV.enchantmentTier) && void 0 !== yV ? yV : "Tier 0",
-           GV = null !== (dV = null === (MV = lV.attributes.customAttributes) || void 0 === MV ? void 0 : MV.enchantmentTier) && void 0 !== dV ? dV : "Tier 0";
- ... (1 more removed lines; see GitHub link above)
+         code: ii,
+         holder: ui,
+         key: Ui,
+         ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
+         native: new RegExp(`^function (get )?${Ui}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
```

#### 18. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L443-L453` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L181-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L181-L182) · [Before (L443-L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L443-L453)

```diff
-     function qV(VV) {
-       let GV;
-       if ("number" === typeof VV) {
-         const FV = document.querySelector(`[data-inven-idx="${VV}"]`);
-         if (!FV) return null;
-         GV = FV.getBoundingClientRect()
-       } else GV = VV.getBoundingClientRect();
-       return {
-         x: GV.left + GV.width / 2,
-         y: GV.top + GV.height / 2
-       }
+     function du() {
+       return zu
```

#### 19. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L455-L471` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L184-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L184-L185) · [Before (L455-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L455-L471)

```diff
-   },
-   39135: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => LV,
-       e: () => jV,
-       g: () => RV
-     });
-     var kV = FV(1649),
-       iV = FV(76),
-       lV = FV(39138),
-       fV = FV(1832),
-       KV = FV(7017),
-       yV = FV(4248),
-       IV = FV(116),
-       dV = FV(2696),
-       XV = FV(1988),
- ... (1 more removed lines; see GitHub link above)
+     const su = zu?.Instance.prototype,
+       Ou = zu?.Memory.prototype;
```

#### 20. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L473-L509` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L187-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L187-L188) · [Before (L473-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L473-L509)

```diff
-     function LV(VV) {
-       let {
-         show: GV,
-         onClose: FV
-       } = VV;
-       const {
-         requestedGameNameWithVariation: iV,
-         lobbyName: lV,
-         shownLobbyName: fV
-       } = (0, dV.i)("connectedGame"), LV = (0, yV.d)(iV, lV, !1);
-       return IV.featureFlags.canUseInviteLinks && (0, MV.jsx)(KV.d, {
-         className: "InviteLinkBoxBackgroundScreen",
-         show: GV,
-         close: FV,
-         padShowsHud: !0,
-         togglePointerLock: !1,
- ... (21 more removed lines; see GitHub link above)
+     function tu() {
+       return Ou
```

#### 21. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L512-L517` → after: `L197-L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L197-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L197-L201) · [Before (L512-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L512-L517)

```diff
-     function jV() {
-       var VV;
-       const GV = null !== (VV = RV(IV.featureFlags.canUseInviteLinks)) && void 0 !== VV ? VV : "Loading Link...";
-       return IV.featureFlags.canUseInviteLinks && (0, MV.jsx)(lV.c, {
-         text: GV
-       })
+     function hu(ii, ui) {
+       for (let Ui = ii; void 0 !== Ui && null !== Ui; Ui = Xu(Ui)) {
+         const ii = Gu(Ui, ui);
+         if (ii) return ii
+       }
```

#### 22. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L521-L532` → after: `L259-L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L259-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L259-L264) · [Before (L521-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L521-L532)

```diff
-       const [GV, FV] = (0, iV.useState)(null);
-       return (0, iV.useEffect)((() => {
-         if (!VV) return;
-         let GV = !0;
-         return (0, fV.E)().then((VV => {
-           GV && FV(VV)
-         })).catch((VV => {
-           console.error("Failed to get invite link:", VV)
-         })), () => {
-           GV = !1
-         }
-       }), [VV]), GV
+       let ui;
+       try {
+         const Ui = Zu(globalThis, ii);
+         ui = "function" === typeof Ui ? Ui.prototype : void 0
+       } catch {}
+       return () => ui
```

#### 23. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L554-L626` → after: `L267-L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L267-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L267-L268) · [Before (L554-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L554-L626)

```diff
-     function gV(VV) {
-       let {
-         tabs: GV,
-         value: FV,
-         onChange: kV,
-         ariaLabel: gV,
-         reselectable: YV,
-         rowRef: wV,
-         swipeable: oV = !1,
-         dropdown: OV = !1
-       } = VV;
-       const tV = (0, lV.useRef)(null),
-         qV = null !== wV && void 0 !== wV ? wV : tV,
-         {
-           tabs: AV,
-           body: TV,
- ... (57 more removed lines; see GitHub link above)
+     function ku(ii, ui, Ui) {
+       return Ui.map((Ui => Yu(ii, ui, Ui)))
```

#### 24. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L628-L660` → after: `L270-L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L270-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L270-L278) · [Before (L628-L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L628-L660)

```diff
-   },
-   39062: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => jV,
-       e: () => RV
-     });
-     var kV = FV(1414),
-       iV = FV.n(kV),
-       lV = FV(76),
-       fV = FV(39059),
-       KV = FV(39069),
-       yV = FV(39081),
-       IV = FV(39087),
-       dV = FV(1463),
-       XV = FV(1186),
-       MV = FV(5293),
- ... (17 more removed lines; see GitHub link above)
+     const ju = Yu("rx", ru("HTMLCanvasElement"), "getContext"),
+       nu = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
+       Vu = {
+         webgpu: [...ku("gd", ru("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...ku("gq", ru("GPUQueue"), ["submit", "writeBuffer"]), ...ku("ge", ru("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...ku("gp", ru("GPURenderPassEncoder … [truncated]
+         webgl: [...ku("g2", ru("WebGL2RenderingContext"), [...nu, "drawArraysInstanced", "drawElementsInstanced"]), ju],
+         webgl1: [...ku("g1", ru("WebGLRenderingContext"), nu), ju]
+       };
+     let Hu = [];
+     const Eu = new WeakMap;
```

#### 25. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L662-L727` → after: `L280-L286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L280-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L280-L286) · [Before (L662-L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L662-L727)

```diff
-     function RV(VV) {
-       let {
-         tabs: GV,
-         value: FV,
-         onChange: kV,
-         ariaLabel: jV,
-         reselectable: RV = !1,
-         swipeable: eV = !1,
-         tabsRef: gV,
-         tallTabs: YV = !1,
-         children: wV
-       } = VV;
-       const oV = (0, XV.g)(dV.j),
-         {
-           pageTabs: OV
-         } = (0, lV.useContext)(fV.h);
- ... (50 more removed lines; see GitHub link above)
+     function fu(ii, ui) {
+       const Ui = Ni();
+       try {
+         Ei(Du, Eu, [ii, ui])
+       } finally {
+         yi(Ui)
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L749-L777` → after: `L290-L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L290-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L290-L296) · [Before (L749-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L749-L777)

```diff
-       let {
-         className: GV,
-         labelClassName: FV,
-         quiet: kV,
-         titled: iV,
-         analyticsClick: lV
-       } = VV;
-       const {
-         t: fV
-       } = (0, XV.D)(), yV = fV("settingsMenu:exitGame");
-       return (0, jV.jsx)(LV.N, {
-         quiet: kV,
-         className: GV,
-         analyticsClick: lV,
-         title: iV ? yV : void 0,
-         touchPressOn: "pointerup",
- ... (13 more removed lines; see GitHub link above)
+       try {
+         const ui = DU(ii),
+           Ui = Ei(Pu, Eu, [ui]);
+         return uU(Ui, ii) ? yu(ii, !0) : `${yu(ii,!1)}${uu(Ui??ui)}`
+       } catch {
+         return `${yu(ii,!1)}${uu(void 0)}`
+       }
```

#### 27. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L779` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L298-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L298-L299) · [Before (L779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L779)

```diff
-     const eV = (0, kV.memo)((function(VV) {
+ 
+     function yu(ii, ui) {
```

#### 28. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L781` → after: `L301-L302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L301-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L301-L302) · [Before (L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L781)

```diff
-         place: GV
+         code: Ui,
+         key: ei
```

#### 29. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L783-L823` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L304) · [Before (L783-L823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L783-L823)

```diff
-       const {
-         gameState: FV
-       } = (0, fV.l)(["gameState"]), kV = (0, dV.Q)((0, IV.d)((0, yV.k)()));
-       return "inGame" !== FV || "page" !== (null === kV || void 0 === kV ? void 0 : kV.kind) ? null : (0, jV.jsx)(RV, {
-         quiet: !0,
-         className: lV()("MenuPageLeave", {
-           MenuPageLeaveInBar: "bar" === GV,
-           MenuPageLeaveOnTabs: "tabs" === GV
-         }),
-         labelClassName: "MenuPageLeaveLabel",
-         titled: "bar" === GV,
-         analyticsClick: {
-           id: "menu.leave_lobby",
-           value: (0, dV.q)(kV)
-         }
-       })
- ... (25 more removed lines; see GitHub link above)
+       return `wh:${Ui}${ui?"-dbg":""}:${ei}`
```

#### 30. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L828` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L308) · [Before (L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L828)

```diff
-       return wV(VV + XV)
+       return Object.values(Vu).flatMap((ui => ui.map((ui => yu(ui, ii)))))
```

#### 31. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L830-L831` → after: `L310-L312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L310-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L310-L312) · [Before (L830-L831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L830-L831)

```diff
-     let LV = 0,
-       jV = 0;
+     const cu = new Set(Ku(!0)),
+       ou = new Set([...Ku(!1), ...cu]),
+       Fu = yu(ju, !1);
```

#### 32. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L834-L838` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L315) · [Before (L834-L838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L834-L838)

```diff
-       (0, kV.useEffect)((() => {
-         if (VV) return YV(LV + 1, jV), () => {
-           YV(LV - 1, jV)
-         }
-       }), [VV])
+       Hu = Vu[ii]
```

#### 33. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L842-L850` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L319) · [Before (L842-L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L842-L850)

```diff
-       (0, kV.useEffect)((() => {
-         if (VV) return lV.e.set({
-           isChatFoldedByPostMatch: !0
-         }), () => {
-           lV.e.set({
-             isChatFoldedByPostMatch: !1
-           })
-         }
-       }), [VV])
+       return Ei(Su, ou, [ii])
```

#### 34. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L854-L868` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L323) · [Before (L854-L868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L854-L868)

```diff
-       (0, kV.useEffect)((() => {
-         if (VV) return YV(LV, jV + 1), () => {
-           YV(LV, jV - 1)
-         }
-       }), [VV])
-     }
- 
-     function YV(VV, GV) {
-       LV = VV, jV = GV, lV.e.set({
-         isUiHiddenByPostMatch: VV > 0
-       });
-       const FV = VV + GV > 0;
-       FV !== fV && (fV = FV, KV.forEach((VV => {
-         VV(FV)
-       })))
+       return new Set(gu.filter((ui => ui.tier === ii)).map((ii => `wh:${ii.code}`)))
```

#### 35. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L872-L882` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L331) · [Before (L872-L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L872-L882)

```diff
-       const [GV, FV] = (0, kV.useState)(null);
-       return (0, kV.useEffect)((() => {
-         const GV = VV - performance.now();
-         if (GV <= 0) return void FV(VV);
-         const kV = window.setTimeout((() => {
-           FV(VV)
-         }), GV);
-         return () => {
-           window.clearTimeout(kV)
-         }
-       }), [VV]), GV === VV || performance.now() >= VV
+       return Ei(Su, wu, [ii])
```

#### 36. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L896-L941` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L335) · [Before (L896-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L896-L941)

```diff
-       const GV = Math.floor(VV / 3600),
-         FV = Math.floor(VV % 3600 / 60),
-         kV = Math.floor(VV % 60),
-         iV = `${FV.toString().padStart(2,"0")}:${kV.toString().padStart(2,"0")}`;
-       return GV > 0 ? `${GV}:${iV}` : iV
-     }
-     const IV = (0, kV.memo)((function(VV) {
-       let {
-         className: GV
-       } = VV;
-       const {
-         recording: FV,
-         seconds: kV
-       } = (0, fV.i)("replayRecorder");
-       return FV ? (0, KV.jsxs)("div", {
-         className: lV()("RecordingIndicator", GV),
- ... (30 more removed lines; see GitHub link above)
+       return Ei(Su, Ju, [ii])
```

#### 37. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L945-L958` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L339) · [Before (L945-L958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L945-L958)

```diff
-       fV(lV, VV, iV.b.cantOpen.text)
-     }
-   },
-   39499: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => lV
-     });
-     var kV = FV(2696),
-       iV = FV(6640);
- 
-     function lV() {
-       const VV = (0, iV.n)(),
-         GV = (0, kV.g)("replay", (VV => null !== VV));
-       return VV || GV
+       return mu(ii) || Ei(Su, Mu, [ii])
```

#### 38. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L976-L1001` → after: `L343-L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L343-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L343-L348) · [Before (L976-L1001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L976-L1001)

```diff
-       let {
-         game: GV
-       } = VV;
-       const FV = (0, yV.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         kV = (0, IV.h)(GV, FV),
-         MV = (0, KV.g)(kV),
-         LV = void 0 !== MV.blurhash;
-       return (0, XV.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [MV.isLoading && !LV && (0, XV.jsx)(fV.c, {
-           loaderType: "Secondary"
-         }), !MV.failed && (null !== MV.src || LV) && (0, XV.jsx)("div", {
-           className: iV()("SchematicImage", dV.h, {
-             SchematicImageFadeIn: MV.fadeIn && !LV
-           }),
-           style: (0, dV.g)(MV),
- ... (10 more removed lines; see GitHub link above)
+       const ui = Ni();
+       try {
+         return mu(ii) || bu && Lu(ii)
+       } finally {
+         yi(ui)
+       }
```

#### 39. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1014` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L351) · [Before (L1014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L1014)

```diff
-     function yV(VV) {
+     function iU(ii, ui) {
```

#### 40. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1016-L1019` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L353) · [Before (L1016-L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L1016-L1019)

```diff
-         tier: GV,
-         state: FV,
-         progress: kV,
-         size: yV = "large"
+         isGetter: Ui
```

#### 41. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1021-L1072` → after: `L355-L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L355-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L355-L356) · [Before (L1021-L1072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L1021-L1072)

```diff
-       const IV = iV()("SeasonPassTierNode", {
-         SeasonPassTierNodeSmall: "small" === yV,
-         SeasonPassTierNodeLarge: "large" === yV,
-         SeasonPassTierNodeReached: "reached" === FV,
-         SeasonPassTierNodeEarning: "earning" === FV
-       });
-       if ("earning" !== FV || "large" === yV) return (0, lV.jsx)("span", {
-         className: IV,
-         children: (0, lV.jsx)("span", {
-           className: "SeasonPassTierNodeNumber",
-           children: GV
-         })
-       });
-       const dV = Math.max(0, Math.min(1, kV));
-       return (0, lV.jsxs)("span", {
-         className: IV,
- ... (36 more removed lines; see GitHub link above)
+       const ei = Gu(ii, Ui ? "get" : "value");
+       return void 0 === ei ? void 0 : ei.value
```

#### 42. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1093` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L359) · [Before (L1093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L1093)

```diff
-     function eV(VV) {
+     function uU(ii, ui) {
```

#### 43. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1095-L1099` → after: `L361-L362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L361-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L361-L362) · [Before (L1095-L1099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L1095-L1099)

```diff
-         folderName: GV,
-         onTexturePackUpdated: iV,
-         disabled: eV = !1,
-         maxFileSizeMb: gV,
-         packOwner: YV
+         isConstructor: Ui,
+         native: ei
```

#### 44. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1101-L1244` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L364) · [Before (L1101-L1244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L1101-L1244)

```diff
-       const {
-         t: wV
-       } = (0, yV.D)(), [oV, OV] = (0, kV.useState)(!1), [tV, qV] = (0, kV.useState)(null), [AV, TV] = (0, kV.useState)([]), cV = (0, kV.useRef)(null);
-       async function pV(VV) {
-         OV(!0), TV([]), cV.current = null;
-         try {
-           const {
-             texturePackJson: GV,
-             warnings: kV
-           } = await (0, IV.l)(VV);
-           if ("customGame" === YV && (0, dV.l)(GV)) return void qV(wV(dV.c));
-           if (void 0 !== gV) {
-             const VV = JSON.stringify(GV).length / 1048576;
-             if (VV > gV) return void qV(wV("customTexturePack:packTooBig", {
-               size: VV.toFixed(1),
-               max: gV
- ... (128 more removed lines; see GitHub link above)
+       return "function" === typeof ii && (!(!Ui && Ei(vu, ii, ["prototype"])) && null !== Ei(Iu, ei, [Ei(lu, ii, [])]))
```

#### 45. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1247-L1279` → after: `L367-L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L367-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L367-L370) · [Before (L1247-L1279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L1247-L1279)

```diff
-     function dV(VV) {
-       let {
-         disabled: GV,
-         openFolderPicker: FV,
-         onFiles: fV
-       } = VV;
-       const {
-         t: dV
-       } = (0, lV.D)(), XV = (0, kV.useRef)(null);
-       return (0, yV.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, yV.jsx)("input", {
-           ref: XV,
-           type: "file",
-           accept: ".zip,application/zip",
- ... (17 more removed lines; see GitHub link above)
+     function UU(ii, ui) {
+       return uU(ii, Yu("", (() => {}), ui, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
+         isConstructor: !0
+       } : {}))
```

#### 46. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1281-L1298` → after: `L372-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L372-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L372-L380) · [Before (L1281-L1298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L1281-L1298)

```diff
-   },
-   8107: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => RV,
-       d: () => eV
-     });
-     var kV = FV(6152),
-       iV = FV(3054),
-       lV = FV(76),
-       fV = FV(1414),
-       KV = FV.n(fV),
-       yV = FV(1649),
-       IV = FV(1988),
-       dV = FV(6143),
-       XV = FV(1863),
-       MV = FV(8111),
- ... (2 more removed lines; see GitHub link above)
+     let eU = null,
+       RU = null;
+     const WU = {
+       __proto__: null
+     };
+     let mU = 0,
+       lU = null;
+     const GU = 24,
+       IU = 2e4;
```

#### 47. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1301-L1327` → after: `L383-L386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L383-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L383-L386) · [Before (L1301-L1327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L1301-L1327)

```diff
-       var VV;
-       const [, GV] = (0, lV.useReducer)((VV => VV + 1), 0);
- 
-       function FV(VV) {
-         dV.e.setFromJson(VV, "player");
-         const FV = dV.e.saveTexturePack(),
-           kV = dV.e.toJson();
-         FV.then((VV => {
-           VV && (0, LV.d)(kV)
-         })), GV()
-       }
-       async function fV(VV) {
-         if (dV.e.getId() !== VV.metaData.id) {
-           if (dV.e.getId() === iV.r.CUSTOM && dV.e.getFromFolderName()) {
-             const VV = XV.NotificationProvider.showPromptPopup({
-               title: "settingsMenu:loseChangesTitle",
- ... (11 more removed lines; see GitHub link above)
+       try {
+         return globalThis.WebAssembly === zu
+       } catch {
+         return !1
```

#### 48. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1353-L1382` → after: `L391-L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L391-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L391-L407) · [Before (L1353-L1382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L1353-L1382)

```diff
-       let {
-         id: GV,
-         isSelected: FV,
-         setSelected: fV,
-         disabled: dV = !1
-       } = VV;
-       const [XV, MV] = (0, lV.useState)(!0), [LV, RV] = (0, lV.useState)(""), [eV, gV] = (0, lV.useState)(""), [YV, wV] = (0, lV.useState)(""), oV = (0, lV.useRef)({});
-       return (0, lV.useEffect)((() => {
-         (0, kV.j)(GV).then((VV => {
-           var GV;
-           VV && (oV.current = VV, MV(!1), RV(oV.current.metaData.name), gV(oV.current.metaData.author), wV(null !== (GV = oV.current.metaData.previewImage) && void 0 !== GV ? GV : ""))
-         })).catch((VV => {
-           console.warn(`Failed to fetch texture pack ${GV}`, VV)
-         }))
-       }), [GV]), (0, jV.jsxs)(yV.e, {
-         level: 3,
- ... (14 more removed lines; see GitHub link above)
+       try {
+         return function(ii) {
+           const {
+             holder: ui,
+             key: Ui,
+             onNamespace: ei,
+             inSecureContext: Ri
+           } = ii, Wi = ui(), mi = hu(Wi, Ui);
+           if (!mi) return !(Ri && !0 === globalThis.isSecureContext);
+           const li = iU(mi, ii);
+           if (!uU(li, ii)) return !1;
+           if (ei) {
+             const ui = globalThis.WebAssembly;
+             if (ui !== Wi && null !== ui && ("object" === typeof ui || "function" === typeof ui)) {
+               const ei = Zu(ui, Ui);
+               return ei === li || void 0 === ei || uU(ei, ii)
+ ... (1 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1384-L1410` → after: `L409-L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L409-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L409-L413) · [Before (L1384-L1410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L1384-L1410)

```diff
-         }), XV && (0, jV.jsx)("div", {
-           className: "TexturePackName",
-           children: (0, jV.jsx)(IV.c, {})
-         }), !XV && LV && (0, jV.jsx)("div", {
-           className: "TexturePackName",
-           children: LV
-         }), !XV && eV && (0, jV.jsx)("div", {
-           className: "TexturePackAuthor",
-           children: eV
-         })]
-       })
-     }
-   },
-   8115: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => KV,
- ... (11 more removed lines; see GitHub link above)
+           return !0
+         }(ii)
+       } catch {
+         return !1
+       }
```

#### 50. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1414` → after: `L417-L423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L417-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L417-L423) · [Before (L1414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L1414)

```diff
-       return null === VV.file ? null : VV.line > 0 ? `${VV.file}:${VV.line}` : VV.file
+       const ui = `wh:${ii.code}`;
+       if ("punished" === ii.tier) return ui;
+       try {
+         return `${ui}${uu(DU(ii))}`
+       } catch {
+         return `${ui}${uu(void 0)}`
+       }
```

#### 51. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1418-L1421` → after: `L427-L429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L427-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L427-L429) · [Before (L1418-L1421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L1418-L1421)

```diff
-       const GV = new Map(VV.map((VV => [yV(VV).join("."), VV])));
-       if (0 === GV.size) return [];
-       const FV = dV([...GV.values()]);
-       return 0 === FV[0].length ? [] : FV
+       const ui = hu(ii.holder(), ii.key),
+         Ui = void 0 === ui ? void 0 : iU(ui, ii);
+       return ii.onNamespace && !vU() && uU(Ui, ii) ? Zu(globalThis.WebAssembly, ii.key) : Ui
```

#### 52. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1425` → after: `L433-L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L433-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L433-L440) · [Before (L1425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L1425)

```diff
-       return iV.map((GV => GV(VV)))
+       if (Lu(ii)) return 5;
+       const ui = function(ii) {
+         const ui = Ei(Fi, Ci, [ii]);
+         return null === ui ? ii : ui[1]
+       }(ii);
+       return Bu(ui) ? 4 : pu(ii) ? 3 : au(ui) ? function(ii) {
+         return Ei(Su, cu, [ii])
+       }(ui) ? -1 : ui === Fu ? 0 : 1 : 2
```

#### 53. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1429-L1438` → after: `L443-L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L443-L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L443-L470) · [Before (L1429-L1438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L1429-L1438)

```diff
-     function dV(VV) {
-       const GV = iV.map((GV => new Set(VV.map(GV)))),
-         FV = GV.reduce(((VV, GV) => VV * GV.size), 1),
-         kV = GV.every(((VV, GV) => 1 === VV.size || VV.size === IV[GV]));
-       if (FV === VV.length && kV) return [iV.filter(((VV, FV) => 1 === GV[FV].size)).map((GV => GV(VV[0])))];
-       let lV = null;
-       for (let fV = 0; fV < iV.length; fV++) {
-         if (1 === GV[fV].size) continue;
-         const FV = XV(VV, iV[fV]).flatMap(dV);
-         (null === lV || FV.length < lV.length) && (lV = FV)
+     function XU() {
+       const ii = function() {
+         const ii = fi();
+         return Ti === Yi || Ti === di ? (Ei = Hi, Vi = ji) : Ei = mi, ii
+       }();
+       try {
+         if (null === eU || !Lu(eU)) {
+           const ii = function() {
+             if (void 0 === zu) return null;
+             let ii = vU() ? null : "wh:wa";
+             const ui = ui => {
+               null !== ui && (null === ii || ZU(ui) > ZU(ii)) && (ii = ui)
+             };
+             for (let Ui = 0; Ui < gu.length; Ui++) {
+               const ii = gu[Ui];
+               void 0 === ii || SU(ii) || ui(PU(ii))
+ ... (12 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1444-L2751` → after: `L475-L479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L475-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L475-L479) · [Before (L1444-L2751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L1444-L2751)

```diff
-       const FV = new Map;
-       for (const iV of VV) {
-         var kV;
-         const VV = GV(iV);
-         FV.set(VV, [...null !== (kV = FV.get(VV)) && void 0 !== kV ? kV : [], iV])
-       }
-       return [...FV.values()]
-     }
-   },
-   39138: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => yV
-     });
-     var kV = FV(5448),
-       iV = FV(1565),
-       lV = FV(5488),
- ... (1292 more removed lines; see GitHub link above)
+       if ("load" === ui) return void(RU ??= eu(ii, ui));
+       const Ui = eu(ii, ui);
+       for (let ei = 0; ei < mU; ei++)
+         if (WU[ei] === Ui) return;
+       mU < GU && (WU[mU++] = Ui)
```

#### 55. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L2755-L2761` → after: `L483-L490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L483-L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L483-L490) · [Before (L2755-L2761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L2755-L2761)

```diff
-       kV.e.set({
-         screenshotMode: !1
-       })
-     }
-     async function gV() {
-       const VV = performance.now(),
-         GV = await async function(VV, GV) {
+       let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       if (null !== RU) return RU;
+       if (ii && XU(), null !== eU) return eU;
+       if (void 0 === zu) return "wn:unsupported";
+       const ui = (0, ei.m)();
+       return null === ui ? function(ii) {
+         if (0 === mU) return null;
+         if (ii || null === lU) {
```

#### 56. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L2763-L3151` → after: `L492-L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L492-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L492-L495) · [Before (L2763-L3151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L2763-L3151)

```diff
-           for (; FV < LV;) {
-             let iV;
-             try {
-               iV = await VV()
-             } catch (kV) {
-               if (0 === FV) throw kV;
-               return {
-                 outcome: "failed",
-                 error: kV,
-                 blanks: FV
-               }
-             }
-             if (!await GV(iV)) return {
-               outcome: "saved",
-               blob: iV,
-               blanks: FV
- ... (373 more removed lines; see GitHub link above)
+           try {
+             ii = (Qu() / IU | 0) % mU
+           } catch {}
+           lU = WU[ii] ?? WU[0]
```

#### 57. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L3153-L3279` → after: `L497-L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L497-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L497-L498) · [Before (L3153-L3279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L3153-L3279)

```diff
-         return this.host
-       }
-       openMob(VV) {
-         return new KV(this.current().openMob(VV))
-       }
-       openPet(VV) {
-         return new KV(this.current().openPet(VV))
-       }
-       openMobLineup(VV) {
-         return new KV(this.current().openMobLineup(VV))
-       }
-       client() {
-         return this.current().client
-       }
-       openCharacter(VV, GV) {
-         return new yV(this.current().openCharacter(VV, GV))
- ... (111 more removed lines; see GitHub link above)
+         return lU
+       }(ii) : `wn:${ui}`
```

#### 58. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L3281-L3290` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L500) · [Before (L3281-L3290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/105.js#L3281-L3290)

```diff
-   },
-   39280: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => kV,
-       f: () => iV
-     });
-     const kV = "bedwarsQuickBuy",
-       iV = ["damage", "protection", "generator"]
-   },
-   39215: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/106.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/106.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e)

#### 1. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L2)

```diff
- export const ids = [106];
+ export const ids = [106, 283, 284];
```

#### 2. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L4-L28` → after: `L4-L2264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L4-L2264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L4-L2264) · [Before (L4-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L4-L28)

```diff
-   10544: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       AdinPlaySdkAdaptor: () => BV
-     });
-     var kV = FV(1835),
-       iV = FV(153),
-       lV = FV(1526),
-       fV = FV(950),
-       KV = FV(5778),
-       yV = FV(5786);
- 
-     function IV(VV) {
-       let GV = 0;
-       VV("addEventListener", 2, ((VV, FV) => {
-         if (!FV) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
-         !1 === VV.gdprApplies && (0, KV.noteNoGdprChoiceComing)();
- ... (9 more removed lines; see GitHub link above)
+   39294: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Gi,
+       g: () => mi,
+       j: () => li,
+       m: () => Wi
+     });
+     var ei = Ui(171),
+       Ri = Ui(39303);
+ 
+     function Wi(ii) {
+       return Object.entries(ii).sort(((ii, ui) => ui[1] - ii[1]))
+     }
+ 
+     function mi(ii, ui) {
+       var Ui, ei;
+ ... (2245 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L30-L31` → after: `L2266-L2970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR2266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L2266-L2970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L2266-L2970) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L30-L31)

```diff
-           iV === GV && (0, KV.updateAnalyticsConsent)(FV && !0 === (null === (kV = VV.nonIabVendorConsents) || void 0 === kV ? void 0 : kV[5]))
-         })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
+           Oi.current = ii, null === (ui = Si.current) || void 0 === ui || ui.querySelectorAll("[data-arm]").forEach((ui => {
+             Object.assign(ui.style, gi(function(ii) {
+               return {
+                 x: Number(ii.dataset.x),
+                 y: Number(ii.dataset.y),
+                 arm: ii.dataset.arm
+               }
+             }(ui), ii, Qi.current))
+           }))
+         }, () => {
+           vi.current = null
+         }
+       }), [vi]);
+       const qi = null !== Ii && void 0 !== Ii ? Ii : Oi.current;
+       return (0, Pi.jsx)("div", {
+         ref: Si,
+ ... (689 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L34-L36` → after: `L2973-L2992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR2973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L2973-L2992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L2973-L2992) · [Before (L34-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L34-L36)

```diff
-     var dV = FV(940),
-       XV = FV(6064),
-       MV = FV(2013);
+   },
+   39503: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => Gi,
+       f: () => li
+     });
+     var ei = Ui(80),
+       Ri = Ui(7877),
+       Wi = Ui(121),
+       mi = Ui(2659);
+ 
+     function li(ii, ui, Ui, mi) {
+       (0, ei.useEffect)((() => {
+         var ei;
+         const li = (0, Ri.b)();
+         if (!ui || null === li || (0, Wi.isMobileApp)()) return;
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L39-L42` → after: `L2995-L3145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR2995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L2995-L3145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L2995-L3145) · [Before (L39-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L39-L42)

```diff
-       const GV = Array.isArray(VV) ? VV.flat(2)[0] : void 0;
-       if ("string" !== typeof GV) return "";
-       const FV = GV.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
-       return dV.p.test(FV) ? FV : ""
+       const ui = (0, ei.useRef)(null);
+       return li(ui, ii, ".InvenBody", (0, mi.i)("inventory", (ii => null !== ii.chest)) ? "chest" : "inventory"), ui
+     }
+   },
+   13130: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Ri,
+       e: () => ei
+     });
+     const ei = "controllerOpenKeyboard",
+       Ri = "controllerKeyboardVisible"
+   },
+   13265: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => zi,
+       e: () => Oi,
+ ... (135 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L46` → after: `L3156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3156) · [Before (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L46)

```diff
-       return "number" === typeof VV && Number.isSafeInteger(VV) && VV >= 0 ? VV : 0
+       ei = ii
```

#### 7. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L50-L53` → after: `L3226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3226) · [Before (L50-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L50-L53)

```diff
-       var GV, FV, kV;
-       const iV = "string" === typeof VV ? VV : "",
-         lV = "" === iV ? null : null !== (GV = null === (FV = document.getElementById(iV)) || void 0 === FV ? void 0 : FV.closest(`[${XV.d}]`)) && void 0 !== GV ? GV : null,
-         fV = null !== (kV = null === lV || void 0 === lV ? void 0 : lV.getAttribute(XV.d)) && void 0 !== kV ? kV : "";
+       var ui;
```

#### 8. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L55-L56` → after: `L3228-L3229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3228-L3229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3228-L3229) · [Before (L55-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L55-L56)

```diff
-         placement: dV.s.test(fV) ? fV : "",
-         adUnit: ((null === lV || void 0 === lV ? void 0 : lV.id) || iV).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, dV.bb)
+         ...Ri.e.store,
+         yaw: Ri.e.store.yaw + (null !== (ui = ei.b[ii].previewYaw) && void 0 !== ui ? ui : 0)
```

#### 9. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L60-L61` → after: `L3239-L3242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3239-L3242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3239-L3242) · [Before (L60-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L60-L61)

```diff
-       constructor() {
-         this.counts = new Map
+       constructor(ii) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, mi(ii, (ii => {
+           this.closed ? ii.close() : (this.opened = ii, null !== this.size && ii.resize(this.size.width, this.size.height), null !== this.view && ii.show(this.view))
+         }))
```

#### 10. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L63-L69` → after: `L3244-L3246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3244-L3246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3244-L3246) · [Before (L63-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L63-L69)

```diff
-       add(VV) {
-         const GV = JSON.stringify(VV),
-           FV = this.counts.get(GV);
-         void 0 === FV ? (this.counts.set(GV, {
-           count: VV,
-           ads: 1
-         }), this.counts.size >= 20 && this.send()) : FV.ads = Math.min(FV.ads + 1, dV.ab)
+       show(ii) {
+         var ui;
+         this.view = ii, null === (ui = this.opened) || void 0 === ui || ui.show(ii)
```

#### 11. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L71-L81` → after: `L3248-L3257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3248-L3257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3248-L3257) · [Before (L71-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L71-L81)

```diff
-       send() {
-         for (const {
-             count: VV,
-             ads: GV
-           }
-           of this.counts.values())(0, MV.reportClientAnalyticsEvent)({
-           type: "adAdvertiser",
-           ...VV,
-           count: GV
-         });
-         this.counts.clear()
+       resize(ii, ui) {
+         var Ui;
+         this.size = {
+           width: ii,
+           height: ui
+         }, null === (Ui = this.opened) || void 0 === Ui || Ui.resize(ii, ui)
+       }
+       close() {
+         var ii;
+         this.closed = !0, null === (ii = this.opened) || void 0 === ii || ii.close(), this.opened = null
```

#### 12. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L85-L86` → after: `L3261-L3276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3261-L3276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3261-L3276) · [Before (L85-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L85-L86)

```diff
-       constructor() {
-         this.domains = new WeakMap
+       constructor(ii) {
+         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(ii).then((ii => ii.ready)), mi(ii, (ii => {
+           if (this.closed) ii.close();
+           else {
+             this.opened = ii, null !== this.size && ii.resize(...this.size);
+             for (const [ui, Ui] of this.cosmetics) ii.setCosmetic(ui, Ui);
+             null !== this.armour && ii.setArmour(this.armour), this.still && ii.setStill(!0), this.sceneShown && ii.showScene(!0), this.parked && ii.setParked(!0)
+           }
+         }))
+       }
+       get dev() {
+         return this.opened.dev
+       }
+       isReady() {
+         var ii, ui;
+         return null !== (ii = null === (ui = this.opened) || void 0 === ui ? void 0 : ui.isReady()) && void 0 !== ii && ii
```

#### 13. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L88-L89` → after: `L3278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3278) · [Before (L88-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L88-L89)

```diff
-       requested(VV) {
-         const GV = null === VV || void 0 === VV ? void 0 : VV.slot;
+       setCosmetic(ii, ui) {
```

#### 14. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L91` → after: `L3280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3280) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L91)

```diff
-         "object" === typeof GV && null !== GV && this.domains.set(GV, LV(null === (FV = GV.getTargeting) || void 0 === FV ? void 0 : FV.call(GV, "hb_adomain")))
+         this.cosmetics.set(ii, ui), null === (Ui = this.opened) || void 0 === Ui || Ui.setCosmetic(ii, ui)
```

#### 15. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L93` → after: `L3282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3282) · [Before (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L93)

```diff
-       rendered(VV) {
+       setNametag(ii) {
```

#### 16. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L95-L97` → after: `L3284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3284) · [Before (L95-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L95-L97)

```diff
-         if ("object" !== typeof VV || null === VV) return "";
-         const FV = this.domains.get(VV);
-         return this.domains.delete(VV), null !== FV && void 0 !== FV ? FV : LV(null === (GV = VV.getTargeting) || void 0 === GV ? void 0 : GV.call(VV, "hb_adomain"))
+         null === (ui = this.opened) || void 0 === ui || ui.setNametag(ii)
```

#### 17. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L99-L107` → after: `L3286-L3342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3286-L3342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3286-L3342) · [Before (L99-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L99-L107)

```diff
-     }
- 
-     function YV(VV, GV) {
-       return FV => {
-         try {
-           GV(FV)
-         } catch (kV) {
-           console.error(`AD: couldn't count ${VV}`, kV)
-         }
+       playEmote(ii) {
+         var ui;
+         null === (ui = this.opened) || void 0 === ui || ui.playEmote(ii)
+       }
+       setArmour(ii) {
+         var ui;
+         this.armour = ii, null === (ui = this.opened) || void 0 === ui || ui.setArmour(ii)
+       }
+       showScene(ii) {
+         var ui;
+         this.sceneShown = ii, null === (ui = this.opened) || void 0 === ui || ui.showScene(ii)
+       }
+       setParked(ii) {
+         var ui;
+         this.parked = ii, null === (ui = this.opened) || void 0 === ui || ui.setParked(ii)
+       }
+ ... (41 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L110-L203` → after: `L3345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3345) · [Before (L110-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L110-L203)

```diff
- 
-     function wV() {
-       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
-       const GV = new eV,
-         FV = new gV;
-       let kV = !1;
-       const iV = YV("a GPT request", (VV => {
-           FV.requested(VV)
-         })),
-         lV = YV("a GPT render", (VV => {
-           kV || function(VV, GV, FV) {
-             var kV, iV;
-             !1 === (null === FV || void 0 === FV ? void 0 : FV.isEmpty) && VV.add({
-               ...RV(null === (kV = FV.slot) || void 0 === kV || null === (iV = kV.getSlotElementId) || void 0 === iV ? void 0 : iV.call(kV)),
-               source: "gpt",
-               advertiserDomain: GV.rendered(FV.slot),
- ... (78 more removed lines; see GitHub link above)
+     const Ii = new class {
```

#### 19. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L205-L239` → after: `L3347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3347) · [Before (L205-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L205-L239)

```diff
-         super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = pV, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
-       }
-       static async setup() {
-         return (0, fV.canonicaliseZonesWhenIdle)(pV), (0, KV.setUpGtag)({
-             tcfCmp: !0
-           }), AV(), await (0, lV.e)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
-           function() {
-             if (window.__tcfapi) return void IV(window.__tcfapi);
-             let VV = 0;
-             const GV = window.setInterval((() => {
-               VV++;
-               const FV = window.__tcfapi;
-               FV ? (window.clearInterval(GV), IV(FV)) : VV >= 150 && window.clearInterval(GV)
-             }), 200)
-           }(), wV(), "bloxd" === TV.siteUsed && (0, iV.i)() && "1" === cV.currentUrl.getSearchParam("hash") && FV.e(341).then((() => FV(43932))).then((VV => {
-             let {
- ... (19 more removed lines; see GitHub link above)
+         this.host = null, this.makeDefault = null
```

#### 20. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L241-L246` → after: `L3349-L3350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3349-L3350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3349-L3350) · [Before (L241-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L241-L246)

```diff
-       playVideoAd(VV, GV) {
-         this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (GV ? ` (alias: ${GV})` : "")), window.aiptag.cmd.player.push((function() {
-           window.aiptag.adplayer.startPreRoll({
-             alias: GV
-           })
-         })), window.adStartSoPause(VV)) : (VV(), console.error("AIP ad lib not loaded, no ad playing"))
+       setHost(ii) {
+         this.host = ii
```

#### 21. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L248-L249` → after: `L3352-L3353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3352-L3353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3352-L3353) · [Before (L248-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L248-L249)

```diff
-       whenVideoAdShows(VV) {
-         return (0, oV.c)(VV)
+       setDefaultHost(ii) {
+         this.makeDefault = ii
```

#### 22. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L251-L253` → after: `L3355-L3356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3355-L3356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3355-L3356) · [Before (L251-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L251-L253)

```diff
-       isVideoAdLayerShowing() {
-         const VV = document.getElementById(oV.j);
-         return null !== VV && VV.childElementCount > 0 && "none" !== getComputedStyle(VV).display
+       hostNow() {
+         return this.current()
```

#### 23. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L255-L271` → after: `L3358-L3361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3358-L3361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3358-L3361) · [Before (L255-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L255-L271)

```diff
-       clearUnseenVideoAd() {
-         const VV = document.getElementById(oV.j);
-         if (null === VV) return;
-         const GV = () => {
-           null !== VV.firstChild && VV.replaceChildren(), "none" !== VV.style.display && (VV.style.display = "none")
-         };
-         GV(), this.stopKeepingCleared();
-         const FV = new MutationObserver(GV);
-         FV.observe(VV, {
-           childList: !0,
-           attributeFilter: ["style"]
-         });
-         const kV = setTimeout((() => {
-           this.stopKeepingCleared()
-         }), aV);
-         this.stopKeepingCleared = () => {
- ... (1 more removed lines; see GitHub link above)
+       current() {
+         if (null === this.host) {
+           if (null === this.makeDefault) throw new Error("no preview host");
+           this.host = this.makeDefault()
```

#### 24. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L274-L275` → after: `L3365-L3366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3365-L3366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3365-L3366) · [Before (L274-L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L274-L275)

```diff
-       willRequestBanner() {
-         return "undefined" !== typeof window.aiptag.adplayer
+       openMob(ii) {
+         return new li(this.current().openMob(ii))
```

#### 25. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L277-L288` → after: `L3368-L3369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3368-L3369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3368-L3369) · [Before (L277-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L277-L288)

```diff
-       renderBanner(VV) {
-         if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
-         const {
-           divId: GV,
-           alias: FV
-         } = VV;
-         window.aiptag.cmd.display.push((function() {
-           window.aipDisplayTag.display({
-             adUnitName: GV,
-             alias: FV
-           })
-         })), console.log("AD: Requested aip banner", document.getElementById(VV.divId), FV ? `(alias: ${FV})` : "")
+       openPet(ii) {
+         return new li(this.current().openPet(ii))
```

#### 26. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L290-L293` → after: `L3371-L3372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3371-L3372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3371-L3372) · [Before (L290-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L290-L293)

```diff
-       clearBanner(VV) {
-         "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
-           window.aipDisplayTag.destroy(VV.divId)
-         })), console.log(`AD: Clearing aip banner ad ${VV.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
+       openMobLineup(ii) {
+         return new li(this.current().openMobLineup(ii))
```

#### 27. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L295-L298` → after: `L3374-L3375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3374-L3375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3374-L3375) · [Before (L295-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L295-L298)

```diff
-       setBannerAutoRefreshEnabled(VV, GV) {
-         window.aiptag.cmd.display.push((function() {
-           window.aipDisplayTag.setAutoRefresh(VV.divId, GV)
-         }))
+       client() {
+         return this.current().client
```

#### 28. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L300-L304` → after: `L3377-L3397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3377-L3397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3377-L3397) · [Before (L300-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L300-L304)

```diff
-       newPageSession() {
-         console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
-           window.__VM.push((function(VV, GV) {
-             GV.Instances.pageManager.newPageSession(!1)
-           }))
+       openCharacter(ii, ui) {
+         return new Gi(this.current().openCharacter(ii, ui))
+       }
+     }
+   },
+   39387: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => ei.c,
+       e: () => Wi,
+       i: () => ei.e
+     });
+     var ei = Ui(39391);
+     class Ri {
+       constructor() {
+         this.client = "wasm"
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L309` → after: `L3419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3419) · [Before (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L309)

```diff
-   7694: (VV, GV, FV) => {
+   39313: (ii, ui, Ui) => {
```

#### 30. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L311-L316` → after: `L3421-L3422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3421-L3422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3421-L3422) · [Before (L311-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L311-L316)

```diff
-       c: () => wV,
-       g: () => XV,
-       j: () => iV,
-       m: () => MV,
-       n: () => lV,
-       q: () => eV
+       e: () => Ri,
+       f: () => Wi
```

#### 31. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L318-L325` → after: `L3424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3424) · [Before (L318-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L318-L325)

```diff
-     var kV = FV(7699);
-     const iV = "preroll",
-       lV = "data-preroll-waiting",
-       fV = 1e4,
-       KV = /click the play icon/i,
-       yV = 200;
-     let IV = 0,
-       dV = null;
+     const ei = new Map;
```

#### 32. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L327-L330` → after: `L3426-L3433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3426-L3433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3426-L3433) · [Before (L327-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L327-L330)

```diff
-     function XV() {
-       return {
-         waiting: IV > 0,
-         newest: dV
+     function Ri(ii) {
+       var ui;
+       return null === ii ? null : null !== (ui = ei.get(ii)) && void 0 !== ui ? ui : null
+     }
+ 
+     function Wi(ii, ui) {
+       return ei.set(ii, ui), () => {
+         ei.get(ii) === ui && ei.delete(ii)
```

#### 33. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L335-L341` → after: `L3494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3494) · [Before (L335-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L335-L341)

```diff
-       const VV = document.getElementById(iV);
-       return null === VV ? null : LV(VV).filter(jV).map((VV => ({
-         width: VV.clientWidth,
-         height: VV.clientHeight,
-         state: VV.ended ? "ended" : RV(VV) ? "playing" : "paused",
-         playedS: VV.currentTime
-       })))
+       return (0, Wi.isMobile)() && "function" === typeof navigator.vibrate
```

#### 34. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L343-L351` → after: `L3496-L3498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3496-L3498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3496-L3498) · [Before (L343-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L343-L351)

```diff
- 
-     function LV(VV) {
-       const GV = [...VV.querySelectorAll("video")];
-       for (const FV of VV.querySelectorAll("iframe")) {
-         let VV = null;
-         try {
-           VV = FV.contentDocument
-         } catch {}
-         null !== VV && GV.push(...LV(VV))
+     const Gi = new class {
+       constructor(ii) {
+         this.deps = ii, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
```

#### 35. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L353` → after: `L3500-L3525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3500-L3525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3500-L3525) · [Before (L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L353)

```diff
-       return GV
+       play(ii, ui) {
+         var Ui;
+         if (!this.deps.enabled()) return;
+         const ei = mi[ii],
+           Ri = null !== ui && void 0 !== ui ? ui : ei.pattern;
+         if (null === Ri) return void console.warn("No vibration pattern for", ii);
+         const Wi = this.deps.now();
+         Wi - this.lastAnyAt < 40 && ei.priority < this.playingPriority || Wi - (null !== (Ui = this.lastAt.get(ii)) && void 0 !== Ui ? Ui : -1 / 0) < ei.minGapMs || Wi < this.playingUntil && ei.priority < this.playingPriority || (this.lastAt.set(ii, Wi), this.lastAnyAt = Wi, this … [truncated]
+       }
+     }({
+       vibrate: ii => {
+         navigator.vibrate([...ii])
+       },
+       now: () => performance.now(),
+       enabled: () => li() && ei.c.get("isTouchScreen") && ei.c.get("clientEscMenuOptions").vibration && !(0, Ri.d)()
+     })
+ ... (10 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L356-L357` → after: `L3528-L3534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3528-L3534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3528-L3534) · [Before (L356-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L356-L357)

```diff
-     function jV(VV) {
-       return VV.clientWidth > 1 && VV.clientHeight > 1
+     function Wi() {
+       return ei
+     }
+   },
+   8393: (ii, ui, Ui) => {
+     function ei(ii, ui) {
+       return mi(ii, ui)
```

#### 37. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L360-L361` → after: `L3537-L3538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3537-L3538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3537-L3538) · [Before (L360-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L360-L361)

```diff
-     function RV(VV) {
-       return !VV.paused && VV.currentTime > 0
+     function Ri(ii, ui) {
+       return mi(Wi(ii), Wi(ui))
```

#### 38. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L368-L455` → after: `L3542-L3549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3542-L3549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3542-L3549) · [Before (L368-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L368-L455)

```diff
-       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fV,
-         FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eV;
-       const XV = document.getElementById(iV);
-       if (null === XV) return VV(!0), () => {};
-       const MV = {
-         opened: null,
-         shown: null
-       };
-       dV = MV;
-       let wV = !1;
-       const oV = VV => {
-         wV || (wV = !0, MV.opened = {
-           why: VV,
-           at: performance.now()
-         }, clearTimeout(WV), IV--, 0 === IV && XV.removeAttribute(lV))
-       };
- ... (72 more removed lines; see GitHub link above)
+       var ui, Ui, ei, Ri, Wi;
+       return {
+         textureOverrides: null !== (ui = ii.textureOverrides) && void 0 !== ui ? ui : {},
+         modelOverrides: null !== (Ui = ii.modelOverrides) && void 0 !== Ui ? Ui : {},
+         skyBoxes: null !== (ei = ii.skyBoxes) && void 0 !== ei ? ei : {},
+         customCss: null !== (Ri = ii.customCss) && void 0 !== Ri ? Ri : {
+           fontFaces: [],
+           classStyles: {}
```

#### 39. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L457-L471` → after: `L3551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3551) · [Before (L457-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L457-L471)

```diff
-         EV = [window, ...window.visualViewport ? [window.visualViewport] : []];
-       for (const kV of EV) kV.addEventListener("resize", JV);
-       window.addEventListener("orientationchange", JV);
-       const uV = Date.now(),
-         rV = uV + GV + YV,
-         ZV = () => {
-           const GV = UV + gV - Date.now();
-           GV > 0 && Date.now() < rV ? WV = setTimeout(ZV, Math.min(GV, rV - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-uV)/1e3}s, letting it take clicks`), oV("bound"), VV(!1))
-         };
-       let WV = setTimeout(ZV, GV);
-       const vV = setTimeout((() => {
-         tV("ended")
-       }), Math.max(GV, FV));
-       return () => {
-         tV("ended")
+         animations: null !== (Wi = ii.animations) && void 0 !== Wi ? Wi : {}
```

#### 40. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L475` → after: `L3568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3568) · [Before (L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L475)

```diff
-   7699: (VV, GV, FV) => {
+   8391: (ii, ui, Ui) => {
```

#### 41. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L477-L479` → after: `L3570-L3571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3570-L3571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3570-L3571) · [Before (L477-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L477-L479)

```diff
-       e: () => KV,
-       i: () => lV,
-       l: () => kV
+       b: () => mi,
+       e: () => li
```

#### 42. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L481-L482` → after: `L3573-L3575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3573-L3575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3573-L3575) · [Before (L481-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L481-L482)

```diff
-     const kV = .05,
-       iV = .25;
+     var ei = Ui(3057),
+       Ri = Ui(8393);
+     let Wi = null;
```

#### 43. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L484-L486` → after: `L3577-L3580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3577-L3580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3577-L3580) · [Before (L484-L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L484-L486)

```diff
-     function lV(VV, GV) {
-       const FV = Number.parseFloat(GV.getComputedStyle(VV).opacity);
-       return Number.isNaN(FV) ? 1 : FV
+     function mi(ii) {
+       Wi = {
+         pack: ii.metaData.id === ei.c ? null : ii
+       }
```

#### 44. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L489-L493` → after: `L3583-L3589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3583-L3589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3583-L3589) · [Before (L489-L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L489-L493)

```diff
-     function fV(VV, GV, FV) {
-       let kV = 1,
-         iV = VV;
-       for (; null !== iV;) kV *= lV(iV, FV), iV = iV === GV ? null : iV.parentElement;
-       return kV
+     function li(ii) {
+       return !(null === Wi || !(0, Ri.g)(Wi.pack, ii)) && (Wi = null, !0)
+     }
+   },
+   13250: (ii, ui, Ui) => {
+     function ei(ii, ui) {
+       return !ii.hidden && (ui || !ii.isRewardedAd)
```

#### 45. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L497-L504` → after: `L3593-L3601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3593-L3601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3593-L3601) · [Before (L497-L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L497-L504)

```diff
-       const GV = VV.ownerDocument.defaultView;
-       if (null === GV) return !1;
-       const FV = GV.innerWidth * GV.innerHeight * iV;
-       for (const iV of VV.querySelectorAll("iframe")) {
-         var lV;
-         if (!(iV.clientWidth * iV.clientHeight < FV || !1 === (null === (lV = iV.checkVisibility) || void 0 === lV ? void 0 : lV.call(iV, {
-             visibilityProperty: !0
-           }))) && fV(iV, VV, GV) >= kV) return !0
+       return "object" === typeof ii ? ii.option : ii
+     }
+ 
+     function Wi(ii, ui) {
+       var Ui;
+       if ("dropdown" === (null === (Ui = ii.userInput) || void 0 === Ui ? void 0 : Ui.type) && "object" === typeof ii.userInput.dropdownOptions[0]) {
+         for (const Ui of ii.userInput.dropdownOptions)
+           if (Ri(Ui) === ui) return "object" === typeof Ui ? Ui.cost : ii.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", ii, "input:", ui)
```

#### 46. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L506` → after: `L3603-L3609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3603-L3609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3603-L3609) · [Before (L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L506)

```diff
-       return !1
+       return ii.cost
+     }
+ 
+     function mi(ii, ui, Ui) {
+       var ei;
+       const Ri = null !== (ei = Ui.excludedPlayers) && void 0 !== ei ? ei : [ui];
+       return ii.filter((ii => !Ri.includes(ii)))
```

#### 47. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L508` → after: `L3611-L3626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR3611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L3611-L3626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/106.js#L3611-L3626) · [Before (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/106.js#L508)

```diff
-   }
+     Ui.d(ui, {
+       c: () => Wi,
+       e: () => Ri,
+       h: () => mi,
+       i: () => ei
+     })
+   },
+   39341: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => ei,
+       g: () => Ri
+     });
+     const ei = "bedwarsQuickBuy",
+       Ri = ["damage", "protection", "generator"]
+   },
+   39252: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/107.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/107.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa)

#### 1. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L4-L6) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L4-L9)

```diff
-   13087: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => dV,
-       g: () => IV,
-       j: () => jV,
-       l: () => XV
+   10810: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       AdinPlaySdkAdaptor: () => ni
```

#### 2. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L11-L36` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L8-L13) · [Before (L11-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L11-L36)

```diff
-     var kV = FV(6933),
-       iV = FV(13043),
-       lV = FV(4455);
-     const fV = [{
-         id: "shop",
-         key: ".TouchInventoryKey.ShopKey",
-         x: "--touch-shop-onscreen-x",
-         y: "--touch-shop-onscreen-y",
-         on: "--touch-shop-onscreen-on"
-       }, {
-         id: "bag",
-         key: ".TouchInventoryKey.BagKey",
-         x: "--touch-bag-onscreen-x",
-         y: "--touch-bag-onscreen-y",
-         on: null
-       }],
- ... (10 more removed lines; see GitHub link above)
+     var ei = Ui(1764),
+       Ri = Ui(147),
+       Wi = Ui(1442),
+       mi = Ui(921),
+       li = Ui(6083),
+       Gi = Ui(6090);
```

#### 3. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L39-L50` → after: `L16-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L16-L22) · [Before (L39-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L39-L50)

```diff
-       const GV = VV.getBoundingClientRect(),
-         FV = function(VV) {
-           var GV;
-           const FV = yV(VV),
-             kV = null === (GV = VV.parentElement) || void 0 === GV ? void 0 : GV.style;
-           return FV && kV ? {
-             x: parseFloat(kV.getPropertyValue(FV.x)) || 0,
-             y: parseFloat(kV.getPropertyValue(FV.y)) || 0
-           } : {
-             x: 0,
-             y: 0
-           }
+       let ui = 0;
+       ii("addEventListener", 2, ((ii, Ui) => {
+         if (!Ui) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
+         !1 === ii.gdprApplies && (0, li.noteNoGdprChoiceComing)();
+         const ei = function(ii) {
+           const ui = "useractioncomplete" === ii.eventStatus || "tcloaded" === ii.eventStatus && !!ii.tcString;
+           return ii.gdprApplies && ui ? Gi.b.every((ui => !0 === ii.purpose.consents[ui])) : null
```

#### 4. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L52-L97` → after: `L24-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L24-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L24-L28) · [Before (L52-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L52-L97)

```diff
-       return {
-         left: GV.left - FV.x,
-         top: GV.top - FV.y,
-         right: GV.right - FV.x,
-         bottom: GV.bottom - FV.y,
-         width: GV.width,
-         height: GV.height,
-         move: FV
-       }
-     }
- 
-     function XV(VV, GV) {
-       return VV.classList.contains((0, lV.L)(GV))
-     }
- 
-     function MV(VV, GV) {
- ... (30 more removed lines; see GitHub link above)
+         if (null === ei) return;
+         const Ri = ++ui;
+         if (!ei) return void(0, li.updateAnalyticsConsent)(!1);
+         const Wi = window.__tcfapi;
+         Wi ? Wi("getNonIABVendorConsents", 2, ((ii, Ui) => {
```

#### 5. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L99-L185` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L30-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L30-L32) · [Before (L99-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L99-L185)

```diff
-           const kV = yV.querySelector(GV.key),
-             iV = kV ? dV(kV) : null;
-           return {
-             vars: GV,
-             was: null !== (FV = null === iV || void 0 === iV ? void 0 : iV.move) && void 0 !== FV ? FV : {
-               x: 0,
-               y: 0
-             },
-             box: iV && iV.width > 0 && iV.height > 0 ? iV : null,
-             placed: MV(VV.documentElement, GV.id),
-             ownMove: XV(VV.documentElement, GV.id)
-           }
-         })),
-         [YV, wV] = gV,
-         oV = YV.box && wV.box && !YV.ownMove && !wV.ownMove && (YV.placed || wV.placed) && YV.box.left < wV.box.right && wV.box.left < YV.box.right ? (0, iV.N)([YV.box, wV.box]) : null;
-       for (const {
- ... (71 more removed lines; see GitHub link above)
+           Ri === ui && (0, li.updateAnalyticsConsent)(Ui && !0 === (null === (ei = ii.nonIabVendorConsents) || void 0 === ei ? void 0 : ei[5]))
+         })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
+       }))
```

#### 6. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L189-L196` → after: `L39-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L39-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L39-L42) · [Before (L189-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L189-L196)

```diff
-       let {
-         start: GV,
-         end: FV,
-         width: kV,
-         zoneRight: lV
-       } = VV;
-       const fV = Math.max(0, Math.floor(FV - GV - kV));
-       return null === lV ? 0 : Math.min(fV, Math.max(0, Math.ceil(lV + iV - GV)))
+       const ui = Array.isArray(ii) ? ii.flat(2)[0] : void 0;
+       if ("string" !== typeof ui) return "";
+       const Ui = ui.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
+       return vi.r.test(Ui) ? Ui : ""
```

#### 7. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L200-L205` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L46) · [Before (L200-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L200-L205)

```diff
-       var GV;
-       const FV = VV.querySelector(".JoystickZone"),
-         kV = null === FV || void 0 === FV ? void 0 : FV.getBoundingClientRect();
-       if (!FV || !kV || 0 === kV.width) return null;
-       const iV = null === (GV = FV.parentElement) || void 0 === GV ? void 0 : GV.getBoundingClientRect();
-       return iV && iV.width > 0 ? Math.min(kV.right, iV.left + iV.width * MV) : kV.right
+       return "number" === typeof ii && Number.isSafeInteger(ii) && ii >= 0 ? ii : 0
```

#### 8. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L210-L219` → after: `L50-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L50-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L50-L56) · [Before (L210-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L210-L219)

```diff
-       return Array.from(VV.children).filter((VV => !VV.classList.contains("HotBarRow")))
-     }
- 
-     function jV(VV, GV, FV, kV) {
-       let iV = VV;
-       for (let lV = 0; lV < GV.length; lV++) {
-         const VV = FV(iV),
-           lV = GV.filter((GV => GV.left < VV.right && GV.right > VV.left && GV.top < VV.bottom && GV.bottom > VV.top));
-         if (0 === lV.length) break;
-         iV = kV(Math.min(...lV.map((VV => VV.top))))
+       var ui, Ui, ei;
+       const Ri = "string" === typeof ii ? ii : "",
+         Wi = "" === Ri ? null : null !== (ui = null === (Ui = document.getElementById(Ri)) || void 0 === Ui ? void 0 : Ui.closest(`[${Si.g}]`)) && void 0 !== ui ? ui : null,
+         mi = null !== (ei = null === Wi || void 0 === Wi ? void 0 : Wi.getAttribute(Si.g)) && void 0 !== ei ? ei : "";
+       return {
+         placement: vi.v.test(mi) ? mi : "",
+         adUnit: ((null === Wi || void 0 === Wi ? void 0 : Wi.id) || Ri).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, vi.kb)
```

#### 9. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L237-L249` → after: `L59-L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L59-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L59-L61) · [Before (L237-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L237-L249)

```diff
-     const eV = "[data-over-keys]",
-       gV = 8;
- 
-     function YV(VV, GV, FV) {
-       const kV = (VV.top + VV.bottom) / 2;
-       let iV = VV.bottom;
-       for (let fV = 0; fV <= GV.length; fV++) {
-         const FV = iV - (VV.bottom - VV.top),
-           lV = GV.filter((GV => GV.left < VV.right && GV.right > VV.left && GV.top < iV + gV && GV.bottom > FV));
-         if (0 === lV.length) break;
-         const fV = lV.reduce(((VV, GV) => GV.top < VV.top ? GV : VV));
-         if (fV.top < kV && fV.bottom < VV.bottom) return 0;
-         iV = fV.top - gV
+     class Qi {
+       constructor() {
+         this.counts = new Map
```

#### 10. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L251-L269` → after: `L63-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L63-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L63-L69) · [Before (L251-L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L251-L269)

```diff
-       const lV = Math.ceil(VV.bottom - iV);
-       return VV.top - lV < FV ? 0 : lV
-     }
- 
-     function wV(VV) {
-       const GV = VV.querySelector(".BottomMiddleElements"),
-         FV = GV ? Array.from(GV.querySelectorAll(eV)) : [];
-       if (0 === FV.length || VV.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
-       const iV = Array.from(VV.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(kV.f).filter((VV => null !== VV));
-       for (const kV of FV) {
-         const VV = kV.getBoundingClientRect(),
-           GV = parseFloat(kV.style.getPropertyValue("--over-keys-lift")) || 0,
-           FV = VV.width > 0 ? YV({
-             left: VV.left,
-             top: VV.top + GV,
-             right: VV.right,
- ... (3 more removed lines; see GitHub link above)
+       add(ii) {
+         const ui = JSON.stringify(ii),
+           Ui = this.counts.get(ui);
+         void 0 === Ui ? (this.counts.set(ui, {
+           count: ii,
+           ads: 1
+         }), this.counts.size >= 20 && this.send()) : Ui.ads = Math.min(Ui.ads + 1, vi.hb)
```

#### 11. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L271-L349` → after: `L71-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L71-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L71-L74) · [Before (L271-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L271-L349)

```diff
-     }
- 
-     function oV(VV, GV) {
-       var FV;
-       const kV = null === (FV = VV.querySelector(":scope > .AuraBarWrapper")) || void 0 === FV ? void 0 : FV.getBoundingClientRect();
-       return (kV && kV.height > 0 ? kV.top : GV) - lV
-     }
-     const OV = ".BottomScreenMessage, [data-passing-over-row]";
- 
-     function tV(VV, GV, FV, kV, iV) {
-       const lV = VV => VV.map((VV => VV.getBoundingClientRect())),
-         fV = IV({
-           ...FV,
-           obstacles: lV(FV.obstacles.filter((VV => !VV.matches(OV))))
-         }),
-         KV = GV.ownerDocument.defaultView,
- ... (63 more removed lines; see GitHub link above)
+       send() {
+         for (const {
+             count: ii,
+             ads: ui
```

#### 12. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L351-L367` → after: `L76-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L76-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L76-L79) · [Before (L351-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L351-L367)

```diff
-         }(jV, MV),
-         wV = yV.get(RV),
-         oV = {
-           shift: 0,
-           rise: null
-         };
-       let OV = 0;
-       if (YV) {
-         var tV;
-         const GV = gV.getBoundingClientRect(),
-           FV = YV.right - YV.left,
-           lV = YV.bottom - YV.top;
-         oV.shift = (0, kV.L)({
-           start: GV.left,
-           end: GV.right,
-           width: FV,
- ... (1 more removed lines; see GitHub link above)
+           of this.counts.values())(0, Pi.reportClientAnalyticsEvent)({
+           type: "adAdvertiser",
+           ...ii,
+           count: ui
```

#### 13. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L369-L384` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L81) · [Before (L369-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L369-L384)

```diff
-         const yV = eV.getBoundingClientRect().top,
-           IV = (0, kV.n)(RV, yV),
-           XV = (0, kV.v)(RV).filter((VV => !VV.classList.contains("BottomScreenMessage"))),
-           LV = GV.left + oV.shift;
-         if (oV.rise = (0, kV.q)(KV, RV, {
-             left: LV,
-             right: LV + FV,
-             height: lV,
-             rowTop: yV,
-             besideBottom: IV,
-             obstacles: XV
-           }, `${Math.round(GV.left)}+${oV.shift}:${Math.round(FV)}x${Math.round(lV)}`, (null !== (tV = null === wV || void 0 === wV ? void 0 : wV.shift) && void 0 !== tV ? tV : 0) === oV.shift), (0, fV.l)(MV, "shop") || (0, fV.l)(MV, "bag")) {
-           const GV = dV * (0, iV.R)(VV),
-             FV = null !== oV.rise ? yV - oV.rise : yV - kV.d - (jV.classList.contains("NoAuraBar") ? 0 : GV);
-           OV = Math.round(yV - kV.d - GV - FV)
-         }
+         this.counts.clear()
```

#### 14. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L392-L494` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L84-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L84-L86) · [Before (L392-L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L392-L494)

```diff
-   },
-   13092: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => tV
-     });
-     var kV = FV(13043),
-       iV = FV(13078),
-       lV = FV(1463),
-       fV = FV(13071),
-       KV = FV(13087);
-     const yV = 6;
-     var IV = FV(13062);
-     const dV = 8,
-       XV = 10,
-       MV = 6.5;
- 
- ... (87 more removed lines; see GitHub link above)
+     class zi {
+       constructor() {
+         this.domains = new WeakMap
```

#### 15. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L496-L514` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L88-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L88-L89) · [Before (L496-L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L496-L514)

```diff
-     }
- 
-     function eV(VV, GV) {
-       return null === GV ? null : Math.min(GV, Math.max(0, Math.floor(VV.rowTop - VV.height)))
-     }
- 
-     function gV(VV, GV, FV, kV) {
-       var iV;
-       const lV = GV.right - Math.max(VV.width, wV);
-       return YV(VV, GV, FV, kV, null !== (iV = VV.keyFaces) && void 0 !== iV ? iV : [], fV.d, (FV => ({
-         left: lV,
-         top: FV - Math.max(VV.height, wV),
-         right: GV.right,
-         bottom: FV
-       })))
-     }
- ... (3 more removed lines; see GitHub link above)
+       requested(ii) {
+         const ui = null === ii || void 0 === ii ? void 0 : ii.slot;
```

#### 16. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L516-L636` → after: `L91-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L91-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L91-L97) · [Before (L516-L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L516-L636)

```diff
-         const fV = FV - lV;
-         return null !== (iV = kV({
-           ...GV,
-           besideBottom: fV,
-           judge: !0
-         })) && void 0 !== iV ? iV : Math.ceil(VV.rowTop - fV)
-       }))
-     }
-     const wV = 36,
-       oV = new WeakMap,
-       OV = new WeakMap;
- 
-     function tV(VV) {
-       let {
-         inGame: GV = !0
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
- ... (105 more removed lines; see GitHub link above)
+         "object" === typeof ui && null !== ui && this.domains.set(ui, Di(null === (Ui = ui.getTargeting) || void 0 === Ui ? void 0 : Ui.call(ui, "hb_adomain")))
+       }
+       rendered(ii) {
+         var ui;
+         if ("object" !== typeof ii || null === ii) return "";
+         const Ui = this.domains.get(ii);
+         return this.domains.delete(ii), null !== Ui && void 0 !== Ui ? Ui : Di(null === (ui = ii.getTargeting) || void 0 === ui ? void 0 : ui.call(ii, "hb_adomain"))
```

#### 17. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L643-L651` → after: `L102-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L102-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L102-L107) · [Before (L643-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L643-L651)

```diff
-       var FV;
-       const kV = `${GV.x},${GV.y}`;
-       if ((null !== (FV = XV.get(VV)) && void 0 !== FV ? FV : "0,0") !== kV) {
-         XV.set(VV, kV);
-         for (const [FV, iV] of [
-             [MV[0], 0 === GV.x ? "" : `${GV.x}px`],
-             [MV[1], 0 === GV.y ? "" : `${GV.y}px`],
-             [MV[2], "0,0" === kV ? "" : "1"]
-           ]) "" === iV ? VV.style.removeProperty(FV) : VV.style.setProperty(FV, iV)
+       return Ui => {
+         try {
+           ui(Ui)
+         } catch (ei) {
+           console.error(`AD: couldn't count ${ii}`, ei)
+         }
```

#### 18. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L669-L714` → after: `L111-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L111-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L111-L140) · [Before (L669-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L669-L714)

```diff
-     function OV(VV) {
-       var GV;
-       const FV = VV.documentElement.classList,
-         yV = VV.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
-         XV = null === yV || void 0 === yV ? void 0 : yV.closest(".BottomMiddleElements"),
-         MV = null !== XV && void 0 !== XV ? XV : VV.querySelector(".BottomMiddleElements"),
-         RV = VV.defaultView,
-         YV = (0, lV.l)(VV.documentElement, "shop"),
-         wV = (0, iV.t)(FV) && !YV;
-       if (!yV || !XV || !RV || !FV.contains("TouchHotbar") || YV || !wV && (!FV.contains("TouchHotbarKeysAbove") || !0 !== (null === (GV = RV.matchMedia) || void 0 === GV ? void 0 : GV.call(RV, fV.g).matches)) || "hidden" === getComputedStyle(yV).visibility) return void(MV && LV( … [truncated]
-         x: 0,
-         y: 0
-       }));
-       if (yV.closest(".InventoryOpen") || VV.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
-       const oV = function(VV, GV) {
-         const FV = VV.querySelector(".JoystickZone .Joystick"),
- ... (30 more removed lines; see GitHub link above)
+     function di() {
+       let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
+       const ui = new Qi,
+         Ui = new zi;
+       let ei = !1;
+       const Ri = Yi("a GPT request", (ii => {
+           Ui.requested(ii)
+         })),
+         Wi = Yi("a GPT render", (ii => {
+           ei || function(ii, ui, Ui) {
+             var ei, Ri;
+             !1 === (null === Ui || void 0 === Ui ? void 0 : Ui.isEmpty) && ii.add({
+               ...Xi(null === (ei = Ui.slot) || void 0 === ei || null === (Ri = ei.getSlotElementId) || void 0 === Ri ? void 0 : Ri.call(ei)),
+               source: "gpt",
+               advertiserDomain: ui.rendered(Ui.slot),
+               gptAdvertiserId: Zi(Ui.advertiserId),
+ ... (14 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L716-L718` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L142) · [Before (L716-L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L716-L718)

```diff
-         }(FV, IV) : null;
-         if (dV) return dV;
-         if ("drawn" === yV) {
+         }("googletag.cmd", (() => {
```

#### 20. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L720-L854` → after: `L144-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L144-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L144-L158) · [Before (L720-L854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L720-L854)

```diff
-           const VV = (null !== (XV = FV.querySelector(".JoystickBase")) && void 0 !== XV ? XV : FV).getBoundingClientRect();
-           return VV.width > 0 ? (0, kV.d)(VV) : null
-         }
-         const MV = parseFloat(FV.style.width);
-         if (!(MV > 0)) return null;
-         const LV = IV.left + .15 * GV.innerWidth,
-           jV = IV.top + .5 * GV.innerHeight;
-         return {
-           left: LV,
-           top: jV,
-           right: LV + MV,
-           bottom: jV + MV
-         }
-       }(VV, RV);
-       if ("hold" === oV) return;
-       LV(XV, {
- ... (119 more removed lines; see GitHub link above)
+           return null === (ui = ii.googletag) || void 0 === ui ? void 0 : ui.cmd
+         }), Yi("GPT's events: no listeners", (() => {
+           var ui, Ui, ei, mi;
+           const li = null === (ui = ii.googletag) || void 0 === ui || null === (Ui = ui.pubads) || void 0 === Ui ? void 0 : Ui.call(ui);
+           null === li || void 0 === li || null === (ei = li.addEventListener) || void 0 === ei || ei.call(li, "slotRequested", Ri), null === li || void 0 === li || null === (mi = li.addEventListener) || void 0 === mi || mi.call(li, "slotRenderEnded", Wi)
+         }))),
+         li = setInterval((() => {
+           ui.send()
+         }), 3e5),
+         Gi = (0, Pi.onFlushingClientAnalyticsEvents)((() => {
+           ui.send()
+         }));
+       return () => {
+         ei || (ei = !0, mi(), clearInterval(li), Gi(), ui.send())
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L858-L905` → after: `L166-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L166-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L166-L196) · [Before (L858-L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L858-L905)

```diff
-       const VV = (0, lV.g)(((VV, GV) => `${VV}:${(0,fV.j)(VV,GV)?"portrait":"landscape"}`)),
-         [GV, FV] = (0, kV.useState)((() => dV(document)));
-       return (0, kV.useLayoutEffect)((() => {
-         iV.b.heldHudSize() || FV(dV(document))
-       }), [VV]), (0, KV.d)(yV.i, (() => {
-         FV(dV(document))
-       })), GV
-     }
-   },
-   13078: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => MV,
-       f: () => XV,
-       j: () => RV
-     });
-     var kV = FV(76),
- ... (32 more removed lines; see GitHub link above)
+       const ii = document.getElementById(si.e);
+       if (null === ii) return () => {};
+       let ui = !1,
+         Ui = null;
+       const ei = () => {
+           if (ui) return;
+           ! function(ii) {
+             const ui = ii.ownerDocument.defaultView;
+             if (null === ui) return;
+             const Ui = (ii, ei) => {
+               const Ri = ei * (0, Oi.f)(ii, ui),
+                 Wi = Ri < Oi.j;
+               Wi !== ii.hasAttribute(Ti) && (Wi ? ii.setAttribute(Ti, "") : ii.removeAttribute(Ti));
+               for (const ui of ii.children) Ui(ui, Ri)
+             };
+             Ui(ii, 1)
+ ... (15 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L908-L953` → after: `L199-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L199-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L199-L219) · [Before (L908-L953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L908-L953)

```diff
-     const LV = `.TouchInventoryKey, .TouchSprintKey, ${fV.e}`;
- 
-     function jV(VV, GV) {
-       const FV = GV.map((GV => {
-         const FV = VV.ownerDocument.createElement("div");
-         return FV.className = `TouchSlotProbe TouchSlot${GV}`, {
-           slot: GV,
-           probe: FV
-         }
-       }));
-       VV.append(...FV.map((VV => {
-         let {
-           probe: GV
-         } = VV;
-         return GV
-       })));
- ... (30 more removed lines; see GitHub link above)
+     var gi = Ui(829),
+       ri = Ui(135);
+     const ki = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
+       ji = si.k;
+     class ni extends ei.b {
+       constructor() {
+         super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = ki, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
+       }
+       static async setup() {
+         return (0, mi.canonicaliseZonesWhenIdle)(ki), (0, li.setUpGtag)({
+             tcfCmp: !0
+           }), qi(), await (0, Wi.b)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
+           function() {
+             if (window.__tcfapi) return void Ii(window.__tcfapi);
+             let ii = 0;
+             const ui = window.setInterval((() => {
+ ... (5 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L955-L956` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L221) · [Before (L955-L956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L955-L956)

```diff
-               slot: GV,
-               face: FV
+               startVenatusHashedEmailId: ui
```

#### 24. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L958-L965` → after: `L223-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L223-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L223-L226) · [Before (L958-L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L958-L965)

```diff
-             return null === FV ? GV : fV.shift()
-           }))
-         }(kV, [...iV, ...fV].filter((VV => null !== VV)))
-       } finally {
-         for (const {
-             probe: VV
-           }
-           of FV) VV.remove()
+             ui()
+           })).catch((ii => {
+             console.error("AD: Failed to load the hashed email ID:", ii)
+           })), new ni
```

#### 25. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L967-L1022` → after: `L228-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L228-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L228-L239) · [Before (L967-L1022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L967-L1022)

```diff
-     }
- 
-     function RV(VV, GV) {
-       const [FV, lV] = (0, kV.useState)((() => (0, KV.q)(VV)));
-       return (0, kV.useLayoutEffect)((() => {
-         var FV;
-         const kV = GV.current;
-         if (!kV) return;
-         const yV = (0, KV.q)(VV),
-           dV = () => {
-             const VV = jV(kV, yV);
-             lV((GV => {
-               const FV = null !== VV && void 0 !== VV ? VV : GV.length === yV.length ? GV : yV;
-               return FV.join() === GV.join() ? GV : FV
-             }))
-           };
- ... (40 more removed lines; see GitHub link above)
+       playRewarded(ii, ui) {
+         if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
+           console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
+           const Ui = "video_reward";
+           window.aiptag.cmd.player.push((function() {
+             window.aiptag.adplayer.startPreRoll({
+               alias: Ui
+             })
+           })), window.adStartSoPause(ii, {
+             onFailCb: ui
+           })
+         } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), ui()
```

#### 26. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1024-L1042` → after: `L241-L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L241-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L241-L246) · [Before (L1024-L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L1024-L1042)

```diff
-     }
- 
-     function lV(VV) {
-       return 0 === VV.length ? null : VV.reduce(((VV, GV) => ({
-         left: Math.min(VV.left, GV.left),
-         top: Math.min(VV.top, GV.top),
-         right: Math.max(VV.right, GV.right),
-         bottom: Math.max(VV.bottom, GV.bottom)
-       })))
-     }
- 
-     function fV(VV, GV) {
-       const FV = Math.max(0, (GV - (VV.right - VV.left)) / 2),
-         kV = Math.max(0, (GV - (VV.bottom - VV.top)) / 2);
-       return {
-         left: VV.left - FV,
- ... (3 more removed lines; see GitHub link above)
+       playVideoAd(ii, ui) {
+         this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (ui ? ` (alias: ${ui})` : "")), window.aiptag.cmd.player.push((function() {
+           window.aiptag.adplayer.startPreRoll({
+             alias: ui
+           })
+         })), window.adStartSoPause(ii)) : (ii(), console.error("AIP ad lib not loaded, no ad playing"))
```

#### 27. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1044-L1051` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L248-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L248-L249) · [Before (L1044-L1051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L1044-L1051)

```diff
-     }
- 
-     function KV(VV, GV) {
-       return {
-         left: VV.left - GV,
-         top: VV.top - GV,
-         right: VV.right + GV,
-         bottom: VV.bottom + GV
+       whenVideoAdShows(ii) {
+         return (0, si.b)(ii)
```

#### 28. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1053-L1075` → after: `L251-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L251-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L251-L253) · [Before (L1053-L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L1053-L1075)

```diff
-     }
- 
-     function yV(VV) {
-       return Array.from(VV).flatMap((VV => {
-         const GV = VV.getBoundingClientRect();
-         return GV.width > 0 && GV.height > 0 ? [kV(GV)] : []
-       }))
-     }
- 
-     function IV(VV, GV) {
-       return GV.x >= VV.left && GV.x <= VV.right && GV.y >= VV.top && GV.y <= VV.bottom
-     }
- 
-     function dV(VV, GV, FV) {
-       let kV = null,
-         lV = 1 / 0;
- ... (7 more removed lines; see GitHub link above)
+       isVideoAdLayerShowing() {
+         const ii = document.getElementById(si.e);
+         return null !== ii && ii.childElementCount > 0 && "none" !== getComputedStyle(ii).display
```

#### 29. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1077-L1081` → after: `L255-L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L255-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L255-L271) · [Before (L1077-L1081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L1077-L1081)

```diff
-       if (null !== kV) return kV;
-       let KV = 1 / 0;
-       for (const {
-           id: yV,
-           box: dV
+       clearUnseenVideoAd() {
+         const ii = document.getElementById(si.e);
+         if (null === ii) return;
+         const ui = () => {
+           null !== ii.firstChild && ii.replaceChildren(), "none" !== ii.style.display && (ii.style.display = "none")
+         };
+         ui(), this.stopKeepingCleared();
+         const Ui = new MutationObserver(ui);
+         Ui.observe(ii, {
+           childList: !0,
+           attributeFilter: ["style"]
+         });
+         const ei = setTimeout((() => {
+           this.stopKeepingCleared()
+         }), ji);
+         this.stopKeepingCleared = () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1089-L1097` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L274-L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L274-L275) · [Before (L1089-L1097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L1089-L1097)

```diff
-       return kV
-     }
- 
-     function XV(VV, GV, FV) {
-       return {
-         left: FV.left,
-         top: FV.top,
-         right: VV - FV.right,
-         bottom: GV - FV.bottom
+       willRequestBanner() {
+         return "undefined" !== typeof window.aiptag.adplayer
```

#### 31. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1099-L1105` → after: `L277-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L277-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L277-L288) · [Before (L1099-L1105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L1099-L1105)

```diff
-     }
- 
-     function MV(VV, GV, FV, kV) {
-       const iV = (VV, GV, FV) => Math.max(Math.min(GV, 0), Math.min(Math.max(FV, 0), VV));
-       return {
-         x: iV(GV, kV.left - VV.left, kV.right - VV.right),
-         y: iV(FV, kV.top - VV.top, kV.bottom - VV.bottom)
+       renderBanner(ii) {
+         if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
+         const {
+           divId: ui,
+           alias: Ui
+         } = ii;
+         window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.display({
+             adUnitName: ui,
+             alias: Ui
+           })
+         })), console.log("AD: Requested aip banner", document.getElementById(ii.divId), Ui ? `(alias: ${Ui})` : "")
```

#### 32. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1107-L1115` → after: `L290-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L290-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L290-L293) · [Before (L1107-L1115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L1107-L1115)

```diff
-     }
- 
-     function LV(VV, GV, FV, kV, iV) {
-       const lV = VV.dx * kV + GV,
-         fV = VV.dy * iV + FV,
-         KV = VV => Math.max(-1, Math.min(1, VV));
-       return {
-         dx: KV(lV / kV),
-         dy: KV(fV / iV)
+       clearBanner(ii) {
+         "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.destroy(ii.divId)
+         })), console.log(`AD: Clearing aip banner ad ${ii.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
```

#### 33. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1117-L1131` → after: `L295-L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L295-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L295-L298) · [Before (L1117-L1131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L1117-L1131)

```diff
-     }
- 
-     function jV(VV, GV, FV, kV) {
-       return GV <= 0 || FV <= 0 ? 1 : Math.max(.05, Math.min(1, VV / GV, kV / FV))
-     }
- 
-     function RV(VV, GV, FV) {
-       return Math.min(VV.right, GV.right) - Math.max(VV.left, GV.left) > FV && Math.min(VV.bottom, GV.bottom) - Math.max(VV.top, GV.top) > FV
-     }
- 
-     function eV(VV, GV) {
-       const FV = (VV, GV, FV, kV) => GV - VV > kV - FV ? FV - VV > GV - kV ? kV - GV : FV - VV : VV < FV ? FV - VV : GV > kV ? kV - GV : 0;
-       return {
-         x: FV(VV.left, VV.right, GV.left, GV.right),
-         y: FV(VV.top, VV.bottom, GV.top, GV.bottom)
+       setBannerAutoRefreshEnabled(ii, ui) {
+         window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.setAutoRefresh(ii.divId, ui)
+         }))
```

#### 34. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1133-L1223` → after: `L300-L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L300-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L300-L304) · [Before (L1133-L1223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L1133-L1223)

```diff
-     }
- 
-     function gV(VV, GV, FV) {
-       return RV(VV, {
-         left: 0,
-         top: 0,
-         right: GV,
-         bottom: FV
-       }, 0)
-     }
-   },
-   13040: (VV, GV, FV) => {
-     FV.d(GV, {
-       C: () => gV,
-       G: () => eV,
-       K: () => RV,
- ... (75 more removed lines; see GitHub link above)
+       newPageSession() {
+         console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
+           window.__VM.push((function(ii, ui) {
+             ui.Instances.pageManager.newPageSession(!1)
+           }))
```

#### 35. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1225-L1264` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L306) · [Before (L1225-L1264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L1225-L1264)

```diff
-       },
-       YV = new Map([
-         ["cluster", XV],
-         ["inventory", MV]
-       ]),
-       wV = function(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return {
-           id: VV,
-           label: `hudLayout:${VV}`,
-           ...iV.v[VV],
-           parent: (GV ? fV : lV)[VV]
-         }
-       },
-       oV = ["cluster"],
-       OV = VV => {
- ... (24 more removed lines; see GitHub link above)
+       }
```

#### 36. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1267` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L309) · [Before (L1267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L1267)

```diff
-   13056: (VV, GV, FV) => {
+   7880: (ii, ui, Ui) => {
```

#### 37. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1269` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L311-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L311-L312) · [Before (L1269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L1269)

```diff
-       C: () => KV,
+       b: () => di,
+       c: () => Si,
```

#### 38. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1271-L1301` → after: `L314-L316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L314-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L314-L316) · [Before (L1271-L1301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L1271-L1301)

```diff
-       i: () => iV,
-       m: () => kV,
-       q: () => lV,
-       r: () => XV,
-       t: () => yV,
-       x: () => dV,
-       z: () => IV
-     });
-     const kV = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
-       iV = {
-         J: "jump",
-         C: "crouch",
-         A: "attack",
-         P: "attack",
-         U: "use",
-         X: "extra",
- ... (15 more removed lines; see GitHub link above)
+       f: () => Pi,
+       j: () => Wi,
+       k: () => Qi
```

#### 39. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1304-L1322` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L327) · [Before (L1304-L1322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L1304-L1322)

```diff
-     function KV(VV) {
-       const GV = VV.querySelector(".InGameUi .TouchComponentsButtons");
-       if (!GV) return fV;
-       const FV = {},
-         iV = {};
-       for (const fV of kV) {
-         const VV = GV.querySelector(`.TouchSlot${fV} > .TouchKey`);
-         if (VV) {
-           var lV, KV;
-           FV[fV] = VV.cloneNode(!0);
-           const GV = (null !== (lV = null === (KV = VV.querySelector(".TouchKeyLabel")) || void 0 === KV ? void 0 : KV.textContent) && void 0 !== lV ? lV : "").split(/\s+/).filter((VV => !/[\d\xd7]/.test(VV))).join(" ");
-           GV && (iV[fV] = GV)
-         }
-       }
-       const yV = GV => {
-           const FV = VV.querySelector(`.InGameUi ${GV}`);
- ... (3 more removed lines; see GitHub link above)
+     function Si() {
```

#### 40. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1324-L1329` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L329-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L329-L330) · [Before (L1324-L1329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L1324-L1329)

```diff
-         faces: Object.keys(FV).length > 0 ? FV : null,
-         names: iV,
-         shop: yV(".TouchInventoryKey.ShopKey"),
-         bag: yV(".TouchInventoryKey.BagKey"),
-         sprint: yV(".TouchSprintHit"),
-         items: IV.length > 0 ? IV : null
+         waiting: Ii > 0,
+         newest: vi
```

#### 41. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1333-L1337` → after: `L334-L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L334-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L334-L341) · [Before (L1333-L1337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L1333-L1337)

```diff
-     function yV(VV, GV) {
-       const {
-         faces: FV
-       } = VV;
-       return null === FV || kV.some((VV => iV[VV] === GV && void 0 !== FV[VV]))
+     function Pi() {
+       const ii = document.getElementById(Ri);
+       return null === ii ? null : Di(ii).filter(Zi).map((ii => ({
+         width: ii.clientWidth,
+         height: ii.clientHeight,
+         state: ii.ended ? "ended" : Xi(ii) ? "playing" : "paused",
+         playedS: ii.currentTime
+       })))
```

#### 42. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1340-L1344` → after: `L344-L351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L344-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L344-L351) · [Before (L1340-L1344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L1340-L1344)

```diff
-     function IV(VV, GV) {
-       const FV = {};
-       for (const kV of [...lV(GV), "G"]) {
-         const GV = VV.names[kV];
-         GV && (FV[iV[kV]] = GV)
+     function Di(ii) {
+       const ui = [...ii.querySelectorAll("video")];
+       for (const Ui of ii.querySelectorAll("iframe")) {
+         let ii = null;
+         try {
+           ii = Ui.contentDocument
+         } catch {}
+         null !== ii && ui.push(...Di(ii))
```

#### 43. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1349-L1355` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L356-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L356-L357) · [Before (L1349-L1355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L1349-L1355)

```diff
-     function dV(VV, GV) {
-       const {
-         faces: FV
-       } = VV;
-       if (null === FV) return [];
-       const kV = new Set(Object.keys(FV).map((VV => iV[VV])));
-       return lV(GV).filter((VV => !kV.has(iV[VV])))
+     function Zi(ii) {
+       return ii.clientWidth > 1 && ii.clientHeight > 1
```

#### 44. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1358-L1359` → after: `L360-L361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L360-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L360-L361) · [Before (L1358-L1359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L1358-L1359)

```diff
-     function XV(VV, GV) {
-       VV.replaceChildren(...[...GV.childNodes].map((VV => VV.cloneNode(!0))))
+     function Xi(ii) {
+       return !ii.paused && ii.currentTime > 0
```

#### 45. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1361-L1381` → after: `L363-L365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L363-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L363-L365) · [Before (L1361-L1381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L1361-L1381)

```diff
-   },
-   13052: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => KV,
-       d: () => dV
-     });
-     var kV = FV(13043),
-       iV = FV(13040),
-       lV = FV(4365),
-       fV = FV(4448);
-     const KV = 2,
-       yV = new Set(["effects"]),
-       IV = (VV, GV, FV, kV) => {
-         const KV = (0, iV.p)(GV, kV).includes(VV) ? VV : (0, iV.p)(VV, kV).includes(GV) ? GV : null;
-         if (null === KV || "joystick" === KV || "chat" === KV) return !1;
-         const yV = KV === VV ? GV : VV;
- ... (5 more removed lines; see GitHub link above)
+     const Qi = 6e4,
+       zi = 1e3,
+       Yi = 5e3;
```

#### 46. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1383-L1386` → after: `L367-L377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L367-L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L367-L377) · [Before (L1383-L1386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L1383-L1386)

```diff
-     function dV(VV, GV, FV) {
-       let fV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const dV = VV => (0, iV.K)(VV, fV).some((VV => (0, lV.r)(FV.hudElements, VV)));
-       if (dV(VV) || yV.has(VV)) return [];
+     function di(ii) {
+       let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mi,
+         Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qi;
+       const Si = document.getElementById(Ri);
+       if (null === Si) return ii(!0), () => {};
+       const Pi = {
+         opened: null,
+         shown: null
+       };
+       vi = Pi;
+       let di = !1;
```

#### 47. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1388-L1520` → after: `L379-L382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L379-L382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L379-L382) · [Before (L1388-L1520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L1388-L1520)

```diff
-           var GV, kV;
-           return "shop" === VV && 1 !== (null !== (GV = null === (kV = FV.hudElements.bag) || void 0 === kV ? void 0 : kV[2]) && void 0 !== GV ? GV : 1) || (0, iV.K)(VV, fV).some((VV => void 0 !== FV.hudElements[VV]))
-         },
-         MV = iV.m.get(VV),
-         LV = GV.filter((GV => {
-           let {
-             id: FV
-           } = GV;
-           return MV ? MV.has(FV) && !dV(FV) : FV === VV
-         })),
-         jV = new Set;
-       for (const iV of GV) iV.id === VV || null !== MV && void 0 !== MV && MV.has(iV.id) || jV.has(iV.id) || dV(iV.id) || yV.has(iV.id) || LV.some((VV => {
-         let {
-           id: GV,
-           box: lV
-         } = VV;
- ... (117 more removed lines; see GitHub link above)
+         di || (di = !0, Pi.opened = {
+           why: ii,
+           at: performance.now()
+         }, clearTimeout(Fi), Ii--, 0 === Ii && Si.removeAttribute(Wi))
```

#### 48. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1522-L1552` → after: `L384-L450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L384-L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L384-L450) · [Before (L1522-L1552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L1522-L1552)

```diff
-     let RV = jV(yV.j.getItem(dV));
-     const eV = () => {
-       RV = jV(yV.j.getItem(dV))
-     };
-     "undefined" !== typeof window && window.addEventListener("storage", (VV => {
-       VV.key !== yV.j.userKeyToStorageKey(dV) && null !== VV.key || (eV(), KV.i.wX(XV, RV))
-     }));
-     const gV = () => RV,
-       YV = VV => {
-         RV = VV;
-         const GV = (VV => IV.f.flatMap((GV => {
-           const FV = VV[GV];
-           return void 0 === FV ? [] : [
-             [MV[GV], FV]
-           ]
-         })))(VV);
- ... (15 more removed lines; see GitHub link above)
+       let Oi = !1;
+       const ti = ui => {
+           if (Oi) return;
+           Oi = !0, clearInterval(Ei), clearTimeout(xi), Hi.disconnect(), gi.clear();
+           for (const ii of yi) ii.removeEventListener("resize", Ni);
+           window.removeEventListener("orientationchange", Ni), ji.abort();
+           const Ui = di;
+           si(ui), "ended" !== ui && (Ui && (Pi.shown = {
+             why: ui,
+             at: performance.now()
+           }), ii(!0))
+         },
+         Ti = new WeakSet,
+         qi = new WeakSet,
+         gi = new Set,
+         ri = ii => {
+ ... (51 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1554-L1566` → after: `L452-L471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L452-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L452-L471) · [Before (L1554-L1566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L1554-L1566)

```diff
-       },
-       OV = () => {
-         Object.keys(RV).length > 0 && YV({})
-       },
-       tV = () => (0, lV.f)(XV, RV),
-       qV = () => {
-         const {
-           t: VV
-         } = (0, fV.D)(), GV = tV();
-         return (0, iV.useMemo)((() => IV.f.map((FV => {
-           var kV;
-           return null !== (kV = GV[FV]) && void 0 !== kV ? kV : VV(FV)
-         }))), [VV, GV])
+       }), Gi);
+       let fi = -1 / 0;
+       const Ni = () => {
+           fi = Date.now()
+         },
+         yi = [window, ...window.visualViewport ? [window.visualViewport] : []];
+       for (const ei of yi) ei.addEventListener("resize", Ni);
+       window.addEventListener("orientationchange", Ni);
+       const Ki = Date.now(),
+         ci = Ki + ui + Yi,
+         oi = () => {
+           const ui = fi + zi - Date.now();
+           ui > 0 && Date.now() < ci ? Fi = setTimeout(oi, Math.min(ui, ci - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-Ki)/1e3}s, letting it take clicks`), si("bound"), ii(!1))
+         };
+       let Fi = setTimeout(oi, ui);
+       const xi = setTimeout((() => {
+ ... (4 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1569` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L475) · [Before (L1569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L1569)

```diff
-   12884: (VV, GV, FV) => {
+   7884: (ii, ui, Ui) => {
```

#### 51. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1571` → after: `L477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L477) · [Before (L1571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L1571)

```diff
-       e: () => lV,
+       c: () => li,
```

#### 52. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1575-L1673` → after: `L481-L482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L481-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L481-L482) · [Before (L1575-L1673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L1575-L1673)

```diff
-     const kV = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
-     const iV = new class {
-         constructor() {
-           this.lastSendMs = -1 / 0
-         }
-         claim(VV) {
-           return !(VV - this.lastSendMs < 2e3) && (this.lastSendMs = VV, !0)
-         }
-         nextClaimMs() {
-           return this.lastSendMs + 2e3
-         }
-       },
-       lV = (VV, GV, FV) => {
-         if (!VV.startsWith("/")) return [];
-         const kV = [];
-         for (let iV = GV.length - 1; iV >= 0 && kV.length < FV; iV--) {
- ... (83 more removed lines; see GitHub link above)
+     const ei = .05,
+       Ri = .25;
```

#### 53. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1675-L1711` → after: `L484-L486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L484-L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L484-L486) · [Before (L1675-L1711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L1675-L1711)

```diff
-     function KV() {
-       return (0, lV.isMobile)() && "function" === typeof navigator.vibrate
-     }
-     const yV = new class {
-       constructor(VV) {
-         this.deps = VV, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
-       }
-       play(VV, GV) {
-         var FV;
-         if (!this.deps.enabled()) return;
-         const kV = fV[VV],
-           iV = null !== GV && void 0 !== GV ? GV : kV.pattern;
-         if (null === iV) return void console.warn("No vibration pattern for", VV);
-         const lV = this.deps.now();
-         lV - this.lastAnyAt < 40 && kV.priority < this.playingPriority || lV - (null !== (FV = this.lastAt.get(VV)) && void 0 !== FV ? FV : -1 / 0) < kV.minGapMs || lV < this.playingUntil && kV.priority < this.playingPriority || (this.lastAt.set(VV, lV), this.lastAnyAt = lV, this … [truncated]
-       }
- ... (21 more removed lines; see GitHub link above)
+     function Wi(ii, ui) {
+       const Ui = Number.parseFloat(ui.getComputedStyle(ii).opacity);
+       return Number.isNaN(Ui) ? 1 : Ui
```

#### 54. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1725` → after: `L489-L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L489-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L489-L492) · [Before (L1725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L1725)

```diff
-     function fV() {
+     function mi(ii, ui, Ui) {
+       let ei = 1,
+         Ri = ii;
+       for (; null !== Ri;) ei *= Wi(Ri, Ui), Ri = Ri === ui ? null : Ri.parentElement;
```

#### 55. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1730-L1763` → after: `L497-L504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L497-L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L497-L504) · [Before (L1730-L1763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L1730-L1763)

```diff
-       VV !== lV && (lV = VV, kV.i.wX(iV, VV))
-     }
- 
-     function yV(VV, GV) {
-       return null !== VV && null !== GV && VV > GV
-     }
-   },
-   7711: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => kV
-     });
-     const kV = {
-       minTarget: 44,
-       minFrequent: 60,
-       minGap: 8,
-       minText: 11,
- ... (18 more removed lines; see GitHub link above)
+       const ui = ii.ownerDocument.defaultView;
+       if (null === ui) return !1;
+       const Ui = ui.innerWidth * ui.innerHeight * Ri;
+       for (const Ri of ii.querySelectorAll("iframe")) {
+         var Wi;
+         if (!(Ri.clientWidth * Ri.clientHeight < Ui || !1 === (null === (Wi = Ri.checkVisibility) || void 0 === Wi ? void 0 : Wi.call(Ri, {
+             visibilityProperty: !0
+           }))) && mi(Ri, ii, ui) >= ei) return !0
```

#### 56. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1765` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/107.js#L506) · [Before (L1765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/107.js#L1765)

```diff
-       return VV.cost
+       return !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/108.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/108.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141)

#### 1. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/108.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/108.js#L2)

```diff
- export const ids = [108, 129];
+ export const ids = [108];
```

#### 2. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4-L119` → after: `L4-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/108.js#L4-L40) · [Before (L4-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/108.js#L4-L119)

```diff
-     7758: (VV, GV, FV) => {
-         FV.r(GV), FV.d(GV, {
-           default: () => dK
-         });
-         var kV = FV(76),
-           iV = FV(1414),
-           lV = FV.n(iV),
-           fV = FV(2051),
-           KV = FV(2054),
-           yV = FV(21),
-           IV = FV(89),
-           dV = FV(7763),
-           XV = FV(7769),
-           MV = FV(7775),
-           LV = FV(5448),
-           jV = FV(1444);
- ... (100 more removed lines; see GitHub link above)
+   7956: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => vi,
+       f: () => Ii,
+       g: () => Zi,
+       k: () => Si
+     });
+     var ei = Ui(7214),
+       Ri = Ui(7925),
+       Wi = Ui(4681);
+     const mi = [{
+         id: "shop",
+         key: ".TouchInventoryKey.ShopKey",
+         x: "--touch-shop-onscreen-x",
+         y: "--touch-shop-onscreen-y",
+         on: "--touch-shop-onscreen-on"
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L121-L169` → after: `L42-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L42-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/108.js#L42-L49) · [Before (L121-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/108.js#L121-L169)

```diff
-           const iV = VV.slice(GV),
-             lV = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(iV);
-           if (lV) return lV[0].length;
-           const fV = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(iV);
-           if (fV) return fV[0].length;
-           OV.lastIndex = 0;
-           const KV = OV.exec(iV);
-           if (KV) return KV[0].length + TV(iV, KV[0].length);
-           const yV = /^!?([A-Za-z_]\w*)/.exec(iV);
-           if (!yV) return 0;
-           const IV = yV[1],
-             dV = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(IV);
-           let XV = yV[0].length;
-           if ((dV || /^[a-z]/.test(IV)) && "*" === iV[XV] && !/\w/.test(null !== (kV = iV[XV + 1]) && void 0 !== kV ? kV : "")) return XV + 1;
-           const MV = /^<[\w<>, ]*>/.exec(iV.slice(XV)),
-             LV = XV + (MV && FV.has(IV) ? MV[0].length : 0),
- ... (33 more removed lines; see GitHub link above)
+           const Ui = Gi(ii),
+             ei = null === (ui = ii.parentElement) || void 0 === ui ? void 0 : ui.style;
+           return Ui && ei ? {
+             x: parseFloat(ei.getPropertyValue(Ui.x)) || 0,
+             y: parseFloat(ei.getPropertyValue(Ui.y)) || 0
+           } : {
+             x: 0,
+             y: 0
```

#### 4. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L171-L173` → after: `L51-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L51-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/108.js#L51-L100) · [Before (L171-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/108.js#L171-L173)

```diff
-           return fV(), KV(), FV.join("\n\n")
-         }
-         dV.c.registerLanguage("javascript", XV.d), dV.c.registerLanguage("typescript", MV.c), dV.c.registerLanguage("wgsl", (function(VV) {
+         }(ii);
+       return {
+         left: ui.left - Ui.x,
+         top: ui.top - Ui.y,
+         right: ui.right - Ui.x,
+         bottom: ui.bottom - Ui.y,
+         width: ui.width,
+         height: ui.height,
+         move: Ui
+       }
+     }
+ 
+     function Si(ii, ui) {
+       return ii.classList.contains((0, Wi.F)(ui))
+     }
+ 
+ ... (34 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L175-L179` → after: `L102-L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L102-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/108.js#L102-L105) · [Before (L175-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/108.js#L175-L179)

```diff
-             name: "WGSL",
-             keywords: {
-               keyword: "alias break case const const_assert continue continuing default discard else fn for if let loop override return struct switch var while private function",
-               type: "bool f16 f32 i32 u32 array atomic ptr",
-               literal: ["true", "false"]
+             vars: ui,
+             was: null !== (Ui = null === Ri || void 0 === Ri ? void 0 : Ri.move) && void 0 !== Ui ? Ui : {
+               x: 0,
+               y: 0
```

#### 6. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L181-L193` → after: `L107-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L107-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/108.js#L107-L109) · [Before (L181-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/108.js#L181-L193)

```diff
-             contains: [VV.C_LINE_COMMENT_MODE, VV.C_BLOCK_COMMENT_MODE, {
-               scope: "meta",
-               match: /^\s*#(?:ifdef|ifndef|else|endif|define)\b.*$/
-             }, {
-               scope: "type",
-               match: new RegExp(`\\b(?:${oV}|Bloxd\\w*)\\b`)
-             }, {
-               scope: "number",
-               match: /\b(?:0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[fhiu]?\b/
-             }, {
-               scope: "title.function",
-               match: /\b(?!(?:if|for|while|switch|return|loop)\b)[A-Za-z_]\w*(?=\s*(?:<[\w<>, ]*>)?\()/
-             }]
+             box: Ri && Ri.width > 0 && Ri.height > 0 ? Ri : null,
+             placed: Pi(ii.documentElement, ui.id),
+             ownMove: Si(ii.documentElement, ui.id)
```

#### 7. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L195-L202` → after: `L111-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L111-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/108.js#L111-L128) · [Before (L195-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/108.js#L195-L202)

```diff
-         }));
-         const pV = {
-             js: "javascript",
-             ts: "typescript",
-             javascript: "javascript",
-             typescript: "typescript",
-             wgsl: "wgsl"
-           },
+         })),
+         [Yi, di] = zi,
+         si = Yi.box && di.box && !Yi.ownMove && !di.ownMove && (Yi.placed || di.placed) && Yi.box.left < di.box.right && di.box.left < Yi.box.right ? (0, Ri.O)([Yi.box, di.box]) : null;
+       for (const {
+           vars: ei,
+           was: mi,
+           box: li,
+           placed: vi
+         }
+         of zi) {
+         let ii = {
+           x: 0,
+           y: 0
+         };
+         if (vi && !li) continue;
+         const ui = null !== si && void 0 !== si ? si : vi ? li : null;
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L204-L276` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L130-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/108.js#L130-L131) · [Before (L204-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/108.js#L204-L276)

```diff
-             javascript: "JavaScript",
-             typescript: "TypeScript",
-             wgsl: "WGSL"
-           },
-           BV = 24;
- 
-         function mV(VV) {
-           let {
-             code: GV,
-             lang: FV,
-             compact: iV = !1
-           } = VV;
-           const fV = (0, kV.useMemo)((() => function(VV, GV) {
-               const FV = pV[GV];
-               return FV ? dV.c.highlight(VV, {
-                 language: FV
- ... (57 more removed lines; see GitHub link above)
+             x: Di(Ui.x),
+             y: Di(Ui.y)
```

#### 9. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L333-L357` → after: `L134-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L134-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/108.js#L134-L231) · [Before (L333-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/108.js#L333-L357)

```diff
- 
-         function bV(VV) {
-           const GV = VV.replace(/\r\n/g, "\n").split("\n"),
-             FV = {
-               intro: [],
-               declarations: [],
-               endNotes: []
-             };
-           let kV = [],
-             iV = null,
-             lV = null,
-             fV = -2,
-             KV = 0;
-           const yV = (VV, GV, KV, yV, IV) => {
-             const dV = FV.declarations.at(-1);
-             var XV;
- ... (9 more removed lines; see GitHub link above)
+         ii.x === mi.x && ii.y === mi.y || (0 === ii.x && 0 === ii.y ? (Gi.style.removeProperty(ei.x), Gi.style.removeProperty(ei.y), ei.on && Gi.style.removeProperty(ei.on)) : (Gi.style.setProperty(ei.x, `${ii.x}px`), Gi.style.setProperty(ei.y, `${ii.y}px`), ei.on && Gi.style.set … [truncated]
+       }
+     }
+     const Xi = new WeakMap
+   },
+   7950: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       A: () => Di,
+       D: () => Ii,
+       G: () => Zi,
+       I: () => Ti,
+       J: () => qi,
+       K: () => vi,
+       c: () => Ri,
+       e: () => Wi,
+       g: () => Qi,
+ ... (82 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L359-L417` → after: `L233-L344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L233-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/108.js#L233-L344) · [Before (L359-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/108.js#L359-L417)

```diff
-           for (; KV < GV.length;) {
-             const VV = GV[KV];
-             if (VV.startsWith("//")) {
-               var IV;
-               const VV = KV,
-                 lV = [];
-               for (; KV < GV.length && GV[KV].startsWith("//");) lV.push(zV(GV[KV])), KV++;
-               if (lV.every((VV => NV.test(VV)))) {
-                 lV.forEach(((GV, FV) => {
-                   yV("hook", NV.exec(GV)[1], [GV], VV + FV, VV + FV)
-                 }));
-                 continue
-               }
-               const fV = null !== (IV = GV[KV]) && void 0 !== IV ? IV : "";
-               "" === fV.trim() || fV.startsWith("#") ? 0 === FV.declarations.length && 0 === kV.length && "" === fV.trim() ? FV.intro.push(lV) : kV.push(lV) : iV = lV;
-               continue
- ... (43 more removed lines; see GitHub link above)
+         for (const ei of ii) Ui(ei, 0);
+         return ui
+       }(Di(ii).flatMap((ii => ii.classList.contains("AuraBarWrapper") ? [] : ii.classList.contains("BottomScreenStatBarList") ? Array.from(ii.children) : [ii]))).filter((ii => !ii.matches(Qi)))
+     }
+     const Qi = "[data-over-keys]",
+       zi = 8;
+ 
+     function Yi(ii, ui, Ui) {
+       const ei = (ii.top + ii.bottom) / 2;
+       let Ri = ii.bottom;
+       for (let mi = 0; mi <= ui.length; mi++) {
+         const Ui = Ri - (ii.bottom - ii.top),
+           Wi = ui.filter((ui => ui.left < ii.right && ui.right > ii.left && ui.top < Ri + zi && ui.bottom > Ui));
+         if (0 === Wi.length) break;
+         const mi = Wi.reduce(((ii, ui) => ui.top < ii.top ? ui : ii));
+         if (mi.top < ei && mi.bottom < ii.bottom) return 0;
+ ... (96 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L419-L432` → after: `L346-L349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L346-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/108.js#L346-L349) · [Before (L419-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/108.js#L419-L432)

```diff
-             title: null !== (GV = null === (FV = /^# (.+)$/m.exec(iV)) || void 0 === FV || null === (kV = FV[1]) || void 0 === kV ? void 0 : kV.trim()) && void 0 !== GV ? GV : "",
-             intro: iV.replace(/^# .+\n/m, "").trim(),
-             groups: lV.map((VV => {
-               var GV;
-               const FV = VV.indexOf("\n"),
-                 kV = VV.slice(3, -1 === FV ? void 0 : FV).trim();
-               let iV = -1 === FV ? "" : VV.slice(FV + 1);
-               const lV = /^\s*<!-- (?:from (\S+)|(end)) -->\n?/.exec(iV);
-               return lV && (iV = iV.slice(lV[0].length)), {
-                 heading: kV,
-                 from: lV ? null !== (GV = lV[1]) && void 0 !== GV ? GV : "end" : null,
-                 prose: iV.trim()
-               }
-             }))
+             left: Math.min(...ei.map((ii => ii.left))),
+             top: Math.min(...ei.map((ii => ii.top))),
+             right: Math.max(...ei.map((ii => ii.right))),
+             bottom: Math.max(...ei.map((ii => ii.bottom)))
```

#### 12. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L434-L436` → after: `L351-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L351-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/108.js#L351-L546) · [Before (L434-L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/108.js#L434-L436)

```diff
-         }
- 
-         function VG(VV) {
+         }(Zi, Pi),
+         di = Gi.get(Xi),
+         si = {
+           shift: 0,
+           rise: null
+         };
+       let Oi = 0;
+       if (Yi) {
+         var ti;
+         const ui = zi.getBoundingClientRect(),
+           Ui = Yi.right - Yi.left,
+           Wi = Yi.bottom - Yi.top;
+         si.shift = (0, ei.K)({
+           start: ui.left,
+           end: ui.right,
+           width: Ui,
+ ... (180 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L438-L468` → after: `L548-L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L548-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/108.js#L548-L565) · [Before (L438-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/108.js#L438-L468)

```diff
-           const {
-             guide: FV,
-             declarations: kV,
-             functionNames: iV
-           } = VV, lV = VV => VV.map((VV => cV(VV, iV))), fV = new Map;
-           let KV = -1;
-           for (const MV of FV.groups) {
-             if (null === MV.from || "end" === MV.from) continue;
-             const VV = kV.findIndex((VV => VV.names.includes(MV.from)));
-             if (-1 === VV) throw new Error(`"${FV.title}" starts its group "${MV.heading}" at ${MV.from}, which it doesn't show`);
-             if (VV <= KV) throw new Error(`"${FV.title}"'s group "${MV.heading}" starts before the group above it`);
-             fV.set(MV.heading, VV), KV = VV
-           }
-           if (kV.length > 0 && (0 === fV.size || 0 !== Math.min(...fV.values()))) throw new Error(`"${FV.title}" has no group for ${kV[0].names[0]}`);
-           const yV = [...fV.values()].sort(((VV, GV) => VV - GV)),
-             IV = [];
- ... (15 more removed lines; see GitHub link above)
+           return !(!ii.contains("TouchHotbar") || !ii.contains("TouchHotbarBagOnly")) && (mi.k.some((ui => ii.contains(ui))) || ii.contains("HudMove-shop") && !0 === (null === ui || void 0 === ui || null === (Ui = ui.matchMedia) || void 0 === Ui ? void 0 : Ui.call(ui, Wi.g).match … [truncated]
+         }(Ri, ii.defaultView)) return qi(Pi, Zi, {
+         shift: 0,
+         rise: null,
+         overSlots: !1
+       });
+       if (!(0, mi.u)(Ri) || Ii && (null === (ui = ii.defaultView) || void 0 === ui || null === (Ui = ui.matchMedia) || void 0 === Ui || !Ui.call(ui, Wi.e).matches)) return !1;
+       const Qi = vi.getBoundingClientRect(),
+         zi = function(ii) {
+           const ui = ii.querySelector(".BagKey"),
+             Ui = ui.offsetHeight;
+           if (0 === Ui) return null;
+           const ei = ii.getBoundingClientRect(),
+             Ri = Math.max(0, ui.getBoundingClientRect().height - Ui);
+           return {
+             right: ei.right,
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L470-L474` → after: `L567-L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L567-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/108.js#L567-L588) · [Before (L470-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/108.js#L470-L474)

```diff
-           const XV = [FV.intro, ...lV(null !== (GV = VV.intro) && void 0 !== GV ? GV : [])];
-           return [`# ${FV.title}`, XV.filter(Boolean).join("\n\n"), ...IV].join("\n\n") + "\n"
-         }
- 
-         function GG(VV, GV, FV) {
+         }(Si);
+       if (0 === Qi.width || null === zi) return !1;
+       const Yi = Di.getBoundingClientRect(),
+         di = Si.getBoundingClientRect().top,
+         ti = (0, mi.x)(Pi),
+         Ti = Xi({
+           slotsLeft: Yi.left,
+           slotsRight: Yi.right,
+           width: Qi.width,
+           height: Qi.height,
+           roomWidth: vi.offsetWidth || Qi.width,
+           roomHeight: vi.offsetHeight || Qi.height,
+           zoneRight: (0, mi.m)(ii),
+           rowTop: di,
+           obstacles: [],
+           endRight: zi.right,
+ ... (6 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L476-L493` → after: `L590-L715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L590-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/108.js#L590-L715) · [Before (L476-L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/108.js#L476-L493)

```diff
-           const lV = null !== (kV = null === (iV = FV.source) || void 0 === iV ? void 0 : iV.call(FV, VV)) && void 0 !== kV ? kV : hV(VV),
-             fV = [VV.doc, ...GV].filter((VV => VV.length > 0)).map((VV => cV(VV, FV.functionNames)));
-           return [`### ${VV.names.join(", ")}`, `\`\`\`wgsl\n${lV}\n\`\`\``, ...fV].join("\n\n")
-         }
-         const FG = new WeakMap;
- 
-         function kG(VV) {
-           let GV = FG.get(VV);
-           if (!GV) {
-             GV = {
-               intro: [],
-               cards: []
-             };
-             for (const FV of VV.blocks) "heading" === FV.kind && 3 === FV.level ? GV.cards.push({
-               heading: FV,
-               blocks: []
- ... (2 more removed lines; see GitHub link above)
+           return (0, mi.q)(Oi, Pi, {
+             ...ii,
+             rowTop: di,
+             obstacles: ti
+           }, `end ${Math.round(zi.bottom-ii.besideBottom)}:${Math.round(ii.right-ii.left)}x${Math.round(ii.height)}`, !(null !== (ui = ii.judge) && void 0 !== ui && ui) && !(null !== (Ui = null === Zi || void 0 === Zi ? void 0 : Zi.overSlots) && void 0 !== Ui && Ui))
+         }));
+       return qi(Pi, Zi, Ti)
+     }
+ 
+     function qi(ii, ui, Ui) {
+       var ei;
+       si.set(ii, Ui), (null === ui || void 0 === ui ? void 0 : ui.overSlots) !== Ui.overSlots && ii.classList.toggle("ShopOverSlots", Ui.overSlots);
+       return (0, mi.I)(ii, ui, Ui, {
+         shift: "--touch-shop-above-shift",
+         riseClass: "ShopAboveUp",
+         rise: "--touch-shop-above-rise"
+ ... (110 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L495-L1021` → after: `L717-L809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L717-L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/108.js#L717-L809) · [Before (L495-L1021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/108.js#L495-L1021)

```diff
-           return GV
-         }
- 
-         function iG(VV, GV, FV) {
-           return VV.toLowerCase().includes(FV) || GV.some((VV => (0, DV.k)(VV).toLowerCase().includes(FV)))
-         }
- 
-         function lG(VV, GV) {
-           const {
-             cards: FV
-           } = kG(VV);
-           return !GV || VV.heading.text.toLowerCase().includes(GV) ? FV : FV.filter((VV => iG(VV.heading.text, VV.blocks, GV)))
-         }
-         const fG = "shaders",
-           KG = "shaders";
-         let yG = null;
- ... (511 more removed lines; see GitHub link above)
+         }(Ui, Ii) : null;
+         if (vi) return vi;
+         if ("drawn" === Gi) {
+           var Si;
+           const ii = (null !== (Si = Ui.querySelector(".JoystickBase")) && void 0 !== Si ? Si : Ui).getBoundingClientRect();
+           return ii.width > 0 ? (0, ei.j)(ii) : null
+         }
+         const Pi = parseFloat(Ui.style.width);
+         if (!(Pi > 0)) return null;
+         const Di = Ii.left + .15 * ui.innerWidth,
+           Zi = Ii.top + .5 * ui.innerHeight;
+         return {
+           left: Di,
+           top: Zi,
+           right: Di + Pi,
+           bottom: Zi + Pi
+ ... (77 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1023-L1025` → after: `L811-L812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L811-L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/108.js#L811-L812) · [Before (L1023-L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/108.js#L1023-L1025)

```diff
-             title: "Systems",
-             section: "codeApi",
-             pageIds: ["meshEntities", "qte", "dialogueVoices"]
+             x: 0,
+             y: ui.bottom - ii.top
```

#### 18. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1027-L1029` → after: `L814-L815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L814-L815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/108.js#L814-L815) · [Before (L1027-L1029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/108.js#L1027-L1029)

```diff
-             title: "Assets",
-             section: "codeApi",
-             pageIds: ["particles", "sounds", "icons", "skins", "blockNames", "itemNames"]
+             x: ui.left - ii.right,
+             y: 0
```

#### 19. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1031-L1055` → after: `L817-L820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L817-L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/108.js#L817-L820) · [Before (L1031-L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/108.js#L1031-L1055)

```diff
-             title: "Shaders",
-             section: "shaders",
-             pageIds: qG.filter((VV => "shaders" === VV.section)).map((VV => VV.id))
-           }];
- 
-         function TG(VV) {
-           return qG.find((GV => GV.id === VV))
-         }
-         const cG = new Map;
- 
-         function pG(VV) {
-           let GV = cG.get(VV.id);
-           return GV || (GV = (0, DV.z)(VV.markdown, "changelog" === VV.layout ? 3 : 2), cG.set(VV.id, GV)), GV
-         }
- 
-         function aG(VV, GV) {
- ... (9 more removed lines; see GitHub link above)
+             x: ui.right - ii.left,
+             y: 0
+           }])).sort(((ii, ui) => Math.abs(ii.x) + Math.abs(ii.y) - (Math.abs(ui.x) + Math.abs(ui.y)))),
+           Di = ii => {
```

#### 20. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1057-L1078` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/108.js#L822) · [Before (L1057-L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/108.js#L1057-L1078)

```diff
-             if (VV.sourceAnchor === iV) return {
-               page: VV,
-               anchor: ""
-             };
-             if (aG(VV, iV)) return {
-               page: VV,
-               anchor: iV
-             }
-           }
-           return {
-             page: kV,
-             anchor: iV
-           }
-         }
-         const mG = {
-           Examples: {
- ... (6 more removed lines; see GitHub link above)
+             return ui.left >= Ui.left && ui.top >= Ui.top && ui.right <= Ui.right && ui.bottom <= Ui.bottom
```

#### 21. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1080-L1115` → after: `L824-L968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L824-L968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/108.js#L824-L968) · [Before (L1080-L1115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/108.js#L1080-L1115)

```diff
-           "Glossary-of-Referenced-Types": {
-             pageId: "types",
-             anchor: ""
-           }
-         };
- 
-         function DG(VV, GV) {
-           let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
-           const kV = GV.slug ? `${VV}/${GV.slug}` : VV;
-           return FV ? `${kV}#${FV}` : kV
-         }
-         var CG = FV(7818);
-         const UG = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
-           JG = new Set(["GameApi", "Console", "_TypeOf"]),
-           EG = 4;
- 
- ... (20 more removed lines; see GitHub link above)
+           Zi = null !== (mi = null !== (li = null !== (Gi = Pi.find((ii => Si(Ii, ii) && Di(ii) && Si(Ri, ii) && Si(Wi, ii)))) && void 0 !== Gi ? Gi : Pi.find((ii => Si(Ii, ii) && Di(ii) && Si(Ri, ii)))) && void 0 !== li ? li : Pi.find(Di)) && void 0 !== mi ? mi : Pi[0];
+         return {
+           x: Math.round(Zi.x),
+           y: Math.round(Zi.y)
+         }
+       }(ti, (si ? [(ni = si, {
+         box: ni,
+         gap: Ri.c
+       })] : []).concat((0, ei.v)(ii.querySelectorAll(Qi)).map(vi)), ji, gi, ki.concat((0, ei.v)(ii.querySelectorAll(zi)))))
+     }
+   },
+   7969: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => Pi,
+       f: () => Di,
+       i: () => Zi,
+ ... (129 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1117-L1255` → after: `L970-L985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L970-L985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/108.js#L970-L985) · [Before (L1117-L1255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/108.js#L1117-L1255)

```diff
-         }
- 
-         function ZG(VV) {
-           var GV;
-           const FV = VV.split("\n"),
-             kV = FV.flatMap(((VV, GV) => UG.test(VV) ? [GV] : []));
-           let iV = rG(FV.slice(0, null !== (GV = kV[0]) && void 0 !== GV ? GV : FV.length)).doc;
-           return kV.map(((VV, GV) => {
-             var lV;
-             const fV = rG(FV.slice(VV, null !== (lV = kV[GV + 1]) && void 0 !== lV ? lV : FV.length)),
-               KV = {
-                 name: FV[VV].match(UG)[1],
-                 doc: iV,
-                 lines: fV.lines
-               };
-             return iV = fV.doc, KV
- ... (123 more removed lines; see GitHub link above)
+         }));
+         if (ei.every((ii => {
+             let {
+               face: ui
+             } = ii;
+             return null === ui
+           }))) return null;
+         const Ri = [...ii.querySelectorAll(":scope > .TouchKeyHit")].filter((ii => ii.classList.contains("BoostKey") || !ui.some((ui => ii.classList.contains(`TouchSlot${ui}`))))).map(Pi),
+           mi = [...ii.ownerDocument.querySelectorAll(Di)].map(Si);
+         return function(ii, ui) {
+           const Ui = [...ui],
+             ei = [],
+             Ri = [];
+           for (const {
+               face: li,
+               slot: Ii
```

#### 23. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1257` → after: `L987-L999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L987-L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/108.js#L987-L999) · [Before (L1257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/108.js#L1257)

```diff
-             for (const [VV, GV] of(nG ??= HG(CG.default), nG)) sG.has(VV) || sG.set(VV, GV)
+             of ii) null !== li && (Ui.some((ii => (0, Wi.o)(li, ii, Gi.d))) ? Ri.push(Ii) : (ei.push(Ii), Ui.push(li)));
+           const mi = [...ei, ...Ri];
+           return ii.map((ii => {
+             let {
+               slot: ui,
+               face: Ui
+             } = ii;
+             return null === Ui ? ui : mi.shift()
+           }))
+         }(ei, [...Ri, ...mi].filter((ii => null !== ii)))
+       } finally {
+         for (const {
+             probe: ii
```

#### 24. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1259-L1286` → after: `L1001-L1246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1001-L1246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/108.js#L1001-L1246) · [Before (L1259-L1286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/108.js#L1259-L1286)

```diff
-           return sG
-         }
-         const bG = {
-             BlockName: "blockNames",
-             BlockNameOrId: "blockNames",
-             ItemName: "itemNames",
-             Song: "sounds",
-             ParticlePresetId: "particles",
-             PlayerPose: "skins",
-             IngameIconName: "icons",
-             ClientOptions: "clientOptions",
-             ClientOption: "clientOptions",
-             OtherEntitySettings: "entitySettings",
-             OtherEntitySetting: "entitySettings",
-             MobSettings: "mobSettings",
-             MobSetting: "mobSettings",
- ... (12 more removed lines; see GitHub link above)
+           of Ui) ii.remove()
+       }
+     }
+ 
+     function Xi(ii, ui) {
+       const [Ui, Wi] = (0, ei.useState)((() => (0, li.q)(ii)));
+       return (0, ei.useLayoutEffect)((() => {
+         var Ui;
+         const ei = ui.current;
+         if (!ei) return;
+         const Gi = (0, li.q)(ii),
+           vi = () => {
+             const ii = Zi(ei, Gi);
+             Wi((ui => {
+               const Ui = null !== ii && void 0 !== ii ? ii : ui.length === Gi.length ? ui : Gi;
+               return Ui.join() === ui.join() ? ui : Ui
+ ... (230 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1288-L1301` → after: `L1248-L1252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1248-L1252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/108.js#L1248-L1252) · [Before (L1288-L1301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/108.js#L1288-L1301)

```diff
-             for (const GV of qG)
-               if (GV.section === VV)
-                 for (const VV of pG(GV).sections)
-                   if (RG(GV.layout)) FV(VV.heading.text, {
-                     pageId: GV.id,
-                     anchor: VV.heading.anchor
-                   });
-                   else if ("wgsl" === GV.layout)
-               for (const kV of kG(VV).cards)
-                 for (const VV of kV.heading.text.split(", ")) FV(VV, {
-                   pageId: GV.id,
-                   anchor: kV.heading.anchor
-                 });
-             hG.set(VV, GV)
+           return Wi && {
+             left: Wi.left + mi,
+             top: Wi.top + li,
+             right: Wi.right + mi,
+             bottom: Wi.bottom + li
```

#### 26. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1303-L1401` → after: `L1254-L1428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1254-L1428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/108.js#L1254-L1428) · [Before (L1303-L1401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/108.js#L1303-L1401)

```diff
-           return GV
-         }
- 
-         function VF(VV) {
-           let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "codeApi";
-           const FV = "shaders" === GV ? /^!?([A-Za-z_]\w*)(?:<[^>]*>)?(?:\(.*\))?(?:\.\w+)*$/ : /^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/,
-             kV = VV.trim().match(FV);
-           return kV ? QG(GV).get(kV[1]) : void 0
-         }
-         var GF = FV(1672);
-         const FF = (0, kV.createContext)("/docs"),
-           kF = (0, kV.createContext)("codeApi"),
-           iF = (0, kV.createContext)(null),
-           lF = (0, kV.createContext)(!1),
-           fF = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;
- 
- ... (83 more removed lines; see GitHub link above)
+         };
+         return ii.flatMap((ii => {
+           const mi = ui[ii];
+           if ("inventory" !== ii || !mi || mi.right - mi.left <= Ui.right - Ui.left && mi.bottom - mi.top <= Ui.bottom - Ui.top) return [ii];
+           const [li, Gi] = [Wi("shop"), Wi("bag")];
+           return li && Gi && !(0, ei.o)(li, Gi, 0) ? ["shop", "bag"].filter(Ri) : [ii]
+         }))
+       },
+       Yi = new Map([
+         ["cluster", Si],
+         ["inventory", Pi]
+       ]),
+       di = function(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return {
+           id: ii,
+ ... (159 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1403` → after: `L1430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/108.js#L1430) · [Before (L1403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/108.js#L1403)

```diff
-             text: GV
+             id: Ui
```

#### 28. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1405-L8027` → after: `L1432-L1459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1432-L1459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/108.js#L1432-L1459) · [Before (L1405-L8027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/108.js#L1405-L8027)

```diff
-           const FV = [];
-           let iV = 0;
-           for (const kV of GV.matchAll(DV.h)) {
-             kV.index > iV && FV.push(...IF(GV.slice(iV, kV.index)));
-             const [, VV, lV, fV, KV, yV] = kV;
-             VV ? FV.push((0, jV.jsx)(XF, {
-               code: (0, DV.n)(VV, lV)
-             })) : fV ? FV.push((0, jV.jsx)("strong", {
-               children: (0, jV.jsx)(MF, {
-                 text: fV
-               })
-             })) : FV.push((0, jV.jsx)(dF, {
-               href: yV,
-               children: (0, jV.jsx)(MF, {
-                 text: KV
-               })
- ... (6607 more removed lines; see GitHub link above)
+           return Pi ? Pi.has(Ui) && !vi(Ui) : Ui === ii
+         })),
+         Zi = new Set;
+       for (const Ri of ui) Ri.id === ii || null !== Pi && void 0 !== Pi && Pi.has(Ri.id) || Zi.has(Ri.id) || vi(Ri.id) || Gi.has(Ri.id) || Di.some((ii => {
+         let {
+           id: ui,
+           box: Wi
+         } = ii;
+         return !Ii(ui, Ri.id, Ui, mi) && (Si(ui) || Si(Ri.id)) && (0, ei.o)(Wi, Ri.box, li)
+       })) && Zi.add(Ri.id);
+       return [...Zi]
+     }
+   },
+   7894: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => ei
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/109.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/109.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df)

#### 1. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/109.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/109.js#L2)

```diff
- export const ids = [109];
+ export const ids = [109, 122, 133];
```

#### 2. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L4-L480` → after: `L4-L1103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L4-L1103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/109.js#L4-L1103) · [Before (L4-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/109.js#L4-L480)

```diff
-   42451: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => iV,
-       g: () => kV
-     });
-     const kV = 3,
-       iV = {
-         recording: !1,
-         clipping: !1,
-         hasClipBuffer: !1,
-         seconds: 0
-       }
-   },
-   42459: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => lV,
- ... (461 more removed lines; see GitHub link above)
+     8012: (ii, ui, Ui) => {
+         Ui.r(ui), Ui.d(ui, {
+           default: () => Gl
+         });
+         var ei = Ui(80),
+           Ri = Ui(1320),
+           Wi = Ui.n(Ri),
+           mi = Ui(2017),
+           li = Ui(2020),
+           Gi = Ui(22),
+           Ii = Ui(96),
+           vi = Ui(8017),
+           Si = Ui(8029),
+           Pi = Ui(8034),
+           Di = Ui(5711),
+           Zi = Ui(1366);
+ ... (1084 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L482-L495` → after: `L1105-L1888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR1105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L1105-L1888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/109.js#L1105-L1888) · [Before (L482-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/109.js#L482-L495)

```diff
-           iV !== GV && (GV = iV, VV(kV.f.UiCapture, kV.w.Keyboard, 0, 0, iV ? kV.w.Keyboard : 0))
-         },
-         iV = VV => {
-           FV(VV.target)
-         },
-         lV = VV => {
-           FV(VV.relatedTarget)
-         },
-         KV = () => {
-           FV(document.activeElement)
-         },
-         yV = {
-           capture: !0,
-           passive: !0
+           if (null === (ui = Ui.at(-1)) || void 0 === ui || !ui.trimEnd().endsWith("*/")) return {
+             lines: Ui,
+             doc: ""
+           };
+           const ei = Ui.findLastIndex((ii => ii.startsWith("/**")));
+           return -1 === ei ? {
+             lines: Ui,
+             doc: ""
+           } : {
+             lines: cu(Ui.slice(0, ei)),
+             doc: Ui.slice(ei).join("\n")
+           }
+         }
+ 
+         function Fu(ii) {
+           var ui;
+ ... (768 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L497-L523` → after: `L1890-L8695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR1890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L1890-L8695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/109.js#L1890-L8695) · [Before (L497-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/109.js#L497-L523)

```diff
-       return document.addEventListener("focusin", iV, yV), document.addEventListener("focusout", lV, yV), document.addEventListener("keydown", KV, yV), FV(document.activeElement), () => {
-         document.removeEventListener("focusin", iV, yV), document.removeEventListener("focusout", lV, yV), document.removeEventListener("keydown", KV, yV)
-       }
-     }
-     const yV = new Map;
- 
-     function IV(VV, GV) {
-       var FV;
-       let kV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
-       yV.set(kV, (null !== (FV = yV.get(kV)) && void 0 !== FV ? FV : 0) & ~VV | GV & VV);
-       let lV = 0;
-       for (const iV of yV.values()) lV |= iV;
-       return (0, iV.B)(VV, lV & VV)
-     }
-   },
-   9924: (VV, GV, FV) => {
- ... (11 more removed lines; see GitHub link above)
+ 
+         function bU(ii) {
+           let ui = "";
+           for (let Ri = 0; Ri < ii.length; Ri++) {
+             const Wi = ii[Ri];
+             if ("\\" === Wi) {
+               var Ui;
+               const ei = null !== (Ui = ii[Ri + 1]) && void 0 !== Ui ? Ui : "";
+               ui += "'" === ei ? "'" : Wi + ei, Ri++
+             } else if ('"' === Wi) ui += '\\"';
+             else {
+               var ei;
+               ui += null !== (ei = MU[Wi]) && void 0 !== ei ? ei : Wi
+             }
+           }
+           return `"${ui}"`
+ ... (6790 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/110.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/110.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a)

#### 1. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L2)

```diff
- export const ids = [110, 292, 308];
+ export const ids = [110];
```

#### 2. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L4)

```diff
-   7742: (VV, GV, FV) => {
+   42439: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6-L11` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L6-L7) · [Before (L6-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L6-L11)

```diff
-       e: () => KV,
-       i: () => yV,
-       l: () => MV,
-       m: () => fV,
-       o: () => LV,
-       q: () => jV
+       c: () => Ri,
+       d: () => ei
```

#### 4. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L13-L76` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L9-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L9-L15) · [Before (L13-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L13-L76)

```diff
-     var kV = FV(1837),
-       iV = FV(7746);
-     const lV = "skyblock_hub";
- 
-     function fV() {
-       var VV;
-       const GV = (0, kV.b)();
-       return GV.gameNameWithVariation !== lV || null === GV.websocketUrl ? null : `${GV.websocketUrl} ${null!==(VV=GV.lobbyName)&&void 0!==VV?VV:""}`
-     }
-     const KV = new Map([
-         ["richest", "rich"],
-         ["skill_level_v2_foraging", "forag"],
-         ["skill_level_v2_combat", "combat"],
-         ["skill_level_v2_mining", "mining"],
-         ["skill_level_v2_farming", "farm"],
-         ["skill_level_v2_fishing", "fish"]
- ... (48 more removed lines; see GitHub link above)
+     const ei = 3,
+       Ri = {
+         recording: !1,
+         clipping: !1,
+         hasClipBuffer: !1,
+         seconds: 0
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L78` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L17) · [Before (L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L78)

```diff
-   41633: (VV, GV, FV) => {
+   42444: (ii, ui, Ui) => {
```

#### 6. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L83-L139` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L22) · [Before (L83-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L83-L139)

```diff
-     var kV = FV(6319);
-     let iV = null,
-       lV = null;
- 
-     function fV() {
-       return lV ??= FV.e(303).then((() => FV(41476))).then((VV => {
-         let {
-           ITEM_SPRITES: GV,
-           ITEM_SPRITES_WITHOUT_FILE: FV,
-           ITEM_FILES_WITHOUT_SPRITE: lV
-         } = VV;
-         iV = function(VV, GV, FV) {
-           const iV = new Set,
-             lV = (0, kV.B)(GV);
-           let fV = 0;
-           for (const [kV, KV] of VV.entries()) kV === lV[fV] ? fV++ : iV.add(KV);
- ... (41 more removed lines; see GitHub link above)
+     let ei = () => null;
```

#### 7. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L142-L273` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L25) · [Before (L142-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L142-L273)

```diff
-       return dV(VV, null, "a leaderboard's rows")
-     }
- 
-     function MV(VV, GV) {
-       var FV, kV;
-       return null !== GV && void 0 !== GV ? GV : {
-         status: null !== (FV = VV.status) && void 0 !== FV ? FV : "loading",
-         entries: null !== (kV = VV.entries) && void 0 !== kV ? kV : []
-       }
-     }
- 
-     function LV(VV, GV) {
-       return "number" === typeof VV && Number.isFinite(VV) && VV > 0 ? VV : GV
-     }
- 
-     function jV(VV, GV) {
- ... (116 more removed lines; see GitHub link above)
+       ei = ii
```

#### 8. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L277-L283` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L29) · [Before (L277-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L277-L283)

```diff
-       const FV = [];
-       let kV = !1;
-       return VV.forEach(((iV, lV) => {
-         if (null !== GV && iV.value === GV.value) return void FV.push(GV.rank);
-         const fV = lV > 0 && iV.value === VV[lV - 1].value;
-         fV || (kV = 0 === lV && 1 !== iV.rank), FV.push(fV && !kV ? FV[lV - 1] : iV.rank)
-       })), FV
+       return ei(ii, ui)
```

#### 9. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L286` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L32) · [Before (L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L286)

```diff
-   41548: (VV, GV, FV) => {
+   8104: (ii, ui, Ui) => {
```

#### 10. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L290-L291` → after: `L43-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L43-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L43-L48) · [Before (L290-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L290-L291)

```diff
-       l: () => aV,
-       p: () => BV
+       j: () => Vi,
+       n: () => ni,
+       r: () => zi,
+       t: () => ti,
+       v: () => di,
+       w: () => Oi
```

#### 11. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L293-L310` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L50) · [Before (L293-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L293-L310)

```diff
-     var kV = FV(41553),
-       iV = FV(10735),
-       lV = FV(10825),
-       fV = FV(41556),
-       KV = FV(41559),
-       yV = FV(41562),
-       IV = FV(11174),
-       dV = FV(11293),
-       XV = FV(41566),
-       MV = FV(11505),
-       LV = FV(10590),
-       jV = FV(11773),
-       RV = FV(41575),
-       eV = FV(41579),
-       gV = FV(11797),
-       YV = FV(41584),
- ... (2 more removed lines; see GitHub link above)
+     var ei = Ui(8113);
```

#### 12. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L312-L351` → after: `L52-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L52-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L52-L56) · [Before (L312-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L312-L351)

```diff
-         redTeam: lV.c,
-         blueTeam: eV.i,
-         greenTeam: wV.i,
-         yellowTeam: gV.e,
-         cyanTeam: yV.e,
-         whiteTeam: LV.faPlus,
-         pinkTeam: dV.e,
-         grayTeam: XV.d,
-         blackTeam: RV.f,
-         orangeTeam: YV.g,
-         lilacTeam: fV.g,
-         purpleTeam: MV.i,
-         magentaTeam: KV.f,
-         brownTeam: kV.g,
-         limeTeam: iV.faBolt,
-         lightGrayTeam: IV.f,
- ... (24 more removed lines; see GitHub link above)
+       lockPointer: () => !1,
+       unlockPointer: () => {},
+       leaveGame: () => {}
+     };
+     let Wi = Ri;
```

#### 13. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L354-L357` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L59) · [Before (L354-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L354-L357)

```diff
-       if (VV !== TV) {
-         TV = VV;
-         for (const VV of cV) VV()
-       }
+       Wi = null !== ii && void 0 !== ii ? ii : Ri
```

#### 14. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L360-L362` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L62-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L62-L63) · [Before (L360-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L360-L362)

```diff
-     function aV(VV) {
-       var GV;
-       return "string" === typeof VV && TV && null !== (GV = AV.get(VV.toLowerCase())) && void 0 !== GV ? GV : null
+     function li() {
+       return Wi
```

#### 15. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L384-L389` → after: `L81-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L81-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L81-L85) · [Before (L384-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L384-L389)

```diff
-     function KV(VV) {
-       const [GV, FV, , , kV] = VV.icon;
-       return {
-         width: GV,
-         height: FV,
-         path: "string" === typeof kV ? kV : kV.join(" ")
+     function Yi(ii, ui) {
+       for (const ei of Gi) try {
+         ei(ii)
+       } catch (Ui) {
+         ui(Ui)
```

#### 16. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L397-L398` → after: `L90-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L90-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L90-L92) · [Before (L397-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L397-L398)

```diff
-       var GV;
-       return null !== (GV = yV.get(VV)) && void 0 !== GV ? GV : null
+       return Ii.add(ii), () => {
+         Ii.delete(ii)
+       }
```

#### 17. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L403-L512` → after: `L96-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L96-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L96-L101) · [Before (L403-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L403-L512)

```diff
-       return dV.has(VV) && !GV(VV)
-     }
- 
-     function MV() {
-       return void 0 !== (0, fV.j)("brands") && void 0 !== (0, fV.j)("solid")
-     }
- 
-     function LV(VV) {
-       const GV = (0, fV.h)(VV, (0, fV.k)(VV));
-       return GV ? KV(GV) : null
-     }
-   },
-   41607: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => dV,
-       f: () => yV,
- ... (94 more removed lines; see GitHub link above)
+       const Ui = vi < 0 ? 0 : ii - vi;
+       vi = ii;
+       for (const Ri of Ii) try {
+         Ri(Ui)
+       } catch (ei) {
+         ui(ei)
```

#### 18. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L629-L639` → after: `L112-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L112-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L112-L114) · [Before (L629-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L629-L639)

```diff
-       if (VV === HV) return;
-       const GV = HV;
-       HV = VV,
-         function(VV) {
-           if (cV) return !0;
-           const GV = VV.flatMap((VV => null === VV ? [] : [(0, jV.$b)(VV)]));
-           for (const FV of TV)
-             for (const VV of GV)
-               if (FV.includes(VV)) return !0;
-           return !1
-         }([GV, VV]) && bV()
+       return Pi.add(ii), () => {
+         Pi.delete(ii)
+       }
```

#### 19. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L643-L644` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L119) · [Before (L643-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L643-L644)

```diff
-       if ("none" === xV || null === VV) return;
-       VV(vV, "all" === xV ? 0 : SV, new Uint8Array(0)) && (xV = "none")
+       Ti += ii
```

#### 20. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L693` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L123-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L123-L124) · [Before (L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L693)

```diff
-       (0, pV.f)().catch((() => {}))
+       const ii = Ti;
+       return Ti = 0, ii
```

#### 21. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L697-L757` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L128-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L128-L129) · [Before (L697-L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L697-L757)

```diff
-       return fG.has(VV) ? lG(`icon:${VV}`, (async () => {
-         var GV, FV;
-         return null !== (GV = null === (FV = (0, LV.g)()) || void 0 === FV ? void 0 : FV.textureUrl(VV)) && void 0 !== GV ? GV : (await (0, pV.e)()).ingameIconUrl(VV)
-       })) : null
-     }
-     let dG = "unasked";
-     const XG = {
-       get canSeeRealPlayerNames() {
-         return dV.featureFlags.canSeeRealPlayerNames
-       },
-       get canSeePlayerWrittenText() {
-         return dV.featureFlags.canSeePlayerWrittenText
-       },
-       get localPlayerDbId() {
-         return HV
-       },
- ... (45 more removed lines; see GitHub link above)
+       return Xi.add(ii), () => {
+         Xi.delete(ii)
```

#### 22. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L771-L819` → after: `L134-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L134-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L134-L135) · [Before (L771-L819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L771-L819)

```diff
-       return ["pl", "ru", "tr", "uk", "vi"].includes(VV)
-     }
-     FV.d(GV, {
-       d: () => lV,
-       h: () => kV,
-       j: () => iV
-     })
-   },
-   41527: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => kV
-     });
-     const kV = {
-       Nametag: 1,
-       MultilineText: 2,
-       Board: 3,
- ... (33 more removed lines; see GitHub link above)
+       return Qi.add(ii), () => {
+         Qi.delete(ii)
```

#### 23. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L852-L858` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L139-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L139-L140) · [Before (L852-L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L852-L858)

```diff
-     function oV(VV) {
-       return YV(VV) ? VV : void 0
-     }
- 
-     function OV(VV) {
-       const GV = "number" === typeof VV ? dV.F[VV] : VV;
-       return "string" === typeof GV && Object.hasOwn(dV.o, GV) ? dV.o[GV] : void 0
+     function ji() {
+       Di = 0, Zi = 0, vi = -1
```

#### 24. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L862` → after: `L144-L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L144-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L144-L147) · [Before (L862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L862)

```diff
-       return "string" === typeof VV ? VV : YV(VV) ? "string" === typeof VV.translationKey ? GV.translate(VV.translationKey, VV.params).map((VV => "string" === typeof VV ? VV : VV.icon)).join("") : "string" === typeof VV.entityName ? GV.shownPlayerName(VV.entityName) : "" : void 0 … [truncated]
+       if ("paced" === ii) return Zi += ui, null;
+       if ("drawn" !== ii && "skipped" !== ii) return null;
+       const Ui = ui + Zi;
+       return Zi = 0, Ui
```

#### 25. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L866-L895` → after: `L151-L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L151-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L151-L157) · [Before (L866-L895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L866-L895)

```diff
-       if (!Array.isArray(VV)) return [];
-       const iV = [];
-       for (const dV of VV) {
-         var lV, fV, KV, yV, IV;
-         if (YV(dV) && "chatTag" in dV) {
-           iV.push({
-             kind: "rank",
-             rank: dV
-           });
-           continue
-         }
-         if (YV(dV) && "icon" in dV && !("mainRGB" in dV)) {
-           const VV = oV(dV.style);
-           iV.push({
-             kind: "icon",
-             icon: String(dV.icon),
- ... (14 more removed lines; see GitHub link above)
+       const Wi = (0, ei.k)(ui),
+         mi = ii > 0 ? performance.now() : 0;
+       for (let ei = 0; ei < ii; ei++)
+         for (const ii of Xi) try {
+           ii()
+         } catch (li) {
+           Ri(li)
```

#### 26. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L897-L925` → after: `L159-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L159-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L159-L163) · [Before (L897-L925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L897-L925)

```diff
-         let VV, LV;
-         YV(dV) && (0, XV.Zb)(dV) ? (VV = FV.keyBindingText(String(dV.action)), LV = oV(dV.style)) : YV(dV) && "str" in dV ? (VV = dV.str, LV = oV(dV.style)) : (VV = dV, LV = YV(dV) && "entityName" in dV ? {
-           color: (0, XV.Oc)(oV(dV.style))
-         } : void 0);
-         const jV = wV(null === (lV = LV) || void 0 === lV ? void 0 : lV.fontSize, GV),
-           eV = null !== (fV = (0, XV.Oc)(LV)) && void 0 !== fV ? fV : kV,
-           gV = {
-             fontWeight: null === (KV = LV) || void 0 === KV ? void 0 : KV.fontWeight,
-             fontStyle: null === (yV = LV) || void 0 === yV ? void 0 : yV.fontStyle
-           },
-           OV = (0, MV.i)(null === (IV = LV) || void 0 === IV ? void 0 : IV.opacity);
-         if (YV(VV) && "string" === typeof VV.translationKey) {
-           const GV = FV.translate(VV.translationKey, VV.params);
-           if (GV.some((VV => "string" !== typeof VV))) {
-             for (const VV of GV) iV.push("string" === typeof VV ? {
-               kind: "text",
- ... (13 more removed lines; see GitHub link above)
+       if (ii > 0 && qi(performance.now() - mi), null !== Ui) {
+         for (const ii of Si) try {
+           ii(Ui)
+         } catch (li) {
+           Ri(li)
```

#### 27. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L927-L934` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L165) · [Before (L927-L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L927-L934)

```diff
-         iV.push({
-           kind: "text",
-           text: tV(VV, FV),
-           size: jV,
-           colour: eV,
-           face: gV,
-           opacity: OV
-         })
+         Di += Ui
```

#### 28. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L936-L970` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L167) · [Before (L936-L970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L936-L970)

```diff
-       return iV
-     }
- 
-     function AV(VV) {
-       return void 0 !== VV && "rank" !== VV.kind
-     }
- 
-     function TV(VV, GV) {
-       const FV = AV(VV),
-         kV = AV(GV);
-       return void 0 === VV && !kV || !FV && void 0 === GV ? 0 : FV !== kV ? .5 * RV.HORIZONTAL_PADDING : 0
-     }
- 
-     function cV(VV) {
-       return "bar" === VV.kind ? VV.height : "rank" === VV.kind ? RV.DEFAULT_FONT_SIZE : VV.size
-     }
- ... (19 more removed lines; see GitHub link above)
+       if ("drawn" === ui) {
```

#### 29. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1148-L1732` → after: `L170-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L170-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L170-L171) · [Before (L1148-L1732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L1148-L1732)

```diff
-       for (const yV of iV) {
-         lV = Math.max(lV, yV.width + 2 * RV.HORIZONTAL_PADDING), fV += yV.height + RV.LINE_SPACING;
-         for (const VV of yV.items) KV += VV.chars
-       }
-       const dV = "string" === typeof kV.backgroundColor ? kV.backgroundColor : "#22283b";
-       return {
-         width: lV,
-         height: fV,
-         chars: KV,
-         draw: (VV, GV) => {
-           const kV = [];
-           if (VV.fillStyle = dV, VV.fillRect(0, 0, lV, fV), null === GV)
-             for (const lV of iV) lV.items.length > 0 && BV(lV.items.map((VV => VV.content)), 0, lV.y, lV.height, VV, FV, kV);
-           else {
-             let lV = 0;
-             for (const fV of iV)
- ... (569 more removed lines; see GitHub link above)
+         for (const ui of Pi) try {
+           ui(ii)
```

#### 30. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1734` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L173) · [Before (L1734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L1734)

```diff
-           rG("could not count a leaderboard raster", KV)
+           Ri(li)
```

#### 31. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1736` → after: `L175-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L175-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L175-L177) · [Before (L1736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L1736)

```diff
-         return [eV, gV]
+       }
+       for (const ei of Qi) try {
+         ei(ii, Wi)
```

#### 32. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1738-L1742` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L179) · [Before (L1738-L1742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L1738-L1742)

```diff
-         rG("could not raster a text plane", KV);
-         try {
-           GV.width = 1
-         } catch {}
-         return [0, 0]
+         Ri(li)
```

#### 33. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1746-L1756` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L183) · [Before (L1746-L1756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L1746-L1756)

```diff
-   9784: (VV, GV, FV) => {
-     function kV(VV) {
-       let GV = lV[VV];
-       const FV = VV.split(" ");
-       if (FV.splice(FV.length - 2, 2), FV.length > 0) {
-         const VV = FV.join(" "),
-           kV = iV[VV];
-         kV && (GV = kV)
-       }
-       return GV
-     }
+   8140: (ii, ui, Ui) => {
```

#### 34. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1758-L1793` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L185) · [Before (L1758-L1793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L1758-L1793)

```diff
-       b: () => lV,
-       d: () => kV
-     });
-     const iV = {
-         Black: [29, 29, 33],
-         Red: [176, 46, 38],
-         Green: [94, 124, 22],
-         Brown: [131, 84, 50],
-         Blue: [60, 68, 170],
-         Purple: [137, 50, 184],
-         Cyan: [22, 156, 156],
-         "Light Gray": [157, 157, 151],
-         Gray: [71, 79, 82],
-         Pink: [243, 139, 170],
-         Lime: [128, 199, 31],
-         Yellow: [254, 216, 61],
- ... (20 more removed lines; see GitHub link above)
+       d: () => Ri,
```

#### 35. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1795` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L187) · [Before (L1795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L1795)

```diff
-       f: () => jV,
+       g: () => mi,
```

#### 36. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1797-L1802` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L189) · [Before (L1797-L1802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L1797-L1802)

```diff
-       m: () => RV,
-       p: () => oV,
-       r: () => MV,
-       t: () => tV,
-       v: () => lV,
-       w: () => dV
+       l: () => li
```

#### 37. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1888-L1891` → after: `L192-L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L192-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L192-L387) · [Before (L1888-L1891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L1888-L1891)

```diff
-       book: {
-         numLines: 13,
-         charsPerLine: 19,
-         uiFontSize: 1.95
+         Mouse1: 1,
+         Mouse2: 2,
+         Mouse3: 3,
+         "Alt+Left Click": 4,
+         F2: 5,
+         F4: 6,
+         F5: 7,
+         F8: 8,
+         F9: 9,
+         Digit0: 10,
+         Digit1: 11,
+         Digit2: 12,
+         Digit3: 13,
+         Digit4: 14,
+         Digit5: 15,
+         Digit6: 16,
+ ... (180 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1893-L1896` → after: `L389-L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L389-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L389-L452) · [Before (L1893-L1896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L1893-L1896)

```diff
-       Hf: {
-         numLines: 1,
-         charsPerLine: 19,
-         uiFontSize: 1.95
+       Ri = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustom … [truncated]
+       Wi = {
+         forward: [21, 46],
+         backward: [31, 49],
+         left: [30, 47],
+         right: [32, 48],
+         sprint: [50, 51],
+         jump: [59],
+         crouch: [52, 41, 60, 61, 62, 53],
+         "primary-fire": [1],
+         "alt-fire": [3, 22],
+         SpecialAction1: [23],
+         SpecialAction2: [33],
+         ReloadGun: [23],
+         DropItem: [20],
+         "mid-fire": [2, 4],
+ ... (48 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1898-L1922` → after: `L454-L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L454-L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L454-L462) · [Before (L1898-L1922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L1898-L1922)

```diff
-       nameTag: {
-         numLines: 1,
-         charsPerLine: 13,
-         uiFontSize: 4.6
-       }
-     };
- 
-     function tV(VV, GV) {
-       const {
-         numLines: FV,
-         charsPerLine: kV
-       } = OV[GV];
-       return qV(VV, FV, kV, !1)
-     }
- 
-     function qV(VV, GV, FV, kV, iV) {
- ... (9 more removed lines; see GitHub link above)
+       mi = {
+         jump: [188],
+         crouch: [189],
+         SwapCameraZoom: [190],
+         Zoom: [191],
+         "primary-fire": [195],
+         "alt-fire": [196]
+       },
+       li = [16]
```

#### 40. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1924` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L464) · [Before (L1924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L1924)

```diff
-   41541: (VV, GV, FV) => {
+   7912: (ii, ui, Ui) => {
```

#### 41. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1928-L1929` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L468) · [Before (L1928-L1929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L1928-L1929)

```diff
-       e: () => jV,
-       h: () => XV
+       g: () => Ii
```

#### 42. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1931-L1946` → after: `L470-L472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L470-L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L470-L472) · [Before (L1931-L1946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L1931-L1946)

```diff
-     var kV = FV(39427);
-     const iV = !1,
-       lV = 12e3,
-       fV = 101,
-       KV = kV.d,
-       yV = (() => {
-         const VV = (lV / 1e3) ** (1 / (fV - 2)),
-           GV = 1e3 / KV,
-           FV = [0, 0];
-         for (let kV = 2; kV <= fV; kV++) FV.push(FV[kV - 1] + Math.round(GV * VV ** (kV - 2)) * KV);
-         return FV
-       })();
- 
-     function IV(VV) {
-       return VV < fV ? yV[VV + 1] - yV[VV] : lV
-     }
+     var ei = Ui(4500),
+       Ri = Ui(4506);
+     const Wi = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);
```

#### 43. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1949` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L475) · [Before (L1949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L1949)

```diff
-       return VV <= fV ? yV[Math.max(VV, 1)] : yV[fV] + (VV - fV) * lV
+       return ii instanceof HTMLElement && (!!(ii.isContentEditable || ii instanceof HTMLTextAreaElement || ii instanceof HTMLSelectElement) || ii instanceof HTMLInputElement && !Wi.has(ii.type))
```

#### 44. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1953-L1960` → after: `L479-L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L479-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L479-L498) · [Before (L1953-L1960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L1953-L1960)

```diff
-       let GV;
-       if (VV >= yV[fV]) GV = fV + Math.floor((VV - yV[fV]) / lV);
-       else
-         for (GV = 1; yV[GV + 1] <= VV;) GV++;
-       return {
-         level: GV,
-         xpIntoLevel: VV - dV(GV),
-         xpForNextLevel: IV(GV)
+       let ui = null;
+       const Ui = Ui => {
+           const Ri = mi(Ui);
+           Ri !== ui && (ui = Ri, ii(ei.g.UiCapture, ei.x.Keyboard, 0, 0, Ri ? ei.x.Keyboard : 0))
+         },
+         Ri = ii => {
+           Ui(ii.target)
+         },
+         Wi = ii => {
+           Ui(ii.relatedTarget)
+         },
+         li = () => {
+           Ui(document.activeElement)
+         },
+         Gi = {
+           capture: !0,
+ ... (4 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1963-L1982` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L501) · [Before (L1963-L1982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L1963-L1982)

```diff
-     const MV = [
-         ["plain", 1],
-         ["bronze", 10],
-         ["silver", 20],
-         ["gold", 30],
-         ["diamond", 40],
-         ["emerald", 60],
-         ["amethyst", 80],
-         ["ruby", 100]
-       ],
-       LV = {
-         plain: "#959eab",
-         bronze: "#e3965a",
-         silver: "#aac6ea",
-         gold: "#f5d142",
-         diamond: "#66e6f5",
- ... (4 more removed lines; see GitHub link above)
+     const Gi = new Map;
```

#### 46. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1984-L1991` → after: `L503-L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L503-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L503-L509) · [Before (L1984-L1991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L1984-L1991)

```diff
-     function jV(VV) {
-       return LV[function(VV) {
-         var GV;
-         return (null !== (GV = MV.findLast((GV => {
-           let [, FV] = GV;
-           return VV >= FV
-         }))) && void 0 !== GV ? GV : MV[0])[0]
-       }(VV)]
+     function Ii(ii, ui) {
+       var Ui;
+       let ei = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
+       Gi.set(ei, (null !== (Ui = Gi.get(ei)) && void 0 !== Ui ? Ui : 0) & ~ii | ui & ii);
+       let Wi = 0;
+       for (const Ri of Gi.values()) Wi |= Ri;
+       return (0, Ri.w)(ii, Wi & ii)
```

#### 47. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1995` → after: `L512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L512) · [Before (L1995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L1995)

```diff
-   9778: (VV, GV, FV) => {
+   10132: (ii, ui, Ui) => {
```

#### 48. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1997-L2011` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L514-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L514-L515) · [Before (L1997-L2011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L1997-L2011)

```diff
-       b: () => kV,
-       f: () => iV
-     });
-     const kV = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
-       iV = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
-   },
-   39427: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => kV
-     });
-     const kV = 10
-   },
-   7916: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => kV
+       e: () => Ri,
+       h: () => Wi
```

#### 49. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L2013-L2019` → after: `L517-L519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L517-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/110.js#L517-L519) · [Before (L2013-L2019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/110.js#L2013-L2019)

```diff
-     const kV = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "R … [truncated]
-   },
-   41617: (VV, GV, FV) => {
-     VV.exports = FV.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
-   },
-   41624: (VV, GV, FV) => {
-     VV.exports = FV.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+     var ei = Ui(10042);
+     const Ri = "Air",
+       Wi = Object.freeze(new ei.f(Ri, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/111.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/111.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4)

#### 1. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/111.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/111.js#L2)

```diff
- export const ids = [111];
+ export const ids = [111, 279];
```

#### 2. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L4` → after: `L4-L21538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L4-L21538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/111.js#L4-L21538) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/111.js#L4)

```diff
-   7754: (VV, GV, FV) => {
+   42625: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Yi,
+       c: () => ri,
+       g: () => gi,
+       h: () => si,
+       i: () => Ti,
+       l: () => qi
+     });
+     var ei = Ui(80),
+       Ri = Ui(96),
+       Wi = Ui(4056),
+       mi = Ui(4136),
+       li = Ui(13315),
+       Gi = Ui(2616),
+       Ii = Ui(5220),
+ ... (21519 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L6` → after: `L21540-L21753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R21540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L21540-L21753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/111.js#L21540-L21753) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/111.js#L6)

```diff
-       reportCarriedGlLossWait: () => iV
+       soundManager: () => zi,
+       soundVolumes: () => Xi
+     });
+     var ei = Ui(13801),
+       Ri = Ui(8195),
+       Wi = Ui(13794),
+       mi = Ui(39007),
+       li = Ui(39046),
+       Gi = Ui(31),
+       Ii = Ui(22),
+       vi = Ui(39015),
+       Si = Ui(39018),
+       Pi = Ui(39022),
+       Di = Ui(39034),
+       Zi = Ui(39041);
+     const Xi = {
+ ... (198 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L8` → after: `L21755-L21756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R21755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L21755-L21756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/111.js#L21755-L21756) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/111.js#L8)

```diff
-     var kV = FV(6897);
+     var ei = Ui(41776);
+     let Ri = null;
```

#### 5. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L12` → after: `L21767-L21892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R21767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L21767-L21892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/111.js#L21767-L21892) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/111.js#L12)

```diff
-         (0, kV.b)(VV.message, VV.code, void 0, {}, {})
+         return ii.vx()
+       } catch (ui) {
+         return (0, ei.j)(ii, ui), !1
+       }
+     }
+   },
+   41589: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       A: () => ti,
+       E: () => qi,
+       e: () => Hi,
+       g: () => di,
+       i: () => Vi,
+       m: () => gi,
+       n: () => Oi,
+       q: () => Ti,
+ ... (110 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L14` → after: `L21894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R21894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L21894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/111.js#L21894) · [Before (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/111.js#L14)

```diff
-         console.warn("Couldn't report the last page's WebGL context wait", GV)
+         console.warn("[bloxd-previews] an after-draw callback threw", Ui)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/112.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/112.js` (96 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e)

#### 1. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L2)

```diff
- export const ids = [112];
+ export const ids = [112, 293, 310];
```

#### 2. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4-L14` → after: `L4-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L4-L20) · [Before (L4-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L4-L14)

```diff
-   7767: VV => {
-     function GV(VV) {
-       return VV instanceof Map ? VV.clear = VV.delete = VV.set = function() {
-         throw new Error("map is read-only")
-       } : VV instanceof Set && (VV.add = VV.clear = VV.delete = function() {
-         throw new Error("set is read-only")
-       }), Object.freeze(VV), Object.getOwnPropertyNames(VV).forEach((FV => {
-         const kV = VV[FV],
-           iV = typeof kV;
-         "object" !== iV && "function" !== iV || Object.isFrozen(kV) || GV(kV)
-       })), VV
+   7989: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => li,
+       h: () => Gi,
+       j: () => Pi,
+       m: () => mi,
+       o: () => Di,
+       q: () => Zi
+     });
+     var ei = Ui(1771),
+       Ri = Ui(7992);
+     const Wi = "skyblock_hub";
+ 
+     function mi() {
+       var ii;
+       const ui = (0, ei.b)();
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16-L22` → after: `L22-L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L22-L105) · [Before (L16-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L16-L22)

```diff
-     class FV {
-       constructor(VV) {
-         void 0 === VV.data && (VV.data = {}), this.data = VV.data, this.isMatchIgnored = !1
-       }
-       ignoreMatch() {
-         this.isMatchIgnored = !0
-       }
+     const li = new Map([
+         ["richest", "rich"],
+         ["skill_level_v2_foraging", "forag"],
+         ["skill_level_v2_combat", "combat"],
+         ["skill_level_v2_mining", "mining"],
+         ["skill_level_v2_farming", "farm"],
+         ["skill_level_v2_fishing", "fish"]
+       ]),
+       Gi = "other",
+       Ii = new Map;
+     let vi = null,
+       Si = new Map;
+ 
+     function Pi() {
+       Ii.clear(), vi = null
+     }
+ ... (68 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L26` → after: `L109-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L109-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L109-L138) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L26)

```diff
-       return VV.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
+       var ui, Ui;
+       return null !== (ui = null === (Ui = Ri) || void 0 === Ui ? void 0 : Ui.has(ii)) && void 0 !== ui && ui
+     }
+   },
+   7992: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Xi,
+       i: () => Zi,
+       j: () => Pi,
+       n: () => vi,
+       q: () => Si
+     });
+     var ei = Ui(3983),
+       Ri = Ui(171);
+     const Wi = 1024,
+       mi = 1536,
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L30-L35` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L142) · [Before (L30-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L30-L35)

```diff
-       const GV = Object.create(null);
-       for (const lV in VV) GV[lV] = VV[lV];
-       for (var FV = arguments.length, kV = new Array(FV > 1 ? FV - 1 : 0), iV = 1; iV < FV; iV++) kV[iV - 1] = arguments[iV];
-       return kV.forEach((function(VV) {
-         for (const FV in VV) GV[FV] = VV[FV]
-       })), GV
+       return vi(ii, null, "a leaderboard's rows")
```

#### 6. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L37-L40` → after: `L144-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L144-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L144-L149) · [Before (L37-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L37-L40)

```diff
-     const lV = VV => !!VV.scope;
-     class fV {
-       constructor(VV, GV) {
-         this.buffer = "", this.classPrefix = GV.classPrefix, VV.walk(this)
+ 
+     function Pi(ii, ui) {
+       var Ui, ei;
+       return null !== ui && void 0 !== ui ? ui : {
+         status: null !== (Ui = ii.status) && void 0 !== Ui ? Ui : "loading",
+         entries: null !== (ei = ii.entries) && void 0 !== ei ? ei : []
```

#### 7. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L42-L43` → after: `L151-L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L151-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L151-L170) · [Before (L42-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L42-L43)

```diff
-       addText(VV) {
-         this.buffer += kV(VV)
+     }
+ 
+     function Di(ii, ui) {
+       return "number" === typeof ii && Number.isFinite(ii) && ii > 0 ? ii : ui
+     }
+ 
+     function Zi(ii, ui) {
+       const Ui = Di(ii.size, 1);
+       let ei = Di(ii.width, Di(2.5 * Ui, 2.5)),
+         Ri = Di(ii.height, Di(3.75 * Ui, 3.75));
+       Number.isFinite(Wi * Ri / ei) && Number.isFinite(mi * ei / Ri) || (ei = 2.5, Ri = 3.75);
+       const li = Ri / ei,
+         Gi = Math.max(1, Math.min(Wi, ui / li));
+       return {
+         width: ei,
+         height: Ri,
+ ... (4 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L45-L54` → after: `L172-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L172-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L172-L252) · [Before (L45-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L45-L54)

```diff
-       openNode(VV) {
-         if (!lV(VV)) return;
-         const GV = ((VV, GV) => {
-           let {
-             prefix: FV
-           } = GV;
-           if (VV.startsWith("language:")) return VV.replace("language:", "language-");
-           if (VV.includes(".")) {
-             const GV = VV.split(".");
-             return [`${FV}${GV.shift()}`, ...GV.map(((VV, GV) => `${VV}${"_".repeat(GV+1)}`))].join(" ")
+     }
+ 
+     function Xi(ii, ui, Ui, mi, vi, Si) {
+       ii.setTransform(1, 0, 0, 1, 0, 0), ii.fillStyle = Ri.v.defaultNameTagBackground, ii.fillRect(0, 0, ui, Ui), ii.scale(ui / mi.layoutWidth, Ui / mi.layoutHeight), ii.translate((mi.layoutWidth - Wi) / 2, 0),
+         function(ii, ui, Ui, Wi) {
+           var mi, vi, Si, Pi;
+           const {
+             top: Di,
+             around: Zi,
+             showPlayerText: Xi,
+             localPlayerDbId: Yi
+           } = Ui, {
+             whiteUiText: di,
+             grayUiText: si,
+             yellowUiText: Oi
+           } = Ri.v;
+ ... (65 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L56-L60` → after: `L254-L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L254-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L254-L356) · [Before (L56-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L56-L60)

```diff
-           return `${FV}${VV}`
-         })(VV.scope, {
-           prefix: this.classPrefix
-         });
-         this.span(GV)
+           const Li = Ji + Ii * bi / 2;
+           if (null === ci) Ti(Li);
+           else {
+             const ui = null === Vi ? 0 : Vi.tied - 1,
+               Ui = `YOUR RANK #${Gi.format(ci)}${null===Vi?"":` of ${Gi.format(Vi.total)}`}`;
+             ii.font = "bold 36px 'Jetbrains Mono', monospace";
+             const ei = Math.max(20, Math.min(36, Math.floor(34560 / ii.measureText(Ui).width)));
+             ti(Ui, 512, Li - (ui > 0 ? 15 : 0), ei, Oi, 960, "center"), ui > 0 && ti(`Tied with ${Gi.format(ui)} other${1===ui?"":"s"}`, 512, Li + 24, 24, si, 960, "center")
+           }
+           if (null === Zi) return;
+           const Ci = wi + li * bi / 2;
+           if (ni) ti(`You're in the top ${ei.l}!`, 512, Ci, 40, Oi, 960, "center");
+           else if (0 === ji.length) ti("You're not on this board yet", 512, Ci, 34, si, 960, "center");
+           else
+             for (const [ei, Ri] of ji.entries()) Bi(Ri, yi[ei], wi + (ei + .5) * bi, ei % 2 === 0)
+         }(ii, vi, Si, mi.layoutHeight)
+ ... (87 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L62-L63` → after: `L358-L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L358-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L358-L367) · [Before (L62-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L62-L63)

```diff
-       closeNode(VV) {
-         lV(VV) && (this.buffer += "</span>")
+     }
+ 
+     function ji(ii) {
+       var ui;
+       return "string" === typeof ii && gi && null !== (ui = qi.get(ii.toLowerCase())) && void 0 !== ui ? ui : null
+     }
+ 
+     function ni(ii) {
+       return ri.add(ii), () => {
+         ri.delete(ii)
```

#### 11. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L65-L66` → after: `L369-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L369-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L369-L389) · [Before (L65-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L65-L66)

```diff
-       value() {
-         return this.buffer
+     }
+   },
+   41642: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => li,
+       f: () => Ii,
+       j: () => Pi,
+       n: () => Si,
+       p: () => Di
+     });
+     var ei = Ui(12222),
+       Ri = Ui(9982),
+       Wi = Ui(41650),
+       mi = Ui(1855);
+ 
+     function li(ii) {
+ ... (5 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L68-L69` → after: `L391-L512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L391-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L391-L512) · [Before (L68-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L68-L69)

```diff
-       span(VV) {
-         this.buffer += `<span class="${VV}">`
+     }
+     const Gi = new Map([
+       ["trophy", li(ei.h)]
+     ]);
+ 
+     function Ii(ii) {
+       var ui;
+       return null !== (ui = Gi.get(ii)) && void 0 !== ui ? ui : null
+     }
+     const vi = new Set(Ri.e.filter((ii => ii !== Wi.e)));
+ 
+     function Si(ii, ui) {
+       return vi.has(ii) && !ui(ii)
+     }
+ 
+     function Pi() {
+ ... (106 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L72-L75` → after: `L515-L551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L515-L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L515-L551) · [Before (L72-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L72-L75)

```diff
-     const KV = function() {
-       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-       const GV = {
-         children: []
+     const Ti = ["latin", "rest"];
+     const qi = new Set,
+       gi = new Set;
+     let ri = !1;
+     var ki = Ui(41744),
+       ji = Ui(12542),
+       ni = Ui(11927),
+       Vi = Ui(12103),
+       Hi = Ui(12246),
+       Ei = Ui(12387),
+       fi = Ui(12406),
+       Ni = Ui(12416),
+       yi = Ui(41642);
+     const Ki = {
+         youtube: ji.d,
+         "person-military-pointing": ni.e,
+ ... (21 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L77-L116` → after: `L553-L564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L553-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L553-L564) · [Before (L77-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L77-L116)

```diff
-       return Object.assign(GV, VV), GV
-     };
-     class yV {
-       constructor() {
-         this.LO = KV(), this.stack = [this.LO]
-       }
-       get top() {
-         return this.stack[this.stack.length - 1]
-       }
-       get root() {
-         return this.LO
-       }
-       add(VV) {
-         this.top.children.push(VV)
-       }
-       openNode(VV) {
- ... (24 more removed lines; see GitHub link above)
+     let Mi = null,
+       bi = 0,
+       Ji = "none";
+ 
+     function wi() {
+       return bi
+     }
+     const Bi = new Set;
+ 
+     function Li(ii) {
+       return Bi.add(ii), () => {
+         Bi.delete(ii)
```

#### 15. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L119` → after: `L567-L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L567-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L567-L579) · [Before (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L119)

```diff
-     class IV extends yV {
+ 
+     function Ci() {
+       bi++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (qi.clear(), gi.clear(), ri = !1, Ji = "all") : "none" === Ji && (Ji = "notBoards");
+       for (const ii of Bi) ii()
+     }(0, Pi.m)((() => {
+       Ci(!1)
+     })), (0, Gi.r)((() => {
+       (function() {
+         const ii = oi;
+         return oi = !1, ii
+       })() && Ci(!1)
+     }));
+     const iu = new class {
```

#### 16. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L121` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L581) · [Before (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L121)

```diff
-         super(), this.options = VV
+         this.loaded = ii, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
```

#### 17. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L123-L124` → after: `L583-L598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L583-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L583-L598) · [Before (L123-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L123-L124)

```diff
-       addText(VV) {
-         "" !== VV && this.add(VV)
+       load() {
+         if (null === this.latin) {
+           this.latin = new FontFace(Qi, `url(${(0,Xi.c)()}) format("woff2")`, {
+             unicodeRange: zi
+           }).load().then((ii => {
+             document.fonts.add(ii), this.land("latin")
+           }), ti("Latin"));
+           const ii = new FontFace(Qi, `url(${(0,Xi.e)()}) format("woff2")`, {
+             unicodeRange: Yi,
+             display: "swap"
+           });
+           document.fonts.add(ii), ii.loaded.then((() => {
+             this.land("rest")
+           }), ti("rest")), this.rest = ii, this.restWanted && ii.load()
+         }
+         return this.latin
```

#### 18. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L126-L127` → after: `L600-L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L600-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L600-L601) · [Before (L126-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L126-L127)

```diff
-       startScope(VV) {
-         this.openNode(VV)
+       land(ii) {
+         this.landed.add(ii), this.loaded(ii)
```

#### 19. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L129-L130` → after: `L603-L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L603-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L603-L604) · [Before (L129-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L129-L130)

```diff
-       endScope() {
-         this.closeNode()
+       drawsWithout(ii, ui) {
+         return !this.landed.has(ii) && ("latin" === ii || Oi.test(ui) || ui.includes("\\u"))
```

#### 20. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L132-L134` → after: `L606-L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L606-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L606-L608) · [Before (L132-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L132-L134)

```diff
-       __addSublanguage(VV, GV) {
-         const FV = VV.root;
-         GV && (FV.scope = `language:${GV}`), this.add(FV)
+       loadRest() {
+         var ii;
+         this.restWanted || (this.restWanted = !0, null === (ii = this.rest) || void 0 === ii || ii.load())
```

#### 21. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L136-L137` → after: `L610-L613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L610-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L610-L613) · [Before (L136-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L136-L137)

```diff
-       toHTML() {
-         return new fV(this, this.options).value()
+       async untilLoadedFor(ii) {
+         await this.load(), this.loadFor(ii), await document.fonts.load(`16px '${Qi}'`, ii).catch((ui => {
+           console.warn("[bloxd-wasm-client] the text font did not load for", ii, ui)
+         }))
```

#### 22. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L139-L140` → after: `L615-L616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L615-L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L615-L616) · [Before (L139-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L139-L140)

```diff
-       finalize() {
-         return this.closeAllNodes(), !0
+       loadFor(ii) {
+         !this.restWanted && Oi.test(ii) && this.loadRest()
```

#### 23. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L142` → after: `L618-L622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L618-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L618-L622) · [Before (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L142)

```diff
-     }
+     }((ii => {
+       Ci(function(ii) {
+         return qi.has(ii)
+       }(ii))
+     }));
```

#### 24. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L145` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L625) · [Before (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L145)

```diff
-       return VV ? "string" === typeof VV ? VV : VV.source : null
+       Object.assign(Ai, ii), Ai.loadsFontRest && iu.loadRest(), Ci(!1)
```

#### 25. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L149-L153` → after: `L629-L639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L629-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L629-L639) · [Before (L149-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L149-L153)

```diff
-       return jV("(?=", VV, ")")
-     }
- 
-     function MV(VV) {
-       return jV("(?:", VV, ")*")
+       if (ii === Mi) return;
+       const ui = Mi;
+       Mi = ii,
+         function(ii) {
+           if (ri) return !0;
+           const ui = ii.flatMap((ii => null === ii ? [] : [(0, Zi.jc)(ii)]));
+           for (const Ui of gi)
+             for (const ii of ui)
+               if (Ui.includes(ii)) return !0;
+           return !1
+         }([ui, ii]) && Ci()
```

#### 26. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L157` → after: `L643-L644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L643-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L643-L644) · [Before (L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L157)

```diff
-       return jV("(?:", VV, ")?")
+       if ("none" === Ji || null === ii) return;
+       ii(xi, "all" === Ji ? 0 : ai, new Uint8Array(0)) && (Ji = "none")
```

#### 27. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L161-L162` → after: `L650-L654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L650-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L650-L654) · [Before (L161-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L161-L162)

```diff
-       for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
-       return GV.map((VV => dV(VV))).join("")
+       Wu.clear();
+       for (const [ii, {
+           image: ui
+         }] of Ru) null !== ui && Wu.set(ii, ui);
+       Ru.clear(), Ci(!1)
```

#### 28. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L166-L171` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L693) · [Before (L166-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L166-L171)

```diff
-       for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
-       const kV = function(VV) {
-         const GV = VV[VV.length - 1];
-         return "object" === typeof GV && GV.constructor === Object ? (VV.splice(VV.length - 1, 1), GV) : {}
-       }(GV);
-       return "(" + (kV.capture ? "" : "?:") + GV.map((VV => dV(VV))).join("|") + ")"
+       (0, ki.e)().catch((() => {}))
```

#### 29. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L175-L197` → after: `L697-L700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L697-L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L697-L700) · [Before (L175-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L175-L197)

```diff
-       return new RegExp(VV.toString() + "|").exec("").length - 1
-     }
-     const gV = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;
- 
-     function YV(VV, GV) {
-       let {
-         joinWith: FV
-       } = GV, kV = 0;
-       return VV.map((VV => {
-         kV += 1;
-         const GV = kV;
-         let FV = dV(VV),
-           iV = "";
-         for (; FV.length > 0;) {
-           const VV = gV.exec(FV);
-           if (!VV) {
- ... (7 more removed lines; see GitHub link above)
+       return Gu.has(ii) ? lu(`icon:${ii}`, (async () => {
+         var ui, Ui;
+         return null !== (ui = null === (Ui = (0, Di.k)()) || void 0 === Ui ? void 0 : Ui.textureUrl(ii)) && void 0 !== ui ? ui : (await (0, ki.b)()).ingameIconUrl(ii)
+       })) : null
```

#### 30. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L199-L257` → after: `L702-L705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L702-L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L702-L705) · [Before (L199-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L199-L257)

```diff
-     const wV = "[a-zA-Z]\\w*",
-       oV = "[a-zA-Z_]\\w*",
-       OV = "\\b\\d+(\\.\\d+)?",
-       tV = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
-       qV = "\\b(0b[01]+)",
-       AV = {
-         EX: "\\\\[\\s\\S]",
-         relevance: 0
-       },
-       TV = {
-         scope: "string",
-         EX: "'",
-         end: "'",
-         illegal: "\\n",
-         contains: [AV]
-       },
- ... (43 more removed lines; see GitHub link above)
+     let Pu = "unasked";
+     const Du = {
+       get canSeeRealPlayerNames() {
+         return vi.featureFlags.canSeeRealPlayerNames
```

#### 31. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L259-L268` → after: `L707-L708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L707-L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L707-L708) · [Before (L259-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L259-L268)

```diff
-       JV = {
-         scope: "regexp",
-         EX: /\/(?=[^/\n]*\/)/,
-         end: /\/[gimuy]*/,
-         contains: [AV, {
-           EX: /\[/,
-           end: /\]/,
-           relevance: 0,
-           contains: [AV]
-         }]
+       get canSeePlayerWrittenText() {
+         return vi.featureFlags.canSeePlayerWrittenText
```

#### 32. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L270-L273` → after: `L710-L711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L710-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L710-L711) · [Before (L270-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L270-L273)

```diff
-       EV = {
-         scope: "title",
-         EX: wV,
-         relevance: 0
+       get localPlayerDbId() {
+         return Mi
```

#### 33. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L275-L278` → after: `L713-L716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L713-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L713-L716) · [Before (L275-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L275-L278)

```diff
-       uV = {
-         scope: "title",
-         EX: oV,
-         relevance: 0
+       shownPlayerName: ii => (0, Si.i)(ii, Ai.hiddenNames),
+       translate: (ii, ui) => {
+         const Ui = "object" === typeof ui && null !== ui ? ui : void 0;
+         return Ai.translate(ii, (0, Si.m)(Ui, Ai.hiddenNames))
```

#### 34. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L280-L303` → after: `L718-L740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L718-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L718-L740) · [Before (L280-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L280-L303)

```diff
-       rV = {
-         EX: "\\.\\s*" + oV,
-         relevance: 0
-       };
-     var ZV = Object.freeze({
-       __proto__: null,
-       APOS_STRING_MODE: TV,
-       BACKSLASH_ESCAPE: AV,
-       BINARY_NUMBER_MODE: UV,
-       BINARY_NUMBER_RE: qV,
-       COMMENT: pV,
-       C_BLOCK_COMMENT_MODE: BV,
-       C_LINE_COMMENT_MODE: aV,
-       C_NUMBER_MODE: CV,
-       C_NUMBER_RE: tV,
-       END_SAME_AS_BEGIN: function(VV) {
- ... (8 more removed lines; see GitHub link above)
+       keyBindingText: ii => Ai.keyBindingText(ii),
+       socialBadge: ii => Ai.socialBadge(ii, Ai.hiddenNames),
+       iconImage: function(ii) {
+         if (Gu.has(ii)) return Su(ii);
+         if ("unasked" === Pu && (Pu = "loading", (0, li.h)().then((() => {
+             Pu = "in", Ci(!1)
+           }), (ii => {
+             Pu = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", ii)
+           }))), "in" !== Pu) return null;
+         const ui = (0, mi.c)(ii),
+           Ui = void 0 === ui ? void 0 : (0, Wi.itemTypeNameOf)(ui);
+         if ("Gun" === Ui) return null;
+         const ei = (0, li.e)(ii),
+           Gi = void 0 !== Ui && Iu.has(Ui);
+         if (Gi && void 0 === ei) return null;
+         const Ii = void 0 !== ui && "GrayscaleArmour" === (0, Wi.itemTypeOf)(ui) || Object.hasOwn(Ri.d, ii),
+ ... (7 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L305-L312` → after: `L742-L747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L742-L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L742-L747) · [Before (L305-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L305-L312)

```diff
-       HASH_COMMENT_MODE: mV,
-       IDENT_RE: wV,
-       MATCH_NOTHING_RE: /\b\B/,
-       METHOD_GUARD: rV,
-       NUMBER_MODE: DV,
-       NUMBER_RE: OV,
-       PHRASAL_WORDS_MODE: {
-         EX: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
+       effectImage: Su,
+       rankIcon: function(ii) {
+         const ui = ci.get(ii);
+         if (ui) return ui;
+         const Ui = (0, yi.p)(ii);
+         return Ui ? (ci.set(ii, Ui), Ui) : ((0, yi.j)() ? Fi.has(ii) || (Fi.add(ii), console.warn(`[bloxd-wasm-client] unknown rank icon "${ii}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : oi = !0, null)
```

#### 36. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L314-L328` → after: `L749-L751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L749-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L749-L751) · [Before (L314-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L314-L328)

```diff
-       QUOTE_STRING_MODE: cV,
-       REGEXP_MODE: JV,
-       RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
-       SHEBANG: function() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         const GV = /^#![ ]*\//;
-         return VV.binary && (VV.EX = jV(GV, /.*\b/, VV.binary, /\b.*/)), iV({
-           scope: "meta",
-           EX: GV,
-           end: /$/,
-           relevance: 0,
-           "on:begin": (VV, GV) => {
-             0 !== VV.index && GV.ignoreMatch()
-           }
-         }, VV)
+       isItemName: ii => void 0 !== (0, mi.c)(ii),
+       glyphsShown: ii => {
+         iu.loadFor(ii)
```

#### 37. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L330-L336` → after: `L753-L763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L753-L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L753-L763) · [Before (L330-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L330-L336)

```diff
-       TITLE_MODE: EV,
-       UNDERSCORE_IDENT_RE: oV,
-       UNDERSCORE_TITLE_MODE: uV
-     });
- 
-     function WV(VV, GV) {
-       "." === VV.input[VV.index - 1] && GV.ignoreMatch()
+       boardDrawn: (ii, ui) => {
+         ! function(ii, ui, Ui) {
+           for (const ei of Ti) Ui.drawsWithout(ei, ii) && qi.add(ei);
+           !ui || ri || gi.has(ii) || (gi.add(ii), gi.size > 64 && (gi.clear(), ri = !0))
+         }(ii, ui, iu)
+       }
+     }
+   },
+   41730: (ii, ui, Ui) => {
+     function ei() {
+       return Ui(41735)
```

#### 38. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L339-L340` → after: `L766-L767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L766-L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L766-L767) · [Before (L339-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L339-L340)

```diff
-     function vV(VV, GV) {
-       void 0 !== VV.className && (VV.scope = VV.className, delete VV.className)
+     function Ri() {
+       return Ui(41741)
```

#### 39. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L343-L344` → after: `L770-L787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L770-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L770-L787) · [Before (L343-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L343-L344)

```diff
-     function SV(VV, GV) {
-       GV && VV.beginKeywords && (VV.EX = "\\b(" + VV.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", VV.__beforeBegin = WV, VV.keywords = VV.keywords || VV.beginKeywords, delete VV.beginKeywords, void 0 === VV.relevance && (VV.relevance = 0))
+     function Wi(ii) {
+       return ["pl", "ru", "tr", "uk", "vi"].includes(ii)
+     }
+     Ui.d(ui, {
+       b: () => Wi,
+       c: () => ei,
+       e: () => Ri
+     })
+   },
+   41621: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => ei
+     });
+     const ei = {
+       Nametag: 1,
+       MultilineText: 2,
+ ... (2 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L347-L348` → after: `L802-L803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L802-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L802-L803) · [Before (L347-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L347-L348)

```diff
-     function PV(VV, GV) {
-       Array.isArray(VV.illegal) && (VV.illegal = RV(...VV.illegal))
+     function Gi(ii) {
+       return Array.from(ii).length
```

#### 41. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L351-L354` → after: `L806-L819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L806-L819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L806-L819) · [Before (L351-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L351-L354)

```diff
-     function HV(VV, GV) {
-       if (VV.match) {
-         if (VV.EX || VV.end) throw new Error("begin & end are not supported with match");
-         VV.EX = VV.match, delete VV.match
+     function Ii(ii) {
+       const ui = [""];
+       let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         ei = "";
+       const Ri = () => {
+         ui.push(""), Ui = 0, ei = ""
+       };
+       for (const Wi of ii.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
+         if (/^\r?\n$/.test(Wi)) Ri();
+         else if (/^\s+$/.test(Wi)) ei += Wi;
+       else if (Wi.length > 0) {
+         const ii = Array.from(Wi);
+         Ui > 0 && Ui + ei.length + ii.length > li && Ri(), ui[ui.length - 1] += ei, Ui += ei.length, ei = "";
+         for (const ei of ii) Ui >= li && Ri(), ui[ui.length - 1] += ei, Ui++
```

#### 42. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L357-L372` → after: `L823-L835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L823-L835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L823-L835) · [Before (L357-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L357-L372)

```diff
- 
-     function nV(VV, GV) {
-       void 0 === VV.relevance && (VV.relevance = 1)
-     }
-     const xV = (VV, GV) => {
-         if (!VV.beforeMatch) return;
-         if (VV.starts) throw new Error("beforeMatch cannot be used with starts");
-         const FV = Object.assign({}, VV);
-         Object.keys(VV).forEach((GV => {
-           delete VV[GV]
-         })), VV.keywords = FV.keywords, VV.EX = jV(FV.beforeMatch, XV(FV.EX)), VV.starts = {
-           relevance: 0,
-           contains: [Object.assign(FV, {
-             endsParent: !0
-           })]
-         }, VV.relevance = 0, delete FV.beforeMatch
+     var vi = Ui(424),
+       Si = Ui(476),
+       Pi = Ui(2816),
+       Di = Ui(2809),
+       Zi = Ui(41642);
+     const Xi = {
+         DEFAULT_FONT_SIZE: 47,
+         DEFAULT_SUBTITLE_FONT_SIZE: 30,
+         HORIZONTAL_PADDING: 30,
+         VERTICAL_PADDING: 22,
+         TEXT_SHADOW_WIDTH: 2,
+         LINE_SPACING: 8,
+         EFFECT_ICON_SIZE: 70
```

#### 43. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L374` → after: `L837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L837) · [Before (L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L374)

```diff
-       sV = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];
+       Qi = 41;
```

#### 44. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L376-L388` → after: `L839-L840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L839-L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L839-L840) · [Before (L376-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L376-L388)

```diff
-     function NV(VV, GV) {
-       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
-       const kV = Object.create(null);
-       return "string" === typeof VV ? iV(FV, VV.split(" ")) : Array.isArray(VV) ? iV(FV, VV) : Object.keys(VV).forEach((function(FV) {
-         Object.assign(kV, NV(VV[FV], GV, FV))
-       })), kV;
- 
-       function iV(VV, FV) {
-         GV && (FV = FV.map((VV => VV.toLowerCase()))), FV.forEach((function(GV) {
-           const FV = GV.split("|");
-           kV[FV[0]] = [VV, zV(FV[0], FV[1])]
-         }))
-       }
+     function zi(ii) {
+       return (0, Pi.q)(ii.size, ii.face)
```

#### 45. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L391-L394` → after: `L843-L844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L843-L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L843-L844) · [Before (L391-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L391-L394)

```diff
-     function zV(VV, GV) {
-       return GV ? Number(GV) : function(VV) {
-         return sV.includes(VV.toLowerCase())
-       }(VV) ? 0 : 1
+     function Yi(ii) {
+       return "object" === typeof ii && null !== ii
```
