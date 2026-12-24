# Changed — Bundle Modifications Report (Part 020 / 087)

- **Updated at**: `2026-12-25T00:02 JST`
- **Part**: `20 / 87` (**295** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 019](part-019.md) · [Part 021 →](part-021.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/307.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/bloxd.io/chunks/js/307.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a)

#### 6. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L471-L948` → after: `L465-L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L465-L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/307.js#L465-L470) · [Before (L471-L948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/307.js#L471-L948)

```diff
-           case "progress":
-             return this.snapshot = this.buildSnapshot({
-               ...this.snapshot,
-               hasRecord: !0,
-               counters: {
-                 ...this.snapshot.counters,
-                 ...VV.achCounters
-               }
-             }), void this.notify();
-           case "seeded":
-             for (const GV of VV.achKeys) this.announced.add(GV);
-             return void this.backfills.emit({
-               scope: VV.achScope,
-               keys: VV.achKeys
-             });
-           case "levelUp":
- ... (462 more removed lines; see GitHub link above)
+         } catch {
+           return !1
+         } finally {
+           clearTimeout(ei), ui.removeEventListener("abort", Wi)
+         }
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/308.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/308.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e)

#### 1. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4-L6` → after: `L4-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/308.js#L4-L41) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/308.js#L4-L6)

```diff
-   41610: (VV, GV, FV) => {
-     function kV() {
-       return FV(41617)
+   41618: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       rasterNametag: () => mi
+     });
+     var ei = Ui(41621),
+       Ri = Ui(41629),
+       Wi = Ui(41715);
+     async function mi(ii) {
+       var ui;
+       await Wi.g.load();
+       const Ui = {
+           name: ii.name,
+           info: null,
+           colour: null !== (ui = ii.nameColour) && void 0 !== ui ? ui : "default",
+           ranks: ii.ranks,
+           effects: [],
+ ... (22 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L9-L14` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L44-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/308.js#L44-L45) · [Before (L9-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/308.js#L9-L14)

```diff
-     function iV() {
-       return FV(41624)
-     }
- 
-     function lV(VV) {
-       return ["pl", "ru", "tr", "uk", "vi"].includes(VV)
+     function Ri(ii, ui) {
+       return ii.getContext("2d", ui)
```

#### 3. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L17-L19` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L48-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/308.js#L48-L49) · [Before (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/308.js#L17-L19)

```diff
-       d: () => lV,
-       h: () => kV,
-       j: () => iV
+       e: () => Ri,
+       h: () => ei
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/309.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/309.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868)

#### 1. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L4` → after: `L4-L714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L4-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/309.js#L4-L714) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/309.js#L4)

```diff
-   41710: (VV, GV, FV) => {
+   44394: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => li
+     });
+     var ei = Ui(42049),
+       Ri = Ui(2631),
+       Wi = Ui(5450);
+     const mi = 1e3;
+ 
+     function li(ii) {
+       let ui;
+       const Ui = () => {
+           clearTimeout(ui);
+           const ii = (0, Wi.z)(),
+             Ui = (0, ei.g)(ii);
+           null !== Ui && (ui = setTimeout(li, Math.min(Ui - ii + mi, Ri.e)))
+ ... (695 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L7-L12` → after: `L717-L719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L717-L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/309.js#L717-L719) · [Before (L7-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/309.js#L7-L12)

```diff
-       d: () => sV,
-       h: () => xV,
-       k: () => nV,
-       l: () => rV,
-       m: () => HV,
-       q: () => SV
+       e: () => Xi,
+       i: () => Zi,
+       l: () => Si
```

#### 3. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L14-L46` → after: `L721-L771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L721-L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/309.js#L721-L771) · [Before (L14-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/309.js#L14-L46)

```diff
-     var kV = FV(948),
-       iV = FV(116),
-       lV = FV(862),
-       fV = FV(997),
-       KV = FV(5941),
-       yV = FV(6871),
-       IV = FV(1255),
-       dV = FV(1717),
-       XV = FV(6876),
-       MV = FV(3151),
-       LV = FV(6887),
-       jV = FV(41714),
-       RV = FV(41716),
-       eV = FV(41724);
-     const gV = 1048576,
-       YV = 1024 * gV,
- ... (17 more removed lines; see GitHub link above)
+     var ei = Ui(39455);
+     const Ri = !1,
+       Wi = 12e3,
+       mi = 101,
+       li = ei.d,
+       Gi = (() => {
+         const ii = (Wi / 1e3) ** (1 / (mi - 2)),
+           ui = 1e3 / li,
+           Ui = [0, 0];
+         for (let ei = 2; ei <= mi; ei++) Ui.push(Ui[ei - 1] + Math.round(ui * ii ** (ei - 2)) * li);
+         return Ui
+       })();
+ 
+     function Ii(ii) {
+       return ii < mi ? Gi[ii + 1] - Gi[ii] : Wi
+     }
+ ... (35 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L48-L166` → after: `L773-L775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L773-L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/309.js#L773-L775) · [Before (L48-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/309.js#L48-L166)

```diff
-       if ("ios" === FV) switch ((0, fV.g)(VV)) {
-         case "ipad_m":
-           return {
-             footprintBytes: aV(jV.b, GV), basis: "ipad-m", namesLimit: !1
-           };
-         case "ipad":
-           return {
-             footprintBytes: AV, basis: "ipad", namesLimit: !0
-           };
-         case "iphone_6gb":
-           return {
-             footprintBytes: qV, basis: "iphone-6gb", namesLimit: !0
-           };
-         case "iphone":
-           return {
-             footprintBytes: AV, basis: "iphone", namesLimit: !0
- ... (103 more removed lines; see GitHub link above)
+ 
+     function Zi(ii) {
+       return Di[function(ii) {
```

#### 5. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L168-L222` → after: `L777-L783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L777-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/309.js#L777-L783) · [Before (L168-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/309.js#L168-L222)

```diff
-         VV = JSON.parse(null !== (GV = (0, dV.n)((0, dV.v)(), ZV)) && void 0 !== GV ? GV : "null")
-       } catch {
-         return WV
-       }
-       if ("object" !== typeof VV || null === VV) return WV;
-       const {
-         halvedAt: FV,
-         reloadSpent: kV
-       } = VV;
-       return {
-         halvedAt: "number" === typeof FV && Number.isFinite(FV) ? FV : null,
-         reloadSpent: !0 === kV
-       }
-     }
- 
-     function SV() {
- ... (39 more removed lines; see GitHub link above)
+         return (null !== (ui = Pi.findLast((ui => {
+           let [, Ui] = ui;
+           return ii >= Ui
+         }))) && void 0 !== ui ? ui : Pi[0])[0]
+       }(ii)]
+     }
+     const Xi = "trophy"
```

#### 6. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L224` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/309.js#L785) · [Before (L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/309.js#L224)

```diff
-   41716: (VV, GV, FV) => {
+   42062: (ii, ui, Ui) => {
```

#### 7. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L228` → after: `L790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/309.js#L790) · [Before (L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/309.js#L228)

```diff
-       k: () => dV,
+       i: () => Ii,
```

#### 8. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L231-L236` → after: `L793-L802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L793-L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/309.js#L793-L802) · [Before (L231-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/309.js#L231-L236)

```diff
-     var kV = FV(41457);
-     const iV = 216 * kV.c,
-       lV = 92 * kV.b,
-       fV = 64 * kV.c,
-       KV = 136 * kV.c,
-       yV = 16 * kV.c;
+     var ei = Ui(159),
+       Ri = Ui(4724),
+       Wi = Ui(4729),
+       mi = Ui(4722);
+     const li = 3,
+       Gi = 64,
+       Ii = 20,
+       vi = 64,
+       Si = 1;
+     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
```

#### 9. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L239-L244` → after: `L805-L863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L805-L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/309.js#L805-L863) · [Before (L239-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/309.js#L239-L244)

```diff
-       var VV, GV;
-       return null !== (VV = null === (GV = performance.memory) || void 0 === GV ? void 0 : GV.bY) && void 0 !== VV ? VV : null
-     }
- 
-     function dV(VV) {
-       return "floor" === VV ? KV : fV
+       return {
+         unlocks: (0, ei.j)(),
+         claims: (0, ei.j)(),
+         counters: (0, ei.j)(),
+         modesPlayed: [],
+         showcase: [],
+         showcaseChosenAt: 0,
+         creatorGames: [],
+         seeds: (0, ei.j)(),
+         companions: (0, ei.j)(),
+         announcedOutOfGame: [],
+         allowanceFullAt: (0, ei.j)(),
+         schema: Si,
+         unknownFields: (0, ei.j)()
+       }
+     }
+ ... (43 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L248-L296` → after: `L867-L948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L867-L948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/309.js#L867-L948) · [Before (L248-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/309.js#L248-L296)

```diff
-         this.budgetBytes = VV, this.reads = GV, this.estimate = null, this.shedAt = null
-       }
-       read(VV) {
-         var GV;
-         const FV = this.reads.storedChunks(),
-           kV = this.reads.gpuBytes(),
-           fV = Math.max(null !== (GV = this.reads.jsHeapBytes()) && void 0 !== GV ? GV : 0, this.reads.jsHeapFloorBytes),
-           KV = iV + VV + fV + kV + FV * lV;
-         this.estimate = {
-           wasmBytes: VV,
-           jsHeapBytes: fV,
-           gpuBytes: kV,
-           storedChunks: FV,
-           totalBytes: KV
-         }
-       }
- ... (33 more removed lines; see GitHub link above)
+         this.shown = void 0, this.scopes = void 0, this.isScopeShown = ii => (0, Wi.g)(ii) || null !== this.shown.getAchievementSet(ii), this.isKeyShown = ii => {
+           var ui;
+           const Ui = null === (ui = (0, Wi.k)(ii)) || void 0 === ui ? void 0 : ui.scope;
+           return void 0 !== Ui && ((0, Wi.g)(Ui) || null !== this.shown.getDefinition(ii))
+         }, this.isCounterShown = ii => {
+           const ui = (0, Wi.k)(ii);
+           if (!ui) return !1;
+           if ((0, Wi.g)(ui.scope)) return !0;
+           const Ui = this.shown.getAchievementSet(ui.scope);
+           return null !== Ui && Object.hasOwn(Ui.counters, ui.name)
+         };
+         const Ui = ii.sets.filter((Ui => Ui !== ii.globalSet && (0, Ri.i)(ui, Ui.scope))).map(Si),
+           ei = function(ii, ui) {
+             const Ui = ui.reduce(((ii, ui) => ii + Gi(ui).length), 0),
+               ei = ui.filter((ii => Gi(ii).length > 0)).length,
+               Ri = [...vi(ii, "achievements_unlocked", Ui), ...vi(ii, "games_mastered", ei)],
+ ... (66 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/310.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/310.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d)

#### 1. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4-L25` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/310.js#L4-L7) · [Before (L4-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/310.js#L4-L25)

```diff
-   44008: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => kV,
-       h: () => iV
-     });
-     const kV = "The world isn't loaded, so no blocks can be seen.",
-       iV = "The world isn't loaded, so nothing in it can be seen."
-   },
-   43961: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => RV,
-       e: () => wV,
-       g: () => YV,
-       i: () => eV
-     });
-     var kV = FV(27),
- ... (6 more removed lines; see GitHub link above)
+   41730: (ii, ui, Ui) => {
+     function ei() {
+       return Ui(41735)
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L27-L30` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/310.js#L9-L10) · [Before (L27-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/310.js#L27-L30)

```diff
-     function dV(VV) {
-       var GV, FV;
-       const kV = (0, lV.g)();
-       return kV ? null === (GV = (0, iV.e)(kV.api, VV[0], VV[1], VV[2])) || void 0 === GV || null === (FV = GV.persisted) || void 0 === FV ? void 0 : FV.shared : void 0
+     function Ri() {
+       return Ui(41741)
```

#### 3. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L34` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/310.js#L14) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/310.js#L34)

```diff
-       return `${VV[0]},${VV[1]},${VV[2]}`
+       return ["pl", "ru", "tr", "uk", "vi"].includes(ii)
```

#### 4. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L36-L169` → after: `L16-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L16-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/310.js#L16-L20) · [Before (L36-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/310.js#L36-L169)

```diff
-     const MV = new Map;
-     let LV = null,
-       jV = 0;
- 
-     function RV() {
-       return jV
-     }
- 
-     function eV(VV) {
-       const GV = null !== LV && LV.key === XV(VV.pos) ? LV.type : null;
-       if (null === GV) return VV;
-       let FV = null;
-       if ("Iron" === GV) {
-         const {
-           cachedPasskey: GV,
-           ...kV
- ... (118 more removed lines; see GitHub link above)
+     Ui.d(ui, {
+       b: () => Wi,
+       c: () => ei,
+       e: () => Ri
+     })
```

#### 5. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L171-L247` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L22-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/310.js#L22-L23) · [Before (L171-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/310.js#L171-L247)

```diff
-   43996: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => XV,
-       e: () => fV,
-       f: () => dV
-     });
-     var kV = FV(43945),
-       iV = FV(7847),
-       lV = FV(41823);
- 
-     function fV() {
-       var VV;
-       const GV = null === (VV = (0, lV.g)()) || void 0 === VV ? void 0 : VV.api.localId;
-       return void 0 === GV || GV === kV.Uc ? null : String(GV)
-     }
-     const KV = new Set;
- ... (61 more removed lines; see GitHub link above)
+   41735: (ii, ui, Ui) => {
+     ii.exports = Ui.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
```

#### 6. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L249-L923` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L25-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/310.js#L25-L26) · [Before (L249-L923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/310.js#L249-L923)

```diff
-   43988: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => IV
-     });
-     var kV = FV(41823),
-       iV = FV(43996),
-       lV = FV(44004);
- 
-     function fV() {
-       var VV, GV;
-       return null !== (VV = null === (GV = (0, kV.g)()) || void 0 === GV ? void 0 : GV.itemBridgeSources) && void 0 !== VV ? VV : lV.c
-     }
- 
-     function KV(VV) {
-       return {
-         current: () => fV().states[VV].current(),
- ... (659 more removed lines; see GitHub link above)
+   41741: (ii, ui, Ui) => {
+     ii.exports = Ui.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/311.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/311.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab)

#### 1. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L4)

```diff
-   41933: (VV, GV, FV) => {
+   41764: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L6` → after: `L6-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L6-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L6-L56) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L6)

```diff
-       d: () => RV
+       d: () => ei,
+       h: () => Ri
+     });
+     const ei = "renderer",
+       Ri = "bloxdRenderer"
+   },
+   41759: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => sU,
+       e: () => su,
+       f: () => Su,
+       g: () => qU,
+       i: () => ku,
+       m: () => ou,
+       p: () => cu,
+       s: () => PU,
+ ... (35 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L8-L18` → after: `L58-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L58-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L58-L340) · [Before (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L8-L18)

```diff
-     var kV = FV(76),
-       iV = FV(1414),
-       lV = FV.n(iV),
-       fV = FV(41940),
-       KV = FV(4497),
-       yV = FV(41935),
-       IV = FV(1897),
-       dV = FV(1444);
-     const XV = new Map;
-     const MV = 128;
-     let LV = 0;
+     var ei = Ui(817),
+       Ri = Ui(476),
+       Wi = Ui(962),
+       mi = Ui(966),
+       li = Ui(22),
+       Gi = Ui(1653),
+       Ii = Ui(1616),
+       vi = Ui(7262),
+       Si = Ui(41764),
+       Pi = Ui(6140),
+       Di = Ui(121),
+       Zi = Ui(812),
+       Xi = Ui(829),
+       Qi = Ui(1019),
+       zi = Ui(45),
+       Yi = Ui(1017),
+ ... (267 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L21-L39` → after: `L343-L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L343-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L343-L530) · [Before (L21-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L21-L39)

```diff
-       let {
-         src: GV,
-         silhouette: FV
-       } = VV;
-       const [iV] = (0, kV.useState)((() => LV++)), [lV, fV] = (0, kV.useState)(!1);
-       if (lV) return null;
-       const KV = `AchievementArtOutline${iV}${FV?"Silhouette":""}`;
-       return (0, dV.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, dV.jsxs)("filter", {
-           id: KV,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, dV.jsx)("feComponentTransfer", {
-             in: FV ? "SourceAlpha" : "SourceGraphic",
-             result: "art",
- ... (3 more removed lines; see GitHub link above)
+       return ii.includes("Web page caused context loss and was blocked")
+     }
+ 
+     function Gu(ii) {
+       return /\bGL_(?:VENDOR|RENDERER) = Disabled\b/.test(ii) || ii.includes("disabled by enterprise policy or commandline switch")
+     }
+ 
+     function Iu() {
+       const ii = document.createElement("canvas");
+       let ui = "";
+       ii.addEventListener("webglcontextcreationerror", (ii => {
+         ui = ii.statusMessage
+       }));
+       try {
+         var Ui, ei;
+         null === (Ui = ii.getContext("webgl")) || void 0 === Ui || null === (ei = Ui.getExtension("WEBGL_lose_context")) || void 0 === ei || ei.loseContext()
+ ... (172 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L41-L73` → after: `L532-L648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L532-L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L532-L648) · [Before (L41-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L41-L73)

```diff
-           }), (0, dV.jsx)("feMorphology", {
-             in: "SourceAlpha",
-             operator: "dilate",
-             radius: 8,
-             result: "outline"
-           }), FV ? (0, dV.jsxs)(dV.Fragment, {
-             children: [(0, dV.jsx)("feComposite", {
-               in: "outline",
-               in2: "art",
-               operator: "out",
-               result: "ring"
-             }), (0, dV.jsx)("feComponentTransfer", {
-               in: "art",
-               children: (0, dV.jsx)("feFuncA", {
-                 type: "linear",
-                 slope: .55
- ... (17 more removed lines; see GitHub link above)
+           }));
+           (0, si.i)(ui)
+         },
+         vegaWebGpuArm: ru,
+         storeOldIntelSeen: gi.e,
+         oldIntelDefault: gi.y,
+         oldIntelDrawCheck: Uu,
+         drawsIndirect: (ii, ui) => !0 !== Eu((() => ui ? Mu(ii) : Au(ii, window.location.search))),
+         oldIntelPassDirect: gi.l,
+         drawCheckAsked: uu,
+         override: () => {
+           var ii, ui;
+           const Ui = Hu();
+           return nu ??= null !== (ii = null === Ui || void 0 === Ui ? void 0 : Ui.from) && void 0 !== ii ? ii : null, null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.asked) && void 0 !== ui ? ui : null
+         },
+         claimed: () => {
+ ... (101 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L75-L76` → after: `L650-L737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L650-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L650-L737) · [Before (L75-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L75-L76)

```diff
-         })]
-       })
+         };
+         if (!("gpu" in Pi)) return zi(Pi.refused);
+         let Yi;
+         try {
+           Yi = await (0, Vi.n)((0, ki.n)(Pi.gpu, {
+             compatibility: ou(ii, Pi)
+           }), OU, `requestAdapter didn't settle in ${OU/1e3} s`)
+         } catch {
+           return zi("adapter_error")
+         }
+         if ("string" === typeof Yi) return zi(Yi);
+         const {
+           adapter: di,
+           compatibility: si
+         } = Yi;
+         si && (Qi = {
+ ... (72 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L78` → after: `L739-L740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L739-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L739-L740) · [Before (L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L78)

```diff
-     const RV = (0, kV.memo)((function(VV) {
+ 
+     function ou(ii, ui) {
```

#### 8. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L80-L85` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L742) · [Before (L80-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L80-L85)

```diff
-         scope: GV,
-         id: FV,
-         locked: iV,
-         hidden: MV = !1,
-         lockBadge: LV = !0,
-         className: RV
+         source: Ui
```

#### 9. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L87` → after: `L744-L1090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L744-L1090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L744-L1090) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L87)

```diff
-       const eV = function(VV) {
+       return "pack" === Ui || "claim" === Ui ? void 0 : (0, Ki.h)(Ui, ii.defaultCompatibility)
+     }
+ 
+     function Fu(ii) {
+       const ui = ii.override(),
+         Ui = ii.webGpuSetting(),
+         ei = null === ui && !0 !== Ui && ii.DD(),
+         Ri = null !== ui || null !== Ui || ei ? null : ii.claimed(),
+         Wi = null !== ui ? "override" : !0 === Ui ? "setting" : ei ? "pack" : !1 === Ui ? "setting" : null !== Ri ? "claim" : "default",
+         mi = function(ii) {
+           return "override" === ii || "setting" === ii
+         }(Wi);
+       if ("webgl" === ui || "webgl1" === ui || "webgl" === Ri || "setting" === Wi && !1 === Ui) return {
+         source: Wi,
+         asked: mi,
+         refused: "not_requested"
+ ... (331 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L89-L129` → after: `L1092-L1104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1092-L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1092-L1104) · [Before (L89-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L89-L129)

```diff
-           const [FV, iV] = (0, kV.useState)(null);
-           return (0, kV.useEffect)((() => {
-             if (null === VV || XV.has(VV) || !(0, yV.e)(VV)) return;
-             let GV = !0;
-             return (0, yV.f)(VV).then((FV => {
-               null !== FV && (XV.set(VV, FV), GV && iV({
-                 scope: VV,
-                 art: FV
-               }))
-             })), () => {
-               GV = !1
-             }
-           }), [VV]), null === VV ? null : (null === FV || void 0 === FV ? void 0 : FV.scope) === VV ? FV.art : null !== (GV = XV.get(VV)) && void 0 !== GV ? GV : null
-         }(MV ? null : GV),
-         gV = eV && Object.hasOwn(eV, FV) ? eV[FV] : null,
-         YV = MV ? null : function(VV, GV) {
- ... (25 more removed lines; see GitHub link above)
+           const Ri = this.module.Nii(Gi[ii], ui);
+           if (Ri !== Ii) throw Ri === Si && (0, ei.l)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${ii} look's file was refused (${null!==(Ui=Di[Ri])&&void 0!==Ui?Ui:Ri})`)
+         }));
+         return ui.catch((() => {
+           this.loading[ii] === ui && delete this.loading[ii]
+         })), ui
+       }
+     }
+ 
+     function zi(ii) {
+       const ui = ii;
+       return "function" !== typeof ui.Nii || "function" !== typeof ui.fii ? null : new Qi(ui)
+     }
```

#### 11. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L131` → after: `L1106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1106) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L131)

```diff
-   41935: (VV, GV, FV) => {
+   41783: (ii, ui, Ui) => {
```

#### 12. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L134` → after: `L1109-L1111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1109-L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1109-L1111) · [Before (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L134)

```diff
-       f: () => fV
+       h: () => mi,
+       i: () => Ri,
+       m: () => Wi
```

#### 13. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L136-L139` → after: `L1113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1113) · [Before (L136-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L136-L139)

```diff
-     var kV = FV(4500);
-     const iV = new Map([
-       [kV.V, () => FV.e(353).then((() => FV(54048))).then((VV => VV.default))]
-     ]);
+     const ei = 1e4;
```

#### 14. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L142` → after: `L1116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1116) · [Before (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L142)

```diff
-       return iV.has(VV)
+       return ii instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(ii.message)
```

#### 15. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L144-L146` → after: `L1118-L1156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1118-L1156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1118-L1156) · [Before (L144-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L144-L146)

```diff
-     async function fV(VV) {
-       const GV = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iV).get(VV);
-       return GV ? GV().catch((GV => (console.error(`Failed to load achievement art for ${VV}`, GV), null))) : null
+ 
+     function Wi(ii) {
+       return ii instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(ii.message)
+     }
+     class mi {
+       constructor(ii) {
+         var ui, Ui;
+         this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = ii => {
+           var ui;
+           ii.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (ui = this.wake) || void 0 === ui || ui.call(this)
+         }, this.onRestored = () => {
+           var ii;
+           this.restoredSeen = !0, null === (ii = this.wake) || void 0 === ii || ii.call(this)
+         };
+         const ei = ii;
+         this.target = "function" === typeof(null === ei || void 0 === ei ? void 0 : ei.addEventListener) && "function" === typeof ei.removeEventListener ? ei : null, null === (ui = this.target) || void 0 === ui || ui.addEventListener("webglcontextlost", this.onLost), null === (Ui … [truncated]
+ ... (23 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L149` → after: `L1159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1159) · [Before (L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L149)

```diff
-   41961: (VV, GV, FV) => {
+   41792: (ii, ui, Ui) => {
```

#### 17. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L152-L158` → after: `L1162-L1163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1162-L1163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1162-L1163) · [Before (L152-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L152-L158)

```diff
-       D: () => eV,
-       G: () => YV,
-       I: () => LV,
-       K: () => gV,
-       L: () => BV,
-       N: () => MV,
-       e: () => TV,
+       c: () => vi,
+       d: () => Gi,
```

#### 18. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L160` → after: `L1165-L1166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1165-L1166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1165-L1166) · [Before (L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L160)

```diff
-       h: () => IV,
+       j: () => Zi,
+       k: () => Di,
```

#### 19. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L165-L166` → after: `L1211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1211) · [Before (L165-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L165-L166)

```diff
-       s: () => AV,
-       t: () => KV,
+       u: () => uu,
```

#### 20. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L168-L169` → after: `L1213-L1226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1213-L1226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1213-L1226) · [Before (L168-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L168-L169)

```diff
-       w: () => pV,
-       x: () => oV
+       z: () => Wu,
+       A: () => lu,
+       B: () => qu,
+       C: () => Tu,
+       E: () => Pu,
+       I: () => eu,
+       M: () => vu,
+       N: () => gu,
+       P: () => hu,
+       Q: () => Su,
+       U: () => Yu,
+       V: () => Zu,
+       Z: () => Gu,
+       ab: () => ru
```

#### 21. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L171-L174` → after: `L1228-L1322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1228-L1322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1228-L1322) · [Before (L171-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L171-L174)

```diff
-     var kV = FV(4500),
-       iV = FV(4497),
-       lV = FV(41952),
-       fV = FV(5190);
+     var ei = Ui(159),
+       Ri = Ui(22),
+       Wi = Ui(6867),
+       mi = Ui(121),
+       li = Ui(806),
+       Gi = Ui(6219),
+       Ii = Ui(2468),
+       vi = Ui(1019),
+       Si = Ui(1017),
+       Pi = Ui(45),
+       Di = Ui(2463),
+       Zi = Ui(1004),
+       Xi = Ui(41759),
+       Qi = Ui(41814),
+       zi = Ui(41788),
+       Yi = Ui(41820),
+ ... (79 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L177` → after: `L1325-L1338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1325-L1338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1325-L1338) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L177)

```diff
-       return VV(`achievements:set_${GV}`)
+       let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       switch (ii) {
+         case "override":
+           return `override:${null!==ui&&void 0!==ui?ui:"unknown"}`;
+         case "setting":
+           return `setting:${(0,Fi.l)(!1,Ui)}`;
+         case "claim":
+           return "claim:diag";
+         case "pack":
+         case "default":
+           return ii;
+         default:
+           return ii
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L179-L187` → after: `L1340-L1344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1340-L1344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1340-L1344) · [Before (L179-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L179-L187)

```diff
-     const yV = {
-       anyLobby: "achievements:countsInAnyLobby",
-       publicLobbies: "achievements:countsInPublicLobbies",
-       publicGames: "achievements:countsInPublicGames",
-       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
-       publicGameVisits: "achievements:countsInPublicGameVisits",
-       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
-       everywhere: "achievements:countsEverywhere"
-     };
+     var ai = Ui(41799);
+     const Ai = "wasmJoinBuild";
+     let Mi = null,
+       bi = null,
+       Ji = null;
```

#### 24. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L189-L198` → after: `L1346-L1347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1346-L1347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1346-L1347) · [Before (L189-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L189-L198)

```diff
-     function IV(VV, GV, FV) {
-       let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       const lV = VV(yV[GV], {
-         game: KV(VV, FV),
-         minutes: kV.i
-       });
-       return null === iV ? lV : VV("achievements:countsInWithMaxPerMinute", {
-         where: lV,
-         max: iV
-       })
+     function wi(ii) {
+       Ji = ii
```

#### 25. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L201-L215` → after: `L1351-L1352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1351-L1352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1351-L1352) · [Before (L201-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L201-L215)

```diff
-     function dV(VV, GV, FV, lV) {
-       const fV = lV.filter((VV => {
-         var GV;
-         return (null === (GV = (0, iV.n)(VV)) || void 0 === GV ? void 0 : GV.scope) === FV
-       })).length;
-       if (FV === kV.V) return 1 === fV ? VV("achievements:toastBackfillAccountOne") : VV("achievements:toastBackfillAccountMany", {
-         count: fV.toLocaleString(GV)
-       });
-       const yV = KV(VV, FV);
-       return 1 === fV ? VV("achievements:toastBackfillOne", {
-         game: yV
-       }) : VV("achievements:toastBackfillMany", {
-         count: fV.toLocaleString(GV),
-         game: yV
-       })
+     function Li() {
+       Bi = !0
```

#### 26. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L218-L224` → after: `L1355-L1356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1355-L1356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1355-L1356) · [Before (L218-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L218-L224)

```diff
-     function XV(VV, GV, FV) {
-       const kV = FV.amount.toLocaleString(GV);
-       return 1 === FV.amount ? VV(`achievements:reward_${FV.currency}_one`, {
-         count: kV
-       }) : VV(`achievements:reward_${FV.currency}_many`, {
-         count: kV
-       })
+     function Ci() {
+       return Bi
```

#### 27. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L228-L229` → after: `L1361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1361) · [Before (L228-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L228-L229)

```diff
-       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
-       return (0, lV.o)((0, fV.u)(VV))
+       iu = !0
```

#### 28. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L232-L233` → after: `L1364-L1365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1364-L1365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1364-L1365) · [Before (L232-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L232-L233)

```diff
-     function LV(VV, GV, FV) {
-       return MV(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? jV(VV, GV, FV) : null
+     function Uu() {
+       return iu
```

#### 29. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L236-L239` → after: `L1368-L1369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1368-L1369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1368-L1369) · [Before (L236-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L236-L239)

```diff
-     function jV(VV, GV, FV) {
-       return FV > 0 ? VV("achievements:seasonPassXp", {
-         xp: FV.toLocaleString(GV)
-       }) : null
+     function eu() {
+       return Ji
```

#### 30. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L242-L244` → after: `L1373-L1390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1373-L1390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1373-L1390) · [Before (L242-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L242-L244)

```diff
-     function RV(VV, GV, FV, kV) {
-       const iV = null === FV ? [] : [FV];
-       for (const lV of kV) iV.push(XV(VV, GV, lV));
+     function Wu(ii) {
+       Ru = ii, (0, vi.b)(ii), Di.e.noteOpened()
+     }
+     const mu = "wasmClientRenderLost";
+ 
+     function lu() {
+       Pi.l.setItem(mu, !0)
+     }
+ 
+     function Gu() {
+       return !0 === Pi.l.getItem(mu)
+     }
+ 
+     function Iu() {
+       Ru = null
+     }
+ ... (2 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L248-L249` → after: `L1394-L1417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1394-L1417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1394-L1417) · [Before (L248-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L248-L249)

```diff
-     function eV(VV, GV, FV, kV) {
-       return RV(VV, GV, LV(VV, GV, FV), kV)
+     function Su() {
+       if (null === Mi) {
+         Pi.i.removeItem("wasmLastPick"), Pi.i.removeItem("wasmGuessVerdict");
+         try {
+           localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
+         } catch {}(0, vi.l)(), Mi = (0, Zi.i)().then((() => (0, Xi.R)(ji.d))).then((ii => (Di.e.notePick(ii, (0, mi.pageOperatingSystem)()), function(ii) {
+           if (null !== ii && !("missing" in ii) && "not_requested" === ii.reason) try {
+             (0, oi.g)({
+               id: "device.webgpu_not_requested",
+               value: xi(ii.source, (0, Xi.W)())
+             })
+           } catch (ui) {
+             console.error("Failed to report device.webgpu_not_requested", ui)
+           }
+         }(ii), Ui.e(354).then((() => Ui(45242))).then((ii => {
+           let {
+ ... (8 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L252-L253` → after: `L1420-L1421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1420-L1421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1420-L1421) · [Before (L252-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L252-L253)

```diff
-     function gV(VV, GV, FV, kV) {
-       return RV(VV, GV, jV(VV, GV, FV), kV)
+     function Pu() {
+       return bi
```

#### 33. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L256-L266` → after: `L1424-L1428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1424-L1428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1424-L1428) · [Before (L256-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L256-L266)

```diff
-     function YV(VV, GV, FV, kV, iV) {
-       const lV = eV(VV, GV, FV, kV);
-       if (0 === lV.length) return null;
-       const fV = 1 === lV.length ? lV[0] : VV("achievements:claimAnd", {
-         first: lV.slice(0, -1).join(", "),
-         last: lV.at(-1)
-       });
-       return null === iV ? fV : VV("achievements:toastClaimIn", {
-         what: fV,
-         game: KV(VV, iV)
-       })
+     function Du(ii) {
+       return ii ? ii.load() : Promise.resolve().then((function() {
+         var ii = new Error("Cannot find module '@bloxd/wasm/client'");
+         throw ii.code = "MODULE_NOT_FOUND", ii
+       })).then((ii => ii.bloxdWasmClient))
```

#### 34. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L269-L270` → after: `L1431-L1432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1431-L1432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1431-L1432) · [Before (L269-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L269-L270)

```diff
-     function wV(VV, GV) {
-       return VV(`achievements:difficulty_${GV}`)
+     function Zu(ii) {
+       Pi.i.setItem(Ai, ii)
```

#### 35. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L273-L274` → after: `L1435-L1436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1435-L1436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1435-L1436) · [Before (L273-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L273-L274)

```diff
-     function oV(VV, GV) {
-       return GV.hidden ? VV("achievements:secretTitle") : GV.definition.title
+     function Xu() {
+       return null !== Pi.i.getItem(Ai)
```

#### 36. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L278-L280` → after: `L1440-L1456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1440-L1456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1440-L1456) · [Before (L278-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L278-L280)

```diff
-       return VV("achievements:tier", {
-         tier: `${GV.index}/${GV.count}`
-       })
+       const Ui = Pi.i.getItem(Ai);
+       return null === Ui ? function(ii) {
+         if (!1 === (0, li.n)()) return "webgl1";
+         if (void 0 !== (0, ei.e)(ii, "webgpu") && Ki()) return "webgpu";
+         return function() {
+           try {
+             return (0, Xi.Lb)((0, mi.getOperatingSystem)(), li.k)
+           } catch (ii) {
+             return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", ii), !1
+           }
+         }() ? "webgl1" : "webgl"
+       }(ii) : "none" === Ui ? null : "string" === typeof Ui && void 0 !== (0, ei.e)(ii, Ui) ? Ui : (ui && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(Ui)}, is none of this client's: guessing WebGL2's`), "webgl")
+     }
+     async function zu() {
+       if (null === ji.d) return Du(null);
+       const ii = Qu(ji.d, !0);
+ ... (1 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L283-L286` → after: `L1459-L1462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1459-L1462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1459-L1462) · [Before (L283-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L283-L286)

```diff
-     function tV(VV, GV) {
-       return GV.hidden ? GV.definition.hint ? VV("achievements:secretHint", {
-         hint: GV.definition.hint
-       }) : "" : GV.definition.description
+     function Yu() {
+       if (null !== Mi || null === ji.d) return;
+       const ii = Qu(ji.d, !1);
+       ("webgl" === ii || "webgpu" === ii && (0, li.m)()) && (0, ai.d)()
```

#### 38. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L289-L290` → after: `L1469-L1498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1469-L1498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1469-L1498) · [Before (L289-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L289-L290)

```diff
-     function qV(VV, GV) {
-       return null !== GV.unlockedAt || GV.hidden || null === GV.progressLimit ? null : VV(`achievements:progressLimit_${GV.progressLimit}`)
+     function Tu() {
+       return du ??= Su().then((async ii => {
+         const ui = null !== ii && !(0, Xi.G)(ii),
+           Ui = ui ? ri(ii) : void 0,
+           ei = ui && (0, Ii.c)(),
+           Ri = {
+             indirectHangs: ui && await (0, Xi.hb)(ii, window.location.search),
+             storagePullBreaks: ui && (0, Xi.sb)(ii, window.location.search),
+             firstInstanceBreaks: ui && (0, Xi.db)(ii, window.location.search),
+             splitPassBreaks: ui && (0, Xi.qb)(ii, window.location.search),
+             earlySky: ui && (0, Xi.ab)(ii, window.location.search),
+             instancedTerrain: ui ? (0, Xi.jb)(ii, window.location.search) : null,
+             cellLight: ui && await (0, Wi.j)("cellLight"),
+             framesAhead: (0, Xi.s)(window.location.search, ui ? ii : null),
+             webGpuRestores: !ui || (0, Xi.xb)(ii, (0, Yi.e)()),
+             bufferCopiesCrash: ui && (0, Xi.Y)(ii, window.location.search),
+ ... (14 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L293-L304` → after: `L1501-L1502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1501-L1502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1501-L1502) · [Before (L293-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L293-L304)

```diff
-     function AV(VV, GV, FV) {
-       const kV = VV(`achievements:rarity_${FV.tier}`);
-       if (FV.percent > 0 && FV.percent < .1) return VV("achievements:rarityUnderTenth", {
-         tier: kV
-       });
-       const iV = FV.percent < 1 ? 1 : 0;
-       return VV("achievements:rarityLine", {
-         tier: kV,
-         percent: (Math.floor(FV.percent * 10 ** iV) / 10 ** iV).toLocaleString(GV, {
-           maximumFractionDigits: iV
-         })
-       })
+     function qu() {
+       return su
```

#### 40. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L308-L312` → after: `L1526-L1528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1526-L1528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1526-L1528) · [Before (L308-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L308-L312)

```diff
-       return new Date(1e3 * GV).toLocaleDateString(VV, {
-         day: "numeric",
-         month: "short",
-         year: "numeric"
-       })
+       if ("webgl" !== ii) return;
+       const Ui = new URLSearchParams(ui).get(Ri);
+       return "first" === Ui || "last" !== Ui && null
```

#### 41. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L316-L320` → after: `L1533-L1570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1533-L1570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1533-L1570) · [Before (L316-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L316-L320)

```diff
-       return new Date(GV).toLocaleDateString(VV, {
-         month: "short",
-         year: "numeric",
-         timeZone: "UTC"
-       })
+       var Ui, Ri;
+       let Wi = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Ui = null === (Ri = globalThis.navigator) || void 0 === Ri ? void 0 : Ri.userAgent) && void 0 !== Ui ? Ui : "";
+       try {
+         !1 === ui || mi.has(ii) || (mi.add(ii), ii.addEventListener("webglcontextrestored", (() => {
+           li(ii, ui, Wi)
+         })));
+         const Ui = ii.getContext("webgl2");
+         if (null === Ui || Ui.isContextLost()) return !1;
+         if (!(null !== ui && void 0 !== ui ? ui : function(ii, ui) {
+             var Ui, Ri;
+             const Wi = ii.getExtension("WEBGL_debug_renderer_info");
+             if (null === Wi) return !1;
+             return function(ii, ui, Ui) {
+               return Ui.includes("Windows") && "adreno_6" === (0, ei.g)(ii, ui)
+             }(String(null !== (Ui = ii.getParameter(Wi.UNMASKED_VENDOR_WEBGL)) && void 0 !== Ui ? Ui : ""), String(null !== (Ri = ii.getParameter(Wi.UNMASKED_RENDERER_WEBGL)) && void 0 !== Ri ? Ri : ""), ui)
+           }(Ui, Wi))) return !1;
+ ... (22 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L323-L326` → after: `L1573-L1580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1573-L1580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1573-L1580) · [Before (L323-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L323-L326)

```diff
-     function pV(VV, GV, FV) {
-       return VV(`achievements:timeLeft_${FV.unit}`, {
-         count: FV.count.toLocaleString(GV)
-       })
+     function li(ii) {
+       let ui;
+       try {
+         ui = Gi(ii), void 0 !== ui && (Wi = ui, (0, Ri.d)((0, ei.t)(ui.reason, ui.message)))
+       } catch (Ui) {
+         console.warn("Couldn't keep the WebGPU loss's cause", Ui)
+       }
+       return ui
```

#### 43. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L329-L332` → after: `L1583-L1589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1583-L1589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1583-L1589) · [Before (L329-L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L329-L332)

```diff
-     function aV(VV, GV, FV) {
-       return VV("achievements:endsIn", {
-         time: pV(VV, GV, FV)
-       })
+     function Gi(ii) {
+       var ui;
+       const Ui = null === ii || void 0 === ii || null === (ui = ii.Mw) || void 0 === ui ? void 0 : ui.call(ii),
+         ei = null === ii || void 0 === ii ? void 0 : ii.Xw();
+       if (void 0 === ei) return;
+       const Ri = new Error(ei);
+       return void 0 !== Ui && (Ri.reason = Ui), Ri
```

#### 44. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L335-L340` → after: `L1592-L1593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1592-L1593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1592-L1593) · [Before (L335-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L335-L340)

```diff
-     function BV(VV, GV, FV) {
-       return VV("achievements:levelProgress", {
-         value: FV.xpIntoLevel.toLocaleString(GV),
-         target: FV.xpForNextLevel.toLocaleString(GV),
-         next: (FV.level + 1).toLocaleString(GV)
-       })
+     function Ii(ii) {
+       return ii instanceof Error ? ii : void 0
```

#### 45. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L343-L345` → after: `L1633-L1709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1633-L1709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1633-L1709) · [Before (L343-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/311.js#L343-L345)

```diff
-   41924: (VV, GV, FV) => {
-     const kV = JSON.parse('{"achievements":{"tab":"Achievements","tabShort":"Awards","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}}  … [truncated]
-     (0, FV(1565).e)(kV)
+   41846: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Ii
+     });
+     var ei = Ui(966),
+       Ri = Ui(121),
+       Wi = Ui(806);
+     const mi = new Set(["android", "ios"]);
+     let li = null;
+ 
+     function Gi() {
+       return li ??= function() {
+         let ii = null;
+         try {
+           var ui, Ui, Ri;
+           const mi = document.createElement("canvas"),
+ ... (61 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/312.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/312.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986)

#### 1. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4-L131` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/312.js#L4) · [Before (L4-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/312.js#L4-L131)

```diff
-   41933: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => RV
-     });
-     var kV = FV(76),
-       iV = FV(1414),
-       lV = FV.n(iV),
-       fV = FV(41940),
-       KV = FV(4497),
-       yV = FV(41935),
-       IV = FV(1897),
-       dV = FV(1444);
-     const XV = new Map;
-     const MV = 128;
-     let LV = 0;
- 
- ... (112 more removed lines; see GitHub link above)
+   41820: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L134` → after: `L7-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/312.js#L7-L12) · [Before (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/312.js#L134)

```diff
-       f: () => fV
+       i: () => wi,
+       k: () => Ji,
+       o: () => bi,
+       r: () => ci,
+       v: () => Mi,
+       w: () => ai
```

#### 3. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L136-L139` → after: `L14-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L14-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/312.js#L14-L79) · [Before (L136-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/312.js#L136-L139)

```diff
-     var kV = FV(4500);
-     const iV = new Map([
-       [kV.V, () => FV.e(353).then((() => FV(54048))).then((VV => VV.default))]
-     ]);
+     var ei = Ui(914),
+       Ri = Ui(121),
+       Wi = Ui(829),
+       mi = Ui(978),
+       li = Ui(6252),
+       Gi = Ui(7145),
+       Ii = Ui(1194),
+       vi = Ui(1620),
+       Si = Ui(7152),
+       Pi = Ui(3144),
+       Di = Ui(7160),
+       Zi = Ui(41828),
+       Xi = Ui(41834),
+       Qi = Ui(41840);
+     const zi = 1048576,
+       Yi = 1024 * zi,
+ ... (50 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L142-L146` → after: `L82-L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L82-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/312.js#L82-L221) · [Before (L142-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/312.js#L142-L146)

```diff
-       return iV.has(VV)
-     }
-     async function fV(VV) {
-       const GV = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iV).get(VV);
-       return GV ? GV().catch((GV => (console.error(`Failed to load achievement art for ${VV}`, GV), null))) : null
+       var ui;
+       return di + (0, Xi.g)(null !== (ui = ii.jsFloor) && void 0 !== ui ? ui : null) - Xi.d
+     }
+ 
+     function ji(ii) {
+       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : di) + ii * si
+     }
+ 
+     function ni() {
+       let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yi(),
+         ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wi.siteUsed;
+       if ("android" !== ii.os || "mobileAndroid" === ui) return !0;
+       const {
+         footprintBytes: Ui,
+         basis: ei
+       } = ri(ii, ki(ii));
+ ... (124 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L149-L154` → after: `L224-L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L224-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/312.js#L224-L229) · [Before (L149-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/312.js#L149-L154)

```diff
-   55202: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       FriendsFeedAchievementIcon: () => XV,
-       getFriendsFeedAchievementDescription: () => IV,
-       getFriendsFeedAchievementTitle: () => yV,
-       hasFriendsFeedAchievementIcon: () => dV
+   41834: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Si,
+       d: () => mi,
+       g: () => vi,
+       j: () => Ii
```

#### 6. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L156-L160` → after: `L231-L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L231-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/312.js#L231-L241) · [Before (L156-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/312.js#L156-L160)

```diff
-     var kV = FV(41940),
-       iV = FV(4497),
-       lV = FV(41933),
-       fV = FV(41935),
-       KV = FV(1444);
+     var ei = Ui(41550);
+     const Ri = 216 * ei.h,
+       Wi = 92 * ei.d,
+       mi = 64 * ei.h,
+       li = 136 * ei.h,
+       Gi = 16 * ei.h;
+ 
+     function Ii() {
+       var ii, ui;
+       return null !== (ii = null === (ui = performance.memory) || void 0 === ui ? void 0 : ui.ZY) && void 0 !== ii ? ii : null
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L163-L186` → after: `L244-L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L244-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/312.js#L244-L296) · [Before (L163-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/312.js#L163-L186)

```diff
-       var GV, FV;
-       return null !== (GV = null === (FV = kV.e.getDefinition(VV)) || void 0 === FV ? void 0 : FV.title) && void 0 !== GV ? GV : null
-     }
- 
-     function IV(VV) {
-       var GV, FV;
-       return null !== (GV = null === (FV = kV.e.getDefinition(VV)) || void 0 === FV ? void 0 : FV.description) && void 0 !== GV ? GV : null
-     }
- 
-     function dV(VV) {
-       const GV = (0, iV.n)(VV);
-       return null !== GV && void 0 !== kV.e.getDefinition(VV) && (0, fV.e)(GV.scope)
-     }
- 
-     function XV(VV) {
-       let {
- ... (8 more removed lines; see GitHub link above)
+       return "floor" === ii ? li : mi
+     }
+     class Si {
+       constructor(ii, ui) {
+         this.budgetBytes = ii, this.reads = ui, this.estimate = null, this.shedAt = null
+       }
+       read(ii) {
+         var ui;
+         const Ui = this.reads.storedChunks(),
+           ei = this.reads.gpuBytes(),
+           mi = Math.max(null !== (ui = this.reads.jsHeapBytes()) && void 0 !== ui ? ui : 0, this.reads.jsHeapFloorBytes),
+           li = Ri + ii + mi + ei + Ui * Wi;
+         this.estimate = {
+           wasmBytes: ii,
+           jsHeapBytes: mi,
+           gpuBytes: ei,
+ ... (37 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/313.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/313.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333)

#### 1. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/313.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/313.js#L4)

```diff
-   41945: (VV, GV, FV) => {
+   42034: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L8` → after: `L164-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L164-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/313.js#L164-L169) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/313.js#L8)

```diff
-       k: () => XV
+       j: () => Ii,
+       n: () => ti,
+       o: () => di,
+       s: () => ji,
+       v: () => Ti,
+       z: () => qi
```

#### 3. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L10-L13` → after: `L171-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L171-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/313.js#L171-L198) · [Before (L10-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/313.js#L10-L13)

```diff
-     var kV = FV(4500);
- 
-     function iV(VV) {
-       return Number.isInteger(VV) && VV > 0 && VV <= kV.m
+     var ei = Ui(4729),
+       Ri = Ui(4724),
+       Wi = Ui(42049),
+       mi = Ui(5450);
+ 
+     function li(ii, ui) {
+       return ii(`achievements:set_${ui}`)
+     }
+     const Gi = {
+       anyLobby: "achievements:countsInAnyLobby",
+       publicLobbies: "achievements:countsInPublicLobbies",
+       publicGames: "achievements:countsInPublicGames",
+       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
+       publicGameVisits: "achievements:countsInPublicGameVisits",
+       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
+       everywhere: "achievements:countsEverywhere"
+ ... (12 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L17-L702` → after: `L202-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L202-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/313.js#L202-L340) · [Before (L17-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/313.js#L17-L702)

```diff
-       const yV = (0, kV.gb)(GV);
-       return void 0 === GV.reward || lV && iV(GV.reward) || yV.push(`reward must be an integer 1-${kV.m}, in a set with a reward`), (0, kV.ab)(VV) || yV.push(`id must match ${kV.f} and not be a prototype key`), GV.progress && (Object.hasOwn(FV, GV.progress.counter) || yV.push(`pr … [truncated]
-     }
-     const fV = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
- 
-     function KV(VV) {
-       return void 0 === VV || /(Z|[+-]\d\d:\d\d)$/.test(VV) && !Number.isNaN(Date.parse(VV))
-     }
- 
-     function yV(VV, GV) {
-       return void 0 === GV || void 0 !== VV.retiresAt && Date.parse(VV.retiresAt) <= Date.parse(GV) ? VV : {
-         ...VV,
-         retiresAt: GV
-       }
-     }
-     const IV = function(VV) {
- ... (670 more removed lines; see GitHub link above)
+       const mi = Wi.filter((ii => {
+         var ui;
+         return (null === (ui = (0, Ri.k)(ii)) || void 0 === ui ? void 0 : ui.scope) === Ui
+       })).length;
+       if (Ui === ei.mb) return 1 === mi ? ii("achievements:toastBackfillAccountOne") : ii("achievements:toastBackfillAccountMany", {
+         count: mi.toLocaleString(ui)
+       });
+       const Gi = li(ii, Ui);
+       return 1 === mi ? ii("achievements:toastBackfillOne", {
+         game: Gi
+       }) : ii("achievements:toastBackfillMany", {
+         count: mi.toLocaleString(ui),
+         game: Gi
+       })
+     }
+ 
+ ... (123 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L705-L808` → after: `L343-L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L343-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/313.js#L343-L345) · [Before (L705-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/313.js#L705-L808)

```diff
-   41952: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => KV,
-       h: () => fV,
-       l: () => yV,
-       o: () => lV
-     });
-     var kV = FV(2110),
-       iV = FV(4500);
- 
-     function lV(VV) {
-       return null !== function(VV) {
-         return (0, kV.f)(VV)
-       }(VV)
-     }
- 
- ... (88 more removed lines; see GitHub link above)
+   42023: (ii, ui, Ui) => {
+     const ei = JSON.parse('{"achievements":{"tab":"Achievements","tabShort":"Awards","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}}  … [truncated]
+     (0, Ui(1470).e)(ei)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/314.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/314.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65)

#### 1. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L4` → after: `L4-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L4-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/314.js#L4-L149) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/314.js#L4)

```diff
-   41979: (VV, GV, FV) => {
+   42034: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => Xi
+     });
+     var ei = Ui(80),
+       Ri = Ui(1320),
+       Wi = Ui.n(Ri),
+       mi = Ui(42039),
+       li = Ui(4724),
+       Gi = Ui(42036),
+       Ii = Ui(1845),
+       vi = Ui(1366);
+     const Si = new Map;
+     const Pi = 128;
+     let Di = 0;
+ 
+ ... (130 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L6-L9` → after: `L151-L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L151-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/314.js#L151-L154) · [Before (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/314.js#L6-L9)

```diff
-       getPlayerAchievementsRequest: () => OV,
-       invalidatePlayerAchievements: () => RV,
-       prefetchPlayerAchievements: () => tV,
-       usePlayerAchievements: () => qV
+       FriendsFeedAchievementIcon: () => Si,
+       getFriendsFeedAchievementDescription: () => Ii,
+       getFriendsFeedAchievementTitle: () => Gi,
+       hasFriendsFeedAchievementIcon: () => vi
```

#### 3. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L11-L25` → after: `L156-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L156-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/314.js#L156-L160) · [Before (L11-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/314.js#L11-L25)

```diff
-     var kV = FV(76),
-       iV = FV(2269),
-       lV = FV.n(iV),
-       fV = FV(453),
-       KV = FV(472),
-       yV = FV(2461),
-       IV = FV(2019),
-       dV = FV(2284),
-       XV = FV(2279),
-       MV = FV(1472);
-     const LV = new(lV())({
-         ttl: 6e4,
-         max: 100
-       }),
-       jV = new Set;
+     var ei = Ui(42039),
+       Ri = Ui(4724),
+       Wi = Ui(42034),
+       mi = Ui(42036),
+       li = Ui(1366);
```

#### 4. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L27-L29` → after: `L162-L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L162-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/314.js#L162-L164) · [Before (L27-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/314.js#L27-L29)

```diff
-     function RV() {
-       LV.clear();
-       for (const VV of jV) VV()
+     function Gi(ii) {
+       var ui, Ui;
+       return null !== (ui = null === (Ui = ei.g.getDefinition(ii)) || void 0 === Ui ? void 0 : Ui.title) && void 0 !== ui ? ui : null
```

#### 5. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L33-L72` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L168-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/314.js#L168-L169) · [Before (L33-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/314.js#L33-L72)

```diff
-       var GV, FV, kV;
-       return `${null!==(GV=VV.playerUrlId)&&void 0!==GV?GV:""}|${null!==(FV=VV.playerLowerCaseName)&&void 0!==FV?FV:""}|${null!==(kV=VV.achScope)&&void 0!==kV?kV:""}|${!0===VV.achAll}`
-     }
-     const gV = new Set([420, 435]),
-       YV = new WeakSet;
-     const wV = 1500;
- 
-     function oV(VV, GV) {
-       const FV = eV(GV),
-         kV = LV.get(FV);
-       if ((null === kV || void 0 === kV ? void 0 : kV.userContext) === VV) return kV.response;
-       const iV = async function(VV, GV) {
-         try {
-           return await VV()
-         } catch (kV) {
-           var FV;
- ... (24 more removed lines; see GitHub link above)
+       var ui, Ui;
+       return null !== (ui = null === (Ui = ei.g.getDefinition(ii)) || void 0 === Ui ? void 0 : Ui.description) && void 0 !== ui ? ui : null
```

#### 6. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L76-L84` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L173-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/314.js#L173-L174) · [Before (L76-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/314.js#L76-L84)

```diff
-       return VV.urlId ? {
-         playerUrlId: VV.urlId
-       } : {
-         playerLowerCaseName: VV.name.toLowerCase()
-       }
-     }
- 
-     function tV(VV, GV) {
-       oV(VV, OV(GV))
+       const ui = (0, Ri.k)(ii);
+       return null !== ui && void 0 !== ei.g.getDefinition(ii) && (0, mi.d)(ui.scope)
```

#### 7. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L88-L141` → after: `L178-L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L178-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/314.js#L178-L186) · [Before (L88-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/314.js#L88-L141)

```diff
-       const {
-         userContext: GV,
-         isUserContextUpdating: FV
-       } = (0, MV.e)(), iV = null === VV || void 0 === VV ? void 0 : VV.playerUrlId, lV = null === VV || void 0 === VV ? void 0 : VV.playerLowerCaseName, fV = null === VV || void 0 === VV ? void 0 : VV.achScope, KV = null === VV || void 0 === VV ? void 0 : VV.achAll, yV = VV && eV … [truncated]
-         key: null,
-         userContext: null,
-         state: {
-           status: "loading"
-         }
-       }), [XV, LV] = (0, kV.useState)(0);
-       return (0, kV.useEffect)((() => {
-         const VV = () => {
-           LV((VV => VV + 1))
-         };
-         return jV.add(VV), () => {
-           jV.delete(VV)
- ... (38 more removed lines; see GitHub link above)
+       let {
+         achievementKey: ui
+       } = ii;
+       const Ui = (0, Ri.k)(ui);
+       return Ui && ei.g.getDefinition(ui) ? (0, li.jsx)(Wi.c, {
+         scope: Ui.scope,
+         id: Ui.name,
+         locked: !1
+       }) : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/315.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/315.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b)

#### 1. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L2)

```diff
- export const ids = [314, 315];
+ export const ids = [315];
```

#### 2. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L4-L115` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L4) · [Before (L4-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L4-L115)

```diff
-   44450: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => yV,
-       h: () => KV
-     });
-     var kV = FV(4500),
-       iV = FV(1565),
-       lV = FV(41961),
-       fV = FV(1444);
- 
-     function KV(VV) {
-       return `AchievementDifficulty-${VV}`
-     }
- 
-     function yV(VV) {
-       let {
- ... (96 more removed lines; see GitHub link above)
+   42044: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L118-L127` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L8) · [Before (L118-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L118-L127)

```diff
-       i: () => XV,
-       k: () => eV,
-       l: () => KV,
-       p: () => MV,
-       t: () => gV,
-       u: () => YV,
-       v: () => RV,
-       w: () => IV,
-       x: () => jV,
-       z: () => dV
+       f: () => Si
```

#### 4. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L129-L146` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L10) · [Before (L129-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L129-L146)

```diff
-     var kV = FV(4500),
-       iV = FV(44417),
-       lV = FV(44462);
- 
-     function fV(VV) {
-       var GV, FV;
-       const kV = VV.filter((VV => null !== VV.unlockedAt)),
-         iV = null !== (GV = kV.at(-1)) && void 0 !== GV ? GV : VV[0],
-         lV = null !== (FV = VV.slice(null === iV.unlockedAt ? 0 : VV.indexOf(iV) + 1).find((VV => null === VV.unlockedAt))) && void 0 !== FV ? FV : null,
-         fV = kV.filter((VV => VV.toClaim));
-       return {
-         key: VV[0].key,
-         tiers: VV,
-         face: iV,
-         next: lV,
-         toClaim: fV
- ... (2 more removed lines; see GitHub link above)
+     var ei = Ui(4729);
```

#### 5. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L149-L174` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L13) · [Before (L149-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L149-L174)

```diff
-       if (0 === VV.toClaim.length) return null;
-       const GV = VV.toClaim.filter((VV => VV.claimableHere)),
-         FV = GV.length > 0 ? GV : VV.toClaim;
-       let kV = 0;
-       for (const iV of FV) kV += iV.xp;
-       return {
-         keys: GV.map((VV => VV.key)),
-         xp: kV,
-         rewards: (0, iV.h)(FV.map((VV => VV.reward))),
-         here: GV.length > 0
-       }
-     }
- 
-     function yV(VV) {
-       let GV = null;
-       for (const FV of VV.toClaim) FV.claimableHere && (null === GV || FV.unlockedAt > GV) && (GV = FV.unlockedAt);
- ... (10 more removed lines; see GitHub link above)
+       return Number.isInteger(ii) && ii > 0 && ii <= ei.t
```

#### 6. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L177-L192` → after: `L16-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L16-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L16-L18) · [Before (L177-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L177-L192)

```diff
-     function XV(VV, GV) {
-       const FV = new Map(VV.map((VV => [VV.id, VV]))),
-         kV = new Map;
-       for (const lV of GV) {
-         const VV = lV.ids.flatMap((VV => {
-           var GV;
-           return null !== (GV = FV.get(VV)) && void 0 !== GV ? GV : []
-         }));
-         for (const GV of lV.ids) kV.set(GV, VV)
-       }
-       const iV = [];
-       for (const lV of VV) {
-         const VV = kV.get(lV.id);
-         VV ? VV[0] === lV && iV.push(fV(VV)) : iV.push(fV([lV]))
-       }
-       return iV
+     function Wi(ii, ui, Ui, Wi) {
+       const Gi = (0, ei.ub)(ui);
+       return void 0 === ui.reward || Wi && Ri(ui.reward) || Gi.push(`reward must be an integer 1-${ei.t}, in a set with a reward`), (0, ei.qb)(ii) || Gi.push(`id must match ${ei.f} and not be a prototype key`), ui.progress && (Object.hasOwn(Ui, ui.progress.counter) || Gi.push(`pr … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L196-L212` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L23) · [Before (L196-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L196-L212)

```diff
-       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       const FV = VV.scopes.filter((VV => VV !== kV.V)),
-         iV = VV => {
-           if (VV.scope === kV.V) return FV.length;
-           const GV = FV.indexOf(VV.scope);
-           return -1 === GV ? FV.length + 1 : GV
-         };
-       return VV.shown.sets.filter((VV => dV(VV, GV))).sort(((VV, GV) => iV(VV) - iV(GV)))
-     }
- 
-     function LV(VV, GV) {
-       return VV.tiers.some((VV => VV.key === GV))
-     }
- 
-     function jV(VV, GV) {
-       var FV;
- ... (1 more removed lines; see GitHub link above)
+       return void 0 === ii || /(Z|[+-]\d\d:\d\d)$/.test(ii) && !Number.isNaN(Date.parse(ii))
```

#### 8. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L216-L234` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L27-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L27-L29) · [Before (L216-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L216-L234)

```diff
-       return VV.tiers.filter((VV => VV !== GV))
-     }
- 
-     function eV(VV, GV) {
-       var FV;
-       return null !== (FV = VV.find((VV => LV(VV, GV)))) && void 0 !== FV ? FV : null
-     }
- 
-     function gV(VV) {
-       var GV, FV;
-       let kV = null;
-       for (const fV of VV) {
-         var iV;
-         const {
-           next: VV
-         } = fV;
- ... (3 more removed lines; see GitHub link above)
+       return void 0 === ui || void 0 !== ii.retiresAt && Date.parse(ii.retiresAt) <= Date.parse(ui) ? ii : {
+         ...ii,
+         retiresAt: ui
```

#### 9. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L238-L263` → after: `L32-L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L32-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L32-L691) · [Before (L238-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L238-L263)

```diff
- 
-     function YV(VV, GV) {
-       var FV, kV, iV, fV, KV;
-       let IV = null;
-       for (const lV of GV) {
-         const VV = yV(lV);
-         null !== VV && (null === IV || VV > IV.at) && (IV = {
-           key: lV.key,
-           at: VV
-         })
-       }
-       if (IV) return IV.key;
-       const dV = null === (FV = GV[0]) || void 0 === FV ? void 0 : FV.face.scope,
-         XV = void 0 !== dV && VV.scopes.includes(dV) ? gV(GV) : null;
-       if (null !== XV) return XV;
-       const MV = null !== (kV = null !== (iV = null !== (fV = GV.find((VV => {
- ... (10 more removed lines; see GitHub link above)
+     const Ii = function(ii) {
+         var ui, Ui, Ii, vi, Si;
+         const Pi = null !== (ui = ii.counters) && void 0 !== ui ? ui : {},
+           Di = function(ii) {
+             const ui = [],
+               Ui = ii.scope === ei.mb;
+             (0, ei.qb)(ii.scope) || ui.push(`scope must match ${ei.f} and not be a prototype key`), Ui !== (ii.games === ei.C) ? ui.push(`games is "${ei.C}" exactly for the ${ei.mb} set`) : 0 === ii.games.length && ui.push("games must list at least one analytics id"), Number.isNa … [truncated]
+             const {
+               seedVersion: Ri = null
+             } = ii;
+             null === Ri || Number.isInteger(Ri) && Ri > 0 || ui.push("seedVersion must be a positive integer");
+             for (const Wi in ii.counters) {
+               (0, ei.qb)(Wi) || ui.push(`counter ${Wi} must match ${ei.f} and not be a prototype key`);
+               const {
+                 kind: Ri = "sum",
+                 mirrorsStat: mi,
+ ... (644 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L265` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L693) · [Before (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L265)

```diff
-           next: GV
+           set: ui
```

#### 11. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L267-L344` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L695-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L695-L696) · [Before (L267-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L267-L344)

```diff
-         return null !== GV
-       }))) && void 0 !== kV ? kV : GV[0];
-       return null !== (KV = null === MV || void 0 === MV ? void 0 : MV.key) && void 0 !== KV ? KV : null
-     }
-   },
-   44403: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => XV,
-       d: () => IV,
-       e: () => LV
-     });
-     var kV = FV(76),
-       iV = FV(44411);
- 
-     function lV(VV) {
-       let {
- ... (62 more removed lines; see GitHub link above)
+         return ui.scope
+       }));
```

#### 12. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L346-L354` → after: `L698-L702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L698-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L698-L702) · [Before (L346-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L346-L354)

```diff
-     function LV() {
-       const VV = (0, kV.useContext)(MV),
-         {
-           gameState: GV
-         } = (0, yV.l)(["gameState"]),
-         {
-           hasRecord: FV
-         } = IV();
-       return null !== VV && void 0 !== VV ? VV : "inGame" === GV && FV
+     function Pi(ii, ui) {
+       var Ui;
+       let ei = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+       const Ri = null === (Ui = vi.find((ui => ui.set.scope === ii))) || void 0 === Ui ? void 0 : Ui.set;
+       return void 0 !== Ri && Object.hasOwn("achievement" === ei ? Ri.achievements : Ri.counters, ui)
```

#### 13. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L357` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L705) · [Before (L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L357)

```diff
-   44455: (VV, GV, FV) => {
+   42049: (ii, ui, Ui) => {
```

#### 14. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L359` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L707) · [Before (L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L359)

```diff
-       c: () => XV,
+       b: () => li,
```

#### 15. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L361-L365` → after: `L709-L710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L709-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L709-L710) · [Before (L361-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L361-L365)

```diff
-       h: () => oV,
-       i: () => YV,
-       k: () => gV,
-       o: () => eV,
-       p: () => OV
+       g: () => Gi,
+       j: () => Wi
```

#### 16. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L367-L388` → after: `L712-L713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L712-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L712-L713) · [Before (L367-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L367-L388)

```diff
-     var kV = FV(76),
-       iV = FV(4500),
-       lV = FV(44458),
-       fV = FV(41961),
-       KV = FV(44462);
-     const yV = 6e4,
-       IV = 60 * yV,
-       dV = 24 * IV;
- 
-     function XV(VV, GV) {
-       const FV = VV - GV;
-       return FV <= 0 ? null : FV >= dV ? {
-         unit: "days",
-         count: Math.floor(FV / dV)
-       } : FV >= IV ? {
-         unit: "hours",
- ... (6 more removed lines; see GitHub link above)
+     var ei = Ui(2080),
+       Ri = Ui(4729);
```

#### 17. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L391-L402` → after: `L716-L718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L716-L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L716-L718) · [Before (L391-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L391-L402)

```diff
-       let {
-         retiresAt: GV
-       } = VV;
-       return void 0 === GV ? null : Date.parse(GV)
-     }
- 
-     function LV(VV) {
-       return VV.hidesCountdown ? null : MV(VV)
-     }
- 
-     function jV(VV, GV) {
-       return (0, iV.Z)(VV, GV) ? null : LV(VV)
+       return null !== function(ii) {
+         return (0, ei.f)(ii)
+       }(ii)
```

#### 18. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L406-L440` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L722) · [Before (L406-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L406-L440)

```diff
-       let FV = null;
-       for (const kV of VV.tiers) {
-         const VV = null === kV.unlockedAt ? jV(kV.definition, GV) : null;
-         null !== VV && (null === FV || VV < FV) && (FV = VV)
-       }
-       return FV
-     }
- 
-     function eV(VV) {
-       const GV = Object.values(VV.achievements).map((VV => {
-         var GV;
-         return null !== (GV = LV(VV)) && void 0 !== GV ? GV : Number.NaN
-       }));
-       return GV.length > 0 && !Number.isNaN(GV[0]) && GV.every((VV => VV === GV[0])) ? GV[0] : null
-     }
- 
- ... (19 more removed lines; see GitHub link above)
+       return Wi(ui) ? (0, Ri.fb)(ii) : 0
```

#### 19. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L444-L465` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L726) · [Before (L444-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L444-L465)

```diff
-       const kV = Object.keys(GV.achievements).filter((VV => (0, iV.Z)(GV.achievements[VV], FV))).map((FV => (0, KV.k)(VV, GV, FV))).filter((VV => null !== VV.unlockedAt)),
-         fV = Object.keys(GV.counters).map((VV => ({
-           counter: VV,
-           ids: (0, iV.H)(GV, VV)
-         })));
-       return (0, lV.i)(kV, fV)
-     }
- 
-     function oV(VV, GV) {
-       const FV = [],
-         kV = [];
-       for (const iV of VV.shown.sets) {
-         const fV = wV(VV, iV, GV);
-         0 !== fV.length && ((0, lV.z)(iV, GV) ? FV.push(...fV) : kV.push({
-           set: iV,
-           badges: fV
- ... (6 more removed lines; see GitHub link above)
+       return null !== ui || mi(ii, Ui) > 0
```

#### 20. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L469-L482` → after: `L730-L733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L730-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L730-L733) · [Before (L469-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L469-L482)

```diff
-       const [GV, FV] = (0, kV.useState)(Date.now);
-       let lV = Number.POSITIVE_INFINITY;
-       for (const kV of VV)
-         for (const VV of Object.values(kV.achievements)) {
-           const FV = (0, iV.Z)(VV, GV) ? null : MV(VV);
-           lV = Math.min(lV, null !== FV && void 0 !== FV ? FV : Number.POSITIVE_INFINITY)
-         }
-       return (0, kV.useEffect)((() => {
-         if (lV === Number.POSITIVE_INFINITY) return;
-         const VV = setTimeout((() => {
-           FV(Date.now())
-         }), Math.min(yV, lV - GV));
-         return () => {
-           clearTimeout(VV)
+       let ui = null;
+       for (const {
+           startsAtMs: Ui,
+           endsAtMs: Ri
```

#### 21. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L484` → after: `L735-L737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L735-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L735-L737) · [Before (L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L484)

```diff
-       }), [GV, lV]), GV
+         of ei.k)
+         for (const ei of [Ui, Ri]) ei > ii && (null === ui || ei < ui) && (ui = ei);
+       return ui
```

#### 22. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L487` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L740) · [Before (L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L487)

```diff
-   44462: (VV, GV, FV) => {
+   42039: (ii, ui, Ui) => {
```

#### 23. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L489-L498` → after: `L742-L743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L742-L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L742-L743) · [Before (L489-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L489-L498)

```diff
-       e: () => jV,
-       f: () => qV,
-       i: () => gV,
-       k: () => LV,
-       n: () => eV,
-       r: () => wV,
-       s: () => RV,
-       u: () => tV,
-       x: () => oV,
-       y: () => TV
+       c: () => li,
+       g: () => Gi
```

#### 24. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L500-L519` → after: `L745-L756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L745-L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L745-L756) · [Before (L500-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L500-L519)

```diff
-     var kV = FV(162),
-       iV = FV(4500),
-       lV = FV(4497),
-       fV = FV(41940),
-       KV = FV(44382),
-       yV = FV(41541),
-       IV = FV(4489);
-     const dV = new Map;
- 
-     function XV(VV) {
-       let GV = dV.get(VV);
-       if (!GV) {
-         GV = new Map;
-         for (const FV of (0, iV.P)(VV)) FV.ids.forEach(((VV, kV) => {
-           GV.set(VV, {
-             index: kV + 1,
- ... (4 more removed lines; see GitHub link above)
+     var ei = Ui(4724),
+       Ri = Ui(4729),
+       Wi = Ui(42044),
+       mi = Ui(42049);
+     class li {
+       constructor(ii) {
+         this.sets = ii, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
+         const ui = ii.filter((ii => ii.games === Ri.C));
+         if (1 !== ui.length) throw new Error(`Expected one global achievement set, got ${ui.length}`);
+         this.globalSet = ui[0];
+         for (const Ui of ii) this.add(Ui);
+         for (const Ui of this.setsByGame.values()) Ui.sort(((ii, ui) => ii.games.length - ui.games.length))
```

#### 25. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L521-L563` → after: `L758-L765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L758-L765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L758-L765) · [Before (L521-L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L521-L563)

```diff
-       return GV
-     }
- 
-     function MV(VV, GV) {
-       var FV;
-       const kV = null === (FV = GV.progress) || void 0 === FV ? void 0 : FV.counter;
-       return VV.scope === iV.V && void 0 !== kV && iV.w.includes(kV)
-     }
- 
-     function LV(VV, GV, FV) {
-       var KV, yV, IV, dV;
-       const LV = GV.achievements[FV],
-         jV = (0, lV.g)(GV.scope, FV),
-         RV = Object.hasOwn(VV.unlocks, jV) ? VV.unlocks[jV] : null,
-         eV = VV.unclaimed.includes(jV),
-         gV = null !== (KV = null === (yV = LV.progress) || void 0 === yV ? void 0 : yV.target) && void 0 !== KV ? KV : 0,
- ... (27 more removed lines; see GitHub link above)
+       add(ii) {
+         if (this.setByScope.has(ii.scope) || (0, ei.g)(ii.scope)) throw new Error(`Achievement set scope ${ii.scope} is taken by another set or reads as a custom game's`);
+         if (this.setByScope.set(ii.scope, ii), ii.games !== Ri.C)
+           for (const Ui of ii.games) {
+             var ui;
+             const ei = null !== (ui = this.setsByGame.get(Ui)) && void 0 !== ui ? ui : [];
+             ei.push(ii), this.setsByGame.set(Ui, ei)
+           }
```

#### 26. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L565-L590` → after: `L767-L769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L767-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L767-L769) · [Before (L565-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L565-L590)

```diff
-     }
- 
-     function jV(VV, GV, FV) {
-       var iV, lV;
-       const IV = (0, kV.h)();
-       for (const kV of GV.achUnlocked) IV[kV] = 0;
-       return {
-         hasRecord: !0,
-         releasedScopes: FV,
-         shown: (0, KV.e)(fV.e, FV).shown,
-         scopes: [],
-         rewardScopes: [],
-         unlocks: IV,
-         claims: IV,
-         counters: (0, kV.h)(),
-         xp: null !== (iV = VV.achXp) && void 0 !== iV ? iV : 0,
- ... (10 more removed lines; see GitHub link above)
+       getAchievementSet(ii) {
+         var ui;
+         return null !== (ui = this.setByScope.get(ii)) && void 0 !== ui ? ui : null
```

#### 27. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L592-L604` → after: `L771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L771) · [Before (L592-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L592-L604)

```diff
-     }
- 
-     function RV(VV, GV) {
-       var FV, iV, lV;
-       return null !== (FV = (0, kV.d)(null !== (iV = null === (lV = VV.otherPlayer) || void 0 === lV ? void 0 : lV.secrets) && void 0 !== iV ? iV : {}, GV)) && void 0 !== FV ? FV : 0
-     }
- 
-     function eV(VV) {
-       const GV = new Map;
-       for (const {
-           definition: kV
-         }
-         of VV) {
+       getAchievementSetsForGame(ii) {
```

#### 28. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L606` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L773) · [Before (L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L606)

```diff
-         if (kV.hint) GV.set(kV.hint, (null !== (FV = GV.get(kV.hint)) && void 0 !== FV ? FV : 0) + 1)
+         return null !== (ui = this.setsByGame.get(ii)) && void 0 !== ui ? ui : []
```

#### 29. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L608-L637` → after: `L775-L777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L775-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L775-L777) · [Before (L608-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L608-L637)

```diff
-       return [...GV]
-     }
- 
-     function gV(VV, GV) {
-       const FV = (0, lV.n)(GV),
-         kV = FV && VV.shown.getAchievementSet(FV.scope);
-       return kV && Object.hasOwn(kV.achievements, FV.name) ? LV(VV, kV, FV.name) : null
-     }
- 
-     function YV(VV, GV) {
-       return (0, IV.i)(GV) || Object.hasOwn(VV.unlocks, GV)
-     }
- 
-     function wV(VV, GV) {
-       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
-       return Object.keys(GV.achievements).map((FV => LV(VV, GV, FV))).filter((GV => YV(VV, GV.key) && (!(0, iV.Z)(GV.definition, FV) || null !== GV.unlockedAt)))
- ... (14 more removed lines; see GitHub link above)
+       getModeKey(ii) {
+         var ui, Ui;
+         return null !== (ui = null === (Ui = this.getAchievementSetsForGame(ii)[0]) || void 0 === Ui ? void 0 : Ui.scope) && void 0 !== ui ? ui : ii
```

#### 30. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L639-L650` → after: `L779-L782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L779-L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L779-L782) · [Before (L639-L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L639-L650)

```diff
-       return kV = Math.min(yV.length, kV + RV(VV, GV.scope)), {
-         scope: GV.scope,
-         unlocked: kV,
-         total: yV.length,
-         toClaim: VV.unclaimed.filter((VV => {
-           const FV = (0, lV.n)(VV);
-           return (null === FV || void 0 === FV ? void 0 : FV.scope) === GV.scope && yV.includes(FV.name)
-         })).length,
-         earnedXp: fV,
-         totalXp: KV,
-         fraction: 0 === yV.length ? 0 : kV / yV.length,
-         mastered: yV.length > 0 && kV === yV.length
+       getDefinition(ii) {
+         const ui = (0, ei.k)(ii),
+           Ui = ui && this.getAchievementSet(ui.scope);
+         return Ui && Object.hasOwn(Ui.achievements, ui.name) ? Ui.achievements[ui.name] : null
```

#### 31. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L652-L744` → after: `L784-L793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L784-L793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L784-L793) · [Before (L652-L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L652-L744)

```diff
-     }
- 
-     function OV(VV) {
-       return null === VV.progress ? 0 : VV.progress.value / VV.progress.target
-     }
- 
-     function tV(VV) {
-       return null === VV.unlockedAt && !VV.hidden && !(0, iV.Z)(VV.definition) && null !== VV.progress && VV.progress.value > 0
-     }
- 
-     function qV(VV, GV) {
-       return OV(GV) - OV(VV) || VV.xp - GV.xp
-     }
-     const AV = [
-       [10, "X"],
-       [9, "IX"],
- ... (77 more removed lines; see GitHub link above)
+       getReward(ii) {
+         const ui = (0, ei.k)(ii),
+           Ui = ui && this.getAchievementSet(ui.scope);
+         return Ui ? (0, Ri.Y)(Ui, ui.name) : null
+       }
+       givesClaimAt(ii, ui) {
+         const Ui = this.getDefinition(ii);
+         return null !== Ui && (0, mi.b)(Ui, this.getReward(ii), ui)
+       }
+       isClaimableIn(ii, ui) {
```

#### 32. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L746-L756` → after: `L795-L797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L795-L797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L795-L797) · [Before (L746-L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L746-L756)

```diff
-         ! function(VV) {
-           VV instanceof fV.e && gV.has(VV.httpCode) || VV instanceof Error && YV.has(VV) || (0, yV.reportClientError)("uncaught", VV, `achievements_${(0,XV.k)(VV)}`)
-         }(VV), (null === (GV = LV.get(FV)) || void 0 === GV ? void 0 : GV.response) === iV && LV.delete(FV)
-       })), iV
-     }
- 
-     function OV(VV) {
-       return VV.urlId ? {
-         playerUrlId: VV.urlId
-       } : {
-         playerLowerCaseName: VV.name.toLowerCase()
+         if (null === this.getReward(ii)) return !0;
+         const Ri = null === (Ui = (0, ei.k)(ii)) || void 0 === Ui ? void 0 : Ui.scope;
+         return void 0 !== Ri && ui.includes(Ri)
```

#### 33. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L758-L817` → after: `L799-L800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L799-L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L799-L800) · [Before (L758-L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L758-L817)

```diff
-     }
- 
-     function tV(VV, GV) {
-       oV(VV, OV(GV))
-     }
- 
-     function qV(VV) {
-       const {
-         userContext: GV,
-         isUserContextUpdating: FV
-       } = (0, MV.e)(), iV = null === VV || void 0 === VV ? void 0 : VV.playerUrlId, lV = null === VV || void 0 === VV ? void 0 : VV.playerLowerCaseName, fV = null === VV || void 0 === VV ? void 0 : VV.achScope, KV = null === VV || void 0 === VV ? void 0 : VV.achAll, yV = VV && eV … [truncated]
-         key: null,
-         userContext: null,
-         state: {
-           status: "loading"
-         }
- ... (44 more removed lines; see GitHub link above)
+       getKnownKeys(ii) {
+         return ii.filter((ii => null !== this.getDefinition(ii)))
```

#### 34. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L820-L839` → after: `L803-L809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L803-L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L803-L809) · [Before (L820-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/315.js#L820-L839)

```diff
-   },
-   42505: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => iV,
-       h: () => kV,
-       l: () => KV
-     });
-     const kV = "Plugin|Achievements",
-       iV = 8,
-       lV = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
- 
-     function fV(VV) {
-       return "object" === typeof VV && null !== VV && !Array.isArray(VV)
-     }
- 
-     function KV(VV) {
- ... (4 more removed lines; see GitHub link above)
+     const Gi = new li(Wi.b.map((ii => {
+       let {
+         set: ui
+       } = ii;
+       return ui
+     })).sort(((ii, ui) => Number(ui.games === Ri.C) - Number(ii.games === Ri.C) || (ii.scope < ui.scope ? -1 : ii.scope > ui.scope ? 1 : 0))))
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/316.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/316.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064)

#### 1. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L4-L10` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/316.js#L4-L9) · [Before (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/316.js#L4-L10)

```diff
-   41993: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => dV,
-       f: () => KV,
-       j: () => IV,
-       m: () => yV,
-       o: () => wV
+   42068: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       getPlayerAchievementsRequest: () => Oi,
+       invalidatePlayerAchievements: () => Xi,
+       prefetchPlayerAchievements: () => ti,
+       usePlayerAchievements: () => Ti
```

#### 2. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L12-L39` → after: `L11-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L11-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/316.js#L11-L29) · [Before (L12-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/316.js#L12-L39)

```diff
-     var kV = FV(479),
-       iV = FV(2435),
-       lV = FV(7867);
-     class fV {
-       constructor(VV, GV) {
-         this.width = VV, this.capacity = GV, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(VV * GV)
-       }
-       push(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const FV = this.data,
-           kV = this.next * this.width;
-         for (let iV = 0; iV < this.width; iV++) FV[kV + iV] = VV[GV + iV];
-         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
-       }
-       rows() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
- ... (12 more removed lines; see GitHub link above)
+     var ei = Ui(80),
+       Ri = Ui(2240),
+       Wi = Ui.n(Ri),
+       mi = Ui(433),
+       li = Ui(458),
+       Gi = Ui(2396),
+       Ii = Ui(1996),
+       vi = Ui(2248),
+       Si = Ui(2246),
+       Pi = Ui(1397);
+     const Di = new(Wi())({
+         ttl: 6e4,
+         max: 100
+       }),
+       Zi = new Set;
+ 
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L77` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/316.js#L33-L34) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/316.js#L77)

```diff
-       return "js" === VV ? dV.jsClient : dV.wasmClient
+       var ui, Ui, ei;
+       return `${null!==(ui=ii.playerUrlId)&&void 0!==ui?ui:""}|${null!==(Ui=ii.playerLowerCaseName)&&void 0!==Ui?Ui:""}|${null!==(ei=ii.achScope)&&void 0!==ei?ei:""}|${!0===ii.achAll}`
```

#### 4. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L79-L82` → after: `L36-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L36-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/316.js#L36-L72) · [Before (L79-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/316.js#L79-L82)

```diff
-     class YV {
-       constructor() {
-         this.steps = new fV(KV, XV), this.events = new fV(LV.length, XV), this.frames = new fV(jV.length, XV), this.cameraSets = new fV(lV.t, 256), this.changes = new fV(eV.length, 256)
-       }
+     const zi = new Set([420, 435]),
+       Yi = new WeakSet;
+     const di = 1500;
+ 
+     function si(ii, ui) {
+       const Ui = Qi(ui),
+         ei = Di.get(Ui);
+       if ((null === ei || void 0 === ei ? void 0 : ei.userContext) === ii) return ei.response;
+       const Ri = async function(ii, ui) {
+         try {
+           return await ii()
+         } catch (ei) {
+           var Ui;
+           if (!(ei instanceof mi.d) || 429 !== ei.httpCode) throw ei;
+           if (await (0, li.I)((0, vi.i)(Math.max(di, null !== (Ui = ei.retryAfterMs) && void 0 !== Ui ? Ui : 0))), !ui()) throw Yi.add(ei), ei;
+           return ii()
+ ... (21 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L200` → after: `L76-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L76-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/316.js#L76-L80) · [Before (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/316.js#L200)

```diff
-       return (0, lV.A)(VV).toFixed(1)
+       return ii.urlId ? {
+         playerUrlId: ii.urlId
+       } : {
+         playerLowerCaseName: ii.name.toLowerCase()
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L204-L211` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/316.js#L84) · [Before (L204-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/316.js#L204-L211)

```diff
-       return `camera set by ${fV.get(VV[GV+1])}: heading ${`${KV(VV[GV+2])} -> ${KV(VV[GV+4])}`} deg, pitch ${`${KV(VV[GV+3])} -> ${KV(VV[GV+5])}`} deg, at ${VV[GV].toFixed(1)} ms`
-     }
-     var IV = FV(41993),
-       dV = FV(1266);
-     const XV = 2;
- 
-     function MV(VV) {
-       return Number.isFinite(VV) ? String(Math.round(10 * VV) / 10) : String(VV)
+       si(ii, Oi(ui))
```

#### 7. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L215-L219` → after: `L88-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L88-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/316.js#L88-L140) · [Before (L215-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/316.js#L215-L219)

```diff
-       return Number.isFinite(VV) ? VV.toFixed(1) : String(VV)
-     }
-     class jV {
-       constructor() {
-         this.frames = 0, this.looked = 0, this.idle = 0, this.XGV = 0, this.pastLimit = 0, this.lockSkips = 0, this.Kj = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned … [truncated]
+       const {
+         userContext: ui,
+         isUserContextUpdating: Ui
+       } = (0, Pi.d)(), Ri = null === ii || void 0 === ii ? void 0 : ii.playerUrlId, Wi = null === ii || void 0 === ii ? void 0 : ii.playerLowerCaseName, mi = null === ii || void 0 === ii ? void 0 : ii.achScope, li = null === ii || void 0 === ii ? void 0 : ii.achAll, Gi = ii && Qi … [truncated]
+         key: null,
+         userContext: null,
+         state: {
+           status: "loading"
+         }
+       }), [Si, Di] = (0, ei.useState)(0);
+       return (0, ei.useEffect)((() => {
+         const ii = () => {
+           Di((ii => ii + 1))
+         };
+         return Zi.add(ii), () => {
+           Zi.delete(ii)
+ ... (37 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/317.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/317.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9)

#### 1. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/317.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/317.js#L2)

```diff
- export const ids = [317];
+ export const ids = [316, 317];
```

#### 2. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/317.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/317.js#L4)

```diff
-   42008: (VV, GV, FV) => {
+   44410: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/317.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/317.js#L6)

```diff
-       showInterestPopup: () => yV
+       e: () => Gi,
+       g: () => li
```

#### 4. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L8-L13` → after: `L9-L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L9-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/317.js#L9-L298) · [Before (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/317.js#L8-L13)

```diff
-     FV(7137);
-     var kV = FV(76),
-       iV = FV(1863),
-       lV = FV(7142),
-       fV = FV(6735),
-       KV = FV(1444);
+     var ei = Ui(4729),
+       Ri = Ui(1470),
+       Wi = Ui(42056),
+       mi = Ui(1366);
+ 
+     function li(ii) {
+       return `AchievementDifficulty-${ii}`
+     }
+ 
+     function Gi(ii) {
+       let {
+         difficulty: ui,
+         labelShown: Ui = !0
+       } = ii;
+       const {
+         t: Gi
+ ... (274 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L16-L31` → after: `L301-L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L301-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/317.js#L301-L439) · [Before (L16-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/317.js#L16-L31)

```diff
-       const VV = {
-         saved: !1
-       };
-       return iV.NotificationProvider.showCustomPopup({
-         body: GV => (0, KV.jsx)(IV, {
-           onSave: FV => {
-             VV.saved = !0, (0, fV.k)(FV), GV()
-           },
-           onSkip: GV
-         }),
-         middleScreenPopupClassName: "InterestPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         onClose: () => {
-           VV.saved || (0, fV.o)("popup")
-         }
+       const [ii, ui] = (0, ei.useState)((() => Ri.achievementClientState.getSnapshot()));
+       return (0, ei.useEffect)((() => (ui(Ri.achievementClientState.getSnapshot()), Ri.achievementClientState.subscribe((() => {
+         ui(Ri.achievementClientState.getSnapshot())
+       })))), []), ii
+     }
+     const vi = new class {
+       constructor(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
+         this.fetchRarities = ii, this.now = ui, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
+       }
+       get() {
+         return this.rarities
+       }
+       subscribe(ii) {
+         return this.listeners.add(ii), () => {
+           this.listeners.delete(ii)
+ ... (123 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L35-L39` → after: `L443-L475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L443-L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/317.js#L443-L475) · [Before (L35-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/317.js#L35-L39)

```diff
-     function IV(VV) {
-       let {
-         onSave: GV,
-         onSkip: FV
-       } = VV;
+     function di(ii, ui, Ui) {
+       const ei = Object.keys(ui.achievements).filter((ii => (0, Ri.nb)(ui.achievements[ii], Ui))).map((Ui => (0, li.o)(ii, ui, Ui))).filter((ii => null !== ii.unlockedAt)),
+         mi = Object.keys(ui.counters).map((ii => ({
+           counter: ii,
+           ids: (0, Ri.S)(ui, ii)
+         })));
+       return (0, Wi.f)(ei, mi)
+     }
+ 
+     function si(ii, ui) {
+       const Ui = [],
+         ei = [];
+       for (const Ri of ii.shown.sets) {
+         const mi = di(ii, Ri, ui);
+         0 !== mi.length && ((0, Wi.E)(Ri, ui) ? Ui.push(...mi) : ei.push({
+           set: Ri,
+ ... (17 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L41-L48` → after: `L477-L839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L477-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/317.js#L477-L839) · [Before (L41-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/317.js#L41-L48)

```diff
-         (0, fV.h)()
-       }), []), (0, KV.jsx)(lV.c, {
-         onSave: GV,
-         onSkip: FV,
-         padDefaultFocus: !0
-       })
-     }
-   }
+         if (Wi === Number.POSITIVE_INFINITY) return;
+         const ii = setTimeout((() => {
+           Ui(Date.now())
+         }), Math.min(Gi, Wi - ui));
+         return () => {
+           clearTimeout(ii)
+         }
+       }), [ui, Wi]), ui
+     }
+   },
+   44425: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       A: () => si,
+       E: () => gi,
+       d: () => Zi,
+       h: () => Ti,
+ ... (347 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/318.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/318.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c)

#### 1. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L4` → after: `L4-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L4-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/318.js#L4-L183) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/318.js#L4)

```diff
-   42044: (VV, GV, FV) => {
+   42084: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => vi,
+       e: () => li,
+       h: () => Ii,
+       k: () => Gi,
+       l: () => di
+     });
+     var ei = Ui(467),
+       Ri = Ui(2373),
+       Wi = Ui(8128);
+     class mi {
+       constructor(ii, ui) {
+         this.width = ii, this.capacity = ui, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ii * ui)
+       }
+       push(ii) {
+ ... (164 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L6` → after: `L185-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L185-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/318.js#L185-L188) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/318.js#L6)

```diff
-       PartyStripFigures: () => oV
+       LOOK_DEBUG_HEADER: () => Si,
+       endLookDebugTake: () => Yi,
+       saveLookCapture: () => di,
+       startLookDebug: () => zi
```

#### 3. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L8-L19` → after: `L190-L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L190-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/318.js#L190-L214) · [Before (L8-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/318.js#L8-L19)

```diff
-     var kV = FV(76),
-       iV = FV(7227),
-       lV = FV(39350),
-       fV = FV(42049),
-       KV = FV(42065),
-       yV = FV(7220),
-       IV = FV(41492),
-       dV = FV(41500),
-       XV = FV(7223);
- 
-     function MV(VV) {
-       return (0, IV.c)(VV)
+     var ei = Ui(8128),
+       Ri = Ui(1653),
+       Wi = Ui(2573);
+     const mi = new Map(Object.entries(ei.x).map((ii => {
+       let [ui, Ui] = ii;
+       return [Ui, ui]
+     })));
+ 
+     function li(ii) {
+       return (0, Wi.u)(ii).toFixed(1)
+     }
+ 
+     function Gi(ii, ui) {
+       return `camera set by ${mi.get(ii[ui+1])}: heading ${`${li(ii[ui+2])} -> ${li(ii[ui+4])}`} deg, pitch ${`${li(ii[ui+3])} -> ${li(ii[ui+5])}`} deg, at ${ii[ui].toFixed(1)} ms`
+     }
+     var Ii = Ui(42084),
+ ... (9 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L22-L121` → after: `L217-L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L217-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/318.js#L217-L264) · [Before (L22-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/318.js#L22-L121)

```diff
-       constructor(VV, GV, FV) {
-         this.container = VV, this.onDone = FV, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.PX = () => {
-           this.frame++;
-           let VV = !1,
-             GV = 0;
-           if (this.keys.forEach(((FV, kV) => {
-               var iV;
-               if (void 0 !== XV.f.current().still(FV)) return;
-               GV++;
-               const lV = function(VV, GV, FV) {
-                 const kV = VV.getBoundingClientRect(),
-                   iV = kV.left + GV * kV.width / FV,
-                   lV = kV.left + (GV + 1) * kV.width / FV,
-                   fV = (iV + lV) / 2;
-                 let KV = null;
-                 for (const RV of VV.querySelectorAll("canvas")) {
- ... (84 more removed lines; see GitHub link above)
+       constructor() {
+         this.frames = 0, this.looked = 0, this.idle = 0, this.Fii = 0, this.pastLimit = 0, this.lockSkips = 0, this.KD = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned … [truncated]
+       }
+       moved() {
+         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.Fii > 0 || this.dropped > 0 || this.cameraSets > 0
+       }
+       unlooked() {
+         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
+       }
+       inputWorthLogging() {
+         return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
+       }
+       hasEvent() {
+         return this.Fii > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
+       }
+     }
+ ... (32 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L123-L155` → after: `L266-L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L266-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/318.js#L266-L294) · [Before (L123-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/318.js#L123-L155)

```diff
-           return null !== (GV = FV.get(VV.name)) && void 0 !== GV ? GV : null
-         }))
-       }), [VV, FV])
-     }
-     var wV = FV(1444);
-     const oV = (0, kV.memo)((function(VV) {
-       let {
-         people: GV,
-         onShown: FV,
-         onStills: IV
-       } = VV;
-       const dV = (0, kV.useRef)(null),
-         XV = (0, kV.useRef)(FV);
-       XV.current = FV;
-       const MV = (0, kV.useRef)(!1),
-         jV = (0, kV.useRef)(null),
- ... (17 more removed lines; see GitHub link above)
+           const Ui = null !== document.pointerLockElement;
+           if (Ii.l.mouseMove(ii, Ui), !this.topicOn) return;
+           const ei = this.tally,
+             {
+               movementX: Ri,
+               movementY: Wi
+             } = ii;
+           ei.events++, ei.pointers.set(this.pointerType, (null !== (ui = ei.pointers.get(this.pointerType)) && void 0 !== ui ? ui : 0) + 1);
+           const mi = Math.max(Math.abs(Ri), Math.abs(Wi));
+           ei.eventMax = Math.max(ei.eventMax, mi), mi > 0 && ("touch" !== this.pointerType || this.pointerMoved) && ei.pointerMoves++, mi >= 200 && (ei.bigEvents++, this.eventOutlier(`big mousemove (${Ri}, ${Wi}) at ${Di(ii.timeStamp)} ms, lock ${Ui?"held":"free"}`))
+         }, this.onLockChange = () => {
+           const ii = document.pointerLockElement;
+           ii ? Ii.l.lockGained() : Ii.l.change(Ii.b.lockLost), this.topicOn && (0, Ri.m)("look", `pointer lock ${ii?`gained (${ii.tagName.toLowerCase()})`:"lost"} at ${Di(performance.now())} ms`)
+         }, this.onLockError = () => {
+           Ii.l.change(Ii.b.lockError), this.topicOn && (0, Ri.m)("look", `pointer lock request failed at ${Di(performance.now())} ms`)
+         }, this.onVisibility = () => {
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L157-L175` → after: `L296-L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L296-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/318.js#L296-L370) · [Before (L157-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/318.js#L157-L175)

```diff
-         }), [eV]),
-         oV = void 0 !== IV,
-         OV = YV(GV, !oV),
-         tV = (0, kV.useMemo)((() => void 0 === OV ? gV : {
-           ...gV,
-           emotes: OV
-         }), [gV, OV]);
-       return (0, KV.e)(dV, lV.e, tV), (0, kV.useEffect)((() => {
-         var VV;
-         MV.current = !1, null === (VV = XV.current) || void 0 === VV || VV.call(XV, !1)
-       }), [gV]), (0, kV.useEffect)((() => {
-         if (!oV) return;
-         const VV = new LV(dV.current, GV, IV);
-         return MV.current && VV.drawn(), jV.current = VV, () => {
-           VV.stop(), jV.current = null
-         }
- ... (3 more removed lines; see GitHub link above)
+           const ui = ii.looked > 0 ? ii.dtSum / ii.looked : NaN,
+             Ui = [`${ii.frames} frames (${ii.looked} looked, ${ii.idle} idle${"wasm"===Ii.l.client?`, ${ii.KD} carried`:""})`, `dt avg ${Di(ui)} min ${Di(ii.dtMin)} max ${Di(ii.dtMax)}, ${ii.longFrames} long`, `${ii.events} mousemoves (max ${Pi(ii.eventMax)} px, ${ii.bigEvents} b … [truncated]
+           ii.dropped > 0 && Ui.push(`${ii.dropped} doubled spike copies dropped`), ii.cameraSets > 0 && Ui.push(`${ii.cameraSets} camera sets`), ii.cameraSetsLost > 0 && Ui.push(`${ii.cameraSetsLost} camera set records lost`), ii.lost > 0 && Ui.push(`${ii.lost} records lost`), ii … [truncated]
+           const ei = [];
+           ii.events > 0 && ei.push(`moves by pointer: ${Array.from(ii.pointers,(ii=>{let[ui,Ui]=ii;return`${ui} ${Ui}`})).join(", ")}`), "wasm" === Ii.l.client && ei.push(`menu ${ii.menuFrames}, frozen ${ii.frozenFrames}, lockless ${ii.locklessFrames} frames`, `moves dropped: unp … [truncated]
+         }
+       }
+       start(ii, ui) {
+         if (Ii.l.start(ii, null !== document.pointerLockElement), this.takes = ui, this.topicOn) {
+           const {
+             screen: ui
+           } = window;
+           (0, Ri.m)("look", `start: ${ii} client, dpr ${window.devicePixelRatio}, screen ${ui.width}x${ui.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
+         }
+         if (!this.started) {
+           if (this.started = !0, (0, vi.e)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror" … [truncated]
+ ... (59 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L177-L261` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/318.js#L372) · [Before (L177-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/318.js#L177-L261)

```diff
-     }))
-   },
-   42065: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => lV
-     });
-     var kV = FV(76),
-       iV = FV(5753);
- 
-     function lV(VV, GV, FV) {
-       const lV = (0, kV.useRef)(null),
-         {
-           width: fV,
-           height: KV
-         } = (0, iV.d)(VV);
-       (0, kV.useEffect)((() => {
- ... (69 more removed lines; see GitHub link above)
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/319.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/319.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9)

#### 1. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/319.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/319.js#L4-L6)

```diff
-   54437: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       PostMatchWinners: () => LV
+   42096: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       showInterestPopup: () => Gi
```

#### 2. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L8-L65` → after: `L8-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/319.js#L8-L31) · [Before (L8-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/319.js#L8-L65)

```diff
-     var kV = FV(76),
-       iV = FV(1414),
-       lV = FV.n(iV),
-       fV = FV(39350),
-       KV = FV(42049),
-       yV = FV(42065),
-       IV = FV(2696),
-       dV = FV(10189),
-       XV = FV(10187),
-       MV = FV(1444);
-     const LV = (0, kV.memo)((function(VV) {
-       var GV, FV;
-       let {
-         view: iV
-       } = VV;
-       const LV = (0, IV.i)("players"),
- ... (42 more removed lines; see GitHub link above)
+     Ui(7399);
+     var ei = Ui(80),
+       Ri = Ui(1803),
+       Wi = Ui(7404),
+       mi = Ui(7026),
+       li = Ui(1366);
+ 
+     function Gi() {
+       const ii = {
+         saved: !1
+       };
+       return Ri.NotificationProvider.showCustomPopup({
+         body: ui => (0, li.jsx)(Ii, {
+           onSave: Ui => {
+             ii.saved = !0, (0, mi.m)(Ui), ui()
+           },
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L114-L144` → after: `L35-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L35-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/319.js#L35-L46) · [Before (L114-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/319.js#L114-L144)

```diff
-     function fV(VV, GV, FV) {
-       return {
-         vV: 3200,
-         loop: !0,
-         PV: {
-           Root: {
-             timeline: [0, .5, 1].map((VV => ({
-               timeFraction: VV,
-               position: {
-                 xV: "catmull-rom-spline",
-                 point: [0, .5 === VV ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((VV => ({
- ... (15 more removed lines; see GitHub link above)
+     function Ii(ii) {
+       let {
+         onSave: ui,
+         onSkip: Ui
+       } = ii;
+       return (0, ei.useEffect)((() => {
+         (0, mi.i)()
+       }), []), (0, li.jsx)(Wi.b, {
+         onSave: ui,
+         onSkip: Ui,
+         padDefaultFocus: !0
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/320.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/320.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d)

#### 1. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L4` → after: `L4-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L4-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/320.js#L4-L179) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/320.js#L4)

```diff
-   42055: (VV, GV, FV) => {
+   42138: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       PartyStripFigures: () => si
+     });
+     var ei = Ui(80),
+       Ri = Ui(7465),
+       Wi = Ui(39387),
+       mi = Ui(42145),
+       li = Ui(42167),
+       Gi = Ui(7458),
+       Ii = Ui(41589),
+       vi = Ui(41600),
+       Si = Ui(7462);
+ 
+     function Pi(ii) {
+       return (0, Ii.e)(ii)
+ ... (160 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L6-L7` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/320.js#L181) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/320.js#L6-L7)

```diff
-       d: () => iV,
-       g: () => lV
+       d: () => Wi
```

#### 3. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L9` → after: `L183-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L183-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/320.js#L183-L211) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/320.js#L9)

```diff
-     const kV = new WeakMap;
+     var ei = Ui(80),
+       Ri = Ui(6035);
+ 
+     function Wi(ii, ui, Ui) {
+       const Wi = (0, ei.useRef)(null),
+         {
+           width: mi,
+           height: li
+         } = (0, Ri.b)(ii);
+       (0, ei.useEffect)((() => {
+         const Ui = ui(ii.current);
+         return Wi.current = Ui, () => {
+           Ui.close(), Wi.current = null
+         }
+       }), [ii, ui]), (0, ei.useEffect)((() => {
+         mi <= 0 || li <= 0 || Wi.current.resize(mi, li)
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L12-L87` → after: `L214-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L214-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/320.js#L214-L251) · [Before (L12-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/320.js#L12-L87)

```diff
-       return kV.set(VV, GV), VV
-     }
- 
-     function lV(VV) {
-       var GV;
-       return null !== (GV = kV.get(VV)) && void 0 !== GV ? GV : null
-     }
-   },
-   42060: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => KV
-     });
-     let kV = function(VV) {
-         return VV[VV.Linear = 0] = "Linear", VV[VV.CatmullRomSpline = 1] = "CatmullRomSpline", VV
-       }({}),
-       iV = function(VV) {
- ... (60 more removed lines; see GitHub link above)
+       let [Ui, ei, Ri] = ii;
+       return [0, .5, 1].map((ii => ({
+         timeFraction: ii,
+         rotation: {
+           Fe: "catmull-rom-spline",
+           point: [Ui, ei, Ri + (.5 === ii ? ui : 0)]
+         }
+       })))
+     }
+ 
+     function mi(ii, ui, Ui) {
+       return {
+         Ne: 3200,
+         loop: !0,
+         Ke: {
+           Root: {
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L90-L316` → after: `L254-L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L254-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/320.js#L254-L261) · [Before (L90-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/320.js#L90-L316)

```diff
-         const lV = [];
-         for (let IV = 0; IV < iV.length; IV++) {
-           var fV, KV, yV;
-           const VV = iV[IV],
-             GV = null !== (fV = iV[IV - 1]) && void 0 !== fV ? fV : VV,
-             kV = null !== (KV = iV[IV + 1]) && void 0 !== KV ? KV : VV,
-             dV = null !== (yV = iV[IV + 2]) && void 0 !== yV ? yV : kV;
-           lV.push({
-             ...VV,
-             ...FV(GV.post, GV.timeFraction, VV.post, VV.timeFraction, kV.pre, kV.timeFraction, dV.pre, dV.timeFraction)
-           })
-         }
-         return lV
-       }
-       createAnimationFrameWithoutPrecomputes(VV, GV, FV) {
-         let kV, iV, lV = null;
- ... (211 more removed lines; see GitHub link above)
+       }
+     }
+     const li = mi([0, 0, 0], [0, 0, 0], .07),
+       Gi = (0, Ri.d)((0, ei.d)(li), "mobIdle"),
+       Ii = mi([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       vi = mi([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       Si = (0, Ri.d)((0, ei.d)(Ii), "gunReady"),
+       Pi = (0, Ri.d)((0, ei.d)(vi), "gunAimed")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/321.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/321.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49)

#### 1. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L4` → after: `L4-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L4-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/321.js#L4-L69) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/321.js#L4)

```diff
-   42077: (VV, GV, FV) => {
+   54736: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       PostMatchWinners: () => Di
+     });
+     var ei = Ui(80),
+       Ri = Ui(1320),
+       Wi = Ui.n(Ri),
+       mi = Ui(39387),
+       li = Ui(42145),
+       Gi = Ui(42167),
+       Ii = Ui(2659),
+       vi = Ui(10405),
+       Si = Ui(10403),
+       Pi = Ui(1366);
+     const Di = (0, ei.memo)((function(ii) {
+       var ui, Ui;
+ ... (50 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L6` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/321.js#L71) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/321.js#L6)

```diff
-       settleGuestBackupConflict: () => LV
+       d: () => Wi
```

#### 3. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L8-L34` → after: `L73-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L73-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/321.js#L73-L85) · [Before (L8-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/321.js#L8-L34)

```diff
-     var kV = FV(1227),
-       iV = FV(2575),
-       lV = FV(1699),
-       fV = FV(2531),
-       KV = FV(21),
-       yV = FV(2998),
-       IV = FV(1572),
-       dV = FV(1156),
-       XV = FV(1475),
-       MV = FV(3011);
-     async function LV() {
-       try {
-         await fV.d;
-         const GV = await XV.userContextManager.getCurrentUserContext(),
-           FV = dV.c.heldConflict();
-         if (null === FV) return;
- ... (11 more removed lines; see GitHub link above)
+     var ei = Ui(80),
+       Ri = Ui(6035);
+ 
+     function Wi(ii, ui, Ui) {
+       const Wi = (0, ei.useRef)(null),
+         {
+           width: mi,
+           height: li
+         } = (0, Ri.b)(ii);
+       (0, ei.useEffect)((() => {
+         const Ui = ui(ii.current);
+         return Wi.current = Ui, () => {
+           Ui.close(), Wi.current = null
```

#### 4. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L36-L39` → after: `L87-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L87-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/321.js#L87-L141) · [Before (L36-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/321.js#L36-L39)

```diff
-         await async function(VV, GV) {
-           if ("reason" in GV) {
-             var FV;
-             return "hasProgress" === GV.reason && (null === (FV = dV.c.heldConflict()) || void 0 === FV ? void 0 : FV.pageAccountId) !== VV.pageAccountId ? void RV("held", VV) : (await dV.c.settle(), void RV("hasProgress" === GV.reason ? "tX" : GV.reason, VV))
+       }), [ii, ui]), (0, ei.useEffect)((() => {
+         mi <= 0 || li <= 0 || Wi.current.resize(mi, li)
+       }), [mi, li]), (0, ei.useEffect)((() => {
+         Wi.current.show(Ui)
+       }), [Ui])
+     }
+   },
+   42145: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Pi,
+       f: () => Si,
+       j: () => Gi
+     });
+     var ei = Ui(42159),
+       Ri = Ui(42154);
+ 
+ ... (39 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L41-L56` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/321.js#L143) · [Before (L41-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/321.js#L41-L56)

```diff
-           if (!jV(await XV.userContextManager.getCurrentUserContext(), VV)) return void RV("held", VV);
-           const {
-             backup: kV
-           } = VV;
-           RV("yielded", VV);
-           const {
-             gameAccountReleased: iV
-           } = GV, lV = await (0, MV.h)(kV, {
-             leftKeepsGameAccount: !iV,
-             gameAccountReleased: iV
-           });
-           if (lV !== kV.accountId) return void console.error(`The app's guest backup gave the device ${kV.accountId}, but it signed in as ${lV}`);
-           (0, yV.d)(await XV.userContextManager.getCurrentUserContext(), "welcomeBack")
-         }(FV, kV)
-       } catch (VV) {
-         console.error("Failed to settle the app's guest backup's conflict:", VV)
+         }
```

#### 6. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L59-L80` → after: `L146-L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L146-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/321.js#L146-L151) · [Before (L59-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/321.js#L59-L80)

```diff
- 
-     function jV(VV, GV) {
-       let {
-         whamm: FV,
-         type: lV
-       } = VV;
-       return FV === GV.pageAccountId && null !== lV && (lV === kV.d.ANONYMOUS || (0, iV.d)(lV)) && !(0, KV.f)(KV.e.get("gameState"))
-     }
- 
-     function RV(VV, GV) {
-       let {
-         unread: FV,
-         pageAccountId: kV,
-         backup: iV
-       } = GV;
-       (0, lV.logClientLineFromEveryPage)("guest_backup_conflict", {
- ... (6 more removed lines; see GitHub link above)
+     const li = mi([0, 0, 0], [0, 0, 0], .07),
+       Gi = (0, Ri.d)((0, ei.d)(li), "mobIdle"),
+       Ii = mi([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       vi = mi([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       Si = (0, Ri.d)((0, ei.d)(Ii), "gunReady"),
+       Pi = (0, Ri.d)((0, ei.d)(vi), "gunAimed")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/322.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/322.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c)

#### 1. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L4-L9` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/322.js#L4-L7) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/322.js#L4-L9)

```diff
-   44111: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       reportLowDroppedToClassic: () => LV,
-       reportShaderPackCouldntRun: () => XV,
-       reportShaderPackFailedInGame: () => MV,
-       reportShaderPackSession: () => jV
+   42154: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Ri,
+       f: () => Wi
```

#### 2. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L11-L59` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/322.js#L9-L15) · [Before (L11-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/322.js#L11-L59)

```diff
-     var kV = FV(453),
-       iV = FV(940),
-       lV = FV(2008),
-       fV = FV(2461),
-       KV = FV(2019),
-       yV = FV(42107),
-       IV = FV(1257),
-       dV = FV(42096);
- 
-     function XV(VV) {
-       (0, fV.reportClientError)("matchmake_failed", VV, kV.o[kV.o.SHADER_PACK])
-     }
- 
-     function MV() {
-       XV("shaderPack:failedToCompile"), dV.shaderPackPage.loadActivePreset().then((async VV => {
-         if (null !== VV && void 0 !== VV && VV.presetCopy) {
- ... (33 more removed lines; see GitHub link above)
+     const ei = new WeakMap;
+ 
+     function Ri(ii, ui) {
+       return ei.set(ii, ui), ii
+     }
+ 
+     function Wi(ii) {
```

#### 3. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L61-L69` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/322.js#L17) · [Before (L61-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/322.js#L61-L69)

```diff
-       const kV = null === (FV = await dV.shaderPackPage.preload()) || void 0 === FV ? void 0 : FV.listing,
-         fV = (0, yV.b)();
-       kV && null !== fV && await KV.e.reportShaderPackSession(VV, {
-         packId: kV.packId,
-         sourceHash: kV.sourceHash,
-         game: (0, lV.g)(GV, iV.H, "other"),
-         playSessionId: fV,
-         visitSessionId: (0, IV.getVisitSessionId)()
-       })
+       return null !== (ui = ei.get(ii)) && void 0 !== ui ? ui : null
```

#### 4. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L72` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/322.js#L20) · [Before (L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/322.js#L72)

```diff
-   42107: (VV, GV, FV) => {
+   42159: (ii, ui, Ui) => {
```

#### 5. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L74-L77` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/322.js#L22) · [Before (L74-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/322.js#L74-L77)

```diff
-       b: () => MV,
-       c: () => dV,
-       f: () => LV,
-       j: () => XV
+       d: () => li
```

#### 6. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L79-L113` → after: `L24-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L24-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/322.js#L24-L197) · [Before (L79-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/322.js#L79-L113)

```diff
-     var kV = FV(169),
-       iV = FV(1164),
-       lV = FV(1263),
-       fV = FV(36);
-     const KV = {
-         idStorageKey: "playSessionId",
-         lastActivityStorageKey: "playSessionLastActivityMs",
-         expiryMs: 3e5
-       },
-       yV = "playSessionGameNameWithVariation",
-       IV = "wasMatchmakePlayer";
- 
-     function dV() {
-       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV.m;
-       (0, lV.j)(VV, KV)
-     }
- ... (19 more removed lines; see GitHub link above)
+     let ei = function(ii) {
+         return ii[ii.Linear = 0] = "Linear", ii[ii.CatmullRomSpline = 1] = "CatmullRomSpline", ii
+       }({}),
+       Ri = function(ii) {
+         return ii[ii.NoLoop = 0] = "NoLoop", ii[ii.LoopOnLastFrame = 1] = "LoopOnLastFrame", ii[ii.HoldOnLastFrame = 2] = "HoldOnLastFrame", ii
+       }({});
+     var Wi = Ui(171),
+       mi = Ui(2573);
+ 
+     function li(ii) {
+       if ("Ne" in ii) return qi.createAnimationScript(ii);
+       return new Ii(ii).createAnimationScript()
+     }
+     class Gi {
+       createAnimationScript(ii) {
+         const {
+ ... (158 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L115-L126` → after: `L199-L316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L199-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/322.js#L199-L316) · [Before (L115-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/322.js#L115-L126)

```diff
-       let MV;
-       return MV = null !== FV && null !== dV && (0, lV.g)(GV, KV) && function(VV, GV, FV) {
-           const iV = (0, kV.Ab)(VV),
-             lV = (0, kV.Ab)(GV),
-             fV = (0, kV.vb)(VV),
-             KV = (0, kV.vb)(GV);
-           return !(iV !== lV || !FV) || iV === lV && fV === KV
-         }(dV, VV, XV) ? FV : (0, iV.e)(), (0, lV.n)(GV, KV, MV), GV.setItem(yV, VV),
-         function() {
-           (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV.m).removeItem(IV)
-         }(GV), MV
-     }
+         const Wi = [];
+         for (let Ii = 0; Ii < Ri.length; Ii++) {
+           var mi, li, Gi;
+           const ii = Ri[Ii],
+             ui = null !== (mi = Ri[Ii - 1]) && void 0 !== mi ? mi : ii,
+             ei = null !== (li = Ri[Ii + 1]) && void 0 !== li ? li : ii,
+             vi = null !== (Gi = Ri[Ii + 2]) && void 0 !== Gi ? Gi : ei;
+           Wi.push({
+             ...ii,
+             ...Ui(ui.post, ui.timeFraction, ii.post, ii.timeFraction, ei.pre, ei.timeFraction, vi.pre, vi.timeFraction)
+           })
+         }
+         return Wi
+       }
+       createAnimationFrameWithoutPrecomputes(ii, ui, Ui) {
+         let ei, Ri, Wi = null;
+ ... (102 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/323.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/323.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3)

#### 1. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L4-L137` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/323.js#L4-L6) · [Before (L4-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/323.js#L4-L137)

```diff
-   54041: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       CLASSIC_MAX_PLAYERS: () => UV.c,
-       DOCS_AGENT_PART_CHARS: () => ZG.d,
-       DOCS_LLMS_FULL_TXT_PATH: () => ZG.g,
-       DOCS_LLMS_TXT_PATH: () => ZG.h,
-       DOCS_LLMS_TXT_URL: () => ZG.l,
-       DOCS_SLUG_PATTERN: () => ZG.m,
-       ROOT_LLMS_TXT_PATH: () => ZG.q,
-       allGamemodeSettings: () => kV.d,
-       arcadeModeStaticConfig: () => eV.e,
-       arenaStaticConfig: () => KG,
-       backroomsStaticConfig: () => fG.e,
-       battleBoxStaticConfig: () => XG,
-       bedwarsStaticConfig: () => mV.d,
-       bloxdAggregatorConfig: () => yV.d,
- ... (118 more removed lines; see GitHub link above)
+   42179: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       settleGuestBackupConflict: () => Di
```

#### 2. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L139-L142` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L8-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/323.js#L8-L15) · [Before (L139-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/323.js#L139-L142)

```diff
-     var kV = FV(146),
-       iV = FV(1356),
-       lV = FV(42125),
-       fV = FV(1378),
+     var ei = Ui(1182),
+       Ri = Ui(2546),
+       Wi = Ui(1612),
+       mi = Ui(2480),
+       li = Ui(22),
+       Gi = Ui(3002),
+       Ii = Ui(1478),
+       vi = Ui(1119),
```

#### 3. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L144-L420` → after: `L17-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L17-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/323.js#L17-L57) · [Before (L144-L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/323.js#L144-L420)

```diff
-       yV = FV(1370),
-       IV = FV(1351),
-       dV = FV(1365),
-       XV = FV(1344),
-       MV = FV(1336),
-       LV = FV(496),
-       jV = FV(525),
-       RV = FV(501),
-       eV = FV(509),
-       gV = FV(511),
-       YV = FV(519),
-       wV = FV(531),
-       oV = FV(536),
-       OV = FV(540),
-       tV = FV(554),
-       qV = FV(562),
- ... (261 more removed lines; see GitHub link above)
+       Pi = Ui(3015);
+     async function Di() {
+       try {
+         await mi.c;
+         const ui = await Si.userContextManager.getCurrentUserContext(),
+           Ui = vi.b.heldConflict();
+         if (null === Ui) return;
+         if (!Zi(ui, Ui)) return void Xi("held", Ui);
+         let ei;
+         try {
+           ei = await (0, Si.postJsonWithMetricsCookiesAndJsonResponse)(`${Ii.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
+             token: Ui.backup.token,
+             unread: Ui.unread
+           }, {
+             retries: 2
+           }, ui.getMetricsCookies())
+ ... (25 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L423-L424` → after: `L60-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L60-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/323.js#L60-L65) · [Before (L423-L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/323.js#L423-L424)

```diff
-     function DG(VV) {
-       return VV.map((VV => `<p>${(0,aG.f)(VV)}</p>`)).join("")
+     function Zi(ii, ui) {
+       let {
+         whamm: Ui,
+         type: Wi
+       } = ii;
+       return Ui === ui.pageAccountId && null !== Wi && (Wi === ei.d.ANONYMOUS || (0, Ri.b)(Wi)) && !(0, li.e)(li.c.get("gameState"))
```

#### 5. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L427-L468` → after: `L68-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L68-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/323.js#L68-L79) · [Before (L427-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/323.js#L427-L468)

```diff
-     function CG(VV) {
-       return `<ul>${VV.map((VV=>`<li>${VV}</li>`)).join("")}</ul>`
-     }
- 
-     function UG(VV) {
-       return CG(VV.map(aG.f))
-     }
- 
-     function JG(VV, GV) {
-       return CG(VV.similarGames.map((VV => {
-         var FV, iV;
-         const lV = null !== (FV = null === (iV = BG.e[VV]) || void 0 === iV ? void 0 : iV.name) && void 0 !== FV ? FV : GV(kV.d[VV].title);
-         return `<a href="${(0,aG.f)((0,aG.x)(VV))}">${(0,aG.f)(lV)}</a>`
-       })))
-     }
-     async function EG(VV, GV) {
- ... (26 more removed lines; see GitHub link above)
+     function Xi(ii, ui) {
+       let {
+         unread: Ui,
+         pageAccountId: ei,
+         backup: Ri
+       } = ui;
+       (0, Wi.logClientLineFromEveryPage)("guest_backup_conflict", {
+         outcome: ii,
+         unread: Ui ? "1" : "0",
+         page: ei,
+         backup: Ri.accountId
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/324.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/324.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2)

#### 1. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/324.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/324.js#L4)

```diff
-   44582: (VV, GV, FV) => {
+   44072: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/324.js#L6-L9) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/324.js#L6)

```diff
-       LobbyManageView: () => OG
+       reportLowDroppedToClassic: () => Di,
+       reportShaderPackCouldntRun: () => Si,
+       reportShaderPackFailedInGame: () => Pi,
+       reportShaderPackSession: () => Zi
```

#### 3. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L8` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L11-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/324.js#L11-L14) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/324.js#L8)

```diff
-     var kV = FV(76),
+     var ei = Ui(433),
+       Ri = Ui(910),
+       Wi = Ui(1982),
+       mi = Ui(2396),
```

#### 4. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L10-L34` → after: `L16-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L16-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/324.js#L16-L18) · [Before (L10-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/324.js#L10-L34)

```diff
-       lV = FV(42695),
-       fV = FV(4316),
-       KV = FV(4319),
-       yV = FV(42550),
-       IV = FV(1414),
-       dV = FV.n(IV),
-       XV = FV(1565),
-       MV = FV(39313),
-       LV = FV(1897),
-       jV = FV(1988),
-       RV = FV(1194);
-     var eV = FV(2696),
-       gV = FV(5574),
-       YV = FV(1979),
-       wV = FV(42213),
-       oV = FV(5431),
- ... (9 more removed lines; see GitHub link above)
+       Gi = Ui(42208),
+       Ii = Ui(1198),
+       vi = Ui(42198);
```

#### 5. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L37-L1118` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/324.js#L21) · [Before (L37-L1118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/324.js#L37-L1118)

```diff
-       let {
-         status: GV
-       } = VV;
-       return (0, BV.jsx)("span", {
-         className: dV()("LobbyManageStatus", {
-           LobbyManageStatusRefused: !GV.ok
-         }),
-         children: (0, BV.jsx)(pV.c, {
-           text: GV.text
-         })
-       })
-     }
- 
-     function DV(VV) {
-       let {
-         names: GV,
- ... (1066 more removed lines; see GitHub link above)
+       (0, mi.reportClientError)("matchmake_failed", ii, ei.i[ei.i.SHADER_PACK])
```

#### 6. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L1128-L1145` → after: `L24-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L24-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/324.js#L24-L38) · [Before (L1128-L1145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/324.js#L1128-L1145)

```diff
-     function yG(VV, GV) {
-       return KG.map((FV => {
-         let {
-           group: kV,
-           title: iV
-         } = FV;
-         const lV = VV.filter((VV => VV.group === kV && void 0 === VV.parent)).map((FV => {
-           const kV = !0 === GV(FV) ? VV.filter((VV => VV.parent === FV.key)) : [];
-           return {
-             rule: FV,
-             children: kV
-           }
-         }));
-         return {
-           group: kV,
-           title: iV,
- ... (2 more removed lines; see GitHub link above)
+     function Pi() {
+       Si("shaderPack:failedToCompile"), vi.shaderPackPage.loadActivePreset().then((async ii => {
+         if (null !== ii && void 0 !== ii && ii.presetCopy) {
+           const {
+             turnOffFailedPreset: ui
+           } = await Ui.e(200).then((() => Ui(10646)));
+           await ui(ii.presetCopy)
+         } else if (null !== ii && void 0 !== ii && ii.fromTestArm) {
+           const {
+             noteShaderPackPresetV2LowFailed: ii
+           } = await Promise.resolve().then((() => Ui(6167)));
+           ii()
+         }
+       })).catch((ii => {
+         console.error("Failed to turn off the shader pack preset", ii)
```

#### 7. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L1149-L1160` → after: `L42-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L42-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/324.js#L42-L56) · [Before (L1149-L1160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/324.js#L1149-L1160)

```diff
-     function IG(VV) {
-       return VV.flatMap((VV => {
-         let {
-           items: GV
-         } = VV;
-         return GV.flatMap((VV => {
-           let {
-             rule: GV,
-             children: FV
-           } = VV;
-           return [GV, ...FV]
-         }))
+     function Di() {
+       Si("shaderPack:lowDroppedToClassic"), vi.shaderPackPage.loadActivePreset().then((async ii => {
+         if (null !== ii && void 0 !== ii && ii.presetCopy) {
+           const {
+             turnOffFailedPreset: ui
+           } = await Ui.e(200).then((() => Ui(10646)));
+           await ui(ii.presetCopy)
+         } else if (null !== ii && void 0 !== ii && ii.fromTestArm) {
+           const {
+             noteShaderPackPresetV2LowDroppedOnGl: ii
+           } = await Promise.resolve().then((() => Ui(6167)));
+           ii()
+         }
+       })).catch((ii => {
+         console.error("Failed to turn off the Low WebGL2 dropped", ii)
```

#### 8. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L1163-L1331` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/324.js#L59) · [Before (L1163-L1331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/324.js#L1163-L1331)

```diff
- 
-     function dG(VV) {
-       let {
-         manage: GV,
-         rowsShown: FV
-       } = VV;
-       const {
-         t: lV
-       } = (0, XV.D)(), fV = (0, eV.i)("hiddenPlayerNames"), {
-         rules: KV
-       } = GV.state, IV = (0, yV.h)(), dV = VV => {
-         const GV = IV.get(VV.key);
-         return void 0 === GV ? VV.value : GV
-       }, MV = yG(KV, dV), [LV] = (0, kV.useState)((() => IG(MV).map((VV => VV.key)))), jV = FV === 1 / 0 ? null : new Set(LV.slice(0, FV)), RV = VV => null === jV || jV.has(VV.key), {
-         hold: YV
-       } = IV, wV = (0, kV.useCallback)(((VV, FV) => {
- ... (153 more removed lines; see GitHub link above)
+     async function Zi(ii, ui) {
```

#### 9. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L1333-L1459` → after: `L61-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L61-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/324.js#L61-L68) · [Before (L1333-L1459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/324.js#L1333-L1459)

```diff
-       const {
-         t: FV
-       } = (0, XV.D)(), {
-         pages: lV,
-         landing: fV
-       } = VV, KV = (0, kV.useRef)(null), yV = (0, kV.useRef)(null), IV = (0, kV.useRef)(null), [LV] = (0, kV.useState)(null !== (GV = null === fV || void 0 === fV ? void 0 : fV.page) && void 0 !== GV ? GV : null), jV = null !== LV && lV.includes(LV) ? [LV, ...lV.filter((VV => VV  … [truncated]
-         const GV = IG(yG(VV.manage.state.rules, (VV => VV.value)));
-         return Math.max(1, Math.ceil(GV.length / eG))
-       })), gV = jV.flatMap((VV => "rules" === VV ? Array(eV).fill(VV) : [VV])), YV = function(VV, GV) {
-         const [FV, iV] = (0, kV.useState)(VV), lV = FV >= GV;
-         return lV && FV !== 1 / 0 && iV(1 / 0), (0, kV.useLayoutEffect)((() => {
-           if (lV) return;
-           let VV = !0;
-           return (0, RV.h)().then((() => {
-             VV && iV((VV => VV + 1))
-           })), () => {
- ... (111 more removed lines; see GitHub link above)
+       const ei = null === (Ui = await vi.shaderPackPage.preload()) || void 0 === Ui ? void 0 : Ui.listing,
+         mi = (0, Gi.b)();
+       ei && null !== mi && await li.d.reportShaderPackSession(ii, {
+         packId: ei.packId,
+         sourceHash: ei.sourceHash,
+         game: (0, Wi.c)(ui, Ri.L, "other"),
+         playSessionId: mi,
+         visitSessionId: (0, Ii.getVisitSessionId)()
```

#### 10. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L1463` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/324.js#L72) · [Before (L1463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/324.js#L1463)

```diff
-   42204: (VV, GV, FV) => {
+   42208: (ii, ui, Ui) => {
```

#### 11. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L1465-L1580` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L74-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/324.js#L74-L75) · [Before (L1465-L1580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/324.js#L1465-L1580)

```diff
-       c: () => dV,
-       f: () => yV
-     });
-     var kV = FV(1996),
-       iV = FV(2674),
-       lV = FV(2645);
-     const fV = 1e4;
-     let KV = 0;
- 
-     function yV(VV) {
-       const GV = ++KV;
-       return new Promise((FV => {
-         const KV = GV => {
-             yV(), clearTimeout(IV), !1 === (null === GV || void 0 === GV ? void 0 : GV.ok) && (0, kV.reportAnalyticsClick)({
-               id: "lobby_manage.refused",
-               value: VV.type
- ... (100 more removed lines; see GitHub link above)
+       b: () => Pi,
+       e: () => vi,
```

#### 12. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L1582-L1730` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/324.js#L77) · [Before (L1582-L1730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/324.js#L1582-L1730)

```diff
-       k: () => IV,
-       l: () => fV,
-       m: () => kV,
-       q: () => lV
-     });
-     const kV = 2;
- 
-     function iV(VV, GV, FV) {
-       const kV = VV.filter((VV => VV.name !== GV)),
-         iV = kV.filter((VV => "none" === VV.role)).sort(((VV, GV) => GV.at - VV.at)),
-         lV = kV.filter((VV => "none" !== VV.role)).sort(((VV, GV) => FV.indexOf(VV.role) - FV.indexOf(GV.role) || GV.at - VV.at));
-       return [...VV.some((VV => VV.name === GV)) && null !== GV ? [GV] : [], ...[...iV, ...lV].map((VV => VV.name))]
-     }
- 
-     function lV(VV, GV) {
-       const FV = VV.banned.map((VV => VV.name)),
- ... (133 more removed lines; see GitHub link above)
+       l: () => Si
```

#### 13. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L1732-L1908` → after: `L79-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L79-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/324.js#L79-L82) · [Before (L1732-L1908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/324.js#L1732-L1908)

```diff
-     var kV = FV(76);
- 
-     function iV(VV) {
-       let {
-         pages: GV,
-         bodyRef: FV,
-         innerRef: iV,
-         tabsRef: lV,
-         mountedCount: fV,
-         lastMounted: KV,
-         placeFocused: yV
-       } = VV;
-       const IV = (0, kV.useRef)(new Map),
-         [dV, XV] = (0, kV.useState)(null),
-         MV = (0, kV.useRef)(dV),
-         LV = (0, kV.useRef)(0),
- ... (161 more removed lines; see GitHub link above)
+     var ei = Ui(171),
+       Ri = Ui(1125),
+       Wi = Ui(1200),
+       mi = Ui(45);
```

#### 14. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L1910-L1913` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L84-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/324.js#L84-L86) · [Before (L1910-L1913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/324.js#L1910-L1913)

```diff
-         unlisted: "link",
-         public: "globe",
-         whitelist: "user-check",
-         private: "lock"
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
```

#### 15. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L1915-L2260` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L88-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/324.js#L88-L89) · [Before (L1915-L2260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/324.js#L1915-L2260)

```diff
-       dV = ["unlisted", "public", "whitelist", "private"];
- 
-     function XV(VV) {
-       let {
-         visibility: GV,
-         onPick: FV
-       } = VV;
-       const {
-         t: iV
-       } = (0, fV.D)(), XV = (0, kV.useRef)([]);
-       return (0, yV.jsx)("div", {
-         className: "WorldSocialTiles",
-         role: "group",
-         "aria-label": iV("worldSocial:whoCanJoin"),
-         children: dV.map(((VV, kV) => {
-           const fV = VV === GV;
- ... (330 more removed lines; see GitHub link above)
+       Gi = "playSessionGameNameWithVariation",
+       Ii = "wasMatchmakePlayer";
```

#### 16. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L2263-L2388` → after: `L92-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L92-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/324.js#L92-L93) · [Before (L2263-L2388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/324.js#L2263-L2388)

```diff
-       var VV, GV;
-       return null !== (VV = null === (GV = fV.userContextManager.peekCurrentUserContextOwner()) || void 0 === GV ? void 0 : GV.whamm) && void 0 !== VV ? VV : null
-     }
- 
-     function LV(VV) {
-       const [GV] = (0, kV.useState)((() => function(VV) {
-         var GV;
-         const FV = null !== (GV = IV.get(VV)) && void 0 !== GV ? GV : null;
-         return null !== FV && void 0 !== FV && FV.answer && "error" in FV.answer ? null : FV
-       }(VV))), [FV] = (0, kV.useState)((() => function(VV, GV) {
-         if (null !== GV && void 0 !== GV && GV.answer && "settings" in GV.answer) return {
-           settings: GV.answer.settings,
-           cached: !1
-         };
-         const FV = function(VV) {
-           var GV;
- ... (110 more removed lines; see GitHub link above)
+       let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mi.l;
+       (0, Wi.i)(ii, li)
```

#### 17. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L2391-L2427` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L96-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/324.js#L96-L97) · [Before (L2391-L2427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/324.js#L2391-L2427)

```diff
-     function lV(VV, GV, FV) {
-       const iV = [],
-         lV = VV.flatMap((VV => "here" === VV.place ? [VV.friend.name] : []));
-       for (const fV of [...lV, ...GV]) kV(iV, fV) || kV(FV, fV) || iV.push(fV);
-       return iV
-     }
- 
-     function fV(VV, GV) {
-       return null === VV || void 0 === VV || !VV.canManage || kV(VV.whitelist, GV) ? "none" : "whitelist" === VV.visibility ? "required" : "quiet"
-     }
- 
-     function KV(VV) {
-       if (null === VV) return !0;
-       const {
-         visibility: GV
-       } = VV;
- ... (21 more removed lines; see GitHub link above)
+     function Si() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mi.l).setItem(Ii, !0)
```

#### 18. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L2447-L2459` → after: `L101-L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L101-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/324.js#L101-L125) · [Before (L2447-L2459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/324.js#L2447-L2459)

```diff
-       const VV = (0, iV.l)("lobbyLeaderboardInfo");
-       return (0, kV.useMemo)((() => function(VV) {
-         if (null === VV) return null;
-         const GV = Object.entries(VV),
-           FV = GV.filter((VV => {
-             let [, GV] = VV;
-             return void 0 !== GV
-           }));
-         if (FV.length === GV.length) return VV;
-         const kV = Object.fromEntries(FV),
-           iV = Object.keys(VV).filter((VV => !Object.hasOwn(kV, VV)));
-         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${iV.join(", ")}`), kV
-       }(VV)), [VV])
+       let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mi.l;
+       return (0, Wi.e)(ii, li)
+     }
+ 
+     function Di(ii) {
+       let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mi.l;
+       const Ui = (0, Wi.e)(ui, li),
+         vi = function(ii) {
+           const ui = ii.getItem(Gi);
+           return "string" !== typeof ui ? null : ui
+         }(ui),
+         Si = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mi.l).getItem(Ii)
+         }(ui);
+       let Pi;
+       return Pi = null !== Ui && null !== vi && (0, Wi.h)(ui, li) && function(ii, ui, Ui) {
+ ... (9 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/325.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/325.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5)

#### 1. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/325.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/325.js#L4)

```diff
-   43299: (VV, GV, FV) => {
+   54346: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L6` → after: `L6-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/325.js#L6-L138) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/325.js#L6)

```diff
-       default: () => sV
+       CLASSIC_MAX_PLAYERS: () => fi.d,
+       DOCS_AGENT_PART_CHARS: () => Fu.d,
+       DOCS_LLMS_FULL_TXT_PATH: () => Fu.g,
+       DOCS_LLMS_TXT_PATH: () => Fu.k,
+       DOCS_LLMS_TXT_URL: () => Fu.n,
+       DOCS_SLUG_PATTERN: () => Fu.o,
+       ROOT_LLMS_TXT_PATH: () => Fu.p,
+       allGamemodeSettings: () => ei.d,
+       arcadeModeStaticConfig: () => Qi.d,
+       arenaStaticConfig: () => Iu,
+       backroomsStaticConfig: () => Gu.d,
+       battleBoxStaticConfig: () => Du,
+       bedwarsStaticConfig: () => Vi.d,
+       bloxdAggregatorConfig: () => Gi.c,
+       bloxdPreprodAggregatorConfig: () => Ii.c,
+       bloxdStagingAggregatorConfig: () => vi.d,
+ ... (117 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L8-L33` → after: `L140-L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L140-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/325.js#L140-L208) · [Before (L8-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/325.js#L8-L33)

```diff
-     FV(9583);
-     var kV = FV(76),
-       iV = FV(43308),
-       lV = FV(43590),
-       fV = FV(43685),
-       KV = FV(43714),
-       yV = FV(43717),
-       IV = FV(43786),
-       dV = FV(43793),
-       XV = FV(43799),
-       MV = FV(43827),
-       LV = (FV(43832), FV(786)),
-       jV = FV(948),
-       RV = FV(1565),
-       eV = FV(21),
-       gV = FV(5753),
- ... (10 more removed lines; see GitHub link above)
+     var ei = Ui(143),
+       Ri = Ui(1272),
+       Wi = Ui(42224),
+       mi = Ui(1292),
+       li = Ui(1300),
+       Gi = Ui(1283),
+       Ii = Ui(1263),
+       vi = Ui(1280),
+       Si = Ui(1256),
+       Pi = Ui(1253),
+       Di = Ui(493),
+       Zi = Ui(518),
+       Xi = Ui(502),
+       Qi = Ui(506),
+       zi = Ui(513),
+       Yi = Ui(515),
+ ... (53 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L35-L36` → after: `L210-L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L210-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/325.js#L210-L221) · [Before (L35-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/325.js#L35-L36)

```diff
-         ArrowLeft: -1,
-         ArrowRight: 1
+         type: "Arena",
+         title: "Goldrush",
+         description: "Who is the best miner?\nMine gold and deposit it at your spawn, but beware of others killing you",
+         smallPicture: "goldrushThumbnail",
+         largePicture: "goldrushThumbnailLarge",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 5. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L38-L491` → after: `L223-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L223-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/325.js#L223-L249) · [Before (L38-L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/325.js#L38-L491)

```diff
-       BV = "ArrowUp",
-       mV = new Set([...Object.keys(aV), BV, "ArrowDown"]),
-       DV = 32,
-       CV = 1,
-       UV = 10,
-       JV = "F4",
-       EV = "Period",
-       uV = Math.PI / 2 - .001,
-       rV = Math.PI / 6,
-       ZV = Math.PI / 6,
-       WV = 1.08,
-       vV = [{
-         name: "X",
-         direction: [1, 0, 0],
-         colour: "#e5534b"
-       }, {
- ... (438 more removed lines; see GitHub link above)
+       Su = {
+         type: "Arena",
+         title: "Walls",
+         description: "Prepare with your team before the walls comes down and you need to fight to the death!",
+         smallPicture: "wallsThumbnail2",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+       },
+       Pu = {
+         type: "Arena",
+         title: "Dodge Bow",
+         description: "Runners use speed and cover to survive until the timer ends. Hunters use bows, trying to eliminate all runners before time runs out.",
+         smallPicture: "image-c",
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L493-L498` → after: `L251-L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L251-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/325.js#L251-L267) · [Before (L493-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/325.js#L493-L498)

```diff
-         onPointerMove: VV => {
-           const GV = yV.current;
-           if (null === GV || GV.pointerId !== VV.pointerId) return;
-           const FV = VV.clientX - GV.x,
-             kV = VV.clientY - GV.y;
-           GV.x = VV.clientX, GV.y = VV.clientY, GV.travel += Math.abs(FV) + Math.abs(kV), GV.travel >= xV && lV(FV, kV)
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+       },
+       Du = {
+         type: "Arena",
+         title: "BattleBox",
+         description: "Battle other teams in rounds!",
+         largePicture: "bloxd_battlebox_thumbnail_large",
+         smallPicture: "bloxd_battlebox_thumbnail_small",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         countdownInformation: {
+           type: "releaseCountdown",
+           previewText: "general:comingSoon",
+           countdownStartTime: new Date("2025-08-13T12:00:00Z"),
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L500-L502` → after: `L269-L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L269-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/325.js#L269-L323) · [Before (L500-L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/325.js#L500-L502)

```diff
-         onPointerUp: VV => {
-           const GV = yV.current;
-           yV.current = null, null === GV || GV.pointerId !== VV.pointerId || GV.travel >= xV || (null !== GV.side ? iV(GV.side) : GV.isOnMiddle && fV())
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: ""
+       },
+       Zu = {
+         type: "Simulator",
+         title: "game:petSim",
+         description: "game:petSimDescription",
+         smallPicture: "bloxd_pet_sim_thumbnail_small_1",
+         largePicture: "bloxd_pet_sim_thumbnail_large_1",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+ ... (39 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L504-L505` → after: `L325-L362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L325-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/325.js#L325-L362) · [Before (L504-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/325.js#L504-L505)

```diff
-         onPointerCancel: () => {
-           yV.current = null
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+       },
+       Yu = {
+         type: "Arena",
+         title: "Capture the Flag",
+         description: "Capture the flag to win! It's that simple!",
+         smallPicture: "bloxd_capture_the_flag_thumbnail_small",
+         largePicture: "bloxd_capture_the_flag_thumbnail_large",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: []
+       },
+       du = {
+ ... (22 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L507-L638` → after: `L364-L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L364-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/325.js#L364-L409) · [Before (L507-L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/325.js#L507-L638)

```diff
-         children: [LV.map(((VV, GV) => {
-           const FV = VV.sign > 0;
-           return (0, AV.jsxs)("g", {
-             children: [(0, AV.jsx)("line", {
-               x1: MV,
-               y1: MV,
-               x2: VV.endX,
-               y2: VV.endY,
-               stroke: VV.colour,
-               strokeOpacity: FV ? 1 : .5,
-               strokeWidth: 2,
-               strokeLinecap: "round"
-             }), (0, AV.jsx)("circle", {
-               className: "StudioHeatmap3DGizmoEnd",
-               "data-end": GV,
-               cx: VV.endX,
- ... (116 more removed lines; see GitHub link above)
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+       },
+       Ou = {
+         type: "Arena",
+         title: "The Pit",
+         description: "Jump in the pit, beat everyone else!",
+         smallPicture: "thePitThumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+       },
+       tu = {
+ ... (30 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L640-L659` → after: `L411-L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L411-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/325.js#L411-L418) · [Before (L640-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/325.js#L640-L659)

```diff
-       const iV = [VV.max[0] - VV.min[0], VV.max[1] - VV.min[1], VV.max[2] - VV.min[2]],
-         lV = VG(kV),
-         fV = GG(kV.heading),
-         KV = IG(lV, fV),
-         yV = Math.tan(FV / 2),
-         IV = yV * GV;
-       let dV = 1;
-       for (const XV of [-iV[0] / 2, iV[0] / 2])
-         for (const VV of [-iV[1] / 2, iV[1] / 2])
-           for (const GV of [-iV[2] / 2, iV[2] / 2]) {
-             const FV = [XV, VV, GV],
-               kV = yG(FV, lV);
-             dV = Math.max(dV, Math.abs(yG(FV, fV)) / IV - kV, Math.abs(yG(FV, KV)) / yV - kV)
-           }
-       return {
-         position: fG([VV.min[0] + iV[0] / 2, VV.min[1] + iV[1] / 2, VV.min[2] + iV[2] / 2], KG(lV, -dV * WV)),
- ... (4 more removed lines; see GitHub link above)
+     var qu = Ui(2089),
+       hu = Ui(2100),
+       gu = Ui(6824),
+       ru = Ui(6828),
+       ku = Ui(2091),
+       ju = Ui(5446),
+       nu = Ui(2046),
+       Vu = Ui(2114);
```

#### 11. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L662-L670` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/325.js#L421) · [Before (L662-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/325.js#L662-L670)

```diff
-       const kV = lG(VV),
-         iV = lG(FV),
-         lV = fG(VV.position, KG(GV, -1)),
-         fV = [0, 1, 2].reduce(((VV, GV) => fG(VV, KG(iV[GV], yG(lV, kV[GV])))), [0, 0, 0]);
-       return {
-         position: fG(GV, fV),
-         heading: FV.heading,
-         pitch: FV.pitch
-       }
+       return `<${ii}><h2>${(0,nu.i)(ui)}</h2>${Ui}</${ii}>`
```

#### 12. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L674` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/325.js#L425) · [Before (L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/325.js#L674)

```diff
-       return KG(fG(VV.min, VV.max), .5)
+       return ii.map((ii => `<p>${(0,nu.i)(ii)}</p>`)).join("")
```

#### 13. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L678-L684` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/325.js#L429) · [Before (L678-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/325.js#L678-L684)

```diff
-       const GV = VG(VV),
-         FV = GG(VV.heading);
-       return [GV, FV, IG(GV, FV)]
-     }
- 
-     function fG(VV, GV) {
-       return [VV[0] + GV[0], VV[1] + GV[1], VV[2] + GV[2]]
+       return `<ul>${ii.map((ii=>`<li>${ii}</li>`)).join("")}</ul>`
```

#### 14. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L687-L688` → after: `L432-L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L432-L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/325.js#L432-L433) · [Before (L687-L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/325.js#L687-L688)

```diff
-     function KG(VV, GV) {
-       return [VV[0] * GV, VV[1] * GV, VV[2] * GV]
+     function Nu(ii) {
+       return fu(ii.map(nu.i))
```

#### 15. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L691-L692` → after: `L436-L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L436-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/325.js#L436-L441) · [Before (L691-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/325.js#L691-L692)

```diff
-     function yG(VV, GV) {
-       return VV[0] * GV[0] + VV[1] * GV[1] + VV[2] * GV[2]
+     function yu(ii, ui) {
+       return fu(ii.similarGames.map((ii => {
+         var Ui, Ri;
+         const Wi = null !== (Ui = null === (Ri = Vu.b[ii]) || void 0 === Ri ? void 0 : Ri.name) && void 0 !== Ui ? Ui : ui(ei.d[ii].title);
+         return `<a href="${(0,nu.i)((0,nu.z)(ii))}">${(0,nu.i)(Wi)}</a>`
+       })))
```

#### 16. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L694-L696` → after: `L443-L455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L443-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/325.js#L443-L455) · [Before (L694-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/325.js#L694-L696)

```diff
- 
-     function IG(VV, GV) {
-       return [VV[1] * GV[2] - VV[2] * GV[1], VV[2] * GV[0] - VV[0] * GV[2], VV[0] * GV[1] - VV[1] * GV[0]]
+     async function Ku(ii, ui) {
+       const Ui = (0, nu.F)(ii);
+       if (!Ui) return null;
+       const ei = await (0, Vu.g)(Ui),
+         Ri = (0, Vu.e)(ei),
+         Wi = ei.faq.map((ii => {
+           let {
+             question: ui,
+             answer: Ui
+           } = ii;
+           return `<h3>${(0,nu.i)(ui)}</h3><p>${(0,nu.i)(Ui)}</p>`
+         })).join("");
+       return `<main style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"><article>${[`<header><h1>${(0,nu.i)(ei.name)}</h1><p>${(0,nu.i)(ei.description)}</p></header>`,Hu("section",Ri.whatIs,Eu(ei.whatIs)),Hu("section",Ri.howToPlay,Eu(ei.howToPlay)) … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L699` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/325.js#L461) · [Before (L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/325.js#L699)

```diff
-   42383: (VV, GV, FV) => {
+   42224: (ii, ui, Ui) => {
```

#### 18. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L701-L710` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/325.js#L463) · [Before (L701-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/325.js#L701-L710)

```diff
-       e: () => kV,
-       f: () => iV,
-       h: () => MV,
-       j: () => XV,
-       l: () => KV,
-       m: () => jV,
-       n: () => RV,
-       p: () => IV,
-       t: () => yV,
-       x: () => dV
+       c: () => Ri
```

#### 19. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L712-L734` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/325.js#L465) · [Before (L712-L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/325.js#L712-L734)

```diff
-     const kV = Math.PI / 2 - .001,
-       iV = .0066 * Math.PI / 180,
-       lV = 2 * Math.PI,
-       fV = 1e-9;
- 
-     function KV(VV, GV) {
-       GV.heading = VV.heading, GV.pitch = VV.pitch
-     }
- 
-     function yV(VV, GV) {
-       const FV = GV - VV;
-       return FV - lV * Math.floor((FV + Math.PI) / lV)
-     }
- 
-     function IV(VV) {
-       if (!Number.isFinite(VV)) return VV;
- ... (7 more removed lines; see GitHub link above)
+     var ei = Ui(143);
```

#### 20. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L737-L771` → after: `L468-L469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L468-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/325.js#L468-L469) · [Before (L737-L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/325.js#L737-L771)

```diff
-       return Math.max(-kV, Math.min(kV, VV))
-     }
- 
-     function MV(VV, GV, FV) {
-       const kV = Math.cos(GV);
-       return FV[0] = kV * Math.sin(VV), FV[1] = -Math.sin(GV), FV[2] = kV * Math.cos(VV), FV
-     }
- 
-     function LV(VV, GV, FV, kV) {
-       const iV = Math.sqrt(VV * VV + FV * FV);
-       return iV < fV && Math.abs(GV) < fV || (iV >= fV && (kV.heading = Math.atan2(VV, FV)), kV.pitch = XV(Math.atan2(-GV, iV) + 0)), kV
-     }
- 
-     function jV(VV, GV) {
-       return LV(VV[0], VV[1], VV[2], GV)
-     }
- ... (19 more removed lines; see GitHub link above)
+       var ui, Ui;
+       return null !== (ui = null === (Ui = (0, ei.t)(ii)) || void 0 === Ui ? void 0 : Ui.defaultListedVariation) && void 0 !== ui ? ui : ii
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/326.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/326.js` (85 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a)

#### 1. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L4-L7)

```diff
-   42626: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => OV,
-       g: () => oV
+   44554: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       LobbyManageView: () => Tu
```

#### 2. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L9-L20` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L8-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L8-L14) · [Before (L9-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L9-L20)

```diff
-     var kV = FV(4008),
-       iV = FV(1966),
-       lV = FV(76),
-       fV = FV(42628),
-       KV = FV(3981),
-       yV = FV(1690),
-       IV = FV(2645),
-       dV = FV(2605),
-       XV = FV(1979),
-       MV = FV(1565),
-       LV = FV(42632),
-       jV = FV(1414),
+     var ei = Ui(80),
+       Ri = Ui(1970),
+       Wi = Ui(42694),
+       mi = Ui(4558),
+       li = Ui(4564),
+       Gi = Ui(42508),
+       Ii = Ui(1320),
```

#### 3. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L22-L26` → after: `L16-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L16-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L16-L34) · [Before (L22-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L22-L26)

```diff
-       eV = FV(1832),
-       gV = FV(1897),
-       YV = FV(1664),
-       wV = FV(1444);
-     const oV = "SleepingOverlay";
+       Si = Ui(1470),
+       Pi = Ui(39367),
+       Di = Ui(1845),
+       Zi = Ui(1956),
+       Xi = Ui(1153);
+     var Qi = Ui(2659),
+       zi = Ui(5846),
+       Yi = Ui(1939),
+       di = Ui(42305),
+       si = Ui(5701),
+       Oi = Ui(5855),
+       ti = Ui(2650),
+       Ti = Ui(42430),
+       qi = Ui(2199),
+       gi = Ui(5583),
+       ri = Ui(42685),
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L28` → after: `L36-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L36-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L36-L58) · [Before (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L28)

```diff
-     function OV() {
+     function Vi(ii) {
+       let {
+         status: ui
+       } = ii;
+       return (0, ni.jsx)("span", {
+         className: vi()("LobbyManageStatus", {
+           LobbyManageStatusRefused: !ui.ok
+         }),
+         children: (0, ni.jsx)(ki.b, {
+           text: ui.text
+         })
+       })
+     }
+ 
+     function Hi(ii) {
+       let {
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L31` → after: `L61-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L61-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L61-L88) · [Before (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L31)

```diff
-       } = (0, MV.D)(), [GV, FV] = (0, lV.useState)(!1), [jV, OV] = (0, lV.useState)(null), [qV, AV] = (0, lV.useState)(1), [TV, cV] = (0, lV.useState)(!1), [pV, aV] = (0, lV.useState)(!1), BV = (0, lV.useRef)(0), mV = (0, lV.useRef)(!1), DV = (0, lV.useRef)(!1), CV = (0, lV.useRe … [truncated]
+       } = (0, Si.H)(), [Ii, vi] = (0, ei.useState)(!1), [Pi, Zi] = (0, ei.useState)(""), Xi = Ii || null !== mi && ui.indexOf(mi) >= Ui, Qi = (Xi || ui.length <= Ui) && null !== Ri && ui.length > Ri, Yi = Pi.trim().toLowerCase();
+       let di = Xi ? ui : ui.slice(0, Ui);
+       return Qi && "" !== Yi && (di = di.filter((ii => ii.toLowerCase().includes(Yi)))), (0, ni.jsxs)(ni.Fragment, {
+         children: [Qi && (0, ni.jsx)(ji.c, {
+           className: "LobbyManageFilter",
+           placeholderText: Gi("lobbyManage:findName"),
+           ariaLabel: Gi("lobbyManage:findName"),
+           onValueChange: ii => {
+             Zi(ii)
+           }
+         }), di.length > 0 && (0, ni.jsx)("div", {
+           className: "PlayerRows",
+           children: di.map(((ii, ui) => li(ii, di.length - ui)))
+         }), !Xi && ui.length > Ui && (0, ni.jsx)("div", {
+           className: "LobbyManageMore",
+           children: (0, ni.jsx)(zi.e, {
+ ... (12 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L33-L36` → after: `L90-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L90-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L90-L145) · [Before (L33-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L33-L36)

```diff
-       function JV() {
-         const VV = null !== jV && void 0 !== jV ? jV : "Rested Speed";
-         IV.gameBridge.send("wakeUp", pV ? VV : null), UV.current = null, FV(!1), OV(null), AV(1), cV(!1), aV(!1)
-       }
+     function Ei(ii) {
+       let {
+         value: ui,
+         placeholder: Ui,
+         ariaLabel: Ri,
+         maxLength: Wi,
+         wide: mi = !1,
+         onSave: li
+       } = ii;
+       const Gi = (0, ei.useRef)(null),
+         [Ii, Si] = (0, ei.useState)(0),
+         Pi = (0, ei.useRef)(!0),
+         Di = (0, ei.useRef)(null),
+         Zi = (0, ei.useRef)({
+           value: ui,
+           onSave: li
+ ... (40 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L38-L64` → after: `L147-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L147-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L147-L203) · [Before (L38-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L38-L64)

```diff
-       function EV() {
-         return !TV && (JV(), !0)
-       }
-       return (0, iV.d)("PlayerPhysicsTypeUpdate", (VV => {
-         VV !== UV.current && (UV.current = VV, VV === fV.s.SLEEPING ? (DV.current || (BV.current = IV.gameBridge.lookup("cameraZoom", null), DV.current = !0), mV.current = !0, IV.gameBridge.send("setCameraZoom", 3), FV(!0), AV(function() {
-           for (const VV of IV.gameBridge.lookup("blocksStandingOn", null)) {
-             if (LV.b.leafBeds.includes(VV)) return console.log(`Found leaf bed: ${VV}`), 1;
-             if (LV.b.woolBeds.includes(VV)) return console.log(`Found woold bed: ${VV}`), 2;
-             if (LV.b.strongBeds.includes(VV)) return console.log(`Found strong bed ${VV}`), 3
-           }
-           return 1
-         }())) : (DV.current = !1, FV(!1), OV(null), AV(1)))
-       })), (0, lV.useEffect)((() => () => {
-         (0, yV.u)(oV)
-       }), []), (0, lV.useEffect)((() => {
-         GV ? (0, yV.w)(oV) : ((0, yV.u)(oV), mV.current && (IV.gameBridge.send("setCameraZoom", BV.current), mV.current = !1))
- ... (11 more removed lines; see GitHub link above)
+     function yi(ii) {
+       var ui, Ui, Wi, mi;
+       let {
+         name: li,
+         place: Ii,
+         openedIn: vi,
+         isYou: Pi,
+         manage: Zi,
+         hiddenNames: Xi,
+         zIndex: Qi
+       } = ii;
+       const {
+         t: zi,
+         selectedLanguage: ki
+       } = (0, Si.H)(), [ji, Hi] = (0, ei.useState)(null), {
+         state: Ei
+ ... (41 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L66-L87` → after: `L205-L290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L205-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L205-L290) · [Before (L66-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L66-L87)

```diff
-           children: (0, wV.jsxs)("div", {
-             className: "SleepingOverlayBody",
-             children: [(0, wV.jsx)("div", {
-               className: "SleepingOverlayPerkList",
-               children: KV.g.map((GV => (0, wV.jsxs)(tV, {
-                 restedEffect: GV,
-                 Mf: jV,
-                 setChosenRestedEffect: OV,
-                 children: [(0, wV.jsxs)("div", {
-                   className: "SleepingOverlayPerkTitle",
-                   children: [(0, wV.jsx)(dV.c, {
-                     text: [{
-                       icon: GV
-                     }]
-                   }), KV.d[GV].shortName]
-                 }), (0, wV.jsx)("div", {
- ... (6 more removed lines; see GitHub link above)
+           status: iu,
+           opensProfileCard: !Pi && (0, Oi.o)(!0, li, Xi),
+           zIndex: Qi,
+           children: [null !== ji && (0, ni.jsxs)("div", {
+             className: "LobbyManageButtons",
+             children: ["ban" === ji.kind && (0, ni.jsxs)(Yi.N, {
+               className: "LobbyManageIconButton SmallTextLight",
+               analyticsClick: {
+                 id: "lobby_manage.ban",
+                 value: "row"
+               },
+               onClick: () => {
+                 Hi(null), Li({
+                   type: "ban",
+                   name: li
+                 }, yi)
+ ... (70 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L89-L97` → after: `L292-L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L292-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L292-L299) · [Before (L89-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L89-L97)

```diff
-               className: "SleepingOverlayPerkBottom",
-               children: [(0, wV.jsx)("div", {
-                 className: "SleepingOverlayPerkBottomSide"
-               }), (0, wV.jsxs)(XV.d, {
-                 className: "SleepingOverlayWakeUpButton",
-                 onClick: VV => {
-                   pV ? JV() : (cV(!0), (0, eV.rb)((() => {
-                     cV(!1), aV(!0)
-                   }), !0)), VV.stopPropagation()
+               className: "LobbyManageButtons",
+               children: [Ki.kick && (0, ni.jsxs)(Yi.f, {
+                 className: "LobbyManageIconButton SmallTextLight",
+                 ariaLabel: `${zi("lobbyManageEntry:kick")} ${li}`,
+                 disabled: oi,
+                 analyticsClick: {
+                   id: "lobby_manage.kick",
+                   value: "row"
```

#### 10. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L99-L132` → after: `L301-L320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L301-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L301-L320) · [Before (L99-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L99-L132)

```diff
-                 loading: TV,
-                 children: [!pV && (0, wV.jsxs)(wV.Fragment, {
-                   children: [(0, wV.jsx)(gV.e, {
-                     name: "film"
-                   }), " ", VV("classicGame:watchAdToGetRestedPerk")]
-                 }), pV && VV("classicGame:wakeUp")]
-               }), (0, wV.jsxs)("div", {
-                 className: "SleepingOverlayPerkBottomSide",
-                 children: [(0, wV.jsx)("div", {
-                   className: RV()("SleepingOverlayBedIcon", {
-                     SleepingOverlayBedIconActive: 1 === qV
-                   }),
-                   children: (0, wV.jsx)(dV.c, {
-                     text: [{
-                       icon: "Leaf Bed"
-                     }]
- ... (18 more removed lines; see GitHub link above)
+                 onClick: () => {
+                   Li({
+                     type: "kick",
+                     name: li
+                   }, yi)
+                 },
+                 children: [(0, ni.jsx)(Di.e, {
+                   name: "person-falling-burst"
+                 }), (0, ni.jsx)("span", {
+                   className: "LobbyManageButtonLabel",
+                   children: zi("lobbyManageEntry:kick")
+                 })]
+               }), Ki.ban && (0, ni.jsxs)(Yi.P, {
+                 className: "LobbyManageOutlineButton SmallTextLight",
+                 ariaLabel: `${zi("lobbyManageEntry:ban")} ${li}`,
+                 disabled: oi,
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L137` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L350) · [Before (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L137)

```diff
-           })
+           })]
```

#### 12. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L141` → after: `L354-L357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L354-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L354-L357) · [Before (L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L141)

```diff
-     const tV = (0, lV.memo)((function(VV) {
+     var Ki = Ui(5958);
+ 
+     function ci(ii) {
+       var ui, Ui, Ri, Wi;
```

#### 13. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L143-L146` → after: `L359-L361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L359-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L359-L361) · [Before (L143-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L143-L146)

```diff
-         children: GV,
-         restedEffect: FV,
-         Mf: kV,
-         setChosenRestedEffect: iV
+         manage: mi,
+         focusRequest: li,
+         onFocused: Gi
```

#### 14. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L148-L157` → after: `L363-L478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L363-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L363-L478) · [Before (L148-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L148-L157)

```diff
-       return FV === kV ? (0, wV.jsx)(XV.h, {
-         onClick: VV => {
-           VV.stopPropagation()
-         },
-         children: GV
-       }) : (0, wV.jsx)(XV.e, {
-         onClick: VV => {
-           iV(FV), VV.stopPropagation()
-         },
-         children: GV
+       const {
+         t: Ii
+       } = (0, Si.H)(), vi = (0, Qi.j)("players"), Pi = (0, Qi.j)("hiddenPlayerNames"), Zi = (0, ei.useRef)(null), {
+         state: Xi
+       } = mi, si = null === vi.localId ? null : null !== (ui = null === (Ui = vi.byId[vi.localId]) || void 0 === Ui ? void 0 : Ui.name) && void 0 !== ui ? ui : null, [Oi] = (0, ei.useState)((() => (0, di.s)(Xi, si))), ti = (0, di.o)(Oi, Xi, si), [Ti, qi] = (0, ei.useState)(!1), g … [truncated]
+       (0, ei.useEffect)((() => {
+         var ii, ui;
+         if (null === li) return;
+         const Ui = null === (ii = Zi.current) || void 0 === ii ? void 0 : ii.querySelector(`[data-lobby-manage-row="${CSS.escape(li.name)}"]`);
+         null === Ui || void 0 === Ui || Ui.scrollIntoView({
+           block: "center"
+         }), null === Ui || void 0 === Ui || null === (ui = Ui.querySelector(".ProfilePreview")) || void 0 === ui || ui.focus({
+           preventScroll: !0
+         }), Gi(li.seq)
+       }), [null === li || void 0 === li ? void 0 : li.seq]);
+       const ki = ii => (ui, Ui) => (0, ni.jsx)(yi, {
+ ... (100 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L189-L204` → after: `L481-L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L481-L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L481-L569) · [Before (L189-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L189-L204)

```diff
-     const MV = (VV, GV, FV, kV, iV) => {
-         let lV = 1;
-         return "boost" === FV.lookCurve ? lV = VV.update(GV, FV, iV) : VV.reset(),
-           function(VV, GV) {
-             let {
-               yawBoost: FV = 1,
-               aiming: kV = !1
-             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-             const iV = (0, dV.d)((0, dV.h)(VV, GV.lookDeadzone), GV.lookCurve),
-               lV = 220 * Math.PI / 180,
-               fV = kV ? GV.aimLookSensitivity / 100 : 1,
-               KV = GV.lookSensitivityX / 100 * fV,
-               yV = GV.lookSensitivityY / 100 * fV;
-             return {
-               yawRadPerSec: iV.x * lV * KV * FV * (GV.invertLookX ? -1 : 1),
-               pitchRadPerSec: iV.y * lV * .7 * yV * (GV.invertLookY ? -1 : 1)
+     var oi = Ui(7387),
+       Fi = Ui(42413),
+       xi = Ui(42428),
+       ai = Ui(42425),
+       Ai = Ui(42419),
+       Mi = Ui(3085),
+       bi = Ui(42435),
+       Ji = Ui(42437);
+ 
+     function wi(ii) {
+       const ui = new Set;
+       for (const Ui of ii) ui.add(Ui.toLowerCase());
+       return ui
+     }
+ 
+     function Bi(ii) {
+ ... (73 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L206-L208` → after: `L571-L629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L571-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L571-L629) · [Before (L206-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L206-L208)

```diff
-           }(GV, FV, {
-             yawBoost: lV,
-             aiming: kV
+           }
+         }, Wi)
+       }, Ni = [...Ei.added, ...Ei.refused];
+       return (0, ni.jsxs)(Ki.c, {
+         className: "LobbyManageBox",
+         children: [(0, ni.jsx)(zi.e, {
+           label: Pi("worldSocial:whitelist"),
+           meta: mi.length
+         }), (0, ni.jsx)(Ji.b, {
+           label: Pi("lobbyManage:add"),
+           icon: "user-check",
+           placeholder: Pi("socialBar:enterPlayerName"),
+           onSubmit: async ii => {
+             const ui = await Ii(ii);
+             return ui.ok && ji((ui => [ii, ...ui])), ui
+           }
+ ... (43 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L210-L216` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L631) · [Before (L210-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L210-L216)

```diff
-       },
-       LV = (VV, GV) => GV ? {
-         move: VV.rightStick,
-         look: VV.leftStick
-       } : {
-         move: VV.leftStick,
-         look: VV.rightStick
+         })
```

#### 18. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L218-L244` → after: `L633-L702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L633-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L633-L702) · [Before (L218-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L218-L244)

```diff
-     var jV = FV(1690),
-       RV = FV(6640),
-       eV = FV(42626),
-       gV = FV(2399),
-       YV = FV(1558),
-       wV = FV(12301),
-       oV = FV(12805),
-       OV = FV(12922);
-     const tV = {
-         emoteWheel: lV.c,
-         quickChatWheel: oV.c,
-         actionWheel: OV.l
-       },
-       qV = Object.keys(tV),
-       AV = "dead",
-       TV = VV => (0, jV.q)().includes(VV),
- ... (11 more removed lines; see GitHub link above)
+       return (0, ni.jsxs)(Ki.c, {
+         className: "LobbyManageBox LobbyManageListing",
+         children: [(0, ni.jsx)(zi.e, {
+           label: ei("lobbyManage:inWorldsList")
+         }), (0, ni.jsxs)("div", {
+           className: "LobbyManageRuleRow",
+           children: [(0, ni.jsx)("div", {
+             className: "SliderText",
+             children: ei("lobbyManage:description")
+           }), (0, ni.jsx)(Ei, {
+             value: Ui.description,
+             ariaLabel: ei("lobbyManage:description"),
+             wide: !0,
+             onSave: ii => Wi("description", ii)
+           })]
+         }), mi("description"), (0, ni.jsxs)("div", {
+ ... (54 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L246-L256` → after: `L704-L711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L704-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L704-L711) · [Before (L246-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L246-L256)

```diff
-       }, {
-         isOpen: oV.c,
-         openButton: () => (0, KV.i)("chat"),
-         aim: VV => {
-           iV.i.wX(oV.g, VV)
-         },
-         commit: VV => {
-           iV.i.wX(oV.m, VV)
-         },
-         close: () => {
-           iV.i.wX(oV.k)
+       }), []), (0, ni.jsx)("input", {
+         ref: Wi,
+         type: "color",
+         className: "LobbyManageColour",
+         defaultValue: ui,
+         "aria-label": Ui,
+         onInput: () => {
+           Gi.current = !0
```

#### 20. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L258-L269` → after: `L713-L714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L713-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L713-L714) · [Before (L258-L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L258-L269)

```diff
-         keptOpenBy: [AV]
-       }, {
-         isOpen: OV.l,
-         openButton: () => (0, KV.i)("actionButton"),
-         aim: VV => {
-           iV.i.wX(OV.b, VV)
-         },
-         commit: VV => {
-           iV.i.wX(OV.f, VV)
-         },
-         close: () => {
-           iV.i.wX(OV.c)
+         onBlur: ii => {
+           Ii(ii.currentTarget)
```

#### 21. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L271-L300` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L716) · [Before (L271-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L271-L300)

```diff
-       }],
-       pV = () => {
-         var VV;
-         return null !== (VV = cV.find((VV => VV.isOpen()))) && void 0 !== VV ? VV : null
-       },
-       aV = VV => (0, KV.K)(VV.openButton()),
-       BV = (VV, GV) => !(0, dV.K)(VV.frame.values, GV);
-     var mV = FV(21),
-       DV = FV(2208),
-       CV = FV(6659),
-       UV = FV(12794),
-       JV = FV(12293),
-       EV = FV(1909),
-       uV = FV(2359),
-       rV = FV(12758),
-       ZV = FV(12917),
- ... (14 more removed lines; see GitHub link above)
+       })
```

#### 22. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L302-L322` → after: `L718-L734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L718-L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L718-L734) · [Before (L302-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L302-L322)

```diff
-     class nV {
-       constructor(VV, GV) {
-         this.press = VV, this.release = GV, this.downAtMs = null, this.token = null, this.latched = !1
-       }
-       update(VV, GV, FV, kV) {
-         if (VV && null === this.downAtMs) return this.downAtMs = FV, this.latched = kV, void(this.token = this.press(kV));
-         null !== this.downAtMs && (this.latched ? VV && this.end() : !GV && FV - this.downAtMs >= 40 && this.end())
-       }
-       isLatched() {
-         return null !== this.downAtMs && this.latched
-       }
-       unlatch() {
-         this.latched = !1
-       }
-       cancel() {
-         null !== this.downAtMs && this.end()
- ... (5 more removed lines; see GitHub link above)
+ 
+     function iu(ii) {
+       let {
+         manage: ui
+       } = ii;
+       const {
+         lobbyName: Ui,
+         shownLobbyName: ei
+       } = (0, Qi.j)("connectedGame");
+       return ui.state.you.canSetVisibility && null !== Ui ? (0, ni.jsx)(Uu, {
+         manage: ui,
+         lobbyName: Ui,
+         worldCode: null !== ei && void 0 !== ei ? ei : Ui
+       }, Ui) : (0, ni.jsx)(eu, {
+         manage: ui,
+         lobbyName: null !== Ui && void 0 !== Ui ? Ui : ""
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L324-L328` → after: `L736-L766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L736-L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L736-L766) · [Before (L324-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L324-L328)

```diff
-     const xV = {
-         kind: "specialAction",
-         action: "SpecialAction2"
-       },
-       sV = VV => {
+ 
+     function uu(ii) {
+       return ii.map((ii => ii.toLowerCase())).sort().join(",")
+     }
+ 
+     function Uu(ii) {
+       var ui;
+       let {
+         manage: Ui,
+         lobbyName: Wi,
+         worldCode: mi
+       } = ii;
+       const {
+         t: li
+       } = (0, Si.H)(), {
+         settings: Gi,
+ ... (15 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L330-L346` → after: `L768-L851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L768-L851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L768-L851) · [Before (L330-L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L330-L346)

```diff
-         const FV = new PV.e,
-           kV = () => {
-             GV && (((VV, GV, FV) => {
-               switch (FV.kind) {
-                 case "reload":
-                   return void GV.specialActionUp("SpecialAction1");
-                 case "specialAction":
-                   return void GV.specialActionUp(FV.action);
-                 case "customButton":
-                   return void WV.gameBridge.send("pressCustomButton", {
-                     id: FV.id,
-                     down: !1
-                   });
-                 case "touchButton":
-                   VV.pressTouchButton(!1)
-               }
- ... (1 more removed lines; see GitHub link above)
+         return await vi(ii, ui, {
+           quiet: !0,
+           onAnswer: ii => {
+             Ui = ii
+           }
+         }), Ui
+       }, Ti = (ii, ui) => {
+         null !== ui && "error" in ui && Ui.showStatus(ii, {
+           ok: !1,
+           text: [li(ui.error)]
+         })
+       }, gi = async ii => {
+         if (null === Gi || ii === Gi.visibility) return;
+         (0, Ri.reportAnalyticsClick)({
+           id: "lobby_manage.set_mode",
+           value: ii
+ ... (68 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L348-L371` → after: `L853-L909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L853-L909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L853-L909) · [Before (L348-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L348-L371)

```diff
-           lV = (FV, iV, lV, fV) => {
-             kV(), GV = {
-               action: iV,
-               bodies: FV,
-               heldBy: lV,
-               atMs: fV
-             }, ((VV, GV, FV) => {
-               switch (FV.kind) {
-                 case "reload":
-                   return GV.reloadGun(), void GV.specialActionDown("SpecialAction1");
-                 case "specialAction":
-                   return void GV.specialActionDown(FV.action);
-                 case "customButton":
-                   return void WV.gameBridge.send("pressCustomButton", {
-                     id: FV.id,
-                     down: !0
- ... (8 more removed lines; see GitHub link above)
+           TE: async ii => {
+             (0, Ri.reportAnalyticsClick)({
+               id: "lobby_manage.whitelist_add",
+               value: "field"
+             });
+             const ui = await ti({
+               whitelistAdd: [ii]
+             }, (ui => (0, Ai.q)(ui, [ii], !0)));
+             return null === ui ? {
+               ok: !1,
+               error: li("worldSocial:changeFailed")
+             } : "error" in ui ? {
+               ok: !1,
+               error: li(ui.error)
+             } : (0, Ai.g)(ui.notFound, ii) ? {
+               ok: !1,
+ ... (41 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L373-L383` → after: `L911-L927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L911-L927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L911-L927) · [Before (L373-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L373-L383)

```diff
-             const jV = (0, vV.j)(VV.contextActionInputs()),
-               RV = null !== (LV = jV[0]) && void 0 !== LV ? LV : xV;
-             (0, SV.e)((0, vV.f)(RV) ? RV : null);
-             const eV = (0, vV.b)(jV);
-             (0, SV.g)(eV);
-             const gV = (0, KV.i)("actionButton");
-             if (eV) {
-               const VV = FV.update(IV.wasPressed(gV), IV.isHeld(gV), XV, MV);
-               "tap" === VV ? lV(fV, RV, [gV], XV) : "hold" === VV && (yV.d.consumeButton(gV), iV.i.wX(OV.i, jV))
-             } else FV.release(), IV.wasPressed(gV) && lV(fV, RV, [gV], XV);
-             GV && XV - GV.atMs >= 40 && !GV.heldBy.some((VV => (0, dV.K)(IV.frame.values, VV))) && kV()
+             return null !== (ui = li.get(ii.toLowerCase())) && void 0 !== ui ? ui : (0, Ai.g)(Ii, ii)
+           },
+           EY: (ii, ui) => {
+             (0, Ri.reportAnalyticsClick)(ui ? {
+               id: "lobby_manage.whitelist_add",
+               value: "xS"
+             } : {
+               id: "lobby_manage.whitelist_remove"
+             });
+             const ei = ii.toLowerCase();
+             li.hold(ei, ui, Ui.send(ui ? {
+               type: "whitelistAdd",
+               names: [ii]
+             } : {
+               type: "whitelistRemove",
+               name: ii
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L385-L386` → after: `L929-L945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L929-L945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L929-L945) · [Before (L385-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L385-L386)

```diff
-           pressPicked: (VV, GV) => {
-             lV(VV, GV, [(0, KV.i)("menuConfirm"), (0, KV.i)("actionButton")], performance.now())
+           TE: async ii => {
+             (0, Ri.reportAnalyticsClick)({
+               id: "lobby_manage.whitelist_add",
+               value: "field"
+             });
+             const ui = await Ui.send({
+               type: "whitelistAdd",
+               names: [ii]
+             }, "whitelist-field");
+             return ui.ok ? {
+               ok: !0
+             } : {
+               ok: !1,
+               error: (0, ni.jsx)(ki.b, {
+                 text: ui.message
+               })
+ ... (1 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L388-L389` → after: `L947-L1030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L947-L1030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L947-L1030) · [Before (L388-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L388-L389)

```diff
-           release: () => {
-             FV.release(), kV(), (0, SV.e)(null), (0, SV.g)(!1)
+           statusOf: ii => Ui.statusOf(`whitelist:${ii.toLowerCase()}`)
+         }), "public" === mi.visibility && null !== mi.listing && (0, ni.jsx)(Li, {
+           manage: Ui,
+           listing: mi.listing
+         })]
+       })
+     }
+     var Ru = Ui(10690),
+       Wu = Ui(1815);
+     const mu = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
+     const lu = (0, ei.memo)((function(ii) {
+       var ui;
+       let {
+         rule: Ui,
+         value: ei,
+         status: Ri,
+ ... (68 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L391` → after: `L1032-L1078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1032-L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1032-L1078) · [Before (L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L391)

```diff
-         }
+         }), "action" === Ui.kind && (0, ni.jsxs)("div", {
+           className: "LobbyManageRuleInput",
+           children: [Qi.length > 3 && (0, ni.jsx)(gi.e, {
+             options: Qi,
+             value: {
+               value: "",
+               label: null !== Xi && void 0 !== Xi ? Xi : Di
+             },
+             disabled: Wi,
+             revealOnOpen: !0,
+             onChange: ii => {
+               Pi(ii.value)
+             }
+           }), Qi.length > 0 && Qi.length <= 3 && Qi.map((ii => (0, ni.jsx)(Yi.f, {
+             className: "SmallTextLight",
+             disabled: Wi,
+ ... (31 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L393-L436` → after: `L1080-L1118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1080-L1118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1080-L1118) · [Before (L393-L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L393-L436)

```diff
-     var NV = FV(12218);
-     var zV = FV(12854),
-       bV = FV(481),
-       hV = FV(4327),
-       QV = FV(12281),
-       VG = FV(12993);
-     class GG {
-       constructor() {
-         this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
-       }
-       lostToPadScreen() {
-         this.regainPending = !0
-       }
-       filter(VV, GV) {
-         this.regainPending && (this.regainPending = !1, this.regainedAtMs = GV, this.graceEndsMs = GV + 500);
-         const FV = GV < this.graceEndsMs;
- ... (28 more removed lines; see GitHub link above)
+       return (0, ni.jsxs)("div", {
+         className: "LobbyManageNames",
+         children: [ui.map((ii => (0, ni.jsxs)("div", {
+           className: "LobbyManageName",
+           children: [(0, ni.jsx)("span", {
+             className: "LobbyManageNameText",
+             children: ii
+           }), (0, ni.jsx)(Yi.f, {
+             className: "LobbyManageIconButton SmallTextLight",
+             ariaLabel: Wi("lobbyManage:removeName", {
+               name: ii
+             }),
+             disabled: Ui,
+             onClick: () => {
+               Ri(ii, "remove")
+             },
+ ... (23 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L438-L443` → after: `L1120-L1140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1120-L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1120-L1140) · [Before (L438-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L438-L443)

```diff
-     var KG = FV(12764),
-       yG = FV(12816);
-     const IG = () => KG.c[(0, IV.i)().tapHoldTime].wheelMs,
-       dG = () => ((0, UV.d)(), (0, yG.e)("controllerMenuKey")),
-       XG = (VV, GV, FV) => new nV((FV => {
-         const kV = VV.bodies();
+     const Iu = [{
+       group: "gameplay",
+       title: "lobbyManage:gameplay"
+     }, {
+       group: "world",
+       title: "lobbyManage:world"
+     }];
+ 
+     function vu(ii, ui) {
+       return Iu.map((Ui => {
+         let {
+           group: ei,
+           title: Ri
+         } = Ui;
+         const Wi = ii.filter((ii => ii.group === ei && void 0 === ii.parent)).map((Ui => {
+           const ei = !0 === ui(Ui) ? ii.filter((ii => ii.parent === Ui.key)) : [];
+ ... (5 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L445-L446` → after: `L1142-L1144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1142-L1144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1142-L1144) · [Before (L445-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L445-L446)

```diff
-           bodies: kV,
-           press: GV(kV, FV)
+           group: ei,
+           title: Ri,
+           items: Wi
```

#### 33. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L448` → after: `L1146-L1150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1146-L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1146-L1150) · [Before (L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L448)

```diff
-       }), (VV => {
+       }))
+     }
+ 
+     function Su(ii) {
+       return ii.flatMap((ii => {
```

#### 34. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L450-L451` → after: `L1152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1152) · [Before (L450-L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L450-L451)

```diff
-           bodies: GV,
-           press: kV
+           items: ui
```

#### 35. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L453-L505` → after: `L1154-L1197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1154-L1197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1154-L1197) · [Before (L453-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L453-L505)

```diff
-         FV(GV, kV)
-       })),
-       MG = {
-         running: !1,
-         latchedAtMs: -1 / 0
-       },
-       LG = VV => {
-         const GV = {
-           x: 0,
-           y: 0,
-           magnitude: 0,
-           headingOffset: 0,
-           jumpHeld: !1,
-           jumpPressed: !1,
-           running: !1,
-           sprintHeld: !1
- ... (37 more removed lines; see GitHub link above)
+         return ui.flatMap((ii => {
+           let {
+             rule: ui,
+             children: Ui
+           } = ii;
+           return [ui, ...Ui]
+         }))
+       }))
+     }
+ 
+     function Pu(ii) {
+       let {
+         manage: ui,
+         rowsShown: Ui
+       } = ii;
+       const {
+ ... (28 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L507-L538` → after: `L1199-L1232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1199-L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1199-L1232) · [Before (L507-L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L507-L538)

```diff
-           OG = function() {
-             let kV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-             oG(), LG = !1, kV || (xV = !1, FV = MG, Object.assign(GV, {
-               x: 0,
-               y: 0,
-               magnitude: 0,
-               headingOffset: 0,
-               jumpHeld: !1,
-               jumpPressed: !1,
-               running: !1,
-               sprintHeld: !1
-             }), VV.stopMoving())
-           };
-         let tG = !1;
-         const qG = function(kV, fV, yV) {
-             let XV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
- ... (16 more removed lines; see GitHub link above)
+           ...void 0 === ei ? {} : {
+             op: ei
+           }
+         }, `rule:${ii.key}`, void 0 === ei ? Wi("lobbyManage:setJustNow") : void 0)
+       }), [ui, Wi]), Oi = ii => {
+         const Ui = `rule:${ii.key}`;
+         return (0, ni.jsx)(lu, {
+           rule: ii,
+           value: vi(ii),
+           status: ui.statusOf(Ui),
+           pending: ui.isPending(Ui),
+           hiddenNames: mi,
+           PJ: di,
+           onAction: si
+         }, ii.key)
+       };
+ ... (18 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L540-L543` → after: `L1234-L1235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1234-L1235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1234-L1235) · [Before (L540-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L540-L543)

```diff
-                 sprintPressed: FV,
-                 magnitude: kV,
-                 autoSprint: iV,
-                 nowMs: lV
+                 rule: ui,
+                 children: Ui
```

#### 38. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L545-L747` → after: `L1237-L1286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1237-L1286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1237-L1286) · [Before (L545-L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L545-L747)

```diff
-               const fV = FV ? lV : VV.latchedAtMs,
-                 KV = (VV => {
-                   let {
-                     running: GV,
-                     magnitude: FV,
-                     sprintPressed: kV,
-                     autoSprint: iV
-                   } = VV;
-                   return !(FV < .5) && (!!kV || !!(iV && FV >= .9) || GV)
-                 })({
-                   running: VV.running,
-                   magnitude: kV,
-                   sprintPressed: lV - fV <= 1e3,
-                   autoSprint: iV
-                 });
-               return {
- ... (187 more removed lines; see GitHub link above)
+               return 0 === Ui.length ? Oi(ui) : (0, ni.jsxs)("div", {
+                 className: "SettingBoxGroup",
+                 children: [Oi(ui), Ui.filter(Xi).map(Oi)]
+               }, ui.key)
+             }))]
+           }, ui)
+         }))
+       })
+     }
+     var Du = Ui(39098),
+       Zu = Ui(39094);
+ 
+     function Xu(ii) {
+       let {
+         sectionRef: ui,
+         held: Ui,
+ ... (34 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L750-L789` → after: `L1289-L1349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1289-L1349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1289-L1349) · [Before (L750-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L750-L789)

```diff
-       HG = () => {
-         const VV = WG();
-         return null !== VV && 0 !== (vG(VV) & eG.ud.PadSneakToggled)
-       },
-       nG = () => {
-         const VV = (VV => {
-           const GV = VV => function() {
-             return (0, tG.c)(), VV(...arguments)
-           };
-           return {
-             primaryFireDown: GV((VV => (EG(cG, eG.id.Down | (VV ? eG.id.Repeat : 0)), 0))),
-             primaryFireUp: GV((() => {
-               rG(cG)
-             })),
-             altFireDown: GV((() => (uG(pG), 0))),
-             altFireUp: GV((() => {
- ... (24 more removed lines; see GitHub link above)
+       Yu = 5,
+       du = (0, ei.memo)((function(ii) {
+         let {
+           page: ui,
+           manage: Ui,
+           leaderboard: Ri,
+           focusRequest: Wi,
+           onFocused: mi,
+           ruleRowsShown: li
+         } = ii;
+         return "leaderboard" === ui ? (0, ni.jsx)(ei.Suspense, {
+           fallback: (0, ni.jsx)("div", {
+             className: "LobbyManageLoading",
+             children: (0, ni.jsx)(Zi.e, {})
+           }),
+           children: Ri
+ ... (45 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L791-L796` → after: `L1351-L1374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1351-L1374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1351-L1374) · [Before (L791-L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L791-L796)

```diff
-         })(WG);
-         let GV = !1,
-           FV = null;
-         const kV = () => {
-           var VV;
-           null === (VV = FV) || void 0 === VV || VV(), FV = null
+         }), [Ui, Wi]), Wi ? 1 / 0 : Ui
+       }(1, zi.length), di = zi.slice(0, Yi), si = new Set(di), Oi = Yi < zi.length, ti = Oi ? di.filter((ii => "rules" === ii)).length * Yu : 1 / 0, Ti = (0, ei.useRef)(ii.focusRequest);
+       Ti.current = ii.focusRequest;
+       const qi = (0, Qu.b)({
+           pages: Wi,
+           bodyRef: li,
+           innerRef: Gi,
+           tabsRef: Ii,
+           mountedCount: Yi,
+           lastMounted: Oi ? zi[Yi - 1] : null,
+           placeFocused: ii => {
+             const ui = document.activeElement,
+               Ui = Ti.current,
+               ei = null === Ui ? null : ii.querySelector(`[data-lobby-manage-row="${CSS.escape(Ui.name)}"]`);
+             return !!(ui instanceof HTMLElement && null !== ei && void 0 !== ei && ei.contains(ui)) && (ui.scrollIntoView({
+               block: "center"
+ ... (8 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L798-L869` → after: `L1376-L1481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1376-L1481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1376-L1481) · [Before (L798-L869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L798-L869)

```diff
-         return {
-           bodies: () => VV,
-           look: PG(),
-           move: (VV, FV) => {
-             var iV;
-             kV();
-             const {
-               bits: lV,
-               flips: fV
-             } = (VV => {
-               if (null === VV) return {
-                 bits: eG.ld.Peek,
-                 flips: 0
-               };
-               const GV = VV.sneakHeld ? eG.ld.SneakHeld : 0;
-               return "hold" === VV.mode ? {
- ... (56 more removed lines; see GitHub link above)
+       (0, ei.useLayoutEffect)((() => {
+         null !== mi && Wi.includes(mi.page) && gi(mi.page)
+       }), [null === mi || void 0 === mi ? void 0 : mi.seq]);
+       const {
+         onFocused: ri
+       } = ii, {
+         placeHeld: ki
+       } = qi, ji = (0, ei.useCallback)((ii => {
+         ki(), ri(ii)
+       }), [ri]);
+       return (0, ni.jsx)(Zu.c, {
+         children: (0, ni.jsxs)("div", {
+           ref: li,
+           className: "LobbyManage",
+           ...qi.scrollerProps,
+           children: [Wi.length > 1 && (0, ni.jsx)(Du.d, {
+ ... (90 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L871-L873` → after: `L1483-L1539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1483-L1539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1483-L1539) · [Before (L871-L873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L871-L873)

```diff
-           pressTouchButton: VV => {
-             VV ? uG(UG) : rG(UG)
-           }
+           Gi = Ri.e.subscribe("lobbyManage", (ii => {
+             const Ui = function(ii, ui) {
+               var Ui;
+               return null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.results.find((ii => ii.requestId === ui))) && void 0 !== Ui ? Ui : null
+             }(ii, ui);
+             null !== Ui && li(Ui)
+           })),
+           Ii = setTimeout((() => {
+             li(null)
+           }), mi);
+         Wi.gameBridge.send("lobbyManage", {
+           ...ii,
+           requestId: ui
+         })
+       }))
+     }
+ ... (41 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L875-L912` → after: `L1541-L1547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1541-L1547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1541-L1547) · [Before (L875-L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L875-L912)

```diff
-       },
-       xG = () => {
-         const VV = LG(nG()),
-           GV = (() => {
-             let VV = null,
-               GV = !1,
-               FV = !1;
-             return yV.d.register({
-               name: "wheel",
-               isActive: () => null !== pV(),
-               peek: () => {
-                 const VV = pV();
-                 return VV && aV(VV) ? null : {
-                   over: "gameplay",
-                   stick: (0, IV.i)().swapSticks ? "right" : "left"
-                 }
- ... (22 more removed lines; see GitHub link above)
+         return ii
+       }
+       statusOf(ii, ui) {
+         const Ui = this.statuses.get(ii);
+         return !Ui || Ui.until <= ui ? null : {
+           ok: Ui.ok,
+           text: Ui.text
```

#### 44. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L916` → after: `L1555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1555) · [Before (L916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L916)

```diff
-   44019: (VV, GV, FV) => {
+   42685: (ii, ui, Ui) => {
```

#### 45. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L920` → after: `L1558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1558) · [Before (L920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L920)

```diff
-       h: () => iV
+       g: () => mi
```

#### 46. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L922` → after: `L1560-L1561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1560-L1561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1560-L1561) · [Before (L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L922)

```diff
-     let kV = null;
+     var ei = Ui(171),
+       Ri = Ui(1470);
```

#### 47. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L924-L925` → after: `L1563-L1568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1563-L1568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1563-L1568) · [Before (L924-L925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L924-L925)

```diff
-     function iV(VV) {
-       kV = VV
+     function Wi(ii, ui, Ui) {
+       return ui.map((ui => {
+         if ("string" === typeof ui) return ui;
+         const ei = "str" in ui ? ui.str : ui;
+         return "string" === typeof ei ? ei : "entityName" in ei ? ei.entityName : "translationKey" in ei ? ii(ei.translationKey, (0, Ri.t)(ei.params, Ui)) : ""
+       })).join("")
```

#### 48. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L927-L934` → after: `L1570-L1574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1570-L1574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1570-L1574) · [Before (L927-L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L927-L934)

```diff
- 
-     function lV(VV) {
-       kV === VV && (kV = null)
-     }
- 
-     function fV() {
-       var VV;
-       null === (VV = kV) || void 0 === VV || VV()
+ 
+     function mi(ii, ui, Ui, Wi, mi) {
+       return mi - Wi < 6e4 ? ii(`${Ui}JustNow`) : ii(Ui, {
+         time: (0, ei.W)((0, Ri.s)(ui, Ui), Wi, mi)
+       })
```

#### 49. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L937` → after: `L1577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1577) · [Before (L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L937)

```diff
-   43954: (VV, GV, FV) => {
+   42305: (ii, ui, Ui) => {
```

#### 50. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L939-L955` → after: `L1579-L1581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1579-L1581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1579-L1581) · [Before (L939-L955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L939-L955)

```diff
-       A: () => TV,
-       D: () => qV,
-       H: () => BV,
-       L: () => oV,
-       M: () => OV,
-       P: () => eV,
-       R: () => cV,
-       V: () => DV,
-       W: () => jV,
-       _: () => uV,
-       ab: () => YV,
-       bb: () => gV,
-       db: () => wV,
-       e: () => iV,
-       g: () => UV,
-       hb: () => tV,
- ... (1 more removed lines; see GitHub link above)
+       d: () => li,
+       f: () => Si,
+       h: () => vi,
```

#### 51. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L957-L963` → after: `L1583-L1585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1583-L1585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1583-L1585) · [Before (L957-L963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L957-L963)

```diff
-       m: () => LV,
-       n: () => RV,
-       p: () => aV,
-       s: () => EV,
-       v: () => AV,
-       y: () => JV,
-       z: () => pV
+       o: () => mi,
+       r: () => ei,
+       s: () => Wi
```

#### 52. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L965-L996` → after: `L1587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1587) · [Before (L965-L996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L965-L996)

```diff
-     var kV = FV(3940);
-     const iV = {
-       Chat: 49,
-       UiRequestResponded: 91,
-       CodeCollab: 89,
-       SetCustomLobbyBlock: 60,
-       UpdateBook: 56,
-       UpdateBoard: 33,
-       UpdateMyCosmetic: 45,
-       PlayEmote: 90,
-       ReqDiscordReportKey: 9,
-       UserReport: 11,
-       LobbyReport: 12,
-       CustomGameReport: 13,
-       IgnoreUser: 34,
-       ShopMenuChanged: 26,
- ... (16 more removed lines; see GitHub link above)
+     const ei = 2;
```

#### 53. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L998-L999` → after: `L1589-L1593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1589-L1593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1589-L1593) · [Before (L998-L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L998-L999)

```diff
-     function lV(VV, GV) {
-       return !ArrayBuffer.isView(VV) || VV instanceof DataView ? Array.isArray(VV) ? VV.map((VV => GV(VV))) : VV : Array.from(VV, (VV => GV(VV)))
+     function Ri(ii, ui, Ui) {
+       const ei = ii.filter((ii => ii.name !== ui)),
+         Ri = ei.filter((ii => "none" === ii.role)).sort(((ii, ui) => ui.at - ii.at)),
+         Wi = ei.filter((ii => "none" !== ii.role)).sort(((ii, ui) => Ui.indexOf(ii.role) - Ui.indexOf(ui.role) || ui.at - ii.at));
+       return [...ii.some((ii => ii.name === ui)) && null !== ui ? [ui] : [], ...[...Ri, ...Wi].map((ii => ii.name))]
```

#### 54. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1002-L1006` → after: `L1596-L1602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1596-L1602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1596-L1602) · [Before (L1002-L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1002-L1006)

```diff
-     function fV(VV) {
-       if ("string" !== typeof VV) return VV;
-       for (let GV = 0; GV < VV.length; GV++) {
-         const FV = VV.charCodeAt(GV);
-         if (FV >= 55296 && FV <= 57343) return yV.decode(KV.encode(VV))
+     function Wi(ii, ui) {
+       const Ui = ii.banned.map((ii => ii.name)),
+         ei = new Set(Ui);
+       return {
+         here: Ri(ii.here, ui, ii.roles.map((ii => ii.role))),
+         away: ii.away.filter((ii => !ei.has(ii.name))).map((ii => ii.name)),
+         banned: Ui
```

#### 55. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1018-L1019` → after: `L1606-L1618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1606-L1618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1606-L1618) · [Before (L1018-L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1018-L1019)

```diff
-     function XV(VV) {
-       return null === VV || "object" !== typeof VV ? VV : [fV(VV.policy), fV(VV.Bf)]
+     function mi(ii, ui, Ui) {
+       const ei = new Set([...ii.here, ...ii.away, ...ii.banned]),
+         Ri = Wi(ui, Ui),
+         mi = ui => {
+           const Ui = Ri[ui].filter((ii => !ei.has(ii)));
+           for (const ii of Ui) ei.add(ii);
+           return [...ii[ui], ...Ui]
+         };
+       return {
+         here: mi("here"),
+         away: mi("away"),
+         banned: mi("banned")
+       }
```

#### 56. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1022-L1023` → after: `L1621-L1638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1621-L1638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1621-L1638) · [Before (L1022-L1023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1022-L1023)

```diff
-     function MV(VV) {
-       return null === VV || "object" !== typeof VV ? VV : [lV(VV.PG, IV), lV(VV.WK, IV)]
+     function li(ii, ui) {
+       const Ui = ii.here.find((ii => ii.name === ui));
+       if (Ui) return {
+         section: "here",
+         player: Ui
+       };
+       const ei = ii.banned.find((ii => ii.name === ui));
+       if (ei) return {
+         section: "banned",
+         bannedAt: ei.at
+       };
+       const Ri = ii.away.find((ii => ii.name === ui));
+       return Ri ? {
+         section: "away",
+         player: Ri
+       } : {
+ ... (2 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1027-L1028` → after: `L1650-L1651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1650-L1651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1650-L1651) · [Before (L1027-L1028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1027-L1028)

```diff
-       return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.Nd), fV(GV.zd)];
-       var GV
+       const ui = ii.can.roles.filter((ui => "none" !== ui || "none" !== ii.role));
+       return ui.some((ui => ui !== ii.role)) ? ui : []
```

#### 58. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1031-L1033` → after: `L1654-L1670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1654-L1670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1654-L1670) · [Before (L1031-L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1031-L1033)

```diff
-     function jV(VV) {
-       return null === (GV = VV) || "object" !== typeof GV ? GV : [GV.id, GV.accepted];
-       var GV
+     function vi(ii, ui) {
+       if ("banned" === ii.section) return {
+         ...Gi,
+         unban: !0
+       };
+       if ("gone" === ii.section) return Gi;
+       const {
+         player: Ui
+       } = ii, ei = "here" === ii.section, Ri = Ii(Ui), Wi = ei && ui && null !== Ui.gamemode && Ui.can.gamemode;
+       return {
+         gamemode: Wi,
+         roles: Ri,
+         fixedRole: 0 !== Ri.length || "none" === Ui.role && !Wi ? null : Ui.role,
+         kick: ei && Ui.can.kick,
+         ban: Ui.can.ban,
+         unban: !1
+ ... (1 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1036-L1038` → after: `L1673-L1674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1673-L1674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1673-L1674) · [Before (L1036-L1038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1036-L1038)

```diff
-     function RV(VV) {
-       return null === (GV = VV) || "object" !== typeof GV ? GV : [GV.Cl, fV(GV.Ul), GV.Jl, fV(GV.rl), GV.Sl, GV.Pl, GV.kX, fV(GV.iX), fV(GV.lX)];
-       var GV
+     function Si(ii, ui) {
+       return ii.here.filter((ii => ii.name !== ui && "none" === ii.role && ii.can.kick)).length
```

#### 60. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1041-L1043` → after: `L1686-L1710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1686-L1710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1686-L1710) · [Before (L1041-L1043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1041-L1043)

```diff
-     function eV(VV) {
-       return null === (GV = VV) || "object" !== typeof GV ? GV : [lV(GV.qf, IV), GV.Af];
-       var GV
+     function mi() {
+       const ii = (0, Ri.o)("lobbyManage"),
+         [ui, Ui] = (0, ei.useReducer)((ii => ii + 1), 0),
+         [mi] = (0, ei.useState)((() => new Wi.d(Ui)));
+       return (0, ei.useEffect)((() => {
+         const ii = mi.nextDeadline();
+         if (null === ii) return;
+         const ui = setTimeout((() => {
+           mi.expire(Date.now()), Ui()
+         }), Math.max(0, ii - Date.now()));
+         return () => {
+           clearTimeout(ui)
+         }
+       })), (0, ei.useMemo)((() => null === ii ? null : {
+         state: ii,
+         send: (ii, ui, ei) => {
+ ... (9 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1046-L1048` → after: `L1713-L1725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1713-L1725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1713-L1725) · [Before (L1046-L1048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1046-L1048)

```diff
-     function gV(VV) {
-       return null === (GV = VV) || "object" !== typeof GV ? GV : [lV(GV.Pf, (VV => fV(VV))), fV(GV.Hf), GV.nf];
-       var GV
+     function li() {
+       const [ii, ui] = (0, ei.useState)(new Map);
+       return {
+         get: ui => ii.get(ui),
+         hold: (0, ei.useCallback)(((ii, Ui, ei) => {
+           ui((ui => new Map(ui).set(ii, Ui))), ei.then((() => {
+             ui((ui => {
+               const Ui = new Map(ui);
+               return Ui.delete(ii), Ui
+             }))
+           }))
+         }), [])
+       }
```

#### 62. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1052-L1053` → after: `L1735-L1822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1735-L1822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1735-L1822) · [Before (L1052-L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1052-L1053)

```diff
-       return null === (GV = VV) || "object" !== typeof GV ? GV : [lV(GV.Lf, IV), fV(GV.jf), fV(GV.Rf), GV.ef];
-       var GV
+       let {
+         pages: ui,
+         bodyRef: Ui,
+         innerRef: Ri,
+         tabsRef: Wi,
+         mountedCount: mi,
+         lastMounted: li,
+         placeFocused: Gi
+       } = ii;
+       const Ii = (0, ei.useRef)(new Map),
+         [vi, Si] = (0, ei.useState)(null),
+         Pi = (0, ei.useRef)(vi),
+         Di = (0, ei.useRef)(0),
+         [Zi, Xi] = (0, ei.useState)(ui[0]),
+         Qi = null !== vi && void 0 !== vi ? vi : ui.includes(Zi) ? Zi : ui[0],
+         zi = (0, ei.useRef)(Gi);
+ ... (72 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1057-L1058` → after: `L1839-L1896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1839-L1896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1839-L1896) · [Before (L1057-L1058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1057-L1058)

```diff
-       return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.Ii), fV(GV.di)];
-       var GV
+       let {
+         label: ui,
+         icon: Ui,
+         placeholder: Ri,
+         onSubmit: Si
+       } = ii;
+       const Pi = (0, ei.useRef)(null),
+         [Di, Zi] = (0, ei.useState)(""),
+         [Xi, Qi] = (0, ei.useState)("Enter"),
+         [zi, Yi] = (0, ei.useState)(null);
+       (0, ei.useEffect)((() => {
+         if ("Success" !== Xi && "Error" !== Xi) return;
+         const ii = setTimeout((() => {
+           "Success" === Xi && Pi.current && (Pi.current.value = "", Zi("")), Qi("Enter")
+         }), "Success" === Xi ? 1e3 : 4e3);
+         return () => {
+ ... (42 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1062-L1063` → after: `L1918-L1968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1918-L1968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1918-L1968) · [Before (L1062-L1063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1062-L1063)

```diff
-       return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.Qd)];
-       var GV
+       let {
+         visibility: ui,
+         onPick: Ui
+       } = ii;
+       const {
+         t: Ri
+       } = (0, mi.H)(), Si = (0, ei.useRef)([]);
+       return (0, Gi.jsx)("div", {
+         className: "WorldSocialTiles",
+         role: "group",
+         "aria-label": Ri("worldSocial:whoCanJoin"),
+         children: vi.map(((ii, ei) => {
+           const mi = ii === ui;
+           return (0, Gi.jsxs)("button", {
+             ref: ii => {
+               Si.current[ei] = ii
+ ... (35 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1067` → after: `L1981-L2017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1981-L2017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L1981-L2017) · [Before (L1067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1067)

```diff
-       return fV(VV)
+       let {
+         xS: ui,
+         children: Ui,
+         ...li
+       } = ii;
+       const {
+         t: Gi
+       } = (0, ei.H)();
+       return (0, mi.jsx)("div", {
+         className: "WhitelistTickRow",
+         onClick: () => {
+           ui.onChange(!ui.on)
+         },
+         children: (0, mi.jsx)(Ri.d, {
+           ...li,
+           opensProfileCard: !1,
+ ... (21 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1071-L1072` → after: `L2041-L2125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR2041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L2041-L2125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L2041-L2125) · [Before (L1071-L1072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1071-L1072)

```diff
-       return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.GK), fV(GV.FK), fV(GV.policy), fV(GV.Bf), lV(GV.kK, (VV => fV(VV)))];
-       var GV
+       let {
+         worldCode: ui,
+         message: Ui,
+         discordInvite: Ri,
+         pending: Yi
+       } = ii;
+       const {
+         t: di
+       } = (0, mi.H)(), {
+         isTouchScreen: si
+       } = (0, Ii.j)(["isTouchScreen"]), [Oi] = (0, ei.useState)(si), ti = Gi.featureFlags.canUseInviteLinks || (0, Si.d)(), Ti = (0, Di.f)(ti && null === Ui), [qi, gi] = (0, Si.k)(), ri = (0, ei.useRef)(null);
+       if (null !== Ui) return (0, zi.jsxs)("div", {
+         className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
+         children: [(0, zi.jsx)(Xi.e, {
+           name: "lock"
+         }), (0, zi.jsx)("span", {
+ ... (69 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1075-L1076` → after: `L2143-L2154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR2143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L2143-L2154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L2143-L2154) · [Before (L1075-L1076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1075-L1076)

```diff
-     function qV(VV) {
-       return XV(VV)
+     function Si(ii, ui) {
+       var Ui;
+       return {
+         isError: !1,
+         name: ii,
+         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
+         cosmetics: null !== ui && void 0 !== ui ? ui : {},
+         nameColour: null !== (Ui = null === ui || void 0 === ui ? void 0 : ui.nameColour) && void 0 !== Ui ? Ui : ei.d,
+         location: {
+           status: "offline"
+         }
+       }
```

#### 68. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1080` → after: `L2158-L2200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR2158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L2158-L2200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L2158-L2200) · [Before (L1080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1080)

```diff
-       return XV(VV)
+       let {
+         player: ui,
+         isFriend: Ui = !1,
+         status: ei,
+         showLocation: Gi = void 0 === ei,
+         xS: Si,
+         onSendFriendRequest: Pi,
+         actions: Di,
+         zIndex: Zi
+       } = ii;
+       const {
+         t: Xi
+       } = (0, Ri.H)();
+       let Qi = ei;
+       null !== Si && void 0 !== Si && Si.on && (Qi = (0, vi.jsxs)(vi.Fragment, {
+         children: [null !== ei && void 0 !== ei ? ei : (0, vi.jsx)(li.e, {
+ ... (27 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1084-L1085` → after: `L2204-L2230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR2204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L2204-L2230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L2204-L2230) · [Before (L1084-L1085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1084-L1085)

```diff
-       return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.Ff)];
-       var GV
+       let {
+         row: ui,
+         xS: Ui,
+         canInvite: ei,
+         pending: Wi,
+         invited: mi,
+         onInvite: li,
+         zIndex: Ii
+       } = ii;
+       const {
+         t: Si
+       } = (0, Ri.H)(), Di = "online" === ui.place ? Gi.e : Gi.f;
+       return (0, vi.jsx)(Pi, {
+         player: ui.friend,
+         isFriend: !0,
+         status: "here" === ui.place ? Si("worldSocial:inThisWorld") : void 0,
+ ... (11 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1089` → after: `L2246-L2253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR2246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L2246-L2253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L2246-L2253) · [Before (L1089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1089)

```diff
-       return VV
+       const ui = {
+         lobbyName: ii,
+         answer: null,
+         response: Ri.e.getSocialSettings(ii)
+       };
+       return ui.response.then((ii => {
+         ui.answer = ii
+       })), ui
```

#### 71. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1093-L1094` → after: `L2258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR2258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L2258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L2258) · [Before (L1093-L1094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1093-L1094)

```diff
-       return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.wy), fV(GV.oy)];
-       var GV
+       Ii.set(ii.lobbyName, ii)
```

#### 72. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1097-L1098` → after: `L2262-L2264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR2262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L2262-L2264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L2262-L2264) · [Before (L1097-L1098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1097-L1098)

```diff
-     function aV(VV) {
-       return fV(VV)
+     function Pi() {
+       var ii, ui;
+       return null !== (ii = null === (ui = mi.userContextManager.peekCurrentUserContextOwner()) || void 0 === ui ? void 0 : ui.whamm) && void 0 !== ii ? ii : null
```

#### 73. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1102` → after: `L2268-L2363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR2268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L2268-L2363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L2268-L2363) · [Before (L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1102)

```diff
-       return MV(VV)
+       const [ui] = (0, ei.useState)((() => function(ii) {
+         var ui;
+         const Ui = null !== (ui = Ii.get(ii)) && void 0 !== ui ? ui : null;
+         return null !== Ui && void 0 !== Ui && Ui.answer && "error" in Ui.answer ? null : Ui
+       }(ii))), [Ui] = (0, ei.useState)((() => function(ii, ui) {
+         if (null !== ui && void 0 !== ui && ui.answer && "settings" in ui.answer) return {
+           settings: ui.answer.settings,
+           cached: !1
+         };
+         const Ui = function(ii) {
+           var ui;
+           if (!ii) return null;
+           const Ui = "owner" === ii.you.role || "coOwner" === ii.you.role;
+           return {
+             visibility: ii.visibility,
+             canManage: Ui,
+ ... (80 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1104-L1106` → after: `L2365-L2371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR2365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L2365-L2371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L2365-L2371) · [Before (L1104-L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1104-L1106)

```diff
- 
-     function mV(VV) {
-       return MV(VV)
+   },
+   42419: (ii, ui, Ui) => {
+     function ei(ii, ui) {
+       const Ui = ui.toLowerCase();
+       for (const ei of ii)
+         if (ei.toLowerCase() === Ui) return !0;
+       return !1
```

#### 75. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1109-L1111` → after: `L2374-L2388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR2374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L2374-L2388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L2374-L2388) · [Before (L1109-L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1109-L1111)

```diff
-     function DV(VV) {
-       return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.Mf)];
-       var GV
+     function Ri(ii, ui, Ui) {
+       const Ri = [],
+         Wi = [],
+         mi = [];
+       for (const li of ii) !li.isError && li.name && ("inGame" === li.location.status && li.location.inLobbyName === ui || ei(Ui, li.name) ? Wi.push({
+         friend: li,
+         place: "here"
+       }) : "offline" === li.location.status ? mi.push({
+         friend: li,
+         place: "offline"
+       }) : Ri.push({
+         friend: li,
+         place: "online"
+       }));
+       return [...Ri, ...Wi, ...mi]
```

#### 76. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1114-L1118` → after: `L2391-L2395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR2391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L2391-L2395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L2391-L2395) · [Before (L1114-L1118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1114-L1118)

```diff
-     function CV(VV) {
-       return (dV ??= (0, kV.d)().map((VV => VV.name)), dV).map((GV => {
-         return "string" === typeof(FV = VV[GV]) ? fV(FV) : lV(FV, IV);
-         var FV
-       }))
+     function Wi(ii, ui, Ui) {
+       const Ri = [],
+         Wi = ii.flatMap((ii => "here" === ii.place ? [ii.friend.name] : []));
+       for (const mi of [...Wi, ...ui]) ei(Ri, mi) || ei(Ui, mi) || Ri.push(mi);
+       return Ri
```

#### 77. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1121-L1122` → after: `L2398-L2399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR2398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L2398-L2399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L2398-L2399) · [Before (L1121-L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1121-L1122)

```diff
-     function UV(VV) {
-       return fV(VV)
+     function mi(ii, ui) {
+       return null === ii || void 0 === ii || !ii.canManage || ei(ii.whitelist, ui) ? "none" : "whitelist" === ii.visibility ? "required" : "quiet"
```

#### 78. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1126-L1127` → after: `L2403-L2407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR2403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L2403-L2407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L2403-L2407) · [Before (L1126-L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1126-L1127)

```diff
-       return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.RX), fV(GV.eX)];
-       var GV
+       if (null === ii) return !0;
+       const {
+         visibility: ui
+       } = ii;
+       return "public" === ui || "unlisted" === ui || "whitelist" === ui && ii.canManage
```

#### 79. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1130-L1132` → after: `L2410-L2421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR2410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L2410-L2421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L2410-L2421) · [Before (L1130-L1132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1130-L1132)

```diff
-     function EV(VV) {
-       return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.xK), GV.accepted, GV.sK];
-       var GV
+     function Gi(ii, ui, Ui) {
+       if (Ui) {
+         const Ui = ui.filter((ui => !ei(ii.whitelist, ui)));
+         return {
+           ...ii,
+           whitelist: [...ii.whitelist, ...Ui]
+         }
+       }
+       return {
+         ...ii,
+         whitelist: ii.whitelist.filter((ii => !ei(ui, ii)))
+       }
```

#### 80. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1135-L1137` → after: `L2424-L2427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR2424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L2424-L2427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L2424-L2427) · [Before (L1135-L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1135-L1137)

```diff
-     function uV(VV) {
-       return null === (GV = VV) || "object" !== typeof GV ? GV : [GV.sf, GV.Nf, GV.zf];
-       var GV
+     function Ii(ii, ui) {
+       const Ui = [];
+       for (let ei = 0; ei < ii.length; ei += ui) Ui.push(ii.slice(ei, ei + ui));
+       return Ui
```

#### 81. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1143-L1171` → after: `L2432-L2436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR2432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L2432-L2436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L2432-L2436) · [Before (L1143-L1171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1143-L1171)

```diff
-       h: () => iV
-     });
-     const kV = ["creative", "useCreativeInventory"];
- 
-     function iV(VV) {
-       return Boolean(VV("creative")) || Boolean(VV("useCreativeInventory"))
-     }
-   },
-   42640: (VV, GV, FV) => {
-     function kV(VV) {
-       return VV.includes("Leaf Bed")
-     }
- 
-     function iV(VV) {
-       return / Bed(?: Head)?(?:\||$)/.test(VV) && !kV(VV)
-     }
- ... (13 more removed lines; see GitHub link above)
+       e: () => Ri,
+       g: () => ei,
+       k: () => Ii,
+       n: () => mi,
+       q: () => Gi
```

#### 82. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1174` → after: `L2439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR2439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L2439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L2439) · [Before (L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1174)

```diff
-   42632: (VV, GV, FV) => {
+   42694: (ii, ui, Ui) => {
```

#### 83. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1176` → after: `L2441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR2441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L2441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L2441) · [Before (L1176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1176)

```diff
-       b: () => KV
+       e: () => Wi
```

#### 84. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1178-L1180` → after: `L2443-L2444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR2443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L2443-L2444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L2443-L2444) · [Before (L1178-L1180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1178-L1180)

```diff
-     var kV = FV(42640),
-       iV = FV(9799);
-     let lV = null;
+     var ei = Ui(80),
+       Ri = Ui(4538);
```

#### 85. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1183-L1213` → after: `L2447-L2459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR2447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L2447-L2459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/326.js#L2447-L2459) · [Before (L1183-L1213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/326.js#L1183-L1213)

```diff
-       if (null !== lV) return lV;
-       const VV = [],
-         GV = [],
-         FV = [],
-         fV = [];
-       for (const lV of Object.keys(iV.r))(0, kV.f)(lV) ? VV.push(lV) : (0, kV.k)(lV) && GV.push(lV), (0, kV.h)(lV) && FV.push(lV), (lV.includes(" Bed Head") || lV.includes(" Strongbed Head")) && fV.push(lV);
-       return lV = {
-         leafBeds: VV,
-         woolBeds: GV,
-         strongBeds: FV,
-         beds: [...VV, ...GV, ...FV],
-         bedHeads: fV
-       }, lV
-     }
-     const KV = {
-       get leafBeds() {
- ... (15 more removed lines; see GitHub link above)
+       const ii = (0, Ri.o)("lobbyLeaderboardInfo");
+       return (0, ei.useMemo)((() => function(ii) {
+         if (null === ii) return null;
+         const ui = Object.entries(ii),
+           Ui = ui.filter((ii => {
+             let [, ui] = ii;
+             return void 0 !== ui
+           }));
+         if (Ui.length === ui.length) return ii;
+         const ei = Object.fromEntries(Ui),
+           Ri = Object.keys(ii).filter((ii => !Object.hasOwn(ei, ii)));
+         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Ri.join(", ")}`), ei
+       }(ii)), [ii])
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/327.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/327.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042)

#### 1. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/327.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/327.js#L4-L7)

```diff
-   42656: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => jk,
-       ungzip: () => Lk
+   43244: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       default: () => wi
```

#### 2. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11-L348` → after: `L69-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L69-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/327.js#L69-L101) · [Before (L11-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/327.js#L11-L348)

```diff
-       let GV = VV.length;
-       for (; --GV >= 0;) VV[GV] = 0
-     }
-     const iV = 256,
-       lV = 286,
-       fV = 30,
-       KV = 15,
-       yV = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0]),
-       IV = new Uint8Array([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13]),
-       dV = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7]),
-       XV = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
-       MV = new Array(576);
-     kV(MV);
-     const LV = new Array(60);
-     kV(LV);
-     const jV = new Array(512);
- ... (322 more removed lines; see GitHub link above)
+       let {
+         heatmap: ui,
+         scale: Ui,
+         fullyOpaqueFrom: Ei,
+         bounds: ci,
+         fitBounds: oi,
+         schematic: Fi,
+         controls: xi,
+         onStepTime: ai,
+         onShowAllTime: Ai,
+         onTogglePlaying: Mi,
+         getReadout: Ji = null
+       } = ii;
+       const {
+         t: wi
+       } = (0, Xi.H)(), {
+ ... (17 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L351-L379` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L104-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/327.js#L104-L107) · [Before (L351-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/327.js#L351-L379)

```diff
-         } while ((GV = XV[GV & dV]) > yV && 0 !== --iV);
-         return fV <= VV.lookahead ? fV : VV.lookahead
-       },
-       CG = VV => {
-         const GV = VV.w_size;
-         let FV, kV, iV, lV, fV;
-         do {
-           if (lV = VV.window_size - VV.lookahead - VV.strstart, VV.strstart >= GV + (GV - YG)) {
-             VV.window.set(VV.window.subarray(GV, GV + GV), 0), VV.match_start -= GV, VV.strstart -= GV, VV.block_start -= GV, kV = VV.hash_size, FV = kV;
-             do {
-               iV = VV.head[--FV], VV.head[FV] = iV >= GV ? iV - GV : 0
-             } while (--kV);
-             kV = GV, FV = kV;
-             do {
-               iV = VV.prev[--FV], VV.prev[FV] = iV >= GV ? iV - GV : 0
-             } while (--kV);
- ... (13 more removed lines; see GitHub link above)
+           return {
+             positions: Int32Array.from(Ui),
+             values: Float64Array.from(ei),
+             count: ei.length
```

#### 4. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L381-L399` → after: `L109-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L109-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/327.js#L109-L115) · [Before (L381-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/327.js#L381-L399)

```diff
-           if (FV = 0, VV.lookahead >= 3 && (VV.ins_h = TG(VV, VV.ins_h, VV.window[VV.strstart + 3 - 1]), FV = VV.prev[VV.strstart & VV.w_mask] = VV.head[VV.ins_h], VV.head[VV.ins_h] = VV.strstart), 0 !== FV && VV.strstart - FV <= VV.w_size - YG && (VV.match_length = DG(VV, FV)),  … [truncated]
-             if (kV = bV(VV, VV.strstart - VV.match_start, VV.match_length - 3), VV.lookahead -= VV.match_length, VV.match_length <= VV.max_lazy_match && VV.lookahead >= 3) {
-               VV.match_length--;
-               do {
-                 VV.strstart++, VV.ins_h = TG(VV, VV.ins_h, VV.window[VV.strstart + 3 - 1]), FV = VV.prev[VV.strstart & VV.w_mask] = VV.head[VV.ins_h], VV.head[VV.ins_h] = VV.strstart
-               } while (0 !== --VV.match_length);
-               VV.strstart++
-             } else VV.strstart += VV.match_length, VV.match_length = 0, VV.ins_h = VV.window[VV.strstart], VV.ins_h = TG(VV, VV.ins_h, VV.window[VV.strstart + 1]);
-           else kV = bV(VV, 0, VV.window[VV.strstart]), VV.lookahead--, VV.strstart++;
-           if (kV && (pG(VV, !1), 0 === VV.strm.avail_out)) return 1
-         }
-         return VV.insert = VV.strstart < 2 ? VV.strstart : 2, GV === FG ? (pG(VV, !0), 0 === VV.strm.avail_out ? 3 : 4) : VV.last_lit && (pG(VV, !1), 0 === VV.strm.avail_out) ? 1 : 2
-       },
-       JG = (VV, GV) => {
-         let FV, kV, iV;
-         for (;;) {
- ... (3 more removed lines; see GitHub link above)
+         }(ui, nu)), [ui, nu]),
+         Nu = gi * lu.cameraFOV / 100,
+         yu = Du.height > 0 ? Du.width / Du.height : 1,
+         Ku = (0, ei.useMemo)((() => function(ii, ui) {
+           return {
+             min: [ii.min[0] - ui[0], ii.min[1] - ui[1], ii.min[2] - ui[2]],
+             max: [ii.max[0] - ui[0] + 1, ii.max[1] - ui[1] + 1, ii.max[2] - ui[2] + 1]
```

#### 5. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L401-L452` → after: `L117-L130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L117-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/327.js#L117-L130) · [Before (L401-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/327.js#L401-L452)

```diff
-           if (FV = 0, VV.lookahead >= 3 && (VV.ins_h = TG(VV, VV.ins_h, VV.window[VV.strstart + 3 - 1]), FV = VV.prev[VV.strstart & VV.w_mask] = VV.head[VV.ins_h], VV.head[VV.ins_h] = VV.strstart), VV.prev_length = VV.match_length, VV.prev_match = VV.match_start, VV.match_length  … [truncated]
-             iV = VV.strstart + VV.lookahead - 3, kV = bV(VV, VV.strstart - 1 - VV.prev_match, VV.prev_length - 3), VV.lookahead -= VV.prev_length - 1, VV.prev_length -= 2;
-             do {
-               ++VV.strstart <= iV && (VV.ins_h = TG(VV, VV.ins_h, VV.window[VV.strstart + 3 - 1]), FV = VV.prev[VV.strstart & VV.w_mask] = VV.head[VV.ins_h], VV.head[VV.ins_h] = VV.strstart)
-             } while (0 !== --VV.prev_length);
-             if (VV.match_available = 0, VV.match_length = 2, VV.strstart++, kV && (pG(VV, !1), 0 === VV.strm.avail_out)) return 1
-           } else if (VV.match_available) {
-             if (kV = bV(VV, 0, VV.window[VV.strstart - 1]), kV && pG(VV, !1), VV.strstart++, VV.lookahead--, 0 === VV.strm.avail_out) return 1
-           } else VV.match_available = 1, VV.strstart++, VV.lookahead--
-         }
-         return VV.match_available && (kV = bV(VV, 0, VV.window[VV.strstart - 1]), VV.match_available = 0), VV.insert = VV.strstart < 2 ? VV.strstart : 2, GV === FG ? (pG(VV, !0), 0 === VV.strm.avail_out ? 3 : 4) : VV.last_lit && (pG(VV, !1), 0 === VV.strm.avail_out) ? 1 : 2
-       };
- 
-     function EG(VV, GV, FV, kV, iV) {
-       this.good_length = VV, this.max_lazy = GV, this.nice_length = FV, this.max_chain = kV, this.func = iV
-     }
- ... (36 more removed lines; see GitHub link above)
+         }(oi, nu)), [oi, nu]),
+         cu = Ru(Ku, yu, Nu),
+         ou = null !== ku && void 0 !== ku ? ku : cu,
+         Fu = (0, ei.useRef)({
+           fittedView: cu,
+           fieldOfView: Nu,
+           mouseSensitivity: lu.mouseSensitivity,
+           canLock: Yu
+         });
+       Fu.current = {
+         fittedView: cu,
+         fieldOfView: Nu,
+         mouseSensitivity: lu.mouseSensitivity,
+         canLock: Yu
```

#### 6. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L454-L512` → after: `L132-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L132-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/327.js#L132-L148) · [Before (L454-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/327.js#L454-L512)

```diff
-     var SG = {
-       deflateInit: (VV, GV) => vG(VV, GV, eG, 15, 8, jG),
-       deflateInit2: vG,
-       deflateReset: WG,
-       deflateResetKeep: ZG,
-       deflateSetHeader: (VV, GV) => VV && VV.state ? 2 !== VV.state.wrap ? fG : (VV.state.gzhead = GV, iG) : fG,
-       deflate: (VV, GV) => {
-         let FV, kV;
-         if (!VV || !VV.state || GV > kG || GV < 0) return VV ? tG(VV, fG) : fG;
-         const iV = VV.state;
-         if (!VV.output || !VV.input && 0 !== VV.avail_in || iV.status === OG && GV !== FG) return tG(VV, 0 === VV.avail_out ? yG : fG);
-         iV.strm = VV;
-         const lV = iV.last_flush;
-         if (iV.last_flush = GV, 42 === iV.status)
-           if (2 === iV.wrap) VV.adler = 0, aG(iV, 31), aG(iV, 139), aG(iV, 8), iV.gzhead ? (aG(iV, (iV.gzhead.text ? 1 : 0) + (iV.gzhead.hcrc ? 2 : 0) + (iV.gzhead.extra ? 4 : 0) + (iV.gzhead.name ? 8 : 0) + (iV.gzhead.comment ? 16 : 0)), aG(iV, 255 & iV.gzhead.time), aG(iV, iV.g … [truncated]
-           else {
- ... (43 more removed lines; see GitHub link above)
+       const xu = (0, ei.useMemo)((() => {
+           if (!Tu) return null;
+           const ii = (ii, Ui, ei) => {
+               var Ri, Wi, mi;
+               return null !== (Ri = null === (Wi = ui.frequencies[ii + nu[0]]) || void 0 === Wi || null === (mi = Wi[Ui + nu[1]]) || void 0 === mi ? void 0 : mi[ei + nu[2]]) && void 0 !== Ri ? Ri : 0
+             },
+             ei = function(ii, ui, Ui, ei) {
+               let Ri = 0,
+                 Wi = 1 / 0;
+               for (const Si of [0, 1, 2]) {
+                 if (0 === ui[Si]) {
+                   if (ii[Si] < 0 || ii[Si] > Ui[Si]) return null;
+                   continue
+                 }
+                 const ei = (0 - ii[Si]) / ui[Si],
+                   mi = (Ui[Si] - ii[Si]) / ui[Si];
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L514-L523` → after: `L150-L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L150-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/327.js#L150-L165) · [Before (L514-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/327.js#L514-L523)

```diff
-               if (VV.match_length = 0, FV = bV(VV, 0, VV.window[VV.strstart]), VV.lookahead--, VV.strstart++, FV && (pG(VV, !1), 0 === VV.strm.avail_out)) return 1
-             }
-             return VV.insert = 0, GV === FG ? (pG(VV, !0), 0 === VV.strm.avail_out ? 3 : 4) : VV.last_lit && (pG(VV, !1), 0 === VV.strm.avail_out) ? 1 : 2
-           })(iV, GV) : iV.strategy === MG ? ((VV, GV) => {
-             let FV, kV, iV, lV;
-             const fV = VV.window;
-             for (;;) {
-               if (VV.lookahead <= gG) {
-                 if (CG(VV), VV.lookahead <= gG && GV === QV) return 1;
-                 if (0 === VV.lookahead) break
+               if (Ri > Wi) return null;
+               const mi = [0, 1, 2].map((ei => Math.min(Ui[ei] - 1, Math.max(0, Math.floor(ii[ei] + ui[ei] * Ri))))),
+                 li = [0, 1, 2].map((ii => Math.sign(ui[ii]))),
+                 Gi = [0, 1, 2].map((Ui => {
+                   if (0 === li[Ui]) return 1 / 0;
+                   return ((li[Ui] > 0 ? mi[Ui] + 1 : mi[Ui]) - ii[Ui]) / ui[Ui]
+                 })),
+                 Ii = [0, 1, 2].map((ii => 0 === li[ii] ? 1 / 0 : Math.abs(1 / ui[ii])));
+               let vi = null;
+               for (;;) {
+                 const ii = ei(mi[0], mi[1], mi[2]);
+                 if (ii >= 1) return mi;
+                 ii > 0 && (vi = [mi[0], mi[1], mi[2]]);
+                 const ui = Gi[0] < Gi[1] ? Gi[0] < Gi[2] ? 0 : 2 : Gi[1] < Gi[2] ? 1 : 2;
+                 if (Gi[ui] > Wi) return vi;
+                 if (mi[ui] += li[ui], Gi[ui] += Ii[ui], mi[ui] < 0 || mi[ui] >= Ui[ui]) return vi
```
