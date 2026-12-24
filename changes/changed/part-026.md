# Changed — Bundle Modifications Report (Part 026 / 087)

- **Updated at**: `2026-12-25T00:02 JST`
- **Part**: `26 / 87` (**266** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 025](part-025.md) · [Part 027 →](part-027.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/346.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/bloxd.io/chunks/js/346.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a)

#### 5. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L96-L274` → after: `L460-L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L460-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/346.js#L460-L510) · [Before (L96-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/346.js#L96-L274)

```diff
-           added: iV,
-           removed: KV,
-           settingChanges: IV
-         } = yV.apply(GV),
-         dV = new Set;
-       for (const kV of IV)
-         for (const VV in kV.settings) dV.add(VV);
-       const XV = FV || iV.length > 0 || KV.length > 0;
-       (XV || dV.has("hideNameSeed")) && function() {
-         const VV = new Map;
-         for (const GV of yV.ids()) {
-           const FV = yV.getName(GV),
-             kV = yV.getSetting(GV, "hideNameSeed");
-           void 0 !== FV && void 0 !== kV && null !== kV && VV.set(FV, kV)
-         }
-         kV.b.replaceAll(VV)
- ... (163 more removed lines; see GitHub link above)
+           width: Zi,
+           height: Xi
+         } = Si,
+         Qi = ni++,
+         zi = Zi * Xi * 4;
+       if (ei && zi >= ((0, Gi.j)() ? Di : Pi) || (0, Ii.j)()) {
+         const ii = 0 === mi.byteOffset && mi.byteLength === mi.buffer.byteLength ? mi : mi.slice();
+         Vi.set(Qi, {
+           bytes: ii,
+           rederive: null,
+           decodedBytes: zi,
+           url: Wi,
+           orientation: Ui,
+           wanted: !1,
+           trying: !1,
+           unsettled: {
+ ... (35 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/347.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/347.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373)

#### 1. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L4-L15` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/347.js#L4-L9) · [Before (L4-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/347.js#L4-L15)

```diff
-   44347: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       iconPackKib: () => MV,
-       loadIconPack: () => yV,
-       packedBlockTexture: () => dV,
-       packedItemSprite: () => XV
-     });
-     let kV = null,
-       iV = null,
-       lV = null;
-     const fV = new Map,
-       KV = new Set;
+   44120: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => mi
+     });
+     var ei = Ui(1891),
+       Ri = Ui(864);
```

#### 2. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L18-L55` → after: `L12-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L12-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/347.js#L12-L104) · [Before (L18-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/347.js#L18-L55)

```diff
-       const VV = "static/media/iconpack.edc28d1e9c454a49.bin";
-       return lV ??= (async () => {
-         const GV = await fetch(`${FV.p}${VV}`, {
-           priority: "low"
-         });
-         if (!GV.ok) throw new Error(`HTTP ${GV.status}`);
-         const lV = await GV.blob(),
-           fV = new DataView(await lV.slice(0, 4).arrayBuffer()).getUint32(0, !0),
-           KV = JSON.parse(await lV.slice(4, 4 + fV).text());
-         let yV = 4 + fV;
-         const IV = VV => {
-             const GV = new Map;
-             for (const [FV, kV] of VV) GV.set(FV, {
-               start: yV,
-               end: yV + kV
-             }), yV += kV;
- ... (22 more removed lines; see GitHub link above)
+       return Date.now() - performance.now()
+     }
+     class mi {
+       constructor() {
+         this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = Wi(), this.focused = !0, this.blurred = !1, this.resumed = !1, this.viewChanges = [], this.viewObserver = null, this.viewSentinel = null … [truncated]
+           for (const ui of ii) this.viewChanges.push([ui.time, ui.isIntersecting]);
+           this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
+         }, this.onHeartbeat = () => {
+           const ii = performance.now();
+           this.timers++, this.longestTimerGapMs = Math.max(this.longestTimerGapMs, ii - this.lastTimerMs), this.lastTimerMs = ii
+         }, this.onBlur = () => {
+           this.focused = !1, this.blurred = !0
+         }, this.onFocus = () => {
+           this.focused = !0
+         }, this.onLifecycle = () => {
+           this.resumed = !0
+ ... (77 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L59` → after: `L108-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L108-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/347.js#L108-L145) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/347.js#L59)

```diff
-       return IV("blocks", VV, GV)
+       return ui - ei <= ii
+     }
+   },
+   44111: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => ei
+     });
+     const ei = {
+       stop: () => ei,
+       fade: () => ei,
+       rate: () => ei,
+       getVolume: () => 0,
+       getRelativeVolume: () => 0,
+       setRelativeVolume: () => ei,
+       setPannerAttr: () => ei,
+       setPosition: () => ei,
+ ... (22 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L63` → after: `L149-L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L149-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/347.js#L149-L191) · [Before (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/347.js#L63)

```diff
-       return IV("items", VV, GV)
+       if (mi) return !1;
+       switch (ii) {
+         case ei.bb.MouseDown:
+         case ei.bb.MouseUp:
+         case ei.bb.TouchStart:
+         case ei.bb.TouchEnd:
+         case ei.bb.TouchCancel:
+         case ei.bb.TouchButton:
+           return !0;
+         case ei.bb.KeyDown:
+         case ei.bb.KeyUp:
+           return 0 === (ui & Ri.c.Repeat) && !(0, Wi.c)(document.activeElement);
+         default:
+           return !1
+       }
+     }
+ ... (27 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L67` → after: `L195-L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L195-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/347.js#L195-L215) · [Before (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/347.js#L67)

```diff
-       return null === kV ? 0 : Math.round(kV.size / 1024)
+       var ii;
+       null === (ii = ei) || void 0 === ii || ii()
+     }
+   },
+   44124: (ii, ui, Ui) => {
+     function ei(ii, ui) {
+       if (!Object.prototype.hasOwnProperty.call(ii, ui)) throw new TypeError("attempted to use private field on non-instance");
+       return ii
+     }
+     Ui.d(ui, {
+       e: () => ei
+     })
+   },
+   44132: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Ri
+ ... (5 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/348.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/348.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25)

#### 1. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L4)

```diff
-   44526: (VV, GV, FV) => {
+   44279: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L6-L8) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L6)

```diff
-       b: () => ZG
+       c: () => Pi,
+       f: () => Gi,
+       i: () => vi
```

#### 3. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L8-L109` → after: `L10-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L10-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L10-L36) · [Before (L8-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L8-L109)

```diff
-     var kV = FV(76),
-       iV = FV(89),
-       lV = FV(1414),
-       fV = FV.n(lV),
-       KV = FV(4500),
-       yV = FV(41970),
-       IV = FV(1565),
-       dV = FV(39069),
-       XV = FV(7080),
-       MV = FV(44528),
-       LV = FV(44458),
-       jV = FV(1979),
-       RV = FV(1878),
-       eV = FV(1897),
-       gV = FV(44531),
-       YV = FV(44450),
- ... (86 more removed lines; see GitHub link above)
+     var ei = Ui(2618),
+       Ri = Ui(1605),
+       Wi = Ui(43943),
+       mi = Ui(43950),
+       li = Ui(43964);
+     const Gi = new class {
+       constructor() {
+         this.members = new Map
+       }
+       apply(ii) {
+         const ui = {
+           added: [],
+           removed: [],
+           settingChanges: []
+         };
+         for (const ei of ii.KR) {
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L111-L142` → after: `L38-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L38-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L38-L45) · [Before (L111-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L111-L142)

```diff
-           })]
-         })]
-       })
-     }
- 
-     function mV(VV, GV, FV, kV) {
-       return kV ? FV ? VV("achievements:otherFriendsHaveOne") : VV("achievements:otherFriendsHaveMany", {
-         count: GV
-       }) : FV ? VV("achievements:friendsHaveOne") : VV("achievements:friendsHaveMany", {
-         count: GV
-       })
-     }
- 
-     function DV(VV) {
-       let {
-         friend: GV
- ... (16 more removed lines; see GitHub link above)
+           }
+         }
+         for (const ei of ii.aR) {
+           const ii = this.members.get(ei);
+           var Ui;
+           if (ii) this.members.delete(ei), ui.removed.push({
+             playerId: ei,
+             name: null !== (Ui = ii.name) && void 0 !== Ui ? Ui : void 0
```

#### 5. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L161-L186` → after: `L50-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L50-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L50-L60) · [Before (L161-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L161-L186)

```diff
-     }
-     var UV = FV(41933),
-       JV = FV(44455),
-       EV = FV(44514),
-       uV = FV(44435),
-       rV = FV(44465),
-       ZV = FV(41961),
-       WV = FV(1649);
- 
-     function vV(VV) {
-       let {
-         badge: GV,
-         snapshot: FV,
-         context: iV,
-         shownKey: lV,
-         onShowTier: KV,
- ... (10 more removed lines; see GitHub link above)
+       has(ii) {
+         return this.members.has(ii)
+       }
+       ids() {
+         return [...this.members.keys()]
+       }
+       getName(ii) {
+         var ui, Ui;
+         return null !== (ui = null === (Ui = this.members.get(ii)) || void 0 === Ui ? void 0 : Ui.name) && void 0 !== ui ? ui : void 0
+       }
+       getSettings(ii) {
```

#### 6. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L188-L382` → after: `L62-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L62-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L62-L72) · [Before (L188-L382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L188-L382)

```diff
-         null === lV || EV.current || (null === (VV = DV.current) || void 0 === VV || VV.focus());
-         EV.current = !1
-       }), [lV]), (0, aV.jsxs)(WV.e, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
-         ref: mV,
-         className: fV()("AchievementCabinetDetail", (0, YV.h)(wV.difficulty), {
-           MoreBelow: CV
-         }),
-         children: [(0, aV.jsx)(jV.N, {
-           className: "AchievementCabinetDetailClose",
-           ariaLabel: MV("notifications:close"),
-           onClick: yV,
-           children: (0, aV.jsx)(eV.e, {
-             name: "xmark"
- ... (179 more removed lines; see GitHub link above)
+         return null === (ui = this.members.get(ii)) || void 0 === ui ? void 0 : ui.settings
+       }
+       getSetting(ii, ui) {
+         var Ui;
+         return null === (Ui = this.members.get(ii)) || void 0 === Ui ? void 0 : Ui.settings[ui]
+       }
+       clear() {
+         this.members.clear()
+       }
+     };
+     let Ii = {};
```

#### 7. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L385-L487` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L75) · [Before (L385-L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L385-L487)

```diff
-       let {
-         badge: GV,
-         snapshot: FV,
-         save: iV
-       } = VV;
-       const {
-         t: lV
-       } = (0, IV.D)(), [fV, KV] = (0, kV.useState)(!1), dV = (0, EV.c)(), [XV, MV] = (0, kV.useState)(null), gV = VV => (0, LV.e)(GV, VV), YV = FV.showcase.some(gV), wV = !YV && FV.showcase.length >= yV.i;
-       return (0, aV.jsxs)(aV.Fragment, {
-         children: [(0, aV.jsx)(RV.i, {
-           tooltipInner: lV("achievements:showcaseFull"),
-           hideTooltip: !wV,
-           children: (0, aV.jsxs)(jV.W, {
-             className: "AchievementCabinetDetailAction",
-             active: YV,
-             disabled: wV || fV || dV,
- ... (87 more removed lines; see GitHub link above)
+       return Ii[ii]
```

#### 8. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L489` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L77) · [Before (L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L489)

```diff
-     var zV = FV(44462);
+     const Si = new Ri.b;
```

#### 9. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L492-L558` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L80) · [Before (L492-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L492-L558)

```diff
-       let {
-         snapshot: GV,
-         set: FV,
-         badges: kV,
-         summary: iV,
-         retiresAtMs: lV,
-         nowMs: KV,
-         rarities: yV,
-         picked: dV,
-         onPick: XV,
-         dragProps: MV,
-         sectionRef: LV
-       } = VV;
-       const {
-         t: jV,
-         selectedLanguage: RV
- ... (51 more removed lines; see GitHub link above)
+       return Si.add(ii)
```

#### 10. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L562-L581` → after: `L84-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L84-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L84-L88) · [Before (L562-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L562-L581)

```diff
-       let {
-         groups: GV,
-         rarities: FV,
-         picked: kV,
-         onPick: iV,
-         dragProps: lV
-       } = VV;
-       const {
-         t: fV,
-         selectedLanguage: KV
-       } = (0, IV.D)();
-       return (0, aV.jsxs)("section", {
-         className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
-         children: [(0, aV.jsx)("div", {
-           className: "AchievementCabinetShelfLabel",
-           children: (0, aV.jsx)("span", {
- ... (4 more removed lines; see GitHub link above)
+       Si.callEach(ii, "a roster listener")
+     }(0, li.l)(Wi._, (ii => {
+       const ui = (0, mi.h)(Wi._, ii);
+       if (void 0 === ui) return;
+       const Ui = ui.KR.some((ii => {
```

#### 11. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L583-L584` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L90-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L90-L91) · [Before (L583-L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L583-L584)

```diff
-             set: yV,
-             badges: IV
+             cR: ui,
+             oR: Ui
```

#### 12. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L586-L620` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L93-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L93-L94) · [Before (L586-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L586-L620)

```diff
-           return (0, aV.jsxs)("div", {
-             className: "AchievementCabinetLimitedTimeGroup",
-             children: [yV && (0, aV.jsx)("span", {
-               className: "AchievementCabinetLimitedTimeGame",
-               children: (0, ZV.t)(fV, yV.scope)
-             }), (0, aV.jsx)(WV.e, {
-               level: 3,
-               surface: "panel",
-               className: "AchievementCabinetShelfItems",
-               children: IV.map((VV => {
-                 const GV = (0, JV.k)(VV.face.definition);
-                 return (0, aV.jsx)(sV, {
-                   badge: VV,
-                   rarities: FV,
-                   picked: VV === kV,
-                   onPick: iV,
- ... (19 more removed lines; see GitHub link above)
+           return null !== Ui && Gi.has(ui) && Gi.getName(ui) !== Ui
+         })),
```

#### 13. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L622-L741` → after: `L96-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L96-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L96-L109) · [Before (L622-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L622-L741)

```diff
-           before: KV,
-           after: yV
-         } = (0, XV.g)(iV, "x", lV),
-         IV = (VV, GV) => {
-           const FV = iV.current,
-             kV = VV * FV.clientWidth * .75,
-             lV = (0, XV.c)(FV, "x", FV.scrollLeft + kV),
-             fV = VV < 0 ? FV.firstElementChild : FV.lastElementChild;
-           (VV < 0 ? !lV.before : !lV.after) && fV instanceof HTMLElement && document.activeElement === GV && GV.matches(":focus-visible") && fV.focus({
-             preventScroll: !0
-           }), FV.scrollBy({
-             left: kV,
-             behavior: "smooth"
-           })
-         };
-       return (0, aV.jsxs)("div", {
- ... (104 more removed lines; see GitHub link above)
+           added: Ri,
+           removed: li,
+           settingChanges: Ii
+         } = Gi.apply(ui),
+         vi = new Set;
+       for (const ei of Ii)
+         for (const ii in ei.settings) vi.add(ii);
+       const Si = Ui || Ri.length > 0 || li.length > 0;
+       (Si || vi.has("hideNameSeed")) && function() {
+         const ii = new Map;
+         for (const ui of Gi.ids()) {
+           const Ui = Gi.getName(ui),
+             ei = Gi.getSetting(ui, "hideNameSeed");
+           void 0 !== Ui && void 0 !== ei && null !== ei && ii.set(Ui, ei)
```

#### 14. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L743-L927` → after: `L111-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L111-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L111-L123) · [Before (L743-L927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L743-L927)

```diff
-       }), [VV, GV, FV, lV]), {
-         spaceRef: iV,
-         closing: fV,
-         release: KV,
-         onShelvesScroll: yV
-       }
-     }
- 
-     function XG(VV, GV, FV) {
-       const kV = [...VV];
-       return FV < kV.length ? [kV[GV], kV[FV]] = [kV[FV], kV[GV]] : kV.push(...kV.splice(GV, 1)), kV
-     }
- 
-     function MG(VV, GV, FV) {
-       let kV;
-       if ("shelf" === GV.from) {
- ... (169 more removed lines; see GitHub link above)
+         ei.d.replaceAll(ii)
+       }(), Di({
+         kind: "roster",
+         members: Si,
+         settings: vi
+       })
+     })), (0, li.l)(Wi.M, (ii => {
+       const ui = (0, mi.h)(Wi.M, ii);
+       if (void 0 !== ui) {
+         for (const {
+             mU: ii,
+             lU: Ui,
+             GU: ei
```

#### 15. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L929-L1050` → after: `L125-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L125-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L125-L128) · [Before (L929-L1050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L929-L1050)

```diff
-         },
-         tV = VV => {
-           const GV = function(VV, GV) {
-             switch (GV.type) {
-               case "press": {
-                 if ("idle" !== VV.phase) return tG(VV, OG);
-                 const {
-                   pointerId: FV,
-                   x: kV,
-                   y: iV
-                 } = GV;
-                 return tG({
-                   phase: "pending",
-                   pointerId: FV,
-                   startX: kV,
-                   startY: iV,
- ... (106 more removed lines; see GitHub link above)
+           of ui) Ii[ii] = {
+           ...Ii[ii],
+           [Ui]: ei
+         };
```

#### 16. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L1052` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L130-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L130-L131) · [Before (L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L1052)

```diff
-           type: "cancel"
+           kind: "cosmetics",
+           updates: ui
```

#### 17. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L1524-L1652` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L134-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L134-L137) · [Before (L1524-L1652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L1524-L1652)

```diff
-     }
- 
-     function dV(VV) {
-       let {
-         badge: GV,
-         claims: FV,
-         className: kV,
-         failedClassName: dV
-       } = VV;
-       const {
-         t: XV,
-         selectedLanguage: MV
-       } = (0, iV.D)(), LV = IV(GV.key), jV = (0, fV.l)(GV);
-       return jV ? jV.here ? (0, yV.jsxs)(yV.Fragment, {
-         children: [(0, yV.jsx)(lV.h, {
-           className: kV,
- ... (113 more removed lines; see GitHub link above)
+     })), (0, li.f)((() => {
+       Gi.clear(), Ii = {}, ei.d.clear(), Di({
+         kind: "reset",
+         resume: !1
```

#### 18. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L1654-L1711` → after: `L139-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L139-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L139-L142) · [Before (L1654-L1711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L1654-L1711)

```diff
-     }
-     const RV = (0, kV.memo)((function(VV) {
-       let {
-         snapshot: GV
-       } = VV;
-       const {
-         t: FV
-       } = (0, fV.D)();
-       return 0 === (0, XV.c)(GV).length ? null : (0, MV.jsxs)("section", {
-         className: "AchievementCreatorGamesSection",
-         children: [(0, MV.jsx)("h3", {
-           className: "AchievementCreatorGamesSectionTitle",
-           children: FV("achievements:creatorGames")
-         }), (0, MV.jsx)(jV, {
-           snapshot: GV
-         })]
- ... (42 more removed lines; see GitHub link above)
+     })), (0, li.j)((() => {
+       Gi.clear(), Di({
+         kind: "reset",
+         resume: !0
```

#### 19. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L1713` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L144) · [Before (L1713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L1713)

```diff
-     }
+     }))
```

#### 20. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L1715-L1717` → after: `L146-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L146-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L146-L148) · [Before (L1715-L1717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L1715-L1717)

```diff
-   44489: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => dV
+   55546: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       packetTapSource: () => Pi
```

#### 21. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L1719-L1725` → after: `L150-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L150-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L150-L156) · [Before (L1719-L1725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L1719-L1725)

```diff
-     var kV = FV(1414),
-       iV = FV.n(kV),
-       lV = FV(41541),
-       fV = FV(1565),
-       KV = FV(1897),
-       yV = FV(41961),
-       IV = FV(1444);
+     var ei = Ui(2633),
+       Ri = Ui(43919),
+       Wi = Ui(8104),
+       mi = Ui(44279),
+       li = Ui(41913),
+       Gi = Ui(22),
+       Ii = (Ui(1771), Ui(42334), Ui(8120));
```

#### 22. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L1728-L1850` → after: `L159-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L159-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L159-L177) · [Before (L1728-L1850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L1728-L1850)

```diff
-       let {
-         level: GV,
-         totalXp: FV,
-         wide: kV = !1
-       } = VV;
-       const {
-         t: dV,
-         selectedLanguage: XV
-       } = (0, fV.D)();
-       if (!lV.b) return null;
-       const MV = XV.code,
-         LV = (0, yV.L)(dV, MV, GV);
-       let jV;
-       return kV ? jV = LV : void 0 !== FV && (jV = dV("achievements:xp", {
-         xp: FV.toLocaleString(MV)
-       })), (0, IV.jsxs)("div", {
- ... (107 more removed lines; see GitHub link above)
+       const ui = ii.host(),
+         Ui = [],
+         ei = [NaN, NaN, NaN];
+       let Wi = Number.MAX_SAFE_INTEGER,
+         mi = !1;
+       if (null !== ui && void 0 !== ui && ui.isCoreRunning)
+         if (ui.api.readPosition(ui.api.localId, ei)) {
+           mi = ui.chunks.isLoaded(ei[0], ei[1], ei[2]);
+           const ii = ui.api.apiView;
+           Wi = Math.max(Math.abs(Ri.v.localVel(ii, 0, 0)), Math.abs(Ri.v.localVel(ii, 0, 1)), Math.abs(Ri.v.localVel(ii, 0, 2))), mi || Ui.push("the player's chunk isn't stored")
+         } else Ui.push("the local player hasn't spawned");
+       else Ui.push("no game session");
+       const li = ii.header();
+       let vi = !0;
+       if (ii.rendererBound()) {
+         var Si, Pi;
+ ... (3 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L1852-L1865` → after: `L179-L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L179-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L179-L190) · [Before (L1852-L1865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L1852-L1865)

```diff
-     }
-   },
-   44546: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => fV,
-       c: () => lV
-     });
-     var kV = FV(4497);
- 
-     function iV(VV, GV) {
-       let FV = 0;
-       for (const lV in VV.unlocks) {
-         var iV;
-         (null === (iV = (0, kV.n)(lV)) || void 0 === iV ? void 0 : iV.scope) === GV && FV++
+       const Di = mi ? 0 : 1;
+       return {
+         gameState: Gi.c.get("gameState"),
+         playerChunkReady: mi,
+         pendingChunks: Di,
+         pendingByQueue: {
+           playerChunk: Di
+         },
+         sceneReady: vi,
+         notReady: Ui,
+         playerPosition: ei,
+         playerSpeed: Wi
```

#### 24. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L1871-L2063` → after: `L204-L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L204-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L204-L206) · [Before (L1871-L2063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L1871-L2063)

```diff
-       const {
-         creatorSet: GV
-       } = VV, FV = [];
-       if (GV) {
-         const {
-           scope: lV,
-           name: fV
-         } = GV.game, KV = GV.achievements.map((GV => {
-           const FV = (0, kV.g)(lV, GV.id),
-             iV = Object.hasOwn(VV.unlocks, FV) ? VV.unlocks[FV] : null,
-             fV = Object.hasOwn(VV.counters, FV) ? VV.counters[FV] : 0;
-           return {
-             key: FV,
-             scope: lV,
-             id: GV.id,
-             title: GV.title,
- ... (177 more removed lines; see GitHub link above)
+       const ui = () => {
+           const ii = (0, li.k)();
+           return null !== ii && void 0 !== ii && ii.isCoreRunning ? ii : null
```

#### 25. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L2065-L2073` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L208) · [Before (L2065-L2073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L2065-L2073)

```diff
-         LV = async VV => {
-           if (VV.length > 0) {
-             const FV = await GV.claim(VV);
-             MV((VV => ({
-               ...VV,
-               claimed: [...VV.claimed, ...FV]
-             })))
-           }
-         };
+         Ui = [0, 0, 0];
```

#### 26. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L2075-L2078` → after: `L210-L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L210-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L210-L221) · [Before (L2075-L2078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L2075-L2078)

```diff
-         snapshot: XV,
-         saveShowcase: async VV => {
-           const FV = await GV.saveShowcase(VV);
-           MV((VV => ({
+         loadState: () => {
+           const Ui = vi({
+               host: li.k,
+               ...ii
+             }),
+             ei = ui(),
+             [Wi, mi, Gi] = Ui.playerPosition;
+           let Ii = 0;
+           if (ei && Number.isFinite(Wi) && Number.isFinite(mi) && Number.isFinite(Gi))
+             for (const [ii, ui, li] of Si) ei.chunks.isLoaded(Wi + ii * Ri.H, mi + ui * Ri.H, Gi + li * Ri.H) || Ii++;
+           else Ii = 1;
+           return {
```

#### 27. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L2080-L2081` → after: `L223-L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L223-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L223-L229) · [Before (L2080-L2081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L2080-L2081)

```diff
-             showcase: FV
-           })))
+             pendingChunks: Ii,
+             pendingByQueue: {
+               ...Ui.pendingByQueue,
+               toRequest: Ii,
+               pending: 0
+             }
+           }
```

#### 28. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L2083-L2087` → after: `L231-L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L231-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L231-L242) · [Before (L2083-L2087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L2083-L2087)

```diff
-         claims: {
-           claim: LV,
-           claimAll: () => {
-             var VV;
-             return LV(null !== (VV = null === XV || void 0 === XV ? void 0 : XV.claimable) && void 0 !== VV ? VV : [])
+         ticksRun: () => {
+           var ui, Ui;
+           return null !== (ui = null === (Ui = ii.header()) || void 0 === Ui ? void 0 : Ui.tickIndex) && void 0 !== ui ? ui : null
+         },
+         pose: () => {
+           const ii = ui();
+           if (null === ii || void 0 === ii || !ii.api.readPosition(ii.api.localId, Ui)) return null;
+           const ei = ii.api.apiView;
+           return {
+             p: [Ui[0], Ui[1], Ui[2]],
+             h: Ri.v.heading(ei, 0),
+             pi: Ri.v.pitch(ei, 0)
```

#### 29. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L2135-L2141` → after: `L245-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L245-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L245-L249) · [Before (L2135-L2141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L2135-L2141)

```diff
-         wV = VV => {
-           var GV;
-           const kV = FV.current,
-             iV = IV.current.get(VV);
-           void 0 !== iV && (!0 !== (null === (GV = gV.current) || void 0 === GV ? void 0 : GV.call(gV, iV)) && (null === iV.previousElementSibling ? kV.scrollTop = 0 : iV.scrollIntoView({
-             block: "start"
-           })), LV.current = kV.scrollTop)
+         eye: () => {
+           const ii = ui();
+           if (!ii) return null;
+           const Ui = ii.api.apiView;
+           return [Ri.v.Jii(Ui, 0, 0), Ri.v.Jii(Ui, 0, 1), Ri.v.Jii(Ui, 0, 2)]
```

#### 30. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L2143-L2144` → after: `L251-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L251-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L251-L253) · [Before (L2143-L2144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L2143-L2144)

```diff
-         oV = () => {
-           null !== MV.current && wV(MV.current)
+         look: ii => {
+           const Ui = ui();
+           return !!Ui && (Ui.clientApi.turnCamera([ii[0], ii[1], ii[2]], 0), !0)
```

#### 31. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L2146-L2158` → after: `L255-L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L255-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L255-L258) · [Before (L2146-L2158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L2146-L2158)

```diff
-         OV = () => {
-           const VV = FV.current,
-             kV = VV.getBoundingClientRect().top,
-             iV = GV.map((VV => {
-               var GV, FV;
-               return (null !== (GV = null === (FV = IV.current.get(VV)) || void 0 === FV ? void 0 : FV.getBoundingClientRect().top) && void 0 !== GV ? GV : 1 / 0) - kV
-             })),
-             lV = null === KV && VV.scrollTop + VV.clientHeight >= VV.scrollHeight - 1;
-           RV(GV[function(VV, GV) {
-             if (GV) return VV.length - 1;
-             const FV = VV.findLastIndex((VV => VV <= 1));
-             return Math.max(0, FV)
-           }(iV, lV)])
+         move: ii => {
+           var Ui;
+           const ei = ui();
+           return null !== (Ui = null === ei || void 0 === ei ? void 0 : ei.padMove(ii.x, ii.y, ii.speed, ii.headingOffset, ii.padBits, 0)) && void 0 !== Ui && Ui
```

#### 32. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L2160-L2179` → after: `L260-L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L260-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L260-L262) · [Before (L2160-L2179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L2160-L2179)

```diff
-         tV = () => {
-           null !== MV.current && (YV(null), OV())
-         };
-       (0, kV.useLayoutEffect)((() => {
-         null === MV.current || GV.includes(MV.current) || tV()
-       })), (0, kV.useLayoutEffect)((() => {
-         const VV = MV.current;
-         null !== VV && (null === KV || GV.indexOf(KV) < GV.indexOf(VV)) && wV(VV)
-       }), [fV]), (0, kV.useEffect)((() => {
-         const VV = new ResizeObserver(oV);
-         return VV.observe(FV.current), VV.observe(iV.current), () => {
-           VV.disconnect()
-         }
-       }), []);
-       const qV = (0, kV.useRef)(new Map);
-       return {
- ... (4 more removed lines; see GitHub link above)
+         blockAt: (ii, Ui, ei) => {
+           const Ri = ui();
+           return Ri ? Ri.chunks.ov(ii, Ui, ei) : null
```

#### 33. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L2181-L2186` → after: `L264-L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L264-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L264-L268) · [Before (L2181-L2186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L2181-L2186)

```diff
-         placeHeld: oV,
-         sectionRef: VV => {
-           let GV = qV.current.get(VV);
-           return void 0 === GV && (GV = GV => {
-             GV ? IV.current.set(VV, GV) : IV.current.delete(VV)
-           }, qV.current.set(VV, GV)), GV
+         roomPlayers: () => mi.f.ids().length,
+         otherPlayerNames: () => {
+           var ii;
+           const Ui = null === (ii = ui()) || void 0 === ii ? void 0 : ii.api.localId;
+           return mi.f.ids().filter((ii => +ii !== Ui)).map((ii => mi.f.getName(ii))).filter((ii => !!ii))
```

#### 34. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L2188-L2201` → after: `L270-L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L270-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/348.js#L270-L273) · [Before (L2188-L2201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/348.js#L2188-L2201)

```diff
-         scrollerProps: {
-           onScroll: () => {
-             null === MV.current ? OV() : Math.abs(FV.current.scrollTop - LV.current) > 1 && tV()
-           },
-           onClick: VV => {
-             var GV;
-             null !== (GV = lV.current) && void 0 !== GV && GV.contains(VV.target) || tV()
-           },
-           onFocus: VV => {
-             var GV;
-             const FV = null === MV.current ? null : IV.current.get(MV.current);
-             !FV || FV.contains(VV.target) || null !== (GV = lV.current) && void 0 !== GV && GV.contains(VV.target) || tV()
-           }
-         }
+         clientOption: ii => ei.e.values[ii],
+         onTicks: ii => (0, Wi.C)((ui => {
+           ui > 0 && ii()
+         }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/349.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/349.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1)

#### 1. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/349.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/349.js#L4)

```diff
-   44549: (VV, GV, FV) => {
+   44327: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L6-L9` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/349.js#L6-L9) · [Before (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/349.js#L6-L9)

```diff
-       AchievementsMenuBody: () => cV,
-       AchievementsTabLabel: () => oV,
-       AchievementsTabShown: () => AV,
-       default: () => tV
+       iconPackKib: () => Pi,
+       loadIconPack: () => Gi,
+       packedBlockTexture: () => vi,
+       packedItemSprite: () => Si
```

#### 3. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L11-L67` → after: `L11-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L11-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/349.js#L11-L15) · [Before (L11-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/349.js#L11-L67)

```diff
-     FV(41924);
-     var kV = FV(76),
-       iV = FV(481),
-       lV = FV(1422),
-       fV = FV(1565),
-       KV = FV(1996),
-       yV = FV(44411),
-       IV = FV(44403),
-       dV = FV(44526),
-       XV = FV(44531),
-       MV = FV(44489),
-       LV = FV(44537),
-       jV = FV(44506),
-       RV = FV(41979),
-       eV = FV(44556),
-       gV = FV(39062),
- ... (41 more removed lines; see GitHub link above)
+     let ei = null,
+       Ri = null,
+       Wi = null;
+     const mi = new Map,
+       li = new Set;
```

#### 4. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L70-L94` → after: `L18-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L18-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/349.js#L18-L43) · [Before (L70-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/349.js#L70-L94)

```diff
-       const VV = (0, IV.d)(),
-         GV = !0 === VV.hidden;
-       (0, kV.useEffect)((() => {
-         GV && lV.f.openPage(iV.j.SETTINGS)
-       }), [GV]);
-       const FV = (0, IV.e)(),
-         fV = (0, LV.h)(),
-         [yV] = (0, kV.useState)(eV.f);
-       (0, kV.useEffect)((() => {
-         (0, KV.reportAnalyticsClick)({
-           id: "achievements.open_menu"
-         }), (0, eV.c)()
-       }), []);
-       const dV = (0, RV.usePlayerAchievements)(FV ? null : jV.f),
-         XV = (0, jV.i)("loaded" === dV.status ? dV.response : null, jV.b);
-       return FV || null !== XV.snapshot ? (0, YV.jsx)(cV, {
- ... (9 more removed lines; see GitHub link above)
+       const ii = "static/media/iconpack.edc28d1e9c454a49.bin";
+       return Wi ??= (async () => {
+         const ui = await fetch(`${Ui.p}${ii}`, {
+           priority: "low"
+         });
+         if (!ui.ok) throw new Error(`HTTP ${ui.status}`);
+         const Wi = await ui.blob(),
+           mi = new DataView(await Wi.slice(0, 4).arrayBuffer()).getUint32(0, !0),
+           li = JSON.parse(await Wi.slice(4, 4 + mi).text());
+         let Gi = 4 + mi;
+         const Ii = ii => {
+             const ui = new Map;
+             for (const [Ui, ei] of ii) ui.set(Ui, {
+               start: Gi,
+               end: Gi + ei
+             }), Gi += ei;
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L97-L116` → after: `L46-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L46-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/349.js#L46-L55) · [Before (L97-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/349.js#L97-L116)

```diff
-     function qV(VV) {
-       let {
-         failed: GV
-       } = VV;
-       const {
-         t: FV
-       } = (0, fV.D)();
-       return (0, YV.jsx)(gV.c, {
-         className: "AchievementsMenu",
-         children: (0, YV.jsx)("div", {
-           className: "AchievementsMenuInner",
-           children: (0, YV.jsx)("div", {
-             className: "AchievementsMenuHeader",
-             children: GV && (0, YV.jsx)("span", {
-               className: "AchievementsMenuNotice",
-               children: FV("achievements:loadFailed")
- ... (4 more removed lines; see GitHub link above)
+     function Ii(ii, ui, Ui) {
+       if (null === Ui) return null;
+       const Wi = `${ii}/${ui}`;
+       if (null === ei || null === Ri) return li.add(Wi), Ui;
+       const Gi = mi.get(Wi);
+       if (void 0 !== Gi) return Gi;
+       const Ii = Ri[ii].get(ui);
+       if (void 0 === Ii || li.has(Wi)) return Ui;
+       const vi = URL.createObjectURL(ei.slice(Ii.start, Ii.end, "image/png"));
+       return mi.set(Wi, vi), vi
```

#### 6. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L119-L131` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L58-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/349.js#L58-L59) · [Before (L119-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/349.js#L119-L131)

```diff
-     function AV(VV) {
-       let {
-         children: GV
-       } = VV;
-       const {
-         hidden: FV
-       } = (0, IV.d)();
-       return !0 === FV ? null : (0, YV.jsx)(YV.Fragment, {
-         children: GV
-       })
-     }
-     async function TV(VV) {
-       if (!yV.achievementClientState.setShowcase(VV)) throw new Error("The showcase request wasn't sent")
+     function vi(ii, ui) {
+       return Ii("blocks", ii, ui)
```

#### 7. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L134-L196` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L62-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/349.js#L62-L63) · [Before (L134-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/349.js#L134-L196)

```diff
-     function cV(VV) {
-       let {
-         snapshot: GV,
-         canChange: FV,
-         saveShowcase: kV = (FV ? TV : null),
-         claims: iV = (FV ? OV : null),
-         friends: lV,
-         openOnKey: KV = null,
-         tabsInMenuBar: yV = !0
-       } = VV;
-       const {
-         t: LV
-       } = (0, fV.D)(), jV = {
-         claims: iV,
-         saveShowcase: kV,
-         rarities: (0, IV.c)(),
- ... (47 more removed lines; see GitHub link above)
+     function Si(ii, ui) {
+       return Ii("items", ii, ui)
```

#### 8. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L200-L204` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/349.js#L67) · [Before (L200-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/349.js#L200-L204)

```diff
-       return iV && performance.now() - iV.atMs < kV ? iV.key : null
-     }
- 
-     function KV() {
-       iV = null
+       return null === ei ? 0 : Math.round(ei.size / 1024)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/350.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/350.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea)

#### 1. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/350.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/350.js#L4-L6)

```diff
-   44564: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       BloxdInformation: () => LV
+   44484: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => Fu
```

#### 2. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L8-L16` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L8-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/350.js#L8-L26) · [Before (L8-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/350.js#L8-L16)

```diff
-     var kV = FV(1565),
-       iV = FV(76),
-       lV = FV(116),
-       fV = FV(1979),
-       KV = FV(862),
-       yV = FV(1897),
-       IV = FV(1444);
-     const dV = (0, iV.lazy)((() => Promise.all([FV.e(191), FV.e(706)]).then((() => FV(10293))))),
-       XV = (0, iV.lazy)((() => FV.e(194).then((() => FV(10310)))));
+     var ei = Ui(80),
+       Ri = Ui(96),
+       Wi = Ui(1320),
+       mi = Ui.n(Wi),
+       li = Ui(4729),
+       Gi = Ui(42062),
+       Ii = Ui(1470),
+       vi = Ui(39098),
+       Si = Ui(7335),
+       Pi = Ui(44491),
+       Di = Ui(44423),
+       Zi = Ui(1939),
+       Xi = Ui(1815),
+       Qi = Ui(1845),
+       zi = Ui(44496),
+       Yi = Ui(44410),
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L18` → after: `L28-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L28-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/350.js#L28-L74) · [Before (L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/350.js#L18)

```diff
-     function MV() {
+     function ti(ii, ui) {
+       return null !== ui && ii.achName.toLowerCase() === ui.toLowerCase()
+     }
+     var Ti = Ui(5855),
+       qi = Ui(5197),
+       gi = Ui(1397),
+       ri = Ui(2209),
+       ki = Ui(44505),
+       ji = Ui(1366);
+ 
+     function ni(ii) {
+       let {
+         friends: ui,
+         achievementKey: Ui,
+         companion: Ri
+       } = ii;
+ ... (31 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L20-L51` → after: `L76-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L76-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/350.js#L76-L142) · [Before (L20-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/350.js#L20-L51)

```diff
-         className: "LegalText",
-         children: [(0, IV.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: "Security Exploit Bounty Program"
-         }), (0, IV.jsx)("p", {
-           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
-         }), (0, IV.jsx)("h3", {
-           children: "1. How to Report"
-         }), (0, IV.jsxs)("p", {
-           children: ["Please follow the instructions on", " ", (0, IV.jsx)("a", {
-             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "this form"
-           }), " ", "to report the exploit."]
-         }), (0, IV.jsx)("h3", {
- ... (16 more removed lines; see GitHub link above)
+         className: "AchievementFriendsLine",
+         children: [(0, ji.jsxs)("span", {
+           className: "AchievementFriendsLineCount",
+           children: [(0, ji.jsx)(Qi.e, {
+             name: "user-group"
+           }), Vi(Wi, qi.toLocaleString(li.code), 1 === qi, Xi.others)]
+         }), di.length > 0 && (0, ji.jsxs)("span", {
+           className: mi()("AchievementFriendsLineNames", {
+             AchievementFriendsLineEveryone: null !== Yi
+           }),
+           children: [di.map((ii => (0, ji.jsx)(Hi, {
+             friend: ii
+           }, ii.achName))), Ti > 0 && (0, ji.jsx)("button", {
+             type: "button",
+             className: "AchievementFriendsLineMore",
+             disabled: Pi === Ui,
+ ... (51 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L53-L57` → after: `L144-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L144-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/350.js#L144-L203) · [Before (L53-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/350.js#L53-L57)

```diff
-         }), (0, IV.jsx)("p", {
-           children: "A: Typically, only the first reporter will receive the reward."
-         }), (0, IV.jsx)("p", {
-           children: (0, IV.jsx)("b", {
-             children: "Q: What is out of scope?"
+         },
+         children: ui.achName
+       })
+     }
+ 
+     function Ei(ii) {
+       return {
+         isError: !1,
+         name: ii.achName,
+         urlId: ii.achUrlId,
+         ranks: [],
+         cosmetics: {},
+         nameColour: di.d,
+         location: {
+           status: "offline"
+         }
+ ... (44 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L59-L70` → after: `L205-L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L205-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/350.js#L205-L235) · [Before (L59-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/350.js#L59-L70)

```diff
-         }), (0, IV.jsxs)("p", {
-           children: ["A:", (0, IV.jsxs)("ul", {
-             children: [(0, IV.jsx)("li", {
-               children: "Social engineering / phishing"
-             }), (0, IV.jsx)("li", {
-               children: "DDoS attacks. If an attack requires a large number of computers to hit our servers with packets, it is out of scope. However, if a single computer/script can execute the attack, it is in scope of this programme."
-             }), (0, IV.jsx)("li", {
-               children: "Use of stolen credentials"
-             }), (0, IV.jsx)("li", {
-               children: "Data that is already public or user-supplied (e.g. usernames, chat, etc)"
-             }), (0, IV.jsx)("li", {
-               children: "Non-security related bugs - please report in #report-a-bug in our discord"
+         }), (0, ji.jsxs)("div", {
+           ref: Hi,
+           className: "AchievementCabinetDetailHead",
+           tabIndex: -1,
+           children: [(0, ji.jsx)(fi.c, {
+             className: "AchievementCabinetDetailIcon",
+             scope: di.scope,
+             id: di.id,
+             locked: Oi,
+             hidden: di.hidden
+           }), (0, ji.jsxs)("div", {
+             className: "AchievementCabinetDetailHeading",
+             children: [(0, ji.jsx)("span", {
+               className: "AchievementCabinetDetailTitle",
+               children: (0, oi.I)(Pi, di)
+             }), (0, ji.jsxs)("span", {
+ ... (15 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L73-L78` → after: `L238-L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L238-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/350.js#L238-L282) · [Before (L73-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/350.js#L73-L78)

```diff
-         }), (0, IV.jsx)("p", {
-           children: (0, IV.jsx)("b", {
-             children: "Q: I'm banned in Bloxd, am I still eligible to submit exploits through this program?"
-           })
-         }), (0, IV.jsx)("p", {
-           children: "A: Yes, as long as you follow the rules laid out with respect to the exploit you are reporting. I.e. don't abuse or share the exploit, etc."
+         }), (ti || null !== qi) && (0, ji.jsxs)("p", {
+           className: "AchievementCabinetDetailDescription",
+           children: [ti, null !== qi && (0, ji.jsx)(Mi, {
+             text: qi
+           })]
+         }), (0, ji.jsx)(ai, {
+           view: di
+         }), gi && (0, ji.jsx)(ci.c, {
+           rarity: gi
+         }), null !== di.companion && (0, ji.jsxs)("span", {
+           className: "AchievementCabinetDetailCompanion",
+           children: [(0, ji.jsx)(Qi.e, {
+             name: "user-group"
+           }), Pi("achievements:earnedWith", {
+             name: di.companion
+           })]
+ ... (29 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L83` → after: `L287-L290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L287-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/350.js#L287-L290) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/350.js#L83)

```diff
-     function LV() {
+     function ai(ii) {
+       let {
+         view: ui
+       } = ii;
```

#### 9. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L85-L93` → after: `L292-L378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L292-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/350.js#L292-L378) · [Before (L85-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/350.js#L85-L93)

```diff
-         t: VV
-       } = (0, kV.D)(), [GV, FV] = (0, iV.useState)("partnersAndCredits"), LV = {
-         partnersAndCredits: {
-           title: lV.featureFlags.usePartnerLinks ? VV("homePage:partnersAndCredits") : VV("homePage:credits"),
-           content: (0, IV.jsxs)(IV.Fragment, {
-             children: [(0, IV.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: lV.featureFlags.usePartnerLinks ? VV("homePage:partnersAndCredits") : VV("homePage:credits")
-             }), lV.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
+         t: Ui,
+         selectedLanguage: ei
+       } = (0, Ii.H)();
+       return null !== ui.unlockedAt ? (0, ji.jsx)("span", {
+         className: "AchievementCabinetDetailDate",
+         children: ui.undated ? Ui("achievements:earned") : Ui("achievements:unlockedOn", {
+           date: (0, oi.e)(ei.code, ui.unlockedAt)
+         })
+       }) : ui.hidden ? (0, ji.jsx)("span", {
+         className: "AchievementCabinetDetailSecret",
+         children: Ui("achievements:secretProgress")
+       }) : ui.progress && (0, ji.jsx)(Ki.d, {
+         value: ui.progress.value,
+         target: ui.progress.target
+       })
+     }
+ ... (71 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L95-L102` → after: `L380-L411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L380-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/350.js#L380-L411) · [Before (L95-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/350.js#L95-L102)

```diff
-         },
-         bloxdIngameRules: {
-           title: VV("homePage:bloxdIngameRules"),
-           content: (0, IV.jsxs)(IV.Fragment, {
-             children: [(0, IV.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: VV("homePage:bloxdIngameRules")
-             }), "\n\t\t\t\t\t1. Be respectful of others.\n\n\t\t\t\t\t2. Don't harass or bully other players.\n\n\t\t\t\t\t3. Discriminatory jokes and hate speech (attacks on an individual or group based on their race, ethnicity, national origin, sex, gender, sexual orientation,  … [truncated]
+         })
+       })
+     }
+ 
+     function bi(ii) {
+       let {
+         badge: ui,
+         snapshot: Ui,
+         save: Ri
+       } = ii;
+       const {
+         t: Wi
+       } = (0, Ii.H)(), [mi, li] = (0, ei.useState)(!1), vi = (0, yi.e)(), [Si, Pi] = (0, ei.useState)(null), zi = ii => (0, Di.d)(ui, ii), Yi = Ui.showcase.some(zi), di = !Yi && Ui.showcase.length >= Gi.e;
+       return (0, ji.jsxs)(ji.Fragment, {
+         children: [(0, ji.jsx)(Xi.i, {
+           tooltipInner: Wi("achievements:showcaseFull"),
+ ... (16 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L105-L109` → after: `L448-L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L448-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/350.js#L448-L578) · [Before (L105-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/350.js#L105-L109)

```diff
-         privacyPolicy: {
-           title: VV("homePage:privacyPolicy"),
-           content: (0, IV.jsx)(iV.Suspense, {
-             fallback: null,
-             children: (0, IV.jsx)(dV, {})
+         children: [(0, ji.jsxs)("span", {
+           className: "AchievementCabinetBadgeTile",
+           children: [(0, ji.jsx)(fi.c, {
+             scope: Pi.scope,
+             id: Pi.id,
+             locked: null === Pi.unlockedAt,
+             hidden: Pi.hidden,
+             lockBadge: !1
+           }), Qi && (0, ji.jsx)("span", {
+             className: mi()("AchievementCabinetBadgeClaim", {
+               Here: Qi.here
+             })
+           }), li && (0, ji.jsx)("span", {
+             className: "AchievementCabinetBadgeEndsIn",
+             children: (0, oi.G)(vi, Si.code, li)
+           }), Zi && (0, ji.jsx)("span", {
+ ... (115 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L111-L116` → after: `L580-L634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L580-L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/350.js#L580-L634) · [Before (L111-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/350.js#L111-L116)

```diff
-         },
-         termsOfService: {
-           title: VV("homePage:termsOfService"),
-           content: (0, IV.jsx)(iV.Suspense, {
-             fallback: null,
-             children: (0, IV.jsx)(XV, {})
+         }), ui.map((ii => {
+           var ui;
+           let {
+             set: Gi,
+             badges: Ii
+           } = ii;
+           return (0, ji.jsxs)("div", {
+             className: "AchievementCabinetLimitedTimeGroup",
+             children: [Gi && (0, ji.jsx)("span", {
+               className: "AchievementCabinetLimitedTimeGame",
+               children: (0, oi.B)(mi, Gi.scope)
+             }), (0, ji.jsx)(Fi.e, {
+               level: 3,
+               surface: "panel",
+               className: "AchievementCabinetShelfItems",
+               children: Ii.map((ii => {
+ ... (39 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L119-L121` → after: `L682-L741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L682-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/350.js#L682-L741) · [Before (L119-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/350.js#L119-L121)

```diff
-         securityExploitBounties: {
-           title: VV("homePage:securityExploitBounties"),
-           content: (0, IV.jsx)(MV, {})
+         children: (0, ji.jsx)(Qi.e, {
+           name: ui < 0 ? "caret-left" : "caret-right"
+         })
+       })
+     }
+     var Wu = Ui(44517);
+     const mu = "Held";
+ 
+     function lu(ii) {
+       return ii.classList.contains(mu)
+     }
+ 
+     function Gu(ii) {
+       ii.classList.remove(mu), ii.style.flexBasis = ""
+     }
+ 
+ ... (44 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L124-L130` → after: `L787-L1184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L787-L1184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/350.js#L787-L1184) · [Before (L124-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/350.js#L124-L130)

```diff
-       return (0, IV.jsxs)("div", {
-         className: "BloxdInformation",
-         children: [(0, IV.jsxs)("div", {
-           className: "BloxdInformationSectionList",
-           children: [Object.keys(LV).map((kV => (0, IV.jsx)(fV.W, {
-             active: GV === kV,
-             onClick: () => {
+ 
+     function qu(ii, ui) {
+       return {
+         state: ii,
+         effect: ui
+       }
+     }
+ 
+     function hu(ii) {
+       return qu(tu, "dragging" === ii.phase ? {
+         type: "cancel"
+       } : "pending" === ii.phase ? {
+         type: "release"
+       } : Tu)
+     }
+ 
+ ... (382 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L132-L141` → after: `L1186-L1333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1186-L1333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/350.js#L1186-L1333) · [Before (L132-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/350.js#L132-L141)

```diff
-             },
-             children: VV(LV[kV].title)
-           }, kV))), lV.featureFlags.usePartnerLinks && (0, IV.jsx)(IV.Fragment, {
-             children: (0, IV.jsxs)(fV.W, {
-               onClick: () => {
-                 window.open("https://www.crazygames.com/c/io")
-               },
-               children: [(0, IV.jsx)(yV.e, {
-                 name: "arrow-up-right-from-square"
-               }), " Crazy Games"]
+             }))
+           },
+           onDragEnd: Si
+         })), [Yi, Gi, zi, Si]),
+         si = (0, ei.useMemo)((() => {
+           const ii = new WeakMap;
+           return ui => {
+             let Ui = ii.get(ui);
+             return void 0 === Ui && (Ui = di({
+               from: "shelf",
+               badge: ui
+             }), ii.set(ui, Ui)), Ui
+           }
+         }), [di]);
+       return {
+         shelfBadge: ii => null !== ui && null !== ii.face.unlockedAt ? si(ii) : void 0,
+ ... (132 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L144-L146` → after: `L1407-L1415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1407-L1415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/350.js#L1407-L1415) · [Before (L144-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/350.js#L144-L146)

```diff
-         }), (0, IV.jsx)("div", {
-           className: "BloxdInformationContentWrapper",
-           children: LV[GV].content
+         });
+       return (0, ji.jsxs)("div", {
+         ref: ti,
+         className: mi()("AchievementCabinetView", {
+           SheetOpen: Ji && null !== Gu
+         }),
+         children: [!Zi && (0, ji.jsx)(eu, {
+           tabs: vu,
+           onPick: Du
```

#### 17. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L148-L149` → after: `L1417-L1493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1417-L1493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/350.js#L1417-L1493) · [Before (L148-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/350.js#L148-L149)

```diff
-           className: "BloxdInformationText",
-           children: ["SiteUsed: ", KV.siteUsed, " | SubSiteUsed: ", KV.subsiteUsed]
+           className: "AchievementCabinetPanes",
+           children: [(0, ji.jsxs)("div", {
+             ...ci.off(),
+             ref: si,
+             className: "AchievementCabinetShelvesColumn",
+             children: [ni && Zu, (0, ji.jsx)("div", {
+               ...Su.scrollerProps,
+               onScroll: () => {
+                 Ru.onShelvesScroll(), Su.scrollerProps.onScroll()
+               },
+               ref: Yi,
+               className: mi()("AchievementCabinetShelves", {
+                 MoreBelow: Hi
+               }),
+               children: (0, ji.jsxs)("div", {
+                 ref: di,
+ ... (61 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/351.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/351.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df)

#### 1. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/351.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/351.js#L4)

```diff
-   44568: (VV, GV, FV) => {
+   44522: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L6-L7` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/351.js#L6-L9) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/351.js#L6-L7)

```diff
-       blankPhotoCode: () => yV,
-       reportBlankPhoto: () => IV
+       AchievementsMenuBody: () => ri,
+       AchievementsTabLabel: () => si,
+       AchievementsTabShown: () => qi,
+       default: () => ti
```

#### 3. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L9-L19` → after: `L11-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L11-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/351.js#L11-L30) · [Before (L9-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/351.js#L9-L19)

```diff
-     var kV = FV(2461),
-       iV = FV(1695),
-       lV = FV(116),
-       fV = FV(997),
-       KV = FV(6889);
- 
-     function yV(VV, GV, FV, kV, iV) {
-       return `${VV}-${GV}-${null===FV?"noloss":FV>=kV?"loss_photo":`loss_${(0,KV.j)(kV-FV)}`}-${iV}`
-     }
- 
-     function IV(VV, GV, FV, KV) {
+     Ui(42023);
+     var ei = Ui(80),
+       Ri = Ui(476),
+       Wi = Ui(1329),
+       mi = Ui(1470),
+       li = Ui(1970),
+       Gi = Ui(44385),
+       Ii = Ui(44376),
+       vi = Ui(44484),
+       Si = Ui(44496),
+       Pi = Ui(44448),
+       Di = Ui(44505),
+       Zi = Ui(44463),
+       Xi = Ui(42068),
+       Qi = Ui(44531),
+       zi = Ui(39094),
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L21-L24` → after: `L32-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L32-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/351.js#L32-L204) · [Before (L21-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/351.js#L21-L24)

```diff
-       const XV = (0, lV.getOperatingSystem)(),
-         MV = "ios" === XV ? `ios_${(0,fV.e)()}` : XV,
-         LV = yV(null !== (IV = null === (dV = (0, iV.jb)().gameRender()) || void 0 === dV ? void 0 : dV.renderer) && void 0 !== IV ? IV : "unknown", MV, KV, FV, GV);
-       (0, kV.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${VV} times on ${(0,lV.getBrowserName)()}, then ${GV}`), LV)
+       let {
+         nameClassName: ei,
+         short: Ri = !1
+       } = ii;
+       const {
+         t: Wi,
+         selectedLanguage: li
+       } = (0, mi.H)(), {
+         claimable: Gi
+       } = (0, Ii.f)(), vi = (0, Ii.g)(), Si = (0, Xi.usePlayerAchievements)(vi ? null : Zi.c), Pi = (0, Zi.e)("loaded" === Si.status ? Si.response : null, null), Di = vi ? Gi.length : null !== (ui = null === (Ui = Pi.snapshot) || void 0 === Ui ? void 0 : Ui.claimable.length) && v … [truncated]
+       return (0, Yi.jsxs)(Yi.Fragment, {
+         children: [(0, Yi.jsx)("span", {
+           className: ei,
+           children: (0, Yi.jsx)("span", {
+             children: Wi(Ri ? "achievements:tabShort" : "achievements:tab")
+           })
+ ... (157 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/352.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/352.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130)

#### 1. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/352.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/352.js#L4)

```diff
-   45202: (VV, GV, FV) => {
+   44536: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L6-L12` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/352.js#L6) · [Before (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/352.js#L6-L12)

```diff
-       RESET_AFTER_PICK_MS: () => tV,
-       WEBGPU_OFF_RESET_SKIP_VALUES: () => RV,
-       chromiumMajorOf: () => YV,
-       pageGpuClass: () => wV,
-       resetStaleWebGpuOff: () => OV,
-       scheduleWebGpuOffReset: () => AV,
-       webGpuOffResetSkip: () => gV
+       BloxdInformation: () => Di
```

#### 3. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L14-L18` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/352.js#L8-L11) · [Before (L14-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/352.js#L14-L18)

```diff
-     var kV = FV(481),
-       iV = FV(2316),
-       lV = FV(983),
-       fV = FV(116),
-       KV = FV(862),
+     var ei = Ui(1470),
+       Ri = Ui(80),
+       Wi = Ui(121),
+       mi = Ui(1939),
```

#### 4. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L20-L41` → after: `L13-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L13-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/352.js#L13-L16) · [Before (L20-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/352.js#L20-L41)

```diff
-       IV = FV(831),
-       dV = FV(36),
-       XV = FV(817),
-       MV = FV(1072),
-       LV = FV(1066),
-       jV = FV(41648);
-     const RV = {
-         override: "skip:override",
-         webgl_holdback: "skip:webgl_holdback",
-         ios: "skip:ios",
-         win_old_chromium: "skip:win_old_chromium",
-         intel_gen9: "skip:intel_gen9",
-         old_intel: "skip:old_intel",
-         gpu_class_verdict: "skip:gpu_class_verdict",
-         webgl_family: "skip:webgl_family",
-         ld: "skip:gpu_class",
- ... (6 more removed lines; see GitHub link above)
+       Gi = Ui(1845),
+       Ii = Ui(1366);
+     const vi = (0, Ri.lazy)((() => Promise.all([Ui.e(193), Ui.e(708)]).then((() => Ui(10518))))),
+       Si = (0, Ri.lazy)((() => Ui.e(196).then((() => Ui(10535)))));
```

#### 5. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L43-L85` → after: `L18-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L18-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/352.js#L18-L80) · [Before (L43-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/352.js#L43-L85)

```diff
-     function gV(VV) {
-       if (VV.override()) return "override";
-       if (VV.heldBack()) return "webgl_holdback";
-       const GV = VV.os();
-       if ("ios" === GV) return "ios";
-       if ("windows" === GV) {
-         const GV = VV.chromiumMajor();
-         if (null !== GV && GV <= eV) return "win_old_chromium"
-       }
-       if (!0 === VV.stored(XV.Q)) return "intel_gen9";
-       const FV = VV.stored(XV.R);
-       if (!0 === FV || VV.oldIntelSeen()) return "old_intel";
-       const kV = VV.stored(XV.N);
-       if ("string" === typeof kV || !0 === kV) return "gpu_class_verdict";
-       if (!0 === VV.stored(XV.U)) return "webgl_family";
-       const iV = VV.gpuClass();
- ... (27 more removed lines; see GitHub link above)
+     function Pi() {
+       return (0, Ii.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, Ii.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: "Security Exploit Bounty Program"
+         }), (0, Ii.jsx)("p", {
+           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
+         }), (0, Ii.jsx)("h3", {
+           children: "1. How to Report"
+         }), (0, Ii.jsxs)("p", {
+           children: ["Please follow the instructions on", " ", (0, Ii.jsx)("a", {
+             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
+             target: "_blank",
+             rel: "noreferrer",
+             children: "this form"
+ ... (47 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L89-L109` → after: `L84-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L84-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/352.js#L84-L94) · [Before (L89-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/352.js#L89-L109)

```diff
-       var VV;
-       const GV = (0, yV.q)();
-       return "windows" === (0, fV.getOperatingSystem)() ? null === GV ? null : (0, lV.q)(GV) : (0, lV.m)(null !== (VV = null === GV || void 0 === GV ? void 0 : GV.vendor) && void 0 !== VV ? VV : "")
-     }
-     const oV = 2592e6;
- 
-     function OV() {
-       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           override: () => null !== (0, jV.O)(),
-           heldBack: () => MV.h,
-           os: fV.getOperatingSystem,
-           chromiumMajor: () => {
-             var VV;
-             const GV = null === (VV = navigator.userAgentData) || void 0 === VV ? void 0 : VV.brands;
-             return YV(navigator.userAgent, GV)
-           },
- ... (5 more removed lines; see GitHub link above)
+       const {
+         t: ii
+       } = (0, ei.H)(), [ui, Ui] = (0, Ri.useState)("partnersAndCredits"), Di = {
+         partnersAndCredits: {
+           title: Wi.featureFlags.usePartnerLinks ? ii("homePage:partnersAndCredits") : ii("homePage:credits"),
+           content: (0, Ii.jsxs)(Ii.Fragment, {
+             children: [(0, Ii.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: Wi.featureFlags.usePartnerLinks ? ii("homePage:partnersAndCredits") : ii("homePage:credits")
+             }), Wi.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
+           })
```

#### 7. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L111-L128` → after: `L96-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L96-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/352.js#L96-L121) · [Before (L111-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/352.js#L111-L128)

```diff
-         GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       const FV = dV.j.getItem(kV.ad);
-       if (null !== FV) return function(VV, GV) {
-         if ("object" !== typeof VV || null === VV) return null;
-         const {
-           at: FV,
-           reset: kV
-         } = VV;
-         if (!0 !== kV || "number" !== typeof FV || !Number.isFinite(FV) || GV - FV >= oV) return null;
-         return `after:${(0,LV.e)(GV-FV)}`
-       }(FV, GV);
-       const iV = !1 === dV.j.getItem(kV._c) && "nostamp" === (0, LV.g)(!1, GV);
-       if (iV) {
-         let GV;
-         try {
-           GV = gV(VV)
- ... (2 more removed lines; see GitHub link above)
+         bloxdIngameRules: {
+           title: ii("homePage:bloxdIngameRules"),
+           content: (0, Ii.jsxs)(Ii.Fragment, {
+             children: [(0, Ii.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: ii("homePage:bloxdIngameRules")
+             }), "\n\t\t\t\t\t1. Be respectful of others.\n\n\t\t\t\t\t2. Don't harass or bully other players.\n\n\t\t\t\t\t3. Discriminatory jokes and hate speech (attacks on an individual or group based on their race, ethnicity, national origin, sex, gender, sexual orientation,  … [truncated]
+           })
+         },
+         privacyPolicy: {
+           title: ii("homePage:privacyPolicy"),
+           content: (0, Ii.jsx)(Ri.Suspense, {
+             fallback: null,
+             children: (0, Ii.jsx)(vi, {})
+           })
+         },
+ ... (10 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L138-L154` → after: `L124-L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L124-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/352.js#L124-L151) · [Before (L138-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/352.js#L138-L154)

```diff
-       return dV.j.setItem(kV.ad, lV), iV ? "reset" : null
-     }
-     const tV = 2e4;
-     let qV = !1;
- 
-     function AV() {
-       qV || (qV = !0, setTimeout((() => {
-         try {
-           const VV = OV();
-           null !== VV && (0, iV.f)({
-             id: "device.webgpu_off_reset",
-             value: VV
-           })
-         } catch (VV) {
-           console.error("The WebGPU setting's off reset failed", VV)
-         }
- ... (1 more removed lines; see GitHub link above)
+       return (0, Ii.jsxs)("div", {
+         className: "BloxdInformation",
+         children: [(0, Ii.jsxs)("div", {
+           className: "BloxdInformationSectionList",
+           children: [Object.keys(Di).map((ei => (0, Ii.jsx)(mi.U, {
+             active: ui === ei,
+             onClick: () => {
+               Ui(ei)
+             },
+             children: ii(Di[ei].title)
+           }, ei))), Wi.featureFlags.usePartnerLinks && (0, Ii.jsx)(Ii.Fragment, {
+             children: (0, Ii.jsxs)(mi.U, {
+               onClick: () => {
+                 window.open("https://www.crazygames.com/c/io")
+               },
+               children: [(0, Ii.jsx)(Gi.e, {
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/353.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/353.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3)

#### 1. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/353.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/353.js#L4)

```diff
-   54048: (VV, GV, FV) => {
+   44543: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/353.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/353.js#L6)

```diff
-       default: () => kV
+       blankPhotoCode: () => Gi,
+       reportBlankPhoto: () => Ii
```

#### 3. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L8-L63` → after: `L9-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L9-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/353.js#L9-L24) · [Before (L8-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/353.js#L8-L63)

```diff
-     const kV = {
-       welcome: FV.p + "static/media/welcome.be414805a7c783d387a7.svg",
-       games_10: FV.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
-       games_25: FV.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
-       games_100: FV.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
-       games_1000: FV.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
-       play_hour: FV.p + "static/media/play_hour.e5c21282e59766955a85.svg",
-       play_3_hours: FV.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
-       play_10_hours: FV.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
-       first_win: FV.p + "static/media/first_win.61235402b633372c130b.svg",
-       wins_25: FV.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
-       wins_250: FV.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
-       try_again: FV.p + "static/media/try_again.cc21320de2af593b8f51.svg",
-       losses_100: FV.p + "static/media/losses_100.f8513593a160579d325e.svg",
-       losses_1000: FV.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
-       blocks_placed_100: FV.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
- ... (40 more removed lines; see GitHub link above)
+     var ei = Ui(2396),
+       Ri = Ui(1609),
+       Wi = Ui(121),
+       mi = Ui(978),
+       li = Ui(7164);
+ 
+     function Gi(ii, ui, Ui, ei, Ri) {
+       return `${ii}-${ui}-${null===Ui?"noloss":Ui>=ei?"loss_photo":`loss_${(0,li.f)(ei-Ui)}`}-${Ri}`
+     }
+ 
+     function Ii(ii, ui, Ui, li) {
+       var Ii, vi;
+       const Si = (0, Wi.getOperatingSystem)(),
+         Pi = "ios" === Si ? `ios_${(0,mi.e)()}` : Si,
+         Di = Gi(null !== (Ii = null === (vi = (0, Ri.jb)().gameRender()) || void 0 === vi ? void 0 : vi.renderer) && void 0 !== Ii ? Ii : "unknown", Pi, li, Ui, ui);
+       (0, ei.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${ii} times on ${(0,Wi.getBrowserName)()}, then ${ui}`), Di)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/354.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/354.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248)

#### 1. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/354.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/354.js#L4)

```diff
-   54398: (VV, GV, FV) => {
+   45242: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L6-L7` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/354.js#L6-L12) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/354.js#L6-L7)

```diff
-       harnessPackFiles: () => fV,
-       harnessPresetPack: () => KV
+       RESET_AFTER_PICK_MS: () => ti,
+       WEBGPU_OFF_RESET_SKIP_VALUES: () => Xi,
+       chromiumMajorOf: () => Yi,
+       pageGpuClass: () => di,
+       resetStaleWebGpuOff: () => Oi,
+       scheduleWebGpuOffReset: () => qi,
+       webGpuOffResetSkip: () => zi
```

#### 3. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L9-L15` → after: `L14-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L14-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/354.js#L14-L25) · [Before (L9-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/354.js#L9-L15)

```diff
-     const kV = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
-     async function iV(VV) {
-       return [{
-         path: "pack.wgsl",
-         source: (await VV).default
-       }]
-     }
+     var ei = Ui(476),
+       Ri = Ui(2277),
+       Wi = Ui(962),
+       mi = Ui(121),
+       li = Ui(829),
+       Gi = Ui(806),
+       Ii = Ui(810),
+       vi = Ui(45),
+       Si = Ui(792),
+       Pi = Ui(1047),
+       Di = Ui(1043),
+       Zi = Ui(41759);
```

#### 4. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L17-L52` → after: `L27-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L27-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/354.js#L27-L41) · [Before (L17-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/354.js#L17-L52)

```diff
-       water: () => iV(Promise.resolve().then((function() {
-         var VV = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
-         throw VV.code = "MODULE_NOT_FOUND", VV
-       }))),
-       sway: () => iV(Promise.resolve().then((function() {
-         var VV = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
-         throw VV.code = "MODULE_NOT_FOUND", VV
-       }))),
-       crack: () => iV(Promise.resolve().then((function() {
-         var VV = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
-         throw VV.code = "MODULE_NOT_FOUND", VV
-       }))),
-       vivid: () => iV(Promise.resolve().then((function() {
-         var VV = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
-         throw VV.code = "MODULE_NOT_FOUND", VV
-       }))),
- ... (20 more removed lines; see GitHub link above)
+         override: "skip:override",
+         webgl_holdback: "skip:webgl_holdback",
+         ios: "skip:ios",
+         win_old_chromium: "skip:win_old_chromium",
+         intel_gen9: "skip:intel_gen9",
+         old_intel: "skip:old_intel",
+         gpu_class_verdict: "skip:gpu_class_verdict",
+         webgl_family: "skip:webgl_family",
+         Kl: "skip:gpu_class",
+         windows_intel_unprobed: "skip:windows_intel_unprobed",
+         windows_qualcomm: "skip:windows_qualcomm",
+         vega_igpu: "skip:vega_igpu",
+         unread: "skip:unread"
+       },
+       Qi = 134;
```

#### 5. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L55-L58` → after: `L44-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L44-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/354.js#L44-L69) · [Before (L55-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/354.js#L55-L58)

```diff
-       return "swizzle" === VV ? Promise.resolve([{
-         path: "surface.wgsl",
-         source: kV
-       }]) : lV[VV]()
+       if (ii.override()) return "override";
+       if (ii.heldBack()) return "webgl_holdback";
+       const ui = ii.os();
+       if ("ios" === ui) return "ios";
+       if ("windows" === ui) {
+         const ui = ii.chromiumMajor();
+         if (null !== ui && ui <= Qi) return "win_old_chromium"
+       }
+       if (!0 === ii.stored(Si.K)) return "intel_gen9";
+       const Ui = ii.stored(Si.M);
+       if (!0 === Ui || ii.oldIntelSeen()) return "old_intel";
+       const ei = ii.stored(Si.H);
+       if ("string" === typeof ei || !0 === ei) return "gpu_class_verdict";
+       if (!0 === ii.stored(Si.P)) return "webgl_family";
+       const Ri = ii.gpuClass();
+       if (null === Ri) return "unknown";
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L60-L67` → after: `L71-L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L71-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/354.js#L71-L154) · [Before (L60-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/354.js#L60-L67)

```diff
-     async function KV() {
-       const [{
-         checkShaderPackPreset: VV
-       }, {
-         loadShaderPackPreset: GV,
-         toStoredPreset: kV
-       }] = await Promise.all([FV.e(355).then((() => FV(54406))), FV.e(198).then((() => FV(10409)))]);
-       return VV(new URLSearchParams(location.search)), kV(await GV("low"), null, "low")
+ 
+     function Yi(ii, ui) {
+       const Ui = null === ui || void 0 === ui ? void 0 : ui.find((ii => {
+         let {
+           brand: ui
+         } = ii;
+         return "Chromium" === ui
+       }));
+       if (void 0 !== Ui) {
+         const ii = Number.parseInt(Ui.version, 10);
+         return Number.isFinite(ii) ? ii : null
+       }
+       if (/\b(Firefox|FxiOS|Edge)\//.test(ii)) return null;
+       const ei = /\bChrome\/(\d+)/.exec(ii);
+       return null === ei ? null : Number.parseInt(ei[1], 10)
+     }
+ ... (68 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/355.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/355.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de)

#### 1. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/355.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/355.js#L4)

```diff
-   54406: (VV, GV, FV) => {
+   54348: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/355.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/355.js#L6-L7)

```diff
-       checkShaderPackPreset: () => iV,
-       parseShaderPack: () => lV
+       default: () => ei
```

#### 3. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L9-L35` → after: `L8-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L8-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/355.js#L8-L63) · [Before (L9-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/355.js#L9-L35)

```diff
-     var kV = FV(5841);
- 
-     function iV(VV) {
-       if (!VV.has("shaderPackPreset")) return;
-       if (null === (0, kV.s)(VV)) throw new Error(`Unknown shaderPackPreset "${VV.get("shaderPackPreset")}" - use ${kV.b.join(", ")}`);
-       const GV = (0, kV.k)(VV);
-       if (void 0 !== GV) throw new Error(`shaderPackPreset= runs its own pack: drop ${GV}`)
-     }
- 
-     function lV(VV) {
-       var GV;
-       const FV = VV.get("shaderPackUrl"),
-         iV = null !== (GV = VV.get("shaderPackMode")) && void 0 !== GV ? GV : "strict";
-       if (null === FV) {
-         if (VV.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
-         return null
- ... (11 more removed lines; see GitHub link above)
+     const ei = {
+       welcome: Ui.p + "static/media/welcome.be414805a7c783d387a7.svg",
+       games_10: Ui.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
+       games_25: Ui.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
+       games_100: Ui.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
+       games_1000: Ui.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
+       play_hour: Ui.p + "static/media/play_hour.e5c21282e59766955a85.svg",
+       play_3_hours: Ui.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
+       play_10_hours: Ui.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
+       first_win: Ui.p + "static/media/first_win.61235402b633372c130b.svg",
+       wins_25: Ui.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
+       wins_250: Ui.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
+       try_again: Ui.p + "static/media/try_again.cc21320de2af593b8f51.svg",
+       losses_100: Ui.p + "static/media/losses_100.f8513593a160579d325e.svg",
+       losses_1000: Ui.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
+       blocks_placed_100: Ui.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
+ ... (40 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/356.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/356.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9)

#### 1. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/356.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/356.js#L4)

```diff
-   54445: (VV, GV, FV) => {
+   54675: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/356.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/356.js#L6)

```diff
-       default: () => kk
+       harnessPackFiles: () => mi,
+       harnessPresetPack: () => li
```

#### 3. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L8-L1414` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L9-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/356.js#L9-L14) · [Before (L8-L1414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/356.js#L8-L1414)

```diff
-     var kV = FV(54454),
-       iV = FV(54494),
-       lV = FV(54498),
-       fV = FV(76),
-       KV = FV(89),
-       yV = FV(54516),
-       IV = FV(54522),
-       dV = FV(7818),
-       XV = FV(54524),
-       MV = FV(2605),
-       LV = FV(54531),
-       jV = FV(54545),
-       RV = FV.n(jV),
-       eV = FV(54504),
-       gV = FV(54512),
-       YV = FV(1988),
- ... (1391 more removed lines; see GitHub link above)
+     const ei = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
+     async function Ri(ii) {
+       return [{
+         path: "pack.wgsl",
+         source: (await ii).default
+       }]
```

#### 4. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L1417-L1612` → after: `L17-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L17-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/356.js#L17-L40) · [Before (L1417-L1612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/356.js#L1417-L1612)

```diff
-       position: 80,
-       render(VV) {
-         const GV = CF.get(VV);
-         if (!GV) return null;
-         const FV = document.createElement("span");
-         return FV.className = "cm-completionDetail", FV.textContent = GV.knownType.get(GV.typeKey) || "\xa0", GV.whenVisible(FV, (() => {
-           const VV = GV.details();
-           if (VV) {
-             const kV = RV().displayPartsToString(VV.displayParts);
-             GV.knownType.set(GV.typeKey, kV), FV.textContent = kV || "\xa0"
-           }
-         })), FV
-       }
-     };
-     class EF {
-       constructor() {
- ... (180 more removed lines; see GitHub link above)
+       water: () => Ri(Promise.resolve().then((function() {
+         var ii = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
+         throw ii.code = "MODULE_NOT_FOUND", ii
+       }))),
+       sway: () => Ri(Promise.resolve().then((function() {
+         var ii = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
+         throw ii.code = "MODULE_NOT_FOUND", ii
+       }))),
+       crack: () => Ri(Promise.resolve().then((function() {
+         var ii = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
+         throw ii.code = "MODULE_NOT_FOUND", ii
+       }))),
+       vivid: () => Ri(Promise.resolve().then((function() {
+         var ii = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
+         throw ii.code = "MODULE_NOT_FOUND", ii
+       }))),
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L1614-L1617` → after: `L42-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L42-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/356.js#L42-L49) · [Before (L1614-L1617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/356.js#L1614-L1617)

```diff
-           pos: fV,
-           end: KV,
-           above: !0,
-           create: bF(yV)
+           path: "clouds.wgsl",
+           source: ui.default
+         }, {
+           path: "pack.wgsl",
+           source: ii.default
+         }, {
+           path: "water.wgsl",
+           source: "#define WATER_CLOUDS\n"
```

#### 6. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L1649-L2088` → after: `L55-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L55-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/356.js#L55-L67) · [Before (L1649-L2088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/356.js#L1649-L2088)

```diff
-       let {
-         isLobbyCode: GV,
-         code: FV,
-         onChange: KV,
-         canEditCode: MV,
-         setTemporaryMessage: jV,
-         onEscape: AV,
-         showTooltips: nV,
-         lightMode: xV,
-         collabState: NV,
-         onRemoteDocChange: zV,
-         files: bV,
-         activePath: hV,
-         pluginName: VG,
-         pluginFile: GG,
-         pluginSource: FG,
- ... (424 more removed lines; see GitHub link above)
+       return "swizzle" === ii ? Promise.resolve([{
+         path: "surface.wgsl",
+         source: ei
+       }]) : Wi[ii]()
+     }
+     async function li() {
+       const [{
+         checkShaderPackPreset: ii
+       }, {
+         loadShaderPackPreset: ui,
+         toStoredPreset: ei
+       }] = await Promise.all([Ui.e(357).then((() => Ui(54679))), Ui.e(200).then((() => Ui(10646)))]);
+       return ii(new URLSearchParams(location.search)), ei(await ui("low"), null, "low")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/357.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/357.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b)

#### 1. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L4-L12` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/357.js#L4-L7) · [Before (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/357.js#L4-L12)

```diff
-   54454: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => CG,
-       f: () => AG,
-       i: () => YG,
-       k: () => yV,
-       n: () => UG,
-       p: () => IV,
-       t: () => MG
+   54679: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       checkShaderPackPreset: () => Ri,
+       parseShaderPack: () => Wi
```

#### 2. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L14-L14963` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/357.js#L9) · [Before (L14-L14963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/357.js#L14-L14963)

```diff
-     var kV = FV(54460),
-       iV = FV(54467),
-       lV = FV(54480);
-     class fV {
-       constructor(VV, GV, FV, kV) {
-         this.state = VV, this.pos = GV, this.explicit = FV, this.view = kV, this.abortListeners = [], this.abortOnDocChange = !1
-       }
-       tokenBefore(VV) {
-         let GV = (0, lV.ib)(this.state).resolveInner(this.pos, -1);
-         for (; GV && VV.indexOf(GV.name) < 0;) GV = GV.parent;
-         return GV ? {
-           from: GV.from,
-           to: this.pos,
-           text: this.state.sliceDoc(GV.from, this.pos),
-           type: GV.type
-         } : null
- ... (14934 more removed lines; see GitHub link above)
+     var ei = Ui(6149);
```

#### 3. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L14966-L15625` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L12-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/357.js#L12-L15) · [Before (L14966-L15625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/357.js#L14966-L15625)

```diff
-       let GV = Object.create(null);
-       for (let FV in VV) {
-         let kV = VV[FV];
-         Array.isArray(kV) || (kV = [kV]);
-         for (let VV of FV.split(" "))
-           if (VV) {
-             let FV = [],
-               iV = 2,
-               lV = VV;
-             for (let GV = 0;;) {
-               if ("..." == lV && GV > 0 && GV + 3 == VV.length) {
-                 iV = 1;
-                 break
-               }
-               let kV = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(lV);
-               if (!kV) throw new RangeError("Invalid path: " + VV);
- ... (644 more removed lines; see GitHub link above)
+       if (!ii.has("shaderPackPreset")) return;
+       if (null === (0, ei.u)(ii)) throw new Error(`Unknown shaderPackPreset "${ii.get("shaderPackPreset")}" - use ${ei.e.join(", ")}`);
+       const ui = (0, ei.n)(ii);
+       if (void 0 !== ui) throw new Error(`shaderPackPreset= runs its own pack: drop ${ui}`)
```

#### 4. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L15629-L15720` → after: `L19-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L19-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/357.js#L19-L23) · [Before (L15629-L15720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/357.js#L15629-L15720)

```diff
-       let GV = VV[VV.length - 1],
-         FV = VV.slice();
-       return FV[VV.length - 1] = GV.setSelAfter(GV.selectionsAfter.slice(0, GV.selectionsAfter.length - 1)), FV
-     }
- 
-     function EV(VV, GV) {
-       if (!VV.length) return VV;
-       let FV = VV.length,
-         kV = DV;
-       for (; FV;) {
-         let iV = uV(VV[FV - 1], GV, kV);
-         if (iV.changes && !iV.changes.empty || iV.effects.length) {
-           let GV = VV.slice(0, FV);
-           return GV[FV - 1] = iV, GV
-         }
-         GV = iV.mapped, FV--, kV = iV.selectionsAfter
- ... (76 more removed lines; see GitHub link above)
+       var ui;
+       const Ui = ii.get("shaderPackUrl"),
+         Ri = null !== (ui = ii.get("shaderPackMode")) && void 0 !== ui ? ui : "strict";
+       if (null === Ui) {
+         if (ii.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
```

#### 5. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L15723-L15825` → after: `L26-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L26-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/357.js#L26-L31) · [Before (L15723-L15825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/357.js#L15723-L15825)

```diff
-     }
-     ZV.empty = new ZV(DV, DV);
-     const WV = [{
-       key: "Mod-z",
-       run: AV,
-       preventDefault: !0
-     }, {
-       key: "Mod-y",
-       mac: "Mod-Shift-z",
-       run: TV,
-       preventDefault: !0
-     }, {
-       linux: "Ctrl-Shift-z",
-       run: TV,
-       preventDefault: !0
-     }, {
- ... (87 more removed lines; see GitHub link above)
+       if ("lite" !== ii.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on WebGPU only");
+       if (! function(ii) {
+           return "strict" === ii || "allow" === ii
+         }(Ri)) throw new Error(`Unknown shaderPackMode "${Ri}" - use strict or allow`);
+       const Wi = (0, ei.q)(ii);
+       if (void 0 !== Wi) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${Wi.trim()}`);
```

#### 6. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L15827-L17226` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/357.js#L33-L34) · [Before (L15827-L17226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/357.js#L15827-L17226)

```diff
-         marginTop: kV,
-         marginBottom: iV,
-         selfScroll: FV,
-         height: Math.max(VV.defaultLineHeight, GV - 5)
-       }
-     }
- 
-     function kG(VV, GV) {
-       let FV, kV = FG(VV),
-         {
-           state: iV
-         } = VV,
-         lV = vV(iV.selection, (FV => FV.empty ? VV.moveVertically(FV, GV, kV.height) : HV(FV, GV)));
-       if (lV.eq(iV.selection)) return !1;
-       if (kV.selfScroll) {
-         let GV = VV.coordsAtPos(iV.selection.main.head),
- ... (1384 more removed lines; see GitHub link above)
+         url: Ui,
+         mode: Ri
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/358.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/358.js` (79 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786)

#### 1. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L4-L28` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L4-L6) · [Before (L4-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L4-L28)

```diff
-   54460: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => YG,
-       e: () => DV,
-       ChangeSet: () => CV,
-       h: () => BG,
-       k: () => vV,
-       n: () => UG,
-       p: () => HV,
-       q: () => mV,
-       u: () => iG,
-       z: () => vG,
-       y: () => SG,
-       B: () => EG,
-       C: () => OG,
-       F: () => hV,
- ... (9 more removed lines; see GitHub link above)
+   54738: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       default: () => We
```

#### 2. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L30-L40` → after: `L8-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L8-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L8-L59) · [Before (L30-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L30-L40)

```diff
-     let kV = [],
-       iV = [];
- 
-     function lV(VV) {
-       if (VV < 768) return !1;
-       for (let GV = 0, FV = kV.length;;) {
-         let lV = GV + FV >> 1;
-         if (VV < kV[lV]) FV = lV;
-         else {
-           if (!(VV >= iV[lV])) return !0;
-           GV = lV + 1
+     var ei = Ui(54742),
+       Ri = Ui(54787),
+       Wi = Ui(54793),
+       mi = Ui(80),
+       li = Ui(96),
+       Gi = Ui(54812),
+       Ii = Ui(54814),
+       vi = Ui(8074),
+       Si = Ui(54818),
+       Pi = Ui(2579),
+       Di = Ui(54825),
+       Zi = Ui(54839),
+       Xi = Ui.n(Zi),
+       Qi = Ui(54798),
+       zi = Ui(54805),
+       Yi = Ui(1956),
+ ... (36 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L42` → after: `L61-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L61-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L61-L70) · [Before (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L42)

```diff
-         if (GV == FV) return !1
+         return ii
+       }
+       eq(ii) {
+         return this.colour === ii.colour && this.playerName === ii.playerName && this.showName === ii.showName
+       }
+       get estimatedHeight() {
+         return -1
+       }
+       ignoreEvent() {
+         return !0
```

#### 4. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L47-L52` → after: `L176-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L176-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L176-L211) · [Before (L47-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L47-L52)

```diff
-       return VV >= 127462 && VV <= 127487
-     }(() => {
-       let VV = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7, … [truncated]
-       for (let GV = 0, FV = 0; GV < VV.length; GV++)(GV % 2 ? iV : kV).push(FV += VV[GV])
-     })();
-     const KV = 8205;
+       return ii.field(iu)
+     }
+     const eu = ki.D.define(),
+       Ru = ["CodeLineFlash", "CodeLineFlashAgain"].map((ii => ji.b.line({
+         class: "CodeLineFlash",
+         attributes: {
+           style: `animation: ${ii} 1500ms ease-out`
+         }
+       }))),
+       Wu = [ki.G.define({
+         create: () => ji.b.none,
+         update(ii, ui) {
+           let Ui = ii.map(ui.changes);
+           for (const ei of ui.effects)
+             if (ei.is(eu)) {
+               const ii = Ru[Ui.iter().value === Ru[0] ? 1 : 0];
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L55` → after: `L214-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L214-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L214-L285) · [Before (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L55)

```diff
-       return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? IV : dV)(VV, GV, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
+       const Ui = (0, mi.useRef)(null);
+       (0, mi.useEffect)((() => {
+         var ii;
+         (null === (ii = Ui.current) || void 0 === ii ? void 0 : ii.path) !== ui && (Ui.current = null)
+       }), [ui]);
+       const ei = ii => {
+         var ei;
+         const Ri = Ui.current;
+         if (null === ii || void 0 === ii || !ii.dom.isConnected || !Ri || Ri.path !== ui) return;
+         Ui.current = null;
+         const {
+           OS: mi
+         } = Ri;
+         if (mi && null !== mi.text && performance.now() - mi.at < mu) {
+           const ui = function(ii, ui) {
+             if (ii === ui) return null;
+ ... (56 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L58-L74` → after: `L290-L352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L290-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L290-L352) · [Before (L58-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L58-L74)

```diff
-     function IV(VV, GV, FV) {
-       if (GV == VV.length) return GV;
-       GV && MV(VV.charCodeAt(GV)) && LV(VV.charCodeAt(GV - 1)) && GV--;
-       let kV = XV(VV, GV);
-       for (GV += jV(kV); GV < VV.length;) {
-         let iV = XV(VV, GV);
-         if (kV == KV || iV == KV || FV && lV(iV)) GV += jV(iV), kV = iV;
-         else {
-           if (!fV(iV)) break;
-           {
-             let FV = 0,
-               kV = GV - 2;
-             for (; kV >= 0 && fV(XV(VV, kV));) FV++, kV -= 2;
-             if (FV % 2 == 0) break;
-             GV += 2
-           }
- ... (1 more removed lines; see GitHub link above)
+     function vu(ii, ui) {
+       const {
+         t: Ui
+       } = (0, Iu.H)();
+       (0, Ti.h)("CodeEditorInsertText", (ei => {
+         let {
+           text: Ri,
+           focus: Wi
+         } = ei;
+         const mi = ii.current,
+           li = null !== mi && void 0 !== mi && mi.dom.isConnected ? function(ii, ui) {
+             if (!Uu(ii)) return null;
+             const {
+               from: Ui,
+               to: ei
+             } = ii.selection.main, Ri = Ui + ui.length;
+ ... (47 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L76` → after: `L354-L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L354-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L354-L356) · [Before (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L76)

```diff
-       return GV
+       if ("FunctionDeclaration" === ii.name || "VariableDeclaration" === ii.name) return ii.getChildren("VariableDefinition");
+       const Ri = "ExpressionStatement" === ii.name ? null === (Ui = ii.getChild("AssignmentExpression")) || void 0 === Ui ? void 0 : Ui.firstChild : null;
+       return "VariableName" === (null === Ri || void 0 === Ri ? void 0 : Ri.name) ? [Ri] : "MemberExpression" === (null === Ri || void 0 === Ri ? void 0 : Ri.name) && "globalThis." === ui(Ri.from, Ri.from + 11) && Ri.lastChild ? [Ri.lastChild] : []
```

#### 8. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L79-L83` → after: `L361-L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L361-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L361-L376) · [Before (L79-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L79-L83)

```diff
-     function dV(VV, GV, FV) {
-       for (; GV > 0;) {
-         let kV = IV(VV, GV - 2, FV);
-         if (kV < GV) return kV;
-         GV--
+     function Xu(ii) {
+       return ii >= 10 ? 5 * Math.round(ii / 5) : Math.max(1, Math.round(ii))
+     }
+ 
+     function Qu(ii) {
+       return ii < 10 ? Math.round(10 * ii) / 10 : ii < 1e3 ? Math.round(ii) : 100 * Math.round(ii / 100)
+     }
+ 
+     function zu(ii) {
+       const ui = Math.floor(ii / 1e3);
+       return ui < 60 ? {
+         unit: "s",
+         count: ui
+       } : {
+         unit: "min",
+         count: Math.floor(ui / 60)
```

#### 9. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L89-L92` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L383) · [Before (L89-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L89-L92)

```diff
-       let FV = VV.charCodeAt(GV);
-       if (!LV(FV) || GV + 1 == VV.length) return FV;
-       let kV = VV.charCodeAt(GV + 1);
-       return MV(kV) ? kV - 56320 + (FV - 55296 << 10) + 65536 : FV
+       return (0, Iu.C)(du.d.get().getCurrentLanguageCode(), ii, ui)
```

#### 10. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L95-L96` → after: `L386-L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L386-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L386-L440) · [Before (L95-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L95-L96)

```diff
-     function MV(VV) {
-       return VV >= 56320 && VV < 57344
+     function Ou() {
+       return du.d.get().getCurrentLanguageCode() === du.b.ENGLISH ? Yu.r : new Map
+     }
+ 
+     function tu(ii, ui) {
+       let {
+         agoMs: Ui
+       } = ii;
+       if (null === Ui || Ui < 1e3) return ui("codeEditorWhatRan:justNow");
+       const {
+         unit: ei,
+         count: Ri
+       } = zu(Ui);
+       return ui("s" === ei ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
+         count: String(Ri)
+       })
+ ... (39 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L100` → after: `L461-L474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L461-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L461-L474) · [Before (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L100)

```diff
-       return VV >= 55296 && VV < 56320
+       var ui;
+       return JSON.stringify(null !== (ui = null === ii || void 0 === ii ? void 0 : ii.map((ii => {
+         let {
+           callback: ui,
+           state: Ui,
+           runs: ei,
+           errors: Ri,
+           ms: Wi,
+           fresh: mi,
+           perSecond: li,
+           agoMs: Gi
+         } = ii;
+         return [ui, Ui, ei, Ri, Qu(Wi), mi, Xu(li), null === Gi ? null : zu(Gi)]
+       }))) && void 0 !== ui ? ui : null)
```

#### 12. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L104` → after: `L478-L517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L478-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L478-L517) · [Before (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L104)

```diff
-       return VV < 65536 ? 1 : 2
+       var ui;
+       let {
+         source: Ui,
+         now: ei
+       } = ii;
+       const {
+         activity: Ri,
+         runs: Wi
+       } = Ui.getState();
+       return null === Ri || "notStarted" === (null === (ui = (0, Su.i)(Wi)) || void 0 === ui ? void 0 : ui.verdict) ? null : function(ii, ui) {
+         const Ui = Math.max(1, ii.windowMs / 1e3);
+         return ii.callbacks.filter((ii => {
+           let {
+             callback: ui
+           } = ii;
+           return ui !== Du.i
+ ... (24 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L106-L138` → after: `L519-L527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L519-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L519-L527) · [Before (L106-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L106-L138)

```diff
-     class RV {
-       lineAt(VV) {
-         if (VV < 0 || VV > this.length) throw new RangeError(`Invalid position ${VV} in document of length ${this.length}`);
-         return this.lineInner(VV, !1, 1, 0)
-       }
-       line(VV) {
-         if (VV < 1 || VV > this.lines) throw new RangeError(`Invalid line number ${VV} in ${this.lines}-line document`);
-         return this.lineInner(VV, !0, 1, 0)
-       }
-       replace(VV, GV, FV) {
-         [VV, GV] = AV(this, VV, GV);
-         let kV = [];
-         return this.decompose(0, VV, kV, 2), FV.length && FV.decompose(0, FV.length, kV, 3), this.decompose(GV, this.length, kV, 1), gV.from(kV, this.length - (GV - VV) + FV.length)
-       }
-       append(VV) {
-         return this.replace(this.length, this.length, VV)
- ... (17 more removed lines; see GitHub link above)
+ 
+     function Eu(ii) {
+       return ji.m.fromClass(class {
+         constructor(ui) {
+           this.view = ui, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = Vu(ui.state.field(nu)), this.unsubscribe = ii.source.subscribe((() => {
+             this.refresh()
+           })), this.clock = window.setInterval((() => {
+             this.refresh()
+           }), ru)
```

#### 14. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L140-L154` → after: `L529-L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L529-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L529-L536) · [Before (L140-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L140-L154)

```diff
-       }
-       iter() {
-         return new oV(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
-       }
-       iterRange(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
-         return new OV(this, VV, GV)
-       }
-       iterLines(VV, GV) {
-         let FV;
-         if (null == VV) FV = this.iter();
-         else {
-           null == GV && (GV = this.lines + 1);
-           let kV = this.line(VV).from;
-           FV = this.iterRange(kV, Math.max(kV, GV == this.lines + 1 ? this.length : GV <= 1 ? 0 : this.line(GV - 1).to))
+         refresh() {
+           let ui = Hu(ii);
+           const Ui = this.view.state.field(nu);
+           null === ui && null !== Ui ? (this.clearedAt ??= ii.now(), ii.now() - this.clearedAt < ku && (ui = Ui)) : this.clearedAt = null;
+           const ei = Vu(ui);
+           ei !== this.shown && (this.shown = ei, this.view.dispatch({
+             effects: ju.of(ui)
+           }))
```

#### 15. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L156-L159` → after: `L538-L545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L538-L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L538-L545) · [Before (L156-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L156-L159)

```diff
-         return new tV(FV)
-       }
-       toString() {
-         return this.sliceString(0)
+         destroy() {
+           this.unsubscribe(), window.clearInterval(this.clock)
+         }
+       })
+     }
+     class fu extends ji.n {
+       constructor(ii, ui) {
+         super(), this.text = ii, this.className = ui
```

#### 16. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L161-L163` → after: `L547-L548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L547-L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L547-L548) · [Before (L161-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L161-L163)

```diff
-       toJSON() {
-         let VV = [];
-         return this.flatten(VV), VV
+       eq(ii) {
+         return ii.text === this.text && ii.className === this.className
```

#### 17. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L165-L168` → after: `L550-L552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L550-L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L550-L552) · [Before (L165-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L165-L168)

```diff
-       constructor() {}
-       static of (VV) {
-         if (0 == VV.length) throw new RangeError("A document must have at least one line");
-         return 1 != VV.length || VV[0] ? VV.length <= 32 ? new eV(VV) : gV.from(eV.split(VV, [])) : RV.empty
+       toDOM() {
+         const ii = document.createElement("span");
+         return ii.className = this.className, ii.textContent = this.text, ii
```

#### 18. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L171-L178` → after: `L555-L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L555-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L555-L557) · [Before (L171-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L171-L178)

```diff
-     class eV extends RV {
-       constructor(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(VV) {
-           let GV = -1;
-           for (let FV of VV) GV += FV.length + 1;
-           return GV
-         }(VV);
-         super(), this.text = VV, this.length = GV
+     class Nu extends ji.n {
+       constructor(ii, ui) {
+         super(), this.title = ii, this.text = ui
```

#### 19. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L180-L181` → after: `L559-L560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L559-L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L559-L560) · [Before (L180-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L180-L181)

```diff
-       get lines() {
-         return this.text.length
+       eq(ii) {
+         return ii.title === this.title && ii.text === this.text
```

#### 20. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L183-L184` → after: `L562-L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L562-L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L562-L566) · [Before (L183-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L183-L184)

```diff
-       get children() {
-         return null
+       toDOM() {
+         const ii = document.createElement("div");
+         ii.className = "WhatRanWaitingBox";
+         const ui = document.createElement("strong");
+         return ui.textContent = this.title, ii.append(ui, ` ${this.text}`), ii
```

#### 21. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L186-L191` → after: `L568-L593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L568-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L568-L593) · [Before (L186-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L186-L191)

```diff
-       lineInner(VV, GV, FV, kV) {
-         for (let iV = 0;; iV++) {
-           let lV = this.text[iV],
-             fV = kV + lV.length;
-           if ((GV ? FV : fV) >= VV) return new qV(kV, fV, FV, lV);
-           kV = fV + 1, FV++
+     }
+ 
+     function yu(ii) {
+       let {
+         state: ui,
+         fresh: Ui,
+         errors: ei
+       } = ii;
+       return `WhatRan-${ui}${Ui?" WhatRanFresh":""}${ei>0?" WhatRanErrors":""}`
+     }
+ 
+     function Ku(ii, ui) {
+       let {
+         translate: Ui,
+         plainWords: ei
+       } = ui;
+ ... (10 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L193-L221` → after: `L595-L627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L595-L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L595-L627) · [Before (L193-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L193-L221)

```diff
-       }
-       decompose(VV, GV, FV, kV) {
-         let iV = VV <= 0 && GV >= this.length ? this : new eV(wV(this.text, VV, GV), Math.min(GV, this.length) - Math.max(0, VV));
-         if (1 & kV) {
-           let VV = FV.pop(),
-             GV = YV(iV.text, VV.text.slice(), 0, iV.length);
-           if (GV.length <= 32) FV.push(new eV(GV, VV.length + iV.length));
-           else {
-             let VV = GV.length >> 1;
-             FV.push(new eV(GV.slice(0, VV)), new eV(GV.slice(VV)))
-           }
-         } else FV.push(iV)
-       }
-       replace(VV, GV, FV) {
-         if (!(FV instanceof eV)) return super.replace(VV, GV, FV);
-         [VV, GV] = AV(this, VV, GV);
- ... (13 more removed lines; see GitHub link above)
+         of
+         function(ii, ui, Ui) {
+           const ei = new Map;
+           for (let Ri = ii.topNode.firstChild; null !== Ri; Ri = Ri.nextSibling)
+             for (const ii of Pu(Ri, ui)) {
+               const Wi = ui(ii.from, ii.to);
+               Ui.has(Wi) && (ei.delete(Wi), ei.set(Wi, {
+                 callback: Wi,
+                 from: Ri.from,
+                 to: Ri.to
+               }))
+             }
+           return [...ei.values()]
+         }((0, ci.lb)(ii), mi, new Set(Wi.keys()))) {
+         const ui = Wi.get(Ii),
+           ei = yu(ui),
+ ... (17 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L238-L258` → after: `L632-L717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L632-L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L632-L717) · [Before (L238-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L238-L258)

```diff
-     class gV extends RV {
-       constructor(VV, GV) {
-         super(), this.children = VV, this.length = GV, this.lines = 0;
-         for (let FV of VV) this.lines += FV.lines
-       }
-       lineInner(VV, GV, FV, kV) {
-         for (let iV = 0;; iV++) {
-           let lV = this.children[iV],
-             fV = kV + lV.length,
-             KV = FV + lV.lines - 1;
-           if ((GV ? KV : fV) >= VV) return lV.lineInner(VV, GV, FV, kV);
-           kV = fV + 1, FV = KV + 1
-         }
-       }
-       decompose(VV, GV, FV, kV) {
-         for (let iV = 0, lV = 0; lV <= GV && iV < this.children.length; iV++) {
- ... (5 more removed lines; see GitHub link above)
+ 
+     function cu(ii) {
+       return ki.G.define({
+         create: ui => Ku(ui, ii),
+         update: (ui, Ui) => Ui.state.field(nu) !== Ui.startState.field(nu, !1) || Ui.docChanged || (0, ci.lb)(Ui.state) !== (0, ci.lb)(Ui.startState) ? Ku(Ui.state, ii) : ui,
+         provide: ii => ji.i.lu.from(ii)
+       })
+     }
+     var ou = Ui(54783);
+     const Fu = "#e45649",
+       xu = "#383a42",
+       au = "#696c77",
+       Au = "#986801",
+       Mu = "#e5e5e6",
+       bu = "#fafafa",
+       Ju = "#eaeaeb",
+ ... (70 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L262-L273` → after: `L720-L823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L720-L823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L720-L823) · [Before (L262-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L262-L273)

```diff
-       }
-       replace(VV, GV, FV) {
-         if ([VV, GV] = AV(this, VV, GV), FV.lines < this.lines)
-           for (let kV = 0, iV = 0; kV < this.children.length; kV++) {
-             let lV = this.children[kV],
-               fV = iV + lV.length;
-             if (VV >= iV && GV <= fV) {
-               let KV = lV.replace(VV - iV, GV - iV, FV),
-                 yV = this.lines - lV.lines + KV.lines;
-               if (KV.lines < yV >> 4 && KV.lines > yV >> 6) {
-                 let iV = this.children.slice();
-                 return iV[kV] = KV, new gV(iV, this.length - (GV - VV) + FV.length)
+       }, {
+         dark: !1
+       }),
+       pu = ci.e.define([{
+         tag: ou.k.keyword,
+         color: "#a626a4"
+       }, {
+         tag: [ou.k.name, ou.k.deleted, ou.k.character, ou.k.propertyName, ou.k.macroName],
+         color: Fu
+       }, {
+         tag: [ou.k.function(ou.k.variableName), ou.k.labelName],
+         color: "#4078f2"
+       }, {
+         tag: [ou.k.color, ou.k.constant(ou.k.name), ou.k.standard(ou.k.name)],
+         color: Au
+       }, {
+ ... (88 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L275` → after: `L825-L848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L825-L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L825-L848) · [Before (L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L275)

```diff
-               return super.replace(iV, fV, KV)
+               of eU) {
+               if (!Ui && "explain" !== Ri) continue;
+               const mi = document.createElement("button");
+               mi.type = "button", mi.textContent = Wi, "change" !== Ri && (mi.title = iU.c, mi.dataset.asksAi = "true"), mi.addEventListener("mousedown", (ii => {
+                 ii.preventDefault()
+               })), mi.addEventListener("click", (() => {
+                 const Ui = ii.state.selection.main;
+                 if (Ui.empty) return;
+                 const ei = {
+                   action: Ri,
+                   path: ui,
+                   fromLine: ii.state.doc.lineAt(Ui.from).number,
+                   toLine: ii.state.doc.lineAt(Ui.to > Ui.from && ii.state.doc.lineAt(Ui.to).from === Ui.to ? Ui.to - 1 : Ui.to).number,
+                   text: ii.state.sliceDoc(Ui.from, Ui.to)
+                 };
+                 Hi.h.dS("WorldCodeAiSelection", ei), ii.dispatch({
+ ... (8 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L317-L323` → after: `L852-L860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L852-L860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L852-L860) · [Before (L317-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L317-L323)

```diff
-         let kV = Math.max(32, FV >> 5),
-           iV = kV << 1,
-           lV = kV >> 1,
-           fV = [],
-           KV = 0,
-           yV = -1,
-           IV = [];
+       }(Ui, ii, ui)))]
+     }
+     var WU = Ui(42552);
+     const mU = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
+       lU = {
+         n: "\n",
+         t: "\t",
+         r: "\r"
+       };
```

#### 27. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L325-L330` → after: `L862-L879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L862-L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L862-L879) · [Before (L325-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L325-L330)

```diff
-         function dV(VV) {
-           let GV;
-           if (VV.lines > iV && VV instanceof gV)
-             for (let FV of VV.children) dV(FV);
-           else VV.lines > lV && (KV > lV || !KV) ? (XV(), fV.push(VV)) : VV instanceof eV && KV && (GV = IV[IV.length - 1]) instanceof eV && VV.lines + GV.lines <= 32 ? (KV += VV.lines, yV += VV.length + 1, IV[IV.length - 1] = new eV(GV.text.concat(VV.text), GV.length + 1 + VV.le … [truncated]
-         }
+     function GU(ii, ui) {
+       const Ui = ii[ui];
+       let ei = "",
+         Ri = !1,
+         Wi = ui + 1;
+       for (; Wi < ii.length && ii[Wi] !== Ui && ("`" === Ui || "\n" !== ii[Wi]);)
+         if ("\\" !== ii[Wi]) "`" === Ui && "$" === ii[Wi] && "{" === ii[Wi + 1] && (Ri = !0), Ri || (ei += ii[Wi]), Wi++;
+         else {
+           var mi;
+           const ui = null !== (mi = ii[Wi + 1]) && void 0 !== mi ? mi : "";
+           var li;
+           Ri || (ei += null !== (li = lU[ui]) && void 0 !== li ? li : ui), Wi += 2
+         } return {
+         end: Wi + 1,
+         text: ei,
+         dynamic: Ri
+ ... (2 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L332-L333` → after: `L881-L918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L881-L918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L881-L918) · [Before (L332-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L332-L333)

```diff
-         function XV() {
-           0 != KV && (fV.push(1 == IV.length ? IV[0] : gV.from(IV, yV)), yV = -1, KV = IV.length = 0)
+     function IU(ii) {
+       const ui = [],
+         Ui = new Map,
+         ei = [];
+       let Ri = 1,
+         Wi = 0;
+       for (; Wi < ii.length;) {
+         const li = ii[Wi];
+         if ("\n" === li) Ri++, Wi++;
+         else if ("/" === li && "/" === ii[Wi + 1]) Wi = ii.indexOf("\n", Wi), Wi = -1 === Wi ? ii.length : Wi;
+         else if ("/" === li && "*" === ii[Wi + 1]) {
+           const ui = ii.indexOf("*/", Wi + 2),
+             Ui = -1 === ui ? ii.length : ui + 2;
+           Ri += ii.slice(Wi, Ui).split("\n").length - 1, Wi = Ui
+         } else if ("'" === li || '"' === li || "`" === li) {
+           const {
+ ... (22 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L335-L336` → after: `L920-L924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L920-L924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L920-L924) · [Before (L335-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L335-L336)

```diff
-         for (let MV of VV) dV(MV);
-         return XV(), 1 == fV.length ? fV[0] : new gV(fV, GV)
+       }
+       return {
+         code: ii,
+         logCalls: ui,
+         closingBrace: Ui
```

#### 30. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L341-L346` → after: `L929-L939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L929-L939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L929-L939) · [Before (L341-L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L341-L346)

```diff
-       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
-       for (let iV = 0, lV = 0, fV = !0; lV < VV.length && iV <= kV; lV++) {
-         let KV = VV[lV],
-           yV = iV + KV.length;
-         yV >= FV && (yV > kV && (KV = KV.slice(0, kV - iV)), iV < FV && (KV = KV.slice(FV - iV)), fV ? (GV[GV.length - 1] += KV, fV = !1) : GV.push(KV)), iV = yV + 1
+       const Ui = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${ei=ui,ei.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
+       var ei;
+       const Ri = [...ii.matchAll(Ui)];
+       if (1 !== Ri.length) return;
+       const {
+         index: Wi
+       } = Ri[0];
+       return {
+         line: ii.slice(0, Wi).split("\n").length,
+         index: Wi,
+         end: Wi + Ri[0][0].length
```

#### 31. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L351-L352` → after: `L943-L945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L943-L945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L943-L945) · [Before (L351-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L351-L352)

```diff
-     function wV(VV, GV, FV) {
-       return YV(VV, [""], GV, FV)
+     function SU(ii, ui) {
+       var Ui;
+       return null === (Ui = vU(ii, ui)) || void 0 === Ui ? void 0 : Ui.line
```

#### 32. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L354-L380` → after: `L947-L956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L947-L956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L947-L956) · [Before (L354-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L354-L380)

```diff
-     RV.empty = new eV([""], 0);
-     class oV {
-       constructor(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         this.dir = GV, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [VV], this.offsets = [GV > 0 ? 1 : (VV instanceof eV ? VV.text.length : VV.children.length) << 1]
-       }
-       nextInner(VV, GV) {
-         for (this.done = this.lineBreak = !1;;) {
-           let FV = this.nodes.length - 1,
-             kV = this.nodes[FV],
-             iV = this.offsets[FV],
-             lV = iV >> 1,
-             fV = kV instanceof eV ? kV.text.length : kV.children.length;
-           if (lV == (GV > 0 ? fV : 0)) {
-             if (0 == FV) return this.done = !0, this.value = "", this;
-             GV > 0 && this.offsets[FV - 1]++, this.nodes.pop(), this.offsets.pop()
- ... (11 more removed lines; see GitHub link above)
+ 
+     function PU(ii, ui) {
+       const Ui = vU(ii.code, ui);
+       if (!Ui) return;
+       const ei = ii.code.indexOf("\n", ii.code.indexOf("\n", Ui.end) + 1),
+         Ri = -1 === ei ? ii.code.length : ei;
+       for (const [Wi, mi] of ii.closingBrace)
+         if (Wi >= Ui.end && Wi < Ri) return {
+           from: Wi,
+           to: mi
```

#### 33. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L388-L408` → after: `L959-L973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L959-L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L959-L973) · [Before (L388-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L388-L408)

```diff
-     class OV {
-       constructor(VV, GV, FV) {
-         this.value = "", this.done = !1, this.cursor = new oV(VV, GV > FV ? -1 : 1), this.pos = GV > FV ? VV.length : 0, this.from = Math.min(GV, FV), this.to = Math.max(GV, FV)
-       }
-       nextInner(VV, GV) {
-         if (GV < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
-         VV += Math.max(0, GV < 0 ? this.pos - this.to : this.from - this.pos);
-         let FV = GV < 0 ? this.pos - this.from : this.to - this.pos;
-         VV > FV && (VV = FV), FV -= VV;
-         let {
-           value: kV
-         } = this.cursor.next(VV);
-         return this.pos += (kV.length + VV) * GV, this.value = kV.length <= FV ? kV : GV < 0 ? kV.slice(kV.length - FV) : kV.slice(0, FV), this.done = !this.value, this
-       }
-       next() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
- ... (5 more removed lines; see GitHub link above)
+ 
+     function DU(ii, ui, Ui, ei) {
+       const Ri = new Map;
+       for (const mi of new Set([...ei, Ui])) {
+         const ui = PU(ii, mi);
+         ui && Ri.set(mi, ui)
+       }
+       if (Ui !== Du.i && !Ri.has(Ui)) return;
+       const Wi = ii.logCalls.filter((ii => {
+         if (null !== ii.literal && !ui.startsWith(`"${ii.literal}`)) return !1;
+         for (const [ui, ei] of Ri)
+           if (ui !== Ui && ii.pos > ei.from && ii.pos < ei.to) return !1;
+         return !0
+       }));
+       return 1 === Wi.length ? Wi[0].line : void 0
```

#### 34. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L410-L425` → after: `L975-L979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L975-L979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L975-L979) · [Before (L410-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L410-L425)

```diff
-     class tV {
-       constructor(VV) {
-         this.inner = VV, this.afterBreak = !0, this.value = "", this.done = !1
-       }
-       next() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           {
-             done: GV,
-             lineBreak: FV,
-             value: kV
-           } = this.inner.next(VV);
-         return GV && this.afterBreak ? (this.value = "", this.afterBreak = !1) : GV ? (this.done = !0, this.value = "") : FV ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = kV, this.afterBreak = !1), this
-       }
-       get lineBreak() {
-         return !1
-       }
+ 
+     function ZU(ii) {
+       var ui;
+       const Ui = ii.runs.at(-1);
+       return "pending" === (null === Ui || void 0 === Ui ? void 0 : Ui.verdict) ? null : null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.id) && void 0 !== ui ? ui : 0
```

#### 35. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L427-L438` → after: `L981-L983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L981-L983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L981-L983) · [Before (L427-L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L427-L438)

```diff
-     "undefined" != typeof Symbol && (RV.prototype[Symbol.iterator] = function() {
-       return this.iter()
-     }, oV.prototype[Symbol.iterator] = OV.prototype[Symbol.iterator] = tV.prototype[Symbol.iterator] = function() {
-       return this
-     });
-     class qV {
-       constructor(VV, GV, FV, kV) {
-         this.from = VV, this.to = GV, this.number = FV, this.text = kV
-       }
-       get length() {
-         return this.to - this.from
-       }
+ 
+     function XU(ii, ui) {
+       return "notStarted" === ii.kind || "notStarted" !== (null === ui || void 0 === ui ? void 0 : ui.verdict) && ("error" === ii.kind || "log" === ii.kind)
```

#### 36. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L442` → after: `L987-L1001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L987-L1001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L987-L1001) · [Before (L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L442)

```diff
-       return [GV = Math.max(0, Math.min(VV.length, GV)), Math.max(GV, Math.min(VV.length, FV))]
+       const ei = (0, Du.q)(ii.kind);
+       return {
+         line: ui,
+         kind: ei ? "error" : "log",
+         anchor: Ui,
+         ...void 0 !== ii.callback ? {
+           callback: ii.callback
+         } : {},
+         text: ei ? (0, WU.d)(ii.text).text : ii.text,
+         raw: ii.text,
+         count: ii.count,
+         lastAt: ii.lastAt,
+         emptyValue: ei && /\b(?:undefined|null)\b/.test(ii.text),
+         entryIds: [ii.id]
+       }
```

#### 37. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L445-L446` → after: `L1004-L1005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1004-L1005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1004-L1005) · [Before (L445-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L445-L446)

```diff
-     function TV(VV, GV) {
-       return yV(VV, GV, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
+     function zU(ii) {
+       return ("error" === ii.kind ? 2 : 0) + ("line" === ii.anchor ? 1 : 0)
```

#### 38. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L449-L451` → after: `L1008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1008) · [Before (L449-L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L449-L451)

```diff
-     function cV(VV, GV) {
-       let FV = VV.charCodeAt(GV);
-       if (!((kV = FV) >= 55296 && kV < 56320) || GV + 1 == VV.length) return FV;
+     function YU(ii, ui, Ui, ei) {
```

#### 39. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L453-L456` → after: `L1010-L1046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1010-L1046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1010-L1046) · [Before (L453-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L453-L456)

```diff
-       let iV = VV.charCodeAt(GV + 1);
-       return function(VV) {
-         return VV >= 56320 && VV < 57344
-       }(iV) ? iV - 56320 + (FV - 55296 << 10) + 65536 : FV
+       const Wi = ii.runs.at(-1),
+         mi = null !== (Ri = null === Wi || void 0 === Wi ? void 0 : Wi.callbacks) && void 0 !== Ri ? Ri : [],
+         li = new Map,
+         Gi = ii => {
+           const ui = li.get(ii.line);
+           li.set(ii.line, ui ? function(ii, ui) {
+             const [Ui, ei] = zU(ui) > zU(ii) || zU(ui) === zU(ii) && ui.lastAt >= ii.lastAt ? [ui, ii] : [ii, ui];
+             return {
+               ...Ui,
+               count: Ui.kind === ei.kind ? Ui.count + ei.count : Ui.count,
+               lastAt: Math.max(Ui.lastAt, ei.lastAt),
+               entryIds: [...Ui.entryIds, ...ei.entryIds]
+             }
+           }(ui, ii) : ii)
+         };
+       let Ii;
+ ... (21 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L459-L460` → after: `L1049-L1050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1049-L1050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1049-L1050) · [Before (L459-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L459-L460)

```diff
-     function pV(VV) {
-       return VV <= 65535 ? String.fromCharCode(VV) : (VV -= 65536, String.fromCharCode(55296 + (VV >> 10), 56320 + (1023 & VV)))
+     function dU(ii, ui) {
+       return (0, Iu.C)(du.d.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${ii}`, ui)
```

#### 41. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L463-L464` → after: `L1053-L1055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1053-L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1053-L1055) · [Before (L463-L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L463-L464)

```diff
-     function aV(VV) {
-       return VV < 65536 ? 1 : 2
+     function sU(ii, ui, Ui) {
+       const ei = document.createElement(ii);
+       return ei.className = ui, Ui.appendChild(ei), ei
```

#### 42. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L472` → after: `L1059-L1121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1059-L1121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1059-L1121) · [Before (L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L472)

```diff
-         this.sections = VV
+         this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
+         const ui = sU("div", "cm-codeNotePopoverHeader", this.dom);
+         this.title = sU("strong", "cm-codeNotePopoverTitle", ui);
+         const Ui = sU("button", "cm-codeNotePopoverClose", ui);
+         Ui.type = "button", Ui.textContent = "\xd7", Ui.setAttribute("aria-label", dU("close")), Ui.addEventListener("mousedown", (ii => {
+           ii.preventDefault()
+         })), Ui.addEventListener("click", ii), this.value = sU("pre", "cm-codeNotePopoverValue", this.dom), this.count = sU("div", "cm-codeNotePopoverCount", this.dom), this.where = sU("div", "cm-codeNotePopoverWhere", this.dom), this.stale = sU("div", "cm-codeNotePopoverStale",  … [truncated]
+       }
+       show(ii) {
+         var ui;
+         const Ui = "error" === ii.kind;
+         this.dom.classList.toggle("cm-codeNotePopoverError", Ui), this.title.textContent = Ui ? ii.text : dU("logTitle"), this.value.hidden = Ui, this.value.textContent = Ui ? "" : ii.text, this.count.hidden = ii.count < 2, this.count.textContent = dU(Ui ? "happened" : "printed", … [truncated]
+           count: String(ii.count)
+         }), this.where.textContent = dU(function(ii) {
+           return "log" === ii.kind ? "whereLog" : "callback" === ii.anchor ? "whereCallback" : ii.emptyValue ? "whereEmpty" : "whereLine"
+         }(ii), {
+ ... (47 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L474-L564` → after: `L1123-L1143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1123-L1143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1123-L1143) · [Before (L474-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L474-L564)

```diff
-       get length() {
-         let VV = 0;
-         for (let GV = 0; GV < this.sections.length; GV += 2) VV += this.sections[GV];
-         return VV
-       }
-       get newLength() {
-         let VV = 0;
-         for (let GV = 0; GV < this.sections.length; GV += 2) {
-           let FV = this.sections[GV + 1];
-           VV += FV < 0 ? this.sections[GV] : FV
-         }
-         return VV
-       }
-       get empty() {
-         return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
-       }
- ... (75 more removed lines; see GitHub link above)
+       eq(ii) {
+         const [ui, Ui] = [this.note, ii.note];
+         return ui.line === Ui.line && ui.kind === Ui.kind && ui.anchor === Ui.anchor && ui.text === Ui.text && ui.count === Ui.count && ui.stale === Ui.stale
+       }
+       toDOM() {
+         const {
+           note: ii
+         } = this, ui = document.createElement("span");
+         ui.className = `cm-codeNoteChip cm-codeNote-${ii.kind}`, ui.classList.toggle("cm-codeNoteSomewhere", "callback" === ii.anchor), ui.classList.toggle("cm-codeNoteStale", ii.stale), ui.setAttribute("role", "button"), ui.title = ii.text;
+         const Ui = document.createElement("span");
+         if (Ui.className = "cm-codeNoteChipText", Ui.textContent = function(ii) {
+             return "log" === ii.kind ? ii.text : (0, WU.d)(ii.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
+           }(ii), ui.appendChild(Ui), ii.count > 1) {
+           const Ui = document.createElement("span");
+           Ui.className = "cm-codeNoteChipCount", Ui.textContent = `\xd7${ii.count}`, ui.appendChild(Ui)
+         }
+ ... (5 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L567-L693` → after: `L1146-L1148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1146-L1148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1146-L1148) · [Before (L567-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L567-L693)

```diff
-     class CV extends DV {
-       constructor(VV, GV) {
-         super(VV), this.inserted = GV
-       }
-       apply(VV) {
-         if (this.length != VV.length) throw new RangeError("Applying change set to a document with the wrong length");
-         return EV(this, ((GV, FV, kV, iV, lV) => VV = VV.replace(kV, kV + (FV - GV), lV)), !1), VV
-       }
-       mapDesc(VV) {
-         return uV(this, VV, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
-       }
-       invert(VV) {
-         let GV = this.sections.slice(),
-           FV = [];
-         for (let kV = 0, iV = 0; kV < GV.length; kV += 2) {
-           let lV = GV[kV],
- ... (111 more removed lines; see GitHub link above)
+     class nU extends ji.j {
+       constructor(ii) {
+         super(), this.note = ii
```

#### 45. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L695-L696` → after: `L1150-L1152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1150-L1152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1150-L1152) · [Before (L695-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L695-L696)

```diff
-       static createSet(VV, GV) {
-         return new CV(VV, GV)
+       eq(ii) {
+         var ui, Ui, ei, Ri, Wi, mi;
+         return (null === (ui = this.note) || void 0 === ui ? void 0 : ui.kind) === (null === (Ui = ii.note) || void 0 === Ui ? void 0 : Ui.kind) && (null === (ei = this.note) || void 0 === ei ? void 0 : ei.anchor) === (null === (Ri = ii.note) || void 0 === Ri ? void 0 : Ri.anchor … [truncated]
```

#### 46. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L698-L713` → after: `L1154-L1159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1154-L1159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1154-L1159) · [Before (L698-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L698-L713)

```diff
-     }
- 
-     function UV(VV, GV, FV) {
-       let kV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       if (0 == GV && FV <= 0) return;
-       let iV = VV.length - 2;
-       iV >= 0 && FV <= 0 && FV == VV[iV + 1] ? VV[iV] += GV : iV >= 0 && 0 == GV && 0 == VV[iV] ? VV[iV + 1] += FV : kV ? (VV[iV] += GV, VV[iV + 1] += FV) : VV.push(GV, FV)
-     }
- 
-     function JV(VV, GV, FV) {
-       if (0 == FV.length) return;
-       let kV = GV.length - 2 >> 1;
-       if (kV < VV.length) VV[VV.length - 1] = VV[VV.length - 1].append(FV);
-       else {
-         for (; VV.length < kV;) VV.push(RV.empty);
-         VV.push(FV)
+       toDOM() {
+         const ii = document.createElement("span"),
+           {
+             note: ui
+           } = this;
+         return ii.className = ui ? `cm-codeNoteDot cm-codeNote-${ui.kind}` : "cm-codeNoteDot", ii.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === ui || void 0 === ui ? void 0 : ui.anchor)), ii.classList.toggle("cm-codeNoteStale", !0 === (null === ui || void 0 == … [truncated]
```

#### 47. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L718-L731` → after: `L1164-L1241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1164-L1241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1164-L1241) · [Before (L718-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L718-L731)

```diff
-       let kV = VV.inserted;
-       for (let iV = 0, lV = 0, fV = 0; fV < VV.sections.length;) {
-         let KV = VV.sections[fV++],
-           yV = VV.sections[fV++];
-         if (yV < 0) iV += KV, lV += KV;
-         else {
-           let IV = iV,
-             dV = lV,
-             XV = RV.empty;
-           for (; IV += KV, dV += yV, yV && kV && (XV = XV.append(kV[fV - 2 >> 1])), !(FV || fV == VV.sections.length || VV.sections[fV + 1] < 0);) KV = VV.sections[fV++], yV = VV.sections[fV++];
-           GV(iV, IV, lV, dV, XV), iV = IV, lV = dV
-         }
-       }
-     }
+       var ei;
+       if (!ui.errors && !ui.logs) return [];
+       const Ri = null !== (ei = qU.get(Ui)) && void 0 !== ei ? ei : new Map;
+       qU.set(Ui, Ri);
+       const Wi = ki.G.define({
+           create(ei) {
+             const Wi = Ui.getState(),
+               mi = ZU(Wi),
+               li = Ri.get(ii),
+               Gi = {
+                 ran: ei.doc,
+                 changes: ki.ChangeSet.empty(ei.doc.length),
+                 lostEdits: !1
+               };
+             let Ii = Gi;
+             li && li.runKey === mi && (Ii = li.changes.apply(li.ran).eq(ei.doc) ? li : {
+ ... (62 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L733-L768` → after: `L1243-L1258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1243-L1258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1243-L1258) · [Before (L733-L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L733-L768)

```diff
-     function uV(VV, GV, FV) {
-       let kV = [],
-         iV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
-         lV = new ZV(VV),
-         fV = new ZV(GV),
-         KV = 0;
-       for (let yV = -1;;) {
-         if (++KV > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
-         if (lV.done && fV.len || fV.done && lV.len) throw new Error("Mismatched change set lengths");
-         if (-1 == lV.ins && -1 == fV.ins) {
-           let VV = Math.min(lV.len, fV.len);
-           UV(kV, VV, -1), lV.forward(VV), fV.forward(VV)
-         } else if (fV.ins >= 0 && (lV.ins < 0 || yV == lV.i || 0 == lV.off && (fV.len < lV.len || fV.len == lV.len && !FV))) {
-           let VV = fV.len;
-           for (UV(kV, fV.ins, -1); VV;) {
-             if (++KV > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
- ... (20 more removed lines; see GitHub link above)
+       function li(ii) {
+         let ui = mi.get(ii);
+         return ui || (ui = ui => {
+           const Ui = new OU((() => {
+               ui.dispatch({
+                 effects: gU.of(null)
+               })
+             })),
+             ei = ui => {
+               const ei = ui.field(Wi).placed.find((ui => ui.line === ii));
+               ei && Ui.show(ei)
+             };
+           return ei(ui.state), {
+             dom: Ui.dom,
+             update: ii => {
+               ei(ii.state)
```

#### 49. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L773-L877` → after: `L1274-L1276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1274-L1276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1274-L1276) · [Before (L773-L877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L773-L877)

```diff
-       }
-     }
- 
-     function rV(VV, GV) {
-       let FV = [],
-         kV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
-         iV = new ZV(VV),
-         lV = new ZV(GV),
-         fV = 0;
-       for (let KV = !1;;) {
-         if (++fV > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
-         if (iV.done && lV.done) return kV ? CV.createSet(FV, kV) : DV.create(FV);
-         if (0 == iV.ins) UV(FV, iV.len, 0, KV), iV.next();
-         else if (0 != lV.len || lV.done) {
-           if (iV.done || lV.done) throw new Error("Mismatched change set lengths");
-           {
- ... (89 more removed lines; see GitHub link above)
+         update(ui) {
+           const Ui = ui.state.field(Wi);
+           (ui.docChanged || ui.viewportChanged || ui.startState.field(Wi) !== Ui) && (this.lu = this.chips()), ui.docChanged && this.schedule(), Ri.set(ii, Ui)
```

#### 50. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L879-L921` → after: `L1278-L1280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1278-L1280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1278-L1280) · [Before (L879-L921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L879-L921)

```diff
-       }
-       static fromJSON(VV) {
-         if (!VV || "number" != typeof VV.anchor || "number" != typeof VV.head) throw new RangeError("Invalid JSON representation for SelectionRange");
-         return vV.range(VV.anchor, VV.head)
-       }
-       static create(VV, GV, FV) {
-         return new WV(VV, GV, FV)
-       }
-     }
-     class vV {
-       constructor(VV, GV) {
-         this.ranges = VV, this.mainIndex = GV
-       }
-       map(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
-         return VV.empty ? this : vV.create(this.ranges.map((FV => FV.map(VV, GV))), this.mainIndex)
- ... (27 more removed lines; see GitHub link above)
+         destroy() {
+           var ii;
+           window.clearTimeout(null !== (ii = this.timer) && void 0 !== ii ? ii : void 0), this.unsubscribe()
```

#### 51. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L923-L938` → after: `L1282-L1298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1282-L1298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1282-L1298) · [Before (L923-L938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L923-L938)

```diff
-       }
-       static fromJSON(VV) {
-         if (!VV || !Array.isArray(VV.ranges) || "number" != typeof VV.main || VV.main >= VV.ranges.length) throw new RangeError("Invalid JSON representation for EditorSelection");
-         return new vV(VV.ranges.map((VV => WV.fromJSON(VV))), VV.main)
-       }
-       static single(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV;
-         return new vV([vV.range(VV, GV)], 0)
-       }
-       static create(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         if (0 == VV.length) throw new RangeError("A selection needs at least one range");
-         for (let FV = 0, kV = 0; kV < VV.length; kV++) {
-           let iV = VV[kV];
-           if (iV.empty ? iV.from <= FV : iV.from < FV) return vV.normalized(VV.slice(), GV);
-           FV = iV.to
+         chips() {
+           const {
+             state: ii
+           } = this.view, ui = [... function(ii, ui, Ui) {
+             const ei = ii.filter(ui).sort(((ii, ui) => zU(ui) - zU(ii) || ii.line - ui.line));
+             return new Set(ei.slice(0, Ui))
+           }(ii.field(Wi).placed, (ui => {
+             const {
+               from: Ui,
+               to: ei
+             } = ii.doc.line(ui.lineNow);
+             return this.view.Kui.some((ii => ii.from <= ei && ii.to >= Ui))
+           }), tU)].map((ui => ji.b.widget({
+             widget: new jU(ui, this.toggle),
+             side: 1
+           }).range(ii.doc.line(ui.lineNow).to)));
+ ... (1 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L940-L963` → after: `L1300-L1303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1300-L1303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1300-L1303) · [Before (L940-L963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L940-L963)

```diff
-         return new vV(VV, GV)
-       }
-       static cursor(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           FV = arguments.length > 2 ? arguments[2] : void 0,
-           kV = arguments.length > 3 ? arguments[3] : void 0;
-         return WV.create(VV, VV, (0 == GV ? 0 : GV < 0 ? 8 : 16) | (null == FV ? 7 : Math.min(6, FV)) | (null !== kV && void 0 !== kV ? kV : 16777215) << 6)
-       }
-       static range(VV, GV, FV, kV, iV) {
-         let lV = (null !== FV && void 0 !== FV ? FV : 16777215) << 6 | (null == kV ? 7 : Math.min(6, kV));
-         return iV || VV == GV || (iV = GV < VV ? 1 : -1), GV < VV ? WV.create(GV, VV, 48 | lV) : WV.create(VV, GV, (iV ? iV < 0 ? 8 : 16 : 0) | lV)
-       }
-       static normalized(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           FV = VV[GV];
-         VV.sort(((VV, GV) => VV.from - GV.from)), GV = VV.indexOf(FV);
- ... (8 more removed lines; see GitHub link above)
+         schedule() {
+           null === this.timer && (this.timer = window.setTimeout((() => {
+             this.timer = null, this.refresh()
+           }), TU))
```

#### 53. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L965-L1034` → after: `L1305-L1344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1305-L1344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1305-L1344) · [Before (L965-L1034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L965-L1034)

```diff
-         return new vV(VV, GV)
-       }
-     }
- 
-     function SV(VV, GV) {
-       for (let FV of VV.ranges)
-         if (FV.to > GV) throw new RangeError("Selection points outside of document")
-     }
-     let PV = 0;
-     class HV {
-       constructor(VV, GV, FV, kV, iV) {
-         this.combine = VV, this.compareInput = GV, this.compare = FV, this.isStatic = kV, this.id = PV++, this.default = VV([]), this.extensions = "function" == typeof iV ? iV(this) : iV
-       }
-       get reader() {
-         return this
-       }
- ... (54 more removed lines; see GitHub link above)
+         refresh() {
+           const ei = Ui.getState(),
+             Ri = ZU(ei),
+             mi = this.view.state.field(Wi),
+             li = Ri !== mi.runKey && null !== mi.runKey ? this.view.state.doc : mi.ran,
+             Gi = null === Ri ? [] : YU(ei, ii, li.toString(), ui);
+           Ri === mi.runKey && kU(Gi) === kU(mi.notes) || this.view.dispatch({
+             effects: hU.of({
+               runKey: Ri,
+               notes: Gi
+             })
+           })
+         }
+       }, {
+         provide: ii => ji.i.lu.of((ui => {
+           var Ui, ei;
+ ... (24 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L1037` → after: `L1347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1347) · [Before (L1037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L1037)

```diff
-       }
+       })]
```

#### 55. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L1041-L1044` → after: `L1352-L1354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1352-L1354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1352-L1354) · [Before (L1041-L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L1041-L1044)

```diff
-       if (VV.length != GV.length) return !1;
-       for (let kV = 0; kV < VV.length; kV++)
-         if (!FV(VV[kV], GV[kV])) return !1;
-       return !0
+       const ei = Ui || "\n",
+         Ri = ii.getSourceFile(ui);
+       (null === Ri || void 0 === Ri ? void 0 : Ri.text) !== ei && (Ri && ii.deleteFile(ui), ii.createFile(ui, ei))
```

#### 56. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L1048-L1085` → after: `L1359-L1374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1359-L1374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1359-L1374) · [Before (L1048-L1085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L1048-L1085)

```diff
-       let FV = !1;
-       for (let kV of GV) 1 & IG(VV, kV) && (FV = !0);
-       return FV
-     }
- 
-     function zV(VV, GV, FV) {
-       let kV = FV.map((GV => VV[GV.id])),
-         iV = FV.map((VV => VV.type)),
-         lV = kV.filter((VV => !(1 & VV))),
-         fV = VV[GV.id] >> 1;
- 
-       function KV(VV) {
-         let FV = [];
-         for (let GV = 0; GV < kV.length; GV++) {
-           let lV = dG(VV, kV[GV]);
-           if (2 == iV[GV])
- ... (22 more removed lines; see GitHub link above)
+       let Ui;
+       const ei = new Map;
+       return Ri => {
+         var Wi, mi, li;
+         null === (Wi = Ui) || void 0 === Wi || Wi.disconnect(), Ui = new KU;
+         const Gi = Ui.whenVisible,
+           Ii = ii.languageService.getCompletionsAtPosition(ui, Ri.pos, {}),
+           vi = ii.getSourceFile(ui);
+         if (!Ii) return {
+           from: Ri.pos,
+           options: []
+         };
+         let Si = null !== (mi = null === (li = Ii.optionalReplacementSpan) || void 0 === li ? void 0 : li.start) && void 0 !== mi ? mi : Ri.pos;
+         if (!Ii.optionalReplacementSpan) {
+           const ii = Ri.state.doc.sliceString(0, Ri.pos);
+           for (; Si > 0 && /[\w$]/.test(ii[Si - 1]);) Si--
```

#### 57. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L1087-L1105` → after: `L1376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1376) · [Before (L1087-L1105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L1087-L1105)

```diff
-       }
-     }
-     const bV = HV.define({
-       static: !0
-     });
-     class hV {
-       constructor(VV, GV, FV, kV, iV) {
-         this.id = VV, this.createF = GV, this.updateF = FV, this.compareF = kV, this.spec = iV, this.provides = void 0
-       }
-       static define(VV) {
-         let GV = new hV(PV++, VV.create, VV.update, VV.compare || ((VV, GV) => VV === GV), VV);
-         return VV.provide && (GV.provides = VV.provide(GV)), GV
-       }
-       create(VV) {
-         let GV = VV.facet(bV).find((VV => VV.field == this));
-         return ((null === GV || void 0 === GV ? void 0 : GV.create) || this.createF)(VV)
- ... (3 more removed lines; see GitHub link above)
+         const Pi = Ii.entries.filter((ii => ii.kind !== Xi().ScriptElementKind.warning));
```

#### 58. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L1107-L1117` → after: `L1378-L1412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1378-L1412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1378-L1412) · [Before (L1107-L1117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L1107-L1117)

```diff
-           create: VV => (VV.values[GV] = this.create(VV), 1),
-           update: (VV, FV) => {
-             let kV = VV.values[GV],
-               iV = this.updateF(kV, FV);
-             return this.compareF(kV, iV) ? 0 : (VV.values[GV] = iV, 1)
-           },
-           reconfigure: (VV, FV) => {
-             let kV, iV = VV.facet(bV),
-               lV = FV.facet(bV);
-             return (kV = iV.find((VV => VV.field == this))) && kV != lV.find((VV => VV.field == this)) ? (VV.values[GV] = kV.create(VV), 1) : null != FV.config.address[this.id] ? (VV.values[GV] = FV.field(this), 0) : (VV.values[GV] = this.create(VV), 1)
-           }
+           from: Si,
+           options: Pi.map((Ui => {
+             var Wi, mi, li, Ii;
+             const Pi = null !== (Wi = null === (mi = Ui.replacementSpan) || void 0 === mi ? void 0 : mi.start) && void 0 !== Wi ? Wi : Si,
+               Di = Ui.replacementSpan ? Ui.replacementSpan.start + Ui.replacementSpan.length : Ri.pos,
+               Zi = null !== (li = Ui.insertText) && void 0 !== li ? li : Ui.name;
+             let Qi;
+             const zi = () => (Qi || ii.getSourceFile(ui) !== vi || (Qi = ii.languageService.getCompletionEntryDetails(ui, Ri.pos, Ui.name, {}, Ui.source, {}, Ui.data)), Qi),
+               Yi = {
+                 label: Ui.name,
+                 info: () => {
+                   var ii;
+                   const ui = Xi().displayPartsToString(null === (ii = zi()) || void 0 === ii ? void 0 : ii.documentation);
+                   return ui ? document.createTextNode(ui) : null
+                 },
+                 apply: ii => {
+ ... (19 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L1139-L1166` → after: `L1417-L1428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1417-L1428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1417-L1428) · [Before (L1139-L1166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L1139-L1166)

```diff
-       highest: kG(0),
-       high: kG(FG),
-       default: kG(GG),
-       low: kG(VG),
-       lowest: kG(QV)
-     };
-     class lG {
-       constructor(VV, GV) {
-         this.inner = VV, this.prec = GV
-       }
-     }
-     class fG {
-       of(VV) {
-         return new KG(this, VV)
-       }
-       reconfigure(VV) {
- ... (12 more removed lines; see GitHub link above)
+       position: 80,
+       render(ii) {
+         const ui = fU.get(ii);
+         if (!ui) return null;
+         const Ui = document.createElement("span");
+         return Ui.className = "cm-completionDetail", Ui.textContent = ui.knownType.get(ui.typeKey) || "\xa0", ui.whenVisible(Ui, (() => {
+           const ii = ui.details();
+           if (ii) {
+             const ei = Xi().displayPartsToString(ii.displayParts);
+             ui.knownType.set(ui.typeKey, ei), Ui.textContent = ei || "\xa0"
+           }
+         })), Ui
```

#### 60. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L1168` → after: `L1430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1430) · [Before (L1168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L1168)

```diff
-     }
+     };
```

#### 61. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L1170-L1232` → after: `L1432-L1436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1432-L1436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1432-L1436) · [Before (L1170-L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L1170-L1232)

```diff
-       constructor(VV, GV, FV, kV, iV, lV) {
-         for (this.base = VV, this.compartments = GV, this.dynamicSlots = FV, this.address = kV, this.staticValues = iV, this.facets = lV, this.statusTemplate = []; this.statusTemplate.length < FV.length;) this.statusTemplate.push(0)
-       }
-       staticFacet(VV) {
-         let GV = this.address[VV.id];
-         return null == GV ? VV.default : this.staticValues[GV >> 1]
-       }
-       static resolve(VV, GV, FV) {
-         let kV = [],
-           iV = Object.create(null),
-           lV = new Map;
-         for (let XV of function(VV, GV, FV) {
-             let kV = [
-                 [],
-                 [],
-                 [],
- ... (47 more removed lines; see GitHub link above)
+       constructor() {
+         this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((ii => {
+           for (const ei of ii) {
+             var ui, Ui;
+             if (ei.isIntersecting) null === (ui = this.observer) || void 0 === ui || ui.unobserve(ei.target), null === (Ui = this.callbacks.get(ei.target)) || void 0 === Ui || Ui()
```

#### 62. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L1238` → after: `L1442-L1456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1442-L1456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1442-L1456) · [Before (L1238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L1238)

```diff
-     }
+       disconnect() {
+         var ii;
+         null === (ii = this.observer) || void 0 === ii || ii.disconnect()
+       }
+     }
+     var cU = Ui(1366);
+     const oU = new Set(["(", "{", "[", "<"]),
+       FU = new Set([")", "}", "]", ">"]),
+       xU = {
+         text: "var(--codeTooltipText, white)",
+         parameterName: "var(--codeTooltipParameterName, orange)",
+         parameter: "var(--codeTooltipParameter, cyan)",
+         suffix: "var(--codeTooltipSuffix, pink)",
+         docs: "var(--codeTooltipDocs, gray)"
+       };
```

#### 63. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L1240-L1249` → after: `L1458-L1459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1458-L1459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1458-L1459) · [Before (L1240-L1249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L1240-L1249)

```diff
-     function IG(VV, GV) {
-       if (1 & GV) return 2;
-       let FV = GV >> 1,
-         kV = VV.status[FV];
-       if (4 == kV) throw new Error("Cyclic dependency between fields and/or facets");
-       if (2 & kV) return kV;
-       VV.status[FV] = 4;
-       let iV = VV.computeSlot(VV, VV.config.dynamicSlots[FV]);
-       return VV.status[FV] = 2 | iV
-     }
+     function aU(ii) {
+       let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
```

#### 64. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L1251-L1309` → after: `L1461-L1472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1461-L1472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1461-L1472) · [Before (L1251-L1309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L1251-L1309)

```diff
-     function dG(VV, GV) {
-       return 1 & GV ? VV.config.staticValues[GV >> 1] : VV.values[GV >> 1]
-     }
-     const XG = HV.define(),
-       MG = HV.define({
-         combine: VV => VV.some((VV => VV)),
-         static: !0
-       }),
-       LG = HV.define({
-         combine: VV => VV.length ? VV[0] : void 0,
-         static: !0
-       }),
-       jG = HV.define(),
-       RG = HV.define(),
-       eG = HV.define(),
-       gG = HV.define({
- ... (43 more removed lines; see GitHub link above)
+       function Ui(ii, ui) {
+         let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const ei = [];
+         for (const Ri of ii) {
+           let ii;
+           ii = "punctuation" === Ri.kind ? xU.text : "parameterName" === Ri.kind ? xU.parameterName : ui, ei.push({
+             str: Ri.text,
+             style: {
+               color: ii,
+               opacity: Ui ? .5 : void 0
+             }
+           })
```

#### 65. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L1313-L1355` → after: `L1476-L1482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1476-L1482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1476-L1482) · [Before (L1313-L1355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L1313-L1355)

```diff
-     }
-     OG.reconfigure = OG.define(), OG.appendConfig = OG.define();
-     class tG {
-       constructor(VV, GV, FV, kV, iV, lV) {
-         this.startState = VV, this.changes = GV, this.selection = FV, this.effects = kV, this.annotations = iV, this.scrollIntoView = lV, this._doc = null, this._state = null, FV && SV(FV, GV.newLength), iV.some((VV => VV.type == tG.time)) || (this.annotations = iV.concat(tG.time … [truncated]
-       }
-       static create(VV, GV, FV, kV, iV, lV) {
-         return new tG(VV, GV, FV, kV, iV, lV)
-       }
-       get newDoc() {
-         return this._doc || (this._doc = this.changes.apply(this.startState.doc))
-       }
-       get newSelection() {
-         return this.selection || this.startState.selection.map(this.changes)
-       }
-       get state() {
- ... (27 more removed lines; see GitHub link above)
+       const ei = [];
+       if (ei.push(...Ui(ii.prefixDisplayParts, xU.text)), ii.parameters.length > 0) {
+         ei.push("\n");
+         for (let Ri = 0; Ri < ii.parameters.length; Ri++) {
+           const Wi = ii.parameters[Ri];
+           ei.push("\t"), ei.push(...Ui(Wi.displayParts, xU.parameter, null !== ui && Ri !== ui)), ei.push("\n")
+         }
```

#### 66. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L1359-L1368` → after: `L1494-L1495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1494-L1495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1494-L1495) · [Before (L1359-L1368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L1359-L1368)

```diff
-     function AG(VV, GV, FV) {
-       var kV;
-       let iV, lV, fV;
-       return FV ? (iV = GV.changes, lV = CV.empty(GV.changes.length), fV = VV.changes.compose(GV.changes)) : (iV = GV.changes.map(VV.changes), lV = VV.changes.mapDesc(GV.changes, !0), fV = VV.changes.compose(iV)), {
-         changes: fV,
-         selection: GV.selection ? GV.selection.map(lV) : null === (kV = VV.selection) || void 0 === kV ? void 0 : kV.map(iV),
-         effects: OG.mapEffects(VV.effects, iV).concat(OG.mapEffects(GV.effects, lV)),
-         annotations: VV.annotations.length ? VV.annotations.concat(GV.annotations) : GV.annotations,
-         scrollIntoView: VV.scrollIntoView || GV.scrollIntoView
-       }
+     function BU(ii) {
+       return "/" + ii
```

#### 67. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L1371-L1380` → after: `L1498-L1499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1498-L1499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1498-L1499) · [Before (L1371-L1380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L1371-L1380)

```diff
-     function TG(VV, GV, FV) {
-       let kV = GV.selection,
-         iV = aG(GV.annotations);
-       return GV.userEvent && (iV = iV.concat(tG.userEvent.of(GV.userEvent))), {
-         changes: GV.changes instanceof CV ? GV.changes : CV.of(GV.changes || [], FV, VV.facet(LG)),
-         selection: kV && (kV instanceof vV ? kV : vV.single(kV.anchor, kV.head)),
-         effects: aG(GV.effects),
-         annotations: iV,
-         scrollIntoView: !!GV.scrollIntoView
-       }
+     function pU(ii) {
+       return !!ii && ((0, Oi.n)(ii) || (0, Oi.j)(ii))
```

#### 68. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L1384-L1389` → after: `L1503-L1510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1503-L1510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1503-L1510) · [Before (L1384-L1389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L1384-L1389)

```diff
-       let kV = TG(VV, GV.length ? GV[0] : {}, VV.doc.length);
-       GV.length && !1 === GV[0].filter && (FV = !1);
-       for (let lV = 1; lV < GV.length; lV++) {
-         !1 === GV[lV].filter && (FV = !1);
-         let iV = !!GV[lV].sequential;
-         kV = AG(kV, TG(VV, GV[lV], iV ? kV.changes.newLength : VV.doc.length), iV)
+       return () => {
+         let ei = [...ui.languageService.getSemanticDiagnostics(Ui), ...ui.languageService.getSyntacticDiagnostics(Ui)];
+         return ei = ei.filter((ii => !(0, qi.C)(ii.start) && !(0, qi.C)(ii.length) && !MU.has(ii.code))), ii || (ei = ei.filter((ii => !bU.has(ii.code)))), ei.map((ii => ({
+           from: ii.start,
+           to: ii.start + ii.length,
+           message: "string" === typeof ii.messageText ? ii.messageText : ii.messageText.messageText,
+           severity: JU.has(ii.code) ? "warning" : "error"
+         })))
```

#### 69. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L1446-L1635` → after: `L1516-L1528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1516-L1528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1516-L1528) · [Before (L1446-L1635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L1446-L1635)

```diff
-         if (!/\S/.test(GV)) return BG.Space;
-         if (function(VV) {
-             if (DG) return DG.test(VV);
-             for (let GV = 0; GV < VV.length; GV++) {
-               let FV = VV[GV];
-               if (/\w/.test(FV) || FV > "\x80" && (FV.toUpperCase() != FV.toLowerCase() || mG.test(FV))) return !0
-             }
-             return !1
-           }(GV)) return BG.Word;
-         for (let FV = 0; FV < VV.length; FV++)
-           if (GV.indexOf(VV[FV]) > -1) return BG.Word;
-         return BG.Other
-       }
-     }
-     class UG {
-       constructor(VV, GV, FV, kV, iV, lV) {
- ... (174 more removed lines; see GitHub link above)
+         const Ui = document.createElement("div");
+         Ui.className = "CodeEditorTooltip";
+         let ei = !1;
+         return queueMicrotask((() => {
+           ei || (li.render((0, cU.jsx)(Pi.b, {
+             text: ii
+           }), Ui), ui.requestMeasure())
+         })), {
+           dom: Ui,
+           destroy() {
+             ei = !0, queueMicrotask((() => {
+               li.unmountComponentAtNode(Ui)
+             }))
```

#### 70. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L1660-L1669` → after: `L1534-L1553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1534-L1553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1534-L1553) · [Before (L1660-L1669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L1660-L1669)

```diff
-     function uG(VV, GV) {
-       return VV == GV || VV.constructor == GV.constructor && VV.eq(GV)
-     }
-     EG.prototype.startSide = EG.prototype.endSide = 0, EG.prototype.point = !1, EG.prototype.mapMode = mV.TrackDel;
-     class rG {
-       constructor(VV, GV, FV) {
-         this.from = VV, this.to = GV, this.value = FV
-       }
-       static create(VV, GV, FV) {
-         return new rG(VV, GV, FV)
+     function ie(ii, ui, Ui) {
+       return ei => {
+         var Ri;
+         if (!ui) return [];
+         const Wi = null === (Ri = ei.selection.IP[0]) || void 0 === Ri ? void 0 : Ri.head;
+         if (void 0 === Wi) return [];
+         const mi = ii.languageService.getSignatureHelpItems(Ui, Wi, {});
+         if (!mi || !mi.items.length) return [];
+         const li = mi.applicableSpan.start - mi.items[0].prefixDisplayParts.map((ii => ii.text)).join("").length,
+           Gi = mi.applicableSpan.start,
+           Ii = ei.doc.lineAt(Wi),
+           vi = Ii.from,
+           Si = Math.min(Ii.to, Wi);
+         let Pi, Di;
+         return li < vi ? (Pi = vi, Di = Si) : (Pi = li, Di = Gi), [{
+           pos: Pi,
+ ... (4 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L1674-L1717` → after: `L1558-L1595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1558-L1595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1558-L1595) · [Before (L1674-L1717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L1674-L1717)

```diff
-       return VV.from - GV.from || VV.value.startSide - GV.value.startSide
-     }
-     class WG {
-       constructor(VV, GV, FV, kV) {
-         this.from = VV, this.to = GV, this.value = FV, this.maxPoint = kV
-       }
-       get length() {
-         return this.to[this.to.length - 1]
-       }
-       findIndex(VV, GV, FV) {
-         let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           iV = FV ? this.to : this.from;
-         for (let lV = kV, fV = iV.length;;) {
-           if (lV == fV) return lV;
-           let kV = lV + fV >> 1,
-             KV = iV[kV] - VV || (FV ? this.value[kV].endSide : this.value[kV].startSide) - GV;
- ... (28 more removed lines; see GitHub link above)
+       return (Ui, ei, Ri) => {
+         const Wi = ii.languageService.getQuickInfoAtPosition(ui, ei);
+         if (!Wi) return [];
+         const mi = Wi.textSpan.start,
+           li = Wi.textSpan.start + Wi.textSpan.length;
+         if (ei < mi || ei >= li) return [];
+         if (Wi.kind === Xi().ScriptElementKind.memberFunctionElement || Wi.kind === Xi().ScriptElementKind.variableElement && "declare" === Wi.kindModifiers) {
+           const ii = Wi.displayParts.findIndex((ii => "space" === ii.kind)); - 1 !== ii && (Wi.displayParts = Wi.displayParts.slice(ii));
+           const ui = {
+               prefixDisplayParts: [],
+               parameters: [],
+               suffixDisplayParts: [],
+               documentation: []
+             },
+             Ui = Wi.displayParts.findIndex((ii => "punctuation" === ii.kind && "(" === ii.text)); - 1 !== Ui && (ui.prefixDisplayParts = Wi.displayParts.slice(0, Ui + 1), Wi.displayParts = Wi.displayParts.slice(Ui + 1));
+           const ei = Wi.displayParts.findLastIndex((ii => "punctuation" === ii.kind && ")" === ii.text)); - 1 !== ei && (ui.suffixDisplayParts = Wi.displayParts.slice(ei), Wi.displayParts = Wi.displayParts.slice(0, ei));
+ ... (22 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L1719-L1781` → after: `L1597-L1601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1597-L1601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1597-L1601) · [Before (L1719-L1781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L1719-L1781)

```diff
-       }
-     }
-     class vG {
-       constructor(VV, GV, FV, kV) {
-         this.chunkPos = VV, this.chunk = GV, this.nextLayer = FV, this.maxPoint = kV
-       }
-       static create(VV, GV, FV, kV) {
-         return new vG(VV, GV, FV, kV)
-       }
-       get length() {
-         let VV = this.chunk.length - 1;
-         return VV < 0 ? 0 : Math.max(this.chunkEnd(VV), this.nextLayer.length)
-       }
-       get size() {
-         if (this.isEmpty) return 0;
-         let VV = this.nextLayer.size;
- ... (47 more removed lines; see GitHub link above)
+         const Gi = [];
+         for (const ii of Wi.displayParts) Gi.push({
+           str: ii.text,
+           style: {
+             color: xU.text
```

#### 73. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L1784-L2003` → after: `L1613-L1618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1613-L1618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1613-L1618) · [Before (L1784-L2003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L1784-L2003)

```diff
-         let iV = this.nextLayer.map(VV);
-         return 0 == GV.length ? iV : new vG(FV, GV, iV || vG.empty, kV)
-       }
-       between(VV, GV, FV) {
-         if (!this.isEmpty) {
-           for (let kV = 0; kV < this.chunk.length; kV++) {
-             let iV = this.chunkPos[kV],
-               lV = this.chunk[kV];
-             if (GV >= iV && VV <= iV + lV.length && !1 === lV.between(iV, VV - iV, GV - iV, FV)) return
-           }
-           this.nextLayer.between(VV, GV, FV)
-         }
-       }
-       iter() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return nG.from([this]).goto(VV)
- ... (204 more removed lines; see GitHub link above)
+         return [{
+           pos: mi,
+           end: li,
+           above: !0,
+           create: CU(Gi)
+         }]
```

#### 74. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L2007-L2051` → after: `L1648-L1709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1648-L1709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1648-L1709) · [Before (L2007-L2051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L2007-L2051)

```diff
-     function xG(VV, GV) {
-       for (let FV = VV[GV];;) {
-         let kV = 1 + (GV << 1);
-         if (kV >= VV.length) break;
-         let iV = VV[kV];
-         if (kV + 1 < VV.length && iV.compare(VV[kV + 1]) >= 0 && (iV = VV[kV + 1], kV++), FV.compare(iV) < 0) break;
-         VV[kV] = FV, VV[GV] = iV, GV = kV
-       }
-     }
-     class sG {
-       constructor(VV, GV, FV) {
-         this.minPoint = FV, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = nG.from(VV, GV, FV)
-       }
-       goto(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
-         return this.cursor.goto(VV, GV), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = VV, this.endSide = GV, this.openStart = -1, this.next(), this
- ... (29 more removed lines; see GitHub link above)
+     function We(ii) {
+       let {
+         isLobbyCode: ui,
+         code: Ui,
+         onChange: li,
+         canEditCode: Pi,
+         setTemporaryMessage: Zi,
+         onEscape: qi,
+         showTooltips: bi,
+         lightMode: Ji,
+         collabState: Bi,
+         onRemoteDocChange: Li,
+         files: Ci,
+         activePath: iu,
+         pluginName: Uu,
+         pluginFile: eu,
+ ... (46 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L2053-L2057` → after: `L1711-L1718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1711-L1718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1711-L1718) · [Before (L2053-L2057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L2053-L2057)

```diff
-             this.removeActive(kV), FV && bG(FV, kV)
-           } else {
-             if (!this.cursor.value) {
-               this.to = this.endSide = 1e9;
-               break
+           }, Wi = new Map, mi = [];
+           if (ii) {
+             const ii = null !== ui && void 0 !== ui ? ui : {
+               [si.g]: Ui || "\n"
+             };
+             for (const [ui, Ui] of Object.entries(ii)) {
+               const ii = BU(ui);
+               Wi.set(ii, Ui || "\n"), mi.push(ii)
```

#### 76. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L2059-L2070` → after: `L1720-L1751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1720-L1751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1720-L1751) · [Before (L2059-L2070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L2059-L2070)

```diff
-             if (this.cursor.from > VV) {
-               this.to = this.cursor.from, this.endSide = this.cursor.startSide;
-               break
-             } {
-               let VV = this.cursor.value;
-               if (VV.point) {
-                 if (!(GV && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
-                   this.point = VV, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = VV.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
-                   break
-                 }
-                 this.cursor.next()
-               } else this.addActive(FV), this.cursor.next()
+             const Ri = BU(null !== ei && void 0 !== ei ? ei : si.g);
+             Wi.has(Ri) ? Wi.set(Ri, Ui || "\n") : (Wi.set(Ri, Ui || "\n"), mi.push(Ri)), Wi.set("/node_modules/@bloxd/index.d.ts", vi.default), mi.push("/node_modules/@bloxd/index.d.ts");
+             for (const ui of Object.values(di.g)) {
+               Wi.set(ui.typesVfsPath, ui.types), mi.push(ui.typesVfsPath);
+               for (const [ii, Ui] of Object.entries(ui.files)) {
+                 const ei = `/plugin-preview/${ui.name}/${ii}`;
+                 Wi.set(ei, Ui || "\n"), mi.push(ei)
+               }
+             }
+           } else Wi.set(wU, Ui || "\n"), mi.push(wU);
+           Wi.set("/globals.d.ts", ii ? Ii.d : Gi.d), Wi.set("/lib.d.ts", Si.c), mi.push("/globals.d.ts", "/lib.d.ts");
+           const li = Di.e(Wi),
+             Pi = Di.i(li, mi, Xi(), Ri);
+           Du({
+             yS: Pi,
+             fsMap: Wi
+ ... (16 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L2073-L2085` → after: `L1780-L1791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1780-L1791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1780-L1791) · [Before (L2073-L2085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L2073-L2085)

```diff
-         }
-         if (FV) {
-           this.openStart = 0;
-           for (let GV = FV.length - 1; GV >= 0 && FV[GV] < VV; GV--) this.openStart++
-         }
-       }
-       activeForPoint(VV) {
-         if (!this.active.length) return this.active;
-         let GV = [];
-         for (let FV = this.active.length - 1; FV >= 0 && !(this.activeRank[FV] < this.pointRank); FV--)(this.activeTo[FV] > VV || this.activeTo[FV] == VV && this.active[FV].endSide >= this.point.endSide) && GV.push(this.active[FV]);
-         return GV.reverse()
-       }
-       openEnd(VV) {
+         }), !0
+       })), () => {
+         Yu.current = null, tu.current = null, mu(null)
+       })), [mu, Uu]);
+       const Nu = ui ? Uu ? null : null !== iu && void 0 !== iu ? iu : si.g : Cu.d,
+         yu = lu(Yu, Nu);
+       vu(Yu, Zi), (0, Ti.h)("FormatCode", (() => {
+         if (!Pu || !Yu.current || Uu) return;
+         const {
+           yS: ii,
+           fsMap: Ui
+         } = Pu, ei = ii.getSourceFile(fu).getFullText();
```

#### 78. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L2087` → after: `L1793-L2068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1793-L2068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L1793-L2068) · [Before (L2087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L2087)

```diff
-         for (let FV = this.activeTo.length - 1; FV >= 0 && this.activeTo[FV] > VV; FV--) GV++;
+         if (ui && Ci)
+           for (const [ui, li] of Object.entries(Ci)) ui !== (null !== iu && void 0 !== iu ? iu : si.g) && (Ri += li.length);
+         const Wi = function(ii, ui, Ui, ei, Ri) {
+           const Wi = ii.languageService.getFormattingEditsForDocument(ei, Ue);
+           if (!Wi.length) return gi.c.error("Code is already formatted.");
+           Wi.sort(((ii, ui) => ui.span.start - ii.span.start));
+           let mi = ii.getSourceFile(ei).getFullText();
+           for (const li of Wi) mi = mi.slice(0, li.span.start) + li.ev + mi.slice(li.span.start + li.span.length);
+           return mi !== (Ui ? (0, ti.o)(mi, Ri) : (0, ti.k)(mi)) ? gi.c.error("Formatting the code will go beyond the character limit.") : gi.c.value(mi)
+         }(ii, 0, ui, fu, Ri);
+         if (Wi.isError()) return void Zi({
+           message: Wi.asError().message,
+           type: "warning"
+         });
+         const mi = Wi.getValue();
+         mi && (Yu.current.dispatch({
+ ... (260 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L2089-L2145` → after: `L2070-L2088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R2070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L2070-L2088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/358.js#L2070-L2088) · [Before (L2089-L2145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/358.js#L2089-L2145)

```diff
-       }
-     }
- 
-     function NG(VV, GV, FV, kV, iV, lV) {
-       VV.goto(GV), FV.goto(kV);
-       let fV = kV + iV,
-         KV = kV,
-         yV = kV - GV,
-         IV = !!lV.boundChange;
-       for (let dV = !1;;) {
-         let GV = VV.to + yV - FV.to,
-           kV = GV || VV.endSide - FV.endSide,
-           iV = kV < 0 ? VV.to + yV : FV.to,
-           XV = Math.min(iV, fV);
-         if (VV.point || FV.point ? (VV.point && FV.point && uG(VV.point, FV.point) && zG(VV.activeForPoint(VV.to), FV.activeForPoint(FV.to)) || lV.comparePoint(KV, XV, VV.point, FV.point), dV = !1) : (dV && lV.boundChange(KV), XV > KV && !zG(VV.active, FV.active) && lV.compareRan … [truncated]
-         KV = iV, kV <= 0 && VV.next(), kV >= 0 && FV.next()
- ... (41 more removed lines; see GitHub link above)
+       }), [ui, Pu, bi, Zu, Xu, fu, iu, Uu, eu, Pi, Gu, Iu, ku, ju, Vu, Su]);
+       if (!Pu || !Bi && !Uu) return (0, cU.jsx)("div", {
+         className: "CodeEditorContent",
+         children: (0, cU.jsx)(Yi.e, {})
+       });
+       const ou = Uu ? `plugin-${Uu}-${null!==eu&&void 0!==eu?eu:"index.ts"}` : Bi ? `collab-${Bi.clientID}` : `local-${ui}`;
+       return (0, cU.jsx)(Wi.l, {
+         value: Uu ? null !== Ru && void 0 !== Ru ? Ru : "" : Ui,
+         onChange: li,
+         extensions: Ku,
+         className: "CodeEditorContent",
+         theme: Ji ? Lu : "dark",
+         editable: Pi && !Uu,
+         basicSetup: Re,
+         onCreateEditor: ii => {
+           var ui;
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/359.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/359.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa)

#### 1. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/359.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/359.js#L4)

```diff
-   54524: (VV, GV, FV) => {
+   54742: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L6` → after: `L6-L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L6-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/359.js#L6-L256) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/359.js#L6)

```diff
-       c: () => kV
+       c: () => fu,
+       e: () => gu,
+       h: () => su,
+       l: () => Gi,
+       o: () => Nu,
+       q: () => Ii,
+       s: () => Zu
+     });
+     var ei = Ui(54751),
+       Ri = Ui(54755),
+       Wi = Ui(54776);
+     class mi {
+       constructor(ii, ui, Ui, ei) {
+         this.state = ii, this.pos = ui, this.explicit = Ui, this.view = ei, this.abortListeners = [], this.abortOnDocChange = !1
+       }
+       tokenBefore(ii) {
+ ... (235 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L6362` → after: `L259-L1275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L259-L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/359.js#L259-L1275) · [Before (L6362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/359.js#L6362)

```diff
- declare var RegExp: RegExpConstructor;
+     function ti(ii, ui) {
+       return ii ? ui ? ii + " " + ui : ii : ui
+     }
+ 
+     function Ti(ii, ui, Ui, ei, Wi, mi) {
+       let li, Gi, Ii = ii.textDirection == Ri.f.RTL,
+         vi = Ii,
+         Si = !1,
+         Pi = "top",
+         Di = ui.left - Wi.left,
+         Zi = Wi.right - ui.right,
+         Xi = ei.right - ei.left,
+         Qi = ei.bottom - ei.top;
+       if (vi && Di < Math.min(Xi, Zi) ? vi = !1 : !vi && Zi < Math.min(Xi, Di) && (vi = !0), Xi <= (vi ? Di : Zi)) li = Math.max(Wi.top, Math.min(Ui.top, Wi.bottom - Qi)) - ui.top, Gi = Math.min(400, vi ? Di : Zi);
+       else {
+         Si = !0, Gi = Math.min(400, (Ii ? ui.right : Wi.right - ui.left) - 30);
+ ... (1001 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L6364` → after: `L1277-L4026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR1277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L1277-L4026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/359.js#L1277-L4026) · [Before (L6364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/359.js#L6364)

```diff
- declare var Error: ErrorConstructor;
+     function su() {
+       return [hu, du]
+     }
+     const Ou = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";
+ 
+     function tu(ii) {
+       for (let ui = 0; ui < 16; ui += 2)
+         if (Ou.charCodeAt(ui) == ii) return Ou.charAt(ui + 1);
+       return (0, ei.eb)(ii < 128 ? ii : ii + 1)
+     }
+ 
+     function Tu(ii, ui) {
+       return ii.languageDataAt("closeBrackets", ui)[0] || Qu
+     }
+     const qu = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
+       hu = Ri.i.inputHandler.of(((ii, ui, Ui, Ri) => {
+ ... (2734 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L6366-L6369` → after: `L4028-L4737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR4028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L4028-L4737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/359.js#L4028-L4737) · [Before (L6366-L6369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/359.js#L6366-L6369)

```diff
- /**
-  * An intrinsic object that provides functions to convert JavaScript values to and from the JavaScript Object Notation (JSON) format.
-  */
- declare var JSON: JSON;
+     function mu(ii, ui) {
+       let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ui,
+         ei = !1;
+       return ii.between(ui, Ui, ((ii, Ri) => {
+         ii < Ui && Ri > ui && (ei = !0)
+       })), ei ? ii.update({
+         filterFrom: ui,
+         filterTo: Ui,
+         filter: (ii, ei) => ii >= Ui || ei <= ui
+       }) : ii
+     }
+ 
+     function lu(ii, ui, Ui) {
+       var ei;
+       let Ri = null;
+       return null === (ei = ii.field(Wu, !1)) || void 0 === ei || ei.between(ui, Ui, ((ii, ui) => {
+ ... (694 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L6371` → after: `L4739-L4865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR4739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L4739-L4865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/359.js#L4739-L4865) · [Before (L6371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/359.js#L6371)

```diff
- declare var Array: ArrayConstructor;
+     function Qi(ii, ui, Ui) {
+       let ei, {
+           diagnostics: Ri
+         } = ii.state.field(Zi),
+         Wi = -1,
+         mi = -1;
+       Ri.between(ui - (Ui < 0 ? 1 : 0), ui + (Ui > 0 ? 1 : 0), ((ii, Ri, li) => {
+         let {
+           spec: Gi
+         } = li;
+         if (ui >= ii && ui <= Ri && (ii == Ri || (ui > ii || Ui > 0) && (ui < Ri || Ui < 0))) return ei = Gi.diagnostics, Wi = ii, mi = Ri, !1
+       }));
+       let li = ii.state.facet(Oi).tooltipFilter;
+       return ei && li && (ei = li(ei, ii.state)), ei ? {
+         pos: Wi,
+         end: mi,
+ ... (111 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L6373` → after: `L4867-L5201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR4867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L4867-L5201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/359.js#L4867-L5201) · [Before (L6373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/359.js#L6373)

```diff
- declare var ArrayBuffer: ArrayBufferConstructor;
+     function ti(ii, ui) {
+       return ii ? ui ? (Ui, ei) => ui(ii(Ui, ei), ei) : ii : ui
+     }
+ 
+     function Ti(ii) {
+       let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       return [Oi.of({
+         source: ii,
+         config: ui
+       }), si, Ni]
+     }
+ 
+     function qi(ii) {
+       let ui = [];
+       if (ii) ii: for (let {
+           name: Ui
+ ... (319 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L6375` → after: `L5203-L6281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR5203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L5203-L6281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/359.js#L5203-L6281) · [Before (L6375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/359.js#L6375)

```diff
- declare var Int8Array: Int8ArrayConstructor;
+     function Ei(ii) {
+       return "error" == ii ? 4 : "warning" == ii ? 3 : "info" == ii ? 2 : 1
+     }
+ 
+     function fi(ii) {
+       let ui = "hint",
+         Ui = 1;
+       for (let ei of ii) {
+         let ii = Ei(ei.severity);
+         ii > Ui && (Ui = ii, ui = ei.severity)
+       }
+       return ui
+     }
+     ei.j;
+     const Ni = [Zi, ei.i.lu.compute([Zi], (ii => {
+       let {
+ ... (1063 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L6377` → after: `L6283-L7985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR6283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L6283-L7985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/359.js#L6283-L7985) · [Before (L6377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/359.js#L6377)

```diff
- declare var Uint8Array: Uint8ArrayConstructor;
+     function qi(ii, ui) {
+       for (let Ui in ii) "class" == Ui && ui.class ? ui.class += " " + ii.class : "style" == Ui && ui.style ? ui.style += ";" + ii.style : ui[Ui] = ii[Ui];
+       return ui
+     }
+     const gi = Object.create(null);
+ 
+     function ri(ii, ui, Ui) {
+       if (ii == ui) return !0;
+       ii || (ii = gi), ui || (ui = gi);
+       let ei = Object.keys(ii),
+         Ri = Object.keys(ui);
+       if (ei.length - (Ui && ei.indexOf(Ui) > -1 ? 1 : 0) != Ri.length - (Ui && Ri.indexOf(Ui) > -1 ? 1 : 0)) return !1;
+       for (let Wi of ei)
+         if (Wi != Ui && (-1 == Ri.indexOf(Wi) || ii[Wi] !== ui[Wi])) return !1;
+       return !0
+     }
+ ... (1687 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L6379` → after: `L7987-L10579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR7987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L7987-L10579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/359.js#L7987-L10579) · [Before (L6379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/359.js#L6379)

```diff
- declare var Int16Array: Int16ArrayConstructor;
+     function fU(ii) {
+       let ui = ZU.get(ii);
+       return ui && ui.setDOM(ii.cloneNode()), ii
+     }
+     class NU extends ni {
+       constructor(ii) {
+         super(), this.tag = ii
+       }
+       eq(ii) {
+         return ii.tag == this.tag
+       }
+       toDOM() {
+         return document.createElement(this.tag)
+       }
+       updateDOM(ii) {
+         return ii.nodeName.toLowerCase() == this.tag
+ ... (2577 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L6381` → after: `L10581-L12229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR10581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L10581-L12229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/359.js#L10581-L12229) · [Before (L6381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/359.js#L6381)

```diff
- declare var Uint16Array: Uint16ArrayConstructor;
+     function vR(ii) {
+       let ui = ii.facet(UU).filter((ii => "function" != typeof ii)),
+         Ui = ii.facet(RU).filter((ii => "function" != typeof ii));
+       return Ui.length && ui.push(ei.y.join(Ui)), ui
+     }
+     class SR {
+       constructor(ii, ui, Ui) {
+         let ei = 0,
+           Ri = 0,
+           Wi = 0;
+         this.viewports = Ui.map((Ui => {
+           let {
+             from: Ri,
+             to: Wi
+           } = Ui, mi = ui.lineAt(Ri, xe.ByPos, ii, 0, 0).top, li = ui.lineAt(Wi, xe.ByPos, ii, 0, 0).bottom;
+           return ei += li - mi, {
+ ... (1633 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L6383` → after: `L12231-L12264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR12231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L12231-L12264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/359.js#L12231-L12264) · [Before (L6383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/359.js#L6383)

```diff
- declare var Int32Array: Int32ArrayConstructor;
+     function LR() {
+       let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return [pR.of(ii), iW, UW, eW, xu.of(!0)]
+     }
+ 
+     function CR(ii) {
+       return ii.startState.facet(pR) != ii.state.facet(pR)
+     }
+     const iW = BR({
+       above: !0,
+       markers(ii) {
+         let {
+           state: ui
+         } = ii, Ui = ui.facet(pR), Ri = [];
+         for (let Wi of ui.selection.IP) {
+           let mi = Wi == ui.selection.main;
+ ... (18 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L6385` → after: `L12266-L12515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR12266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L12266-L12515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/359.js#L12266-L12515) · [Before (L6385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/359.js#L6385)

```diff
- declare var Uint32Array: Uint32ArrayConstructor;
+     function uW(ii, ui) {
+       ui.style.animationDuration = ii.facet(pR).cursorBlinkRate + "ms"
+     }
+     const UW = BR({
+         above: !1,
+         markers(ii) {
+           let ui = [],
+             {
+               main: Ui,
+               IP: Ri
+             } = ii.state.selection;
+           for (let ei of Ri)
+             if (!ei.empty)
+               for (let Ui of AR.forRange(ii, "cm-selectionBackground", ei)) ui.push(Ui);
+           if (Ti.ios && !Ui.empty && ii.state.facet(pR).iosSelectionHandles) {
+             for (let Ri of AR.forRange(ii, "cm-selectionHandle cm-selectionHandle-start", ei.k.cursor(Ui.from, 1))) ui.push(Ri);
+ ... (234 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L6387` → after: `L12517-L13313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR12517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L12517-L13313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/359.js#L12517-L13313) · [Before (L6387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/359.js#L6387)

```diff
- declare var Float32Array: Float32ArrayConstructor;
+     function XW() {
+       let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return [ZW.of(ii), QW || (QW = Lu.fromClass(class {
+         constructor(ii) {
+           this.view = ii, this.lu = Hi.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(ii.state.facet(ZW)), this.lu = this.decorator.createDeco(ii)
+         }
+         makeDecorator(ii) {
+           return new IW({
+             regexp: ii.specialChars,
+             decoration: (ui, Ui, Ri) => {
+               let {
+                 doc: Wi
+               } = Ui.state, mi = (0, ei.P)(ui[0], 0);
+               if (9 == mi) {
+                 let ii = Wi.lineAt(Ri),
+                   ui = Ui.state.tabSize,
+ ... (781 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L6389` → after: `L13315-L13398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR13315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L13315-L13398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/359.js#L13315-L13398) · [Before (L6389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/359.js#L6389)

```diff
- declare var Float64Array: Float64ArrayConstructor;
+     function LW(ii, ui) {
+       let Ui = ii.plugin(CW),
+         ei = Ui ? Ui.specs.indexOf(ui) : -1;
+       return ei > -1 ? Ui.panels[ei] : null
+     }
+     const CW = Lu.fromClass(class {
+       constructor(ii) {
+         this.input = ii.state.facet(Um), this.specs = this.input.filter((ii => ii)), this.panels = this.specs.map((ui => ui(ii)));
+         let ui = ii.state.facet(pW);
+         this.top = new im(ii, !0, ui.topContainer), this.bottom = new im(ii, !1, ui.bottomContainer), this.top.sync(this.panels.filter((ii => ii.top))), this.bottom.sync(this.panels.filter((ii => !ii.top)));
+         for (let Ui of this.panels) Ui.dom.classList.add("cm-panel"), Ui.mount && Ui.mount()
+       }
+       update(ii) {
+         let ui = ii.state.facet(pW);
+         this.top.container != ui.topContainer && (this.top.sync([]), this.top = new im(ii.view, !0, ui.topContainer)), this.bottom.container != ui.bottomContainer && (this.bottom.sync([]), this.bottom = new im(ii.view, !1, ui.bottomContainer)), this.top.syncClasses(), this.bottom … [truncated]
+         let Ui = ii.state.facet(Um);
+ ... (68 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L6391-L6395` → after: `L13400-L13505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR13400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L13400-L13505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/359.js#L13400-L13505) · [Before (L6391-L6395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/359.js#L6391-L6395)

```diff
- /**
-  * Evaluates JavaScript code and executes it.
-  * @param x A String value that contains valid JavaScript code.
-  */
- declare function eval(x: string): any;
+     function em(ii, ui) {
+       let Ui, Ri = new Promise((ii => Ui = ii)),
+         Wi = ii => function(ii, ui, Ui) {
+           let ei = ui.content ? ui.content(ii, (() => mi(null))) : null;
+           if (!ei) {
+             if (ei = (0, Si.e)("form"), ui.input) {
+               let ii = (0, Si.e)("input", ui.input);
+               /^(text|password|number|email|tel|url)$/.test(ii.type) && ii.classList.add("cm-textfield"), ii.name || (ii.name = "input"), ei.appendChild((0, Si.e)("label", (ui.label || "") + ": ", ii))
+             } else ei.appendChild(document.createTextNode(ui.label || ""));
+             ei.appendChild(document.createTextNode(" ")), ei.appendChild((0, Si.e)("button", {
+               class: "cm-button",
+               type: "submit"
+             }, ui.submitLabel || "OK"))
+           }
+           let Ri = "FORM" == ei.nodeName ? [ei] : ei.querySelectorAll("form");
+           for (let li = 0; li < Ri.length; li++) {
+ ... (90 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L6397-L6402` → after: `L13507-L13594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR13507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L13507-L13594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/359.js#L13507-L13594) · [Before (L6397-L6402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/359.js#L6397-L6402)

```diff
- interface ErrorConstructor {
-     /**
-      * Indicates whether the argument provided is a built-in Error instance or not.
-      */
-     isError(error: unknown): error is Error;
- }
+     function Xm(ii) {
+       let ui = [Qm];
+       return ii && !1 === ii.fixed && ui.push(Zm.of(!0)), ui
+     }
+     const Qm = Lu.fromClass(class {
+       constructor(ii) {
+         this.view = ii, this.domAfter = null, this.prevViewport = ii.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.vi … [truncated]
+         for (let ui of this.gutters) "after" == ui.config.side ? this.getDOMAfter().appendChild(ui.dom) : this.dom.appendChild(ui.dom);
+         this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), ii.scrollDOM.insertBefore(this.dom, ii.contentDOM)
+       }
+       getDOMAfter() {
+         return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domA … [truncated]
+       }
+       update(ii) {
+         if (this.updateGutters(ii)) {
+           let ui = this.prevViewport,
+ ... (72 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L6404-L6410` → after: `L13596-L13798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR13596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L13596-L13798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/359.js#L13596-L13798) · [Before (L6404-L6410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/359.js#L6404-L6410)

```diff
- interface Math {
-     /**
-      * Returns the nearest half precision float representation of a number.
-      * @param x A numeric expression.
-      */
-     f16round(x: number): number;
- }`
+     function zm(ii) {
+       return Array.isArray(ii) ? ii : [ii]
+     }
+ 
+     function Ym(ii, ui, Ui) {
+       for (; ii.value && ii.from <= Ui;) ii.from == Ui && ui.push(ii.value), ii.next()
+     }
+     class dm {
+       constructor(ii, ui, Ui) {
+         this.gutter = ii, this.height = Ui, this.i = 0, this.cursor = ei.y.iter(ii.markers, ui.from)
+       }
+       addElement(ii, ui, Ui) {
+         let {
+           gutter: ei
+         } = this, Ri = (ui.top - this.height) / ii.scaleY, Wi = ui.height / ii.scaleY;
+         if (this.i == ei.elements.length) {
+ ... (187 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L6412` → after: `L13800-L17137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR13800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L13800-L17137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/359.js#L13800-L17137) · [Before (L6412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/359.js#L6412)

```diff
-   54522: (VV, GV, FV) => {
+   54781: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => ei,
+       g: () => Di,
+       i: () => mi,
+       m: () => vi,
+       o: () => Ii,
+       r: () => Ei,
+       u: () => Ni,
+       x: () => fi,
+       z: () => Zi
+     });
+     const ei = 1024;
+     let Ri = 0;
+     class Wi {
+       constructor(ii, ui) {
+ ... (3322 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L6416-L7448` → after: `L17146-L17228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR17146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L17146-L17228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/359.js#L17146-L17228) · [Before (L6416-L7448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/359.js#L6416-L7448)

```diff
-     const kV = String.raw`import type {
- 	GameApi,
- 	Console,
- 	EntityId,
- 	Pos,
- 	LifeformId,
- 	PlayerId,
- 	PlayerDbId,
- 	LifeformBodyPart,
- 	PlayerAttemptDamageOtherPlayerOpts,
- 	HittingSoundOverride,
- 	DamageCause,
- 	ItemName,
- 	EnchantmentAttributes,
- 	EnchantmentPerk,
- 	EnchantmentTier,
- ... (1017 more removed lines; see GitHub link above)
+     const ei = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
+       Ri = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
+       Wi = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
+     class mi {
+       constructor(ii, ui) {
+         this.rules = [];
+         let {
+           finish: Ui
+         } = ui || {};
+ 
+         function ei(ii) {
+           return /^@/.test(ii) ? [ii] : ii.split(/,\s*/)
+         }
+ 
+         function Ri(ii, ui, Wi, mi) {
+           let li = [],
+ ... (67 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/360.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/360.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99)

#### 1. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L4-L9` → after: `L4-L1309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L4-L1309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/360.js#L4-L1309) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/360.js#L4-L9)

```diff
-   54531: (VV, GV, FV) => {
-     function kV() {
-       return kV = Object.assign ? Object.assign.bind() : function(VV) {
-         for (var GV = 1; GV < arguments.length; GV++) {
-           var FV = arguments[GV];
-           for (var kV in FV)({}).hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
+   54751: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => su,
+       e: () => Hi,
+       ChangeSet: () => Ei,
+       h: () => Vu,
+       k: () => xi,
+       n: () => Nu,
+       q: () => Mi,
+       r: () => Vi,
+       s: () => mu,
+       y: () => au,
+       w: () => Au,
+       z: () => Ku,
+       D: () => Tu,
+       G: () => iu,
+ ... (1290 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L12` → after: `L1312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R1312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L1312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/360.js#L1312) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/360.js#L12)

```diff
-       }, kV.apply(null, arguments)
+       }
```

#### 3. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L14-L18` → after: `L1314-L1439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R1314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L1314-L1439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/360.js#L1314-L1439) · [Before (L14-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/360.js#L14-L18)

```diff
-     FV.d(GV, {
-       d: () => MV,
-       g: () => KV
-     });
-     var iV = !1;
+     Tu.reconfigure = Tu.define(), Tu.appendConfig = Tu.define();
+     class qu {
+       constructor(ii, ui, Ui, ei, Ri, Wi) {
+         this.startState = ii, this.changes = ui, this.selection = Ui, this.effects = ei, this.annotations = Ri, this.scrollIntoView = Wi, this._doc = null, this._state = null, Ui && ai(Ui, ui.newLength), Ri.some((ii => ii.type == qu.time)) || (this.annotations = Ri.concat(qu.time … [truncated]
+       }
+       static create(ii, ui, Ui, ei, Ri, Wi) {
+         return new qu(ii, ui, Ui, ei, Ri, Wi)
+       }
+       get newDoc() {
+         return this._doc || (this._doc = this.changes.apply(this.startState.doc))
+       }
+       get newSelection() {
+         return this.selection || this.startState.selection.map(this.changes)
+       }
+       get state() {
+         return this._state || this.startState.applyTransaction(this), this._state
+ ... (110 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L20` → after: `L1441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R1441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L1441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/360.js#L1441) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/360.js#L20)

```diff
-       iV = "undefined" !== typeof localStorage
+       Eu = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
```

#### 5. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L22-L87` → after: `L1443-L1457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R1443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L1443-L1457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/360.js#L1443-L1457) · [Before (L22-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/360.js#L22-L87)

```diff
-     var lV = "undefined" !== typeof process,
-       fV = iV && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || lV && {
-         NODE_ENV: "production",
-         PUBLIC_URL: "",
-         WDS_SOCKET_HOST: void 0,
-         WDS_SOCKET_PATH: void 0,
-         WDS_SOCKET_PORT: void 0,
-         FAST_REFRESH: !0,
-         REACT_APP_DEV_URLS: "false"
-       }.DEBUG ? console.log : function(VV) {
-         return ""
-       };
- 
-     function KV(VV, GV, FV, iV, lV) {
-       void 0 === iV && (iV = {});
-       var fV = kV({}, dV(FV), iV),
- ... (50 more removed lines; see GitHub link above)
+ 
+     function fu(ii) {
+       return ui => {
+         if (!/\S/.test(ui)) return Vu.Space;
+         if (function(ii) {
+             if (Eu) return Eu.test(ii);
+             for (let ui = 0; ui < ii.length; ui++) {
+               let Ui = ii[ui];
+               if (/\w/.test(Ui) || Ui > "\x80" && (Ui.toUpperCase() != Ui.toLowerCase() || Hu.test(Ui))) return !0
+             }
+             return !1
+           }(ui)) return Vu.Word;
+         for (let Ui = 0; Ui < ii.length; Ui++)
+           if (ui.indexOf(ii[Ui]) > -1) return Vu.Word;
+         return Vu.Other
```

#### 6. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L89-L114` → after: `L1459-L1613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R1459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L1459-L1613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/360.js#L1459-L1613) · [Before (L89-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/360.js#L89-L114)

```diff
-       return {
-         name: "vfs",
-         sys: VV,
-         languageService: MV,
-         getSourceFile: function(VV) {
-           var GV;
-           return null == (GV = MV.getProgram()) ? void 0 : GV.getSourceFile(VV)
-         },
-         createFile: function(VV, GV) {
-           IV(FV.createSourceFile(VV, GV, fV.target, !1))
-         },
-         updateFile: function(VV, GV, kV) {
-           var iV = MV.getProgram().getSourceFile(VV);
-           if (!iV) throw new Error("Did not find a source file for " + VV);
-           var lV = iV.text,
-             fV = null != kV ? kV : FV.createTextSpan(0, lV.length),
- ... (10 more removed lines; see GitHub link above)
+     }
+     class Nu {
+       constructor(ii, ui, Ui, ei, Ri, Wi) {
+         this.config = ii, this.doc = ui, this.selection = Ui, this.values = ei, this.status = ii.statusTemplate.slice(), this.computeSlot = Ri, Wi && (Wi._state = this);
+         for (let mi = 0; mi < this.config.dynamicSlots.length; mi++) Su(this, mi << 1);
+         this.computeSlot = null
+       }
+       field(ii) {
+         let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           Ui = this.config.address[ii.id];
+         if (null != Ui) return Su(this, Ui), Pu(this, Ui);
+         if (ui) throw new RangeError("Field is not present in this state")
+       }
+       update() {
+         for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
+         return ku(this, ui, !0)
+ ... (139 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L119-L120` → after: `L1624-L1657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R1624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L1624-L1657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/360.js#L1624-L1657) · [Before (L119-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/360.js#L119-L120)

```diff
-     function yV(VV) {
-       throw new Error("Method '" + VV + "' is not implemented.")
+     function yu(ii, ui) {
+       let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
+         ei = {};
+       for (let Ri of ii)
+         for (let ii of Object.keys(Ri)) {
+           let ui = Ri[ii],
+             Wi = ei[ii];
+           if (void 0 === Wi) ei[ii] = ui;
+           else if (Wi === ui || void 0 === ui);
+           else {
+             if (!Object.hasOwnProperty.call(Ui, ii)) throw new Error("Config merge conflict for field " + ii);
+             ei[ii] = Ui[ii](Wi, ui)
+           }
+         }
+       for (let Ri in ui) void 0 === ei[Ri] && (ei[Ri] = ui[Ri]);
+       return ei
+ ... (18 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L124-L128` → after: `L1661-L1669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R1661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L1661-L1669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/360.js#L1661-L1669) · [Before (L124-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/360.js#L124-L128)

```diff
-       return function() {
-         for (var FV = arguments.length, kV = new Array(FV), iV = 0; iV < FV; iV++) kV[iV] = arguments[iV];
-         var lV = GV.apply(void 0, kV),
-           KV = "string" === typeof lV ? lV.slice(0, 80) + "..." : lV;
-         return fV.apply(void 0, ["> " + VV].concat(kV)), fV("< " + KV), lV
+       return ii == ui || ii.constructor == ui.constructor && ii.eq(ui)
+     }
+     Ku.prototype.startSide = Ku.prototype.endSide = 0, Ku.prototype.point = !1, Ku.prototype.mapMode = Vi.TrackDel;
+     class ou {
+       constructor(ii, ui, Ui) {
+         this.from = ii, this.to = ui, this.value = Ui
+       }
+       static create(ii, ui, Ui) {
+         return new ou(ii, ui, Ui)
```

#### 9. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L150-L195` → after: `L1673-L1846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R1673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L1673-L1846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/360.js#L1673-L1846) · [Before (L150-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/360.js#L150-L195)

```diff
-     function MV(VV) {
-       return {
-         args: [],
-         createDirectory: function() {
-           return yV("createDirectory")
-         },
-         directoryExists: IV("directoryExists", (function(GV) {
-           return Array.from(VV.keys()).some((function(VV) {
-             return VV.startsWith(GV)
-           }))
-         })),
-         exit: function() {
-           return yV("exit")
-         },
-         fileExists: IV("fileExists", (function(GV) {
-           return VV.has(GV) || VV.has(XV(GV))
- ... (30 more removed lines; see GitHub link above)
+     function Fu(ii, ui) {
+       return ii.from - ui.from || ii.value.startSide - ui.value.startSide
+     }
+     class xu {
+       constructor(ii, ui, Ui, ei) {
+         this.from = ii, this.to = ui, this.value = Ui, this.maxPoint = ei
+       }
+       get length() {
+         return this.to[this.to.length - 1]
+       }
+       findIndex(ii, ui, Ui) {
+         let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           Ri = Ui ? this.to : this.from;
+         for (let Wi = ei, mi = Ri.length;;) {
+           if (Wi == mi) return Wi;
+           let ei = Wi + mi >> 1,
+ ... (158 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L201-L218` → after: `L1904-L1954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R1904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L1904-L1954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/360.js#L1904-L1954) · [Before (L201-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/360.js#L201-L218)

```diff
-       var iV = new Map;
-       return {
-         compilerHost: kV({}, VV, {
-           getCanonicalFileName: function(VV) {
-             return VV
-           },
-           getDefaultLibFileName: function() {
-             return "/" + FV.getDefaultLibFileName(GV)
-           },
-           getNewLine: function() {
-             return VV.newLine
-           },
-           getSourceFile: function(kV, lV) {
-             var fV, KV;
-             return iV.get(kV) || (KV = FV.createSourceFile(kV, VV.readFile(kV), null != (fV = null != lV ? lV : GV.target) ? fV : dV(FV).target, !1), iV.set(KV.fileName, KV), KV)
-           },
- ... (2 more removed lines; see GitHub link above)
+       let ei = new Map;
+       for (let Wi of ii)
+         for (let ii = 0; ii < Wi.chunk.length; ii++) Wi.chunk[ii].maxPoint <= 0 && ei.set(Wi.chunk[ii], Wi.chunkPos[ii]);
+       let Ri = new Set;
+       for (let Wi of ui)
+         for (let ii = 0; ii < Wi.chunk.length; ii++) {
+           let ui = ei.get(Wi.chunk[ii]);
+           null == ui || (Ui ? Ui.mapPos(ui) : ui) != Wi.chunkPos[ii] || (null === Ui || void 0 === Ui ? void 0 : Ui.touchesRange(ui, ui + Wi.chunk[ii].length)) || Ri.add(Wi.chunk[ii])
+         }
+       return Ri
+     }
+     class bu {
+       constructor(ii, ui, Ui) {
+         let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this.layer = ii, this.skip = ui, this.minPoint = Ui, this.rank = ei
+       }
+ ... (35 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/361.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/361.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4)

#### 1. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L4-L22973` → after: `L4-L6291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L4-L6291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/361.js#L4-L6291) · [Before (L4-L22973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/361.js#L4-L22973)

```diff
-   54545: (VV, GV, FV) => {
-     var kV = "/index.js",
-       iV = {};
-     (VV => {
-       var GV = Object.defineProperty,
-         iV = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (VV, FV) => {
-           for (var kV in FV) GV(VV, kV, {
-             get: FV[kV],
-             enumerable: !0
-           })
-         }),
-         lV = {};
-       iV(lV, {
-         ANONYMOUS: () => x9,
-         AccessFlags: () => Il,
-         AssertionLevel: () => wF,
- ... (22954 more removed lines; see GitHub link above)
+   54818: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => ei
+     });
+     const ei = String.raw`interface Map<K, V> {
+     clear(): void;
+     /**
+      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
+      */
+     delete(key: K): boolean;
+     /**
+      * Executes a provided function once per each key/value pair in the Map, in insertion order.
+      */
+     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
+     /**
+      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
+ ... (6272 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L22975-L22977` → after: `L6293-L6298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R6293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L6293-L6298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/361.js#L6293-L6298) · [Before (L22975-L22977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/361.js#L22975-L22977)

```diff
-       function bU(VV) {
-         return 321 === VV.kind
-       }
+ /**
+  * Make all properties in T required
+  */
+ type Required<T> = {
+     [P in keyof T]-?: T[P];
+ };
```

#### 3. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L22979-L22981` → after: `L6300-L6305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R6300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L6300-L6305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/361.js#L6300-L6305) · [Before (L22979-L22981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/361.js#L22979-L22981)

```diff
-       function hU(VV) {
-         return 323 === VV.kind
-       }
+ /**
+  * Make all properties in T readonly
+  */
+ type Readonly<T> = {
+     readonly [P in keyof T]: T[P];
+ };
```

#### 4. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L22983-L22985` → after: `L6307-L6312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R6307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L6307-L6312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/361.js#L6307-L6312) · [Before (L22983-L22985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/361.js#L22983-L22985)

```diff
-       function QU(VV) {
-         return 324 === VV.kind
-       }
+ /**
+  * From T, pick a set of properties whose keys are in the union K
+  */
+ type Pick<T, K extends keyof T> = {
+     [P in K]: T[P];
+ };
```

#### 5. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L22987-L22989` → after: `L6314-L6319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R6314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L6314-L6319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/361.js#L6314-L6319) · [Before (L22987-L22989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/361.js#L22987-L22989)

```diff
-       function VJ(VV) {
-         return 329 === VV.kind
-       }
+ /**
+  * Construct a type with a set of properties K of type T
+  */
+ type Record<K extends keyof any, T> = {
+     [P in K]: T;
+ };
```

#### 6. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L22991-L22993` → after: `L6321-L6324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R6321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L6321-L6324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/361.js#L6321-L6324) · [Before (L22991-L22993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/361.js#L22991-L22993)

```diff
-       function GJ(VV) {
-         return 331 === VV.kind
-       }
+ /**
+  * Exclude from T those types that are assignable to U
+  */
+ type Exclude<T, U> = T extends U ? never : T;
```

#### 7. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L22995-L22997` → after: `L6326-L6329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R6326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L6326-L6329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/361.js#L6326-L6329) · [Before (L22995-L22997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/361.js#L22995-L22997)

```diff
-       function FJ(VV) {
-         return 333 === VV.kind
-       }
+ /**
+  * Extract from T those types that are assignable to U
+  */
+ type Extract<T, U> = T extends U ? T : never;
```

#### 8. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L22999-L125586` → after: `L6331-L7472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R6331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L6331-L7472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/361.js#L6331-L7472) · [Before (L22999-L125586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/361.js#L22999-L125586)

```diff
-       function kJ(VV) {
-         return 339 === VV.kind
-       }
- 
-       function iJ(VV) {
-         return 334 === VV.kind
-       }
- 
-       function lJ(VV) {
-         return 335 === VV.kind
-       }
- 
-       function fJ(VV) {
-         return 336 === VV.kind
-       }
- 
- ... (102572 more removed lines; see GitHub link above)
+ /**
+  * Construct a type with the properties of T except for those in type K.
+  */
+ type Omit<T, K extends keyof any> = Pick<T, Exclude<keyof T, K>>;
+ 
+ type ArrayBufferLike = ArrayBufferTypes[keyof ArrayBufferTypes];
+ 
+ declare var NaN: number;
+ 
+ declare var Infinity: number;
+ 
+ /**
+  * Provides functionality common to all JavaScript objects.
+  */
+ declare var Object: ObjectConstructor;
+ 
+ ... (1126 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/362.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/362.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46)

#### 1. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/362.js#L4-L13) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/362.js#L4)

```diff
-   54812: (VV, GV, FV) => {
+   54825: (ii, ui, Ui) => {
+     function ei() {
+       return ei = Object.assign ? Object.assign.bind() : function(ii) {
+         for (var ui = 1; ui < arguments.length; ui++) {
+           var Ui = arguments[ui];
+           for (var ei in Ui)({}).hasOwnProperty.call(Ui, ei) && (ii[ei] = Ui[ei])
+         }
+         return ii
+       }, ei.apply(null, arguments)
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L6` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/362.js#L15-L16) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/362.js#L6)

```diff
-       collectImportedWorldCodePluginNames: () => IV
+       e: () => Pi,
+       i: () => li
```

#### 3. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L8-L11` → after: `L18-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L18-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/362.js#L18-L117) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/362.js#L8-L11)

```diff
-     var kV = FV(4299),
-       iV = FV(42531),
-       lV = FV(54545),
-       fV = FV.n(lV);
+     var Ri = !1;
+     try {
+       Ri = "undefined" !== typeof localStorage
+     } catch (Zi) {}
+     var Wi = "undefined" !== typeof process,
+       mi = Ri && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || Wi && {
+         NODE_ENV: "production",
+         PUBLIC_URL: "",
+         WDS_SOCKET_HOST: void 0,
+         WDS_SOCKET_PATH: void 0,
+         WDS_SOCKET_PORT: void 0,
+         FAST_REFRESH: !0,
+         REACT_APP_DEV_URLS: "false"
+       }.DEBUG ? console.log : function(ii) {
+         return ""
+       };
+ ... (84 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L14-L22` → after: `L120-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L120-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/362.js#L120-L197) · [Before (L14-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/362.js#L14-L22)

```diff
-       return fV().isImportDeclaration(VV) && fV().isStringLiteral(VV.moduleSpecifier) && function(VV) {
-         const GV = VV.importClause;
-         if (!GV) return !0;
-         if (GV.isTypeOnly) return !1;
-         const FV = GV.namedBindings;
-         return !(FV && !fV().isNamespaceImport(FV)) || !!GV.name || FV.elements.some((VV => !VV.isTypeOnly))
-       }(VV) || fV().isExportDeclaration(VV) && VV.moduleSpecifier && fV().isStringLiteral(VV.moduleSpecifier) && function(VV) {
-         return !VV.isTypeOnly && (!VV.exportClause || !fV().isNamedExports(VV.exportClause) || 0 === VV.exportClause.elements.length || VV.exportClause.elements.some((VV => !VV.isTypeOnly)))
-       }(VV) ? VV.moduleSpecifier.text : fV().isImportEqualsDeclaration(VV) && !VV.isTypeOnly && fV().isExternalModuleReference(VV.moduleReference) && VV.moduleReference.expression && fV().isStringLiteral(VV.moduleReference.expression) ? VV.moduleReference.expression.text : fV().i … [truncated]
+       throw new Error("Method '" + ii + "' is not implemented.")
+     }
+ 
+     function Ii(ii, ui) {
+       return function() {
+         for (var Ui = arguments.length, ei = new Array(Ui), Ri = 0; Ri < Ui; Ri++) ei[Ri] = arguments[Ri];
+         var Wi = ui.apply(void 0, ei),
+           li = "string" === typeof Wi ? Wi.slice(0, 80) + "..." : Wi;
+         return mi.apply(void 0, ["> " + ii].concat(ei)), mi("< " + li), Wi
+       }
+     }
+     var vi = function(ii) {
+         return ei({}, ii.getDefaultCompilerOptions(), {
+           jsx: ii.JsxEmit.React,
+           strict: !0,
+           esModuleInterop: !0,
+ ... (62 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L26-L79` → after: `L201-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L201-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/362.js#L201-L231) · [Before (L26-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/362.js#L26-L79)

```diff
-       if (!GV.startsWith("./") && !GV.startsWith("../")) return;
-       const iV = ((VV.includes("/") ? VV.slice(0, VV.lastIndexOf("/") + 1) : "") + GV).split("/"),
-         lV = [];
-       for (const kV of iV)
-         if ("" !== kV && "." !== kV)
-           if (".." !== kV) lV.push(kV);
-           else {
-             if (0 === lV.length) return;
-             lV.pop()
-           } const fV = lV.join("/");
-       for (const KV of [fV, `${fV}.ts`, `${fV}.js`])
-         if (KV in FV && !(0, kV.p)(KV)) return KV
-     }
- 
-     function IV(VV) {
-       const GV = new Set,
- ... (38 more removed lines; see GitHub link above)
+       var Ri = new Map;
+       return {
+         compilerHost: ei({}, ii, {
+           getCanonicalFileName: function(ii) {
+             return ii
+           },
+           getDefaultLibFileName: function() {
+             return "/" + Ui.getDefaultLibFileName(ui)
+           },
+           getNewLine: function() {
+             return ii.newLine
+           },
+           getSourceFile: function(ei, Wi) {
+             var mi, li;
+             return Ri.get(ei) || (li = Ui.createSourceFile(ei, ii.readFile(ei), null != (mi = null != Wi ? Wi : ui.target) ? mi : vi(Ui).target, !1), Ri.set(li.fileName, li), li)
+           },
+ ... (15 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/363.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/363.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a)

#### 1. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4-L32` → after: `L4-L113816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L4-L113816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/363.js#L4-L113816) · [Before (L4-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/363.js#L4-L32)

```diff
-   54603: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       default: () => AV
-     });
-     var kV = FV(76),
-       iV = FV(7779),
-       lV = FV(2351),
-       fV = FV(1414),
-       KV = FV.n(fV),
-       yV = FV(1979),
-       IV = FV(1565),
-       dV = FV(7763),
-       XV = FV(7809),
-       MV = FV(7769),
-       LV = FV(7775),
-       jV = FV(1444);
- ... (13 more removed lines; see GitHub link above)
+   54839: (ii, ui, Ui) => {
+     var ei = "/index.js",
+       Ri = {};
+     (ii => {
+       var ui = Object.defineProperty,
+         Ri = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (ii, Ui) => {
+           for (var ei in Ui) ui(ii, ei, {
+             get: Ui[ei],
+             enumerable: !0
+           })
+         }),
+         Wi = {};
+       Ri(Wi, {
+         ANONYMOUS: () => w5,
+         AccessFlags: () => GW,
+         AssertionLevel: () => OU,
+ ... (113797 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L35-L95` → after: `L113819-L122568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR113819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L113819-L122568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/363.js#L113819-L122568) · [Before (L35-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/363.js#L35-L95)

```diff
-       let FV = "";
-       const kV = [],
-         iV = "-" !== GV[0].marker ? "ol" : "ul";
-       for (const {
-           indent: lV,
-           content: fV
-         }
-         of GV) {
-         for (; kV.length > 0 && lV < kV[kV.length - 1];) FV += `</${iV}></li>`, kV.pop();
-         (0 === kV.length || lV > kV[kV.length - 1]) && (kV.length > 0 && (FV = FV.replace(/<\/li>$/, "")), FV += `<${iV} class="DocsList">`, kV.push(lV)), FV += `<li class="DocsListItem">${fV}</li>`
-       }
-       for (; kV.length > 0;) FV += `</${iV}>`, kV.pop(), kV.length > 0 && (FV += "</li>");
-       return FV
-     }
-     dV.c.registerLanguage("javascript", MV.d), dV.c.registerLanguage("typescript", LV.c);
- 
- ... (45 more removed lines; see GitHub link above)
+ 
+       function azi(ii, ui, Ui, ei) {
+         const Ri = de.checkDefined(Azi.SmartIndenter.getContainingList(ei, Ui)),
+           Wi = nZ(Ri, ei);
+         de.assert(-1 !== Wi), 1 !== Ri.length ? (de.assert(!ui.has(ei), "Deleting a node twice"), ui.add(ei), ii.deleteRange(Ui, {
+           pos: Vzi(Ui, ei),
+           end: Wi === Ri.length - 1 ? gzi(Ui, ei, {}) : Hzi(Ui, ei, Ri[Wi - 1], Ri[Wi + 1])
+         })) : xzi(ii, Ui, ei)
+       }(ii => {
+         function ui(ii, ui, Ui) {
+           if (Ui.parent.name) {
+             const ei = de.checkDefined(T0(ui, Ui.pos - 1));
+             ii.deleteRange(ui, {
+               pos: ei.getStart(ui),
+               end: Ui.end
+             })
+ ... (8734 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L97-L112` → after: `L122570-L124395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR122570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L122570-L124395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/363.js#L122570-L124395) · [Before (L97-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/363.js#L97-L112)

```diff
-       },
-       AV = (0, kV.memo)((function(VV) {
-         var GV, FV, fV, MV, LV, AV, TV;
-         let {
-           popOutDocs: cV,
-           hideDocs: pV,
-           tutorialEnabled: aV
-         } = VV;
-         const [BV, mV] = (0, kV.useState)(iV.b[0].id), DV = (0, kV.useRef)(null), CV = (0, kV.useRef)(null), [UV, JV] = (0, kV.useState)(""), [EV, uV] = (0, kV.useState)(0), [rV, ZV] = (0, kV.useState)(null), [WV, vV] = (0, kV.useState)(!1), [SV, PV] = (0, kV.useState)(160), HV = … [truncated]
-         (0, kV.useEffect)((() => {
-           zV && UV.length > 0 && (JV(""), NV((VV => VV + 1)))
-         }), [zV, UV]);
-         const bV = UV.length > 0,
-           hV = (0, kV.useMemo)((() => function(VV) {
-             if (!VV) return [];
-             const GV = VV.toLowerCase(),
+         return 1 === li.size ? tu(li.values()) : li;
+ 
+         function Zi(ii, ui) {
+           const Ui = Wi(ii, ui);
+           if (!Ui || !mi) return Ui;
+           for (const ei of Ui) mi(ei, (ui => {
+             const Ui = Ii.getOriginalLocationEnsuringConfiguredProject(ii, ui);
+             if (!Ui) return;
+             const ei = Ii.getScriptInfo(Ui.fileName);
+             for (const ii of ei.containingProjects) ii.isOrphan() || li.has(ii) || Gi.enqueue({
+               project: ii,
+               location: Ui
+             });
+             const Ri = Ii.getSymlinkedProjects(ei);
+             Ri && Ri.forEach(((ii, ui) => {
+               for (const ei of ii) ei.isOrphan() || li.has(ei) || Gi.enqueue({
+ ... (1810 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L114-L129` → after: `L124397-L124420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR124397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L124397-L124420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/363.js#L124397-L124420) · [Before (L114-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/363.js#L114-L129)

```diff
-             for (const kV of iV.b) {
-               const VV = kV.content.toLowerCase();
-               let iV = 0,
-                 lV = -1,
-                 fV = 0,
-                 KV = VV.indexOf(GV, fV);
-               for (; - 1 !== KV;) - 1 === lV && (lV = KV), iV++, fV = KV + GV.length, KV = VV.indexOf(GV, fV);
-               if (0 === iV) continue;
-               const yV = Math.max(0, lV - 40),
-                 IV = Math.min(kV.content.length, lV + GV.length + 40),
-                 dV = (yV > 0 ? "..." : "") + kV.content.slice(yV, IV).replace(/\n/g, " ") + (IV < kV.content.length ? "..." : "");
-               FV.push({
-                 doc: kV,
-                 matchCount: iV,
-                 snippet: dV
-               })
+             return this.projectService.loadAncestorProjectTree(), this.projectService.forEachEnabledProject((ii => {
+               const ui = ii.getLanguageService().getEditsForFileRename(Ui, ei, Ri, Wi),
+                 Gi = [];
+               for (const Ui of ui) mi.has(Ui.fileName) || (li.push(Ui), Gi.push(Ui.fileName));
+               for (const Ui of Gi) mi.add(Ui)
+             })), ui ? li.map((ii => this.mapTextChangeToCodeEdit(ii))) : li
+           }
+           getCodeFixes(ii, ui) {
+             const {
+               file: Ui,
+               project: ei
+             } = this.getFileAndProject(ii), Ri = ei.getScriptInfoForNormalizedPath(Ui), {
+               startPosition: Wi,
+               endPosition: mi
+             } = this.getStartAndEndPosition(ii, Ri);
+             let li;
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L131-L150` → after: `L124422-L124532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR124422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L124422-L124532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/363.js#L124422-L124532) · [Before (L131-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/363.js#L131-L150)

```diff
-             return FV.sort(((VV, GV) => GV.matchCount - VV.matchCount)), FV
-           }(UV)), [UV]),
-           QV = bV ? null !== (GV = null !== (FV = null === (fV = hV.find((VV => VV.doc.id === BV))) || void 0 === fV ? void 0 : fV.doc) && void 0 !== FV ? FV : null === (MV = hV[0]) || void 0 === MV ? void 0 : MV.doc) && void 0 !== GV ? GV : null : null !== (LV = iV.b.find((VV => … [truncated]
-           {
-             t: VG
-           } = (0, IV.D)(),
-           GG = VG("codeEditor:copySnippet"),
-           FG = (0, kV.useMemo)((() => QV ? function(VV, GV, FV, kV) {
-             let iV = GV;
-             iV = iV.replace(/\r\n/g, "\n");
-             const lV = [];
-             iV = iV.replace(/```(\w*)\n([\s\S]*?)```/g, ((VV, GV, kV) => {
-               const iV = lV.length;
-               let fV = RV(kV);
-               try {
-                 fV = dV.c.highlight(kV.trimEnd(), {
- ... (4 more removed lines; see GitHub link above)
+             return ui ? li.map((ii => this.mapCodeFixAction(ii))) : li
+           }
+           getCombinedCodeFix(ii, ui) {
+             let {
+               scope: Ui,
+               fixId: ei
+             } = ii;
+             de.assert("file" === Ui.type);
+             const {
+               file: Ri,
+               project: Wi
+             } = this.getFileAndProject(Ui.args), mi = Wi.getLanguageService().getCombinedCodeFix({
+               type: "file",
+               fileName: Ri
+             }, ei, this.getFormatOptions(Ri), this.getPreferences(Ri));
+             return ui ? {
+ ... (95 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L152-L162` → after: `L124534-L124763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR124534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L124534-L124763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/363.js#L124534-L124763) · [Before (L152-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/363.js#L152-L162)

```diff
-               return lV.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${GV}"><code>${fV}</code></pre>${gV(FV,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${iV}\0`
-             })), iV = iV.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((GV, kV, iV) => {
-               const fV = lV.length,
-                 KV = 2 === kV.length ? iV.replace(/^ (.*) $/, "$1") : iV;
-               let yV = RV(KV);
-               try {
-                 "apiReference" !== VV && "callbacks" !== VV || (yV = dV.c.highlight(KV.trimEnd().replaceAll("\\|", "|"), {
-                   language: "typescript"
-                 }).value)
-               } catch (IV) {
-                 console.warn("Could not highlight documentation snippet", IV)
+             }(ii)
+           }
+           convertTextChangeToCodeEdit(ii, ui) {
+             return {
+               start: ui.positionToLineOffset(ii.span.start),
+               end: ui.positionToLineOffset(ii.span.start + ii.span.length),
+               ev: ii.ev ? ii.ev : ""
+             }
+           }
+           getBraceMatching(ii, ui) {
+             const {
+               file: Ui,
+               languageService: ei
+             } = this.getFileAndLanguageServiceForSyntacticOperation(ii), Ri = this.projectService.getScriptInfoForNormalizedPath(Ui), Wi = this.bY(ii, Ri), mi = ei.getBraceMatchingAtPosition(Ui, Wi);
+             return mi ? ui ? mi.map((ii => Lti(ii, Ri))) : mi : void 0
+           }
+ ... (214 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L164-L170` → after: `L124765-L124783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR124765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L124765-L124783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/363.js#L124765-L124783) · [Before (L164-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/363.js#L164-L170)

```diff
-               return lV.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${yV}</code>${gV(FV,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${fV}\0`
-             })), iV = RV(iV), iV = iV.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), iV = iV.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), iV = iV.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), iV = iV.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'),  … [truncated]
-             for (let fV = 0; fV < lV.length; fV++) iV = iV.replace(`\0PLACEHOLDER_${fV}\0`, lV[fV]);
-             if (kV) {
-               const VV = RV(kV).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
-                 GV = new RegExp(VV, "gi");
-               iV = iV.replace(/([^<>]+)(?=<|$)/g, (VV => VV.replace(GV, (VV => `<mark class="DocsHighlight">${VV}</mark>`))))
+               null == (Ri = eR) || Ri.instant(eR.Phase.Session, "response", {
+                 seq: vi.seq,
+                 command: vi.command,
+                 success: !!Wi
+               }), Wi ? this.doOutput(Wi, vi.command, vi.seq, !0, li) : mi && this.doOutput(void 0, vi.command, vi.seq, !1, li, "No content available.")
+             } catch (Di) {
+               if (null == (Wi = eR) || Wi.popAll(), Di instanceof NR) return null == (mi = eR) || mi.instant(eR.Phase.Session, "commandCanceled", {
+                 seq: null == vi ? void 0 : vi.seq,
+                 command: null == vi ? void 0 : vi.command
+               }), void this.doOutput({
+                 canceled: !0
+               }, vi.command, vi.seq, !0, this.performanceData);
+               this.logErrorWorker(Di, this.toStringMessage(ii), Si), null == (li = eR) || li.instant(eR.Phase.Session, "commandError", {
+                 seq: null == vi ? void 0 : vi.seq,
+                 command: null == vi ? void 0 : vi.command,
+                 message: Di.message
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L173-L225` → after: `L124792-L125357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR124792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L124792-L125357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/363.js#L124792-L125357) · [Before (L173-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/363.js#L173-L225)

```diff
-           }(QV.id, QV.content, GG, bV ? UV : void 0) : ""), [QV, GG, bV, UV]);
-         (0, kV.useEffect)((() => {
-           const VV = CV.current;
-           if (!VV) return;
-           const GV = VV => {
-             var GV, FV, kV, iV, lV;
-             const fV = null === (GV = (FV = VV.target).closest) || void 0 === GV ? void 0 : GV.call(FV, ".DocsCopyButton");
-             if (!fV) return;
-             VV.preventDefault(), VV.stopPropagation();
-             const KV = null !== (kV = null === (iV = fV.parentElement) || void 0 === iV || null === (lV = iV.querySelector("code")) || void 0 === lV ? void 0 : lV.textContent) && void 0 !== kV ? kV : "";
-             navigator.clipboard.writeText(KV.trimEnd()).then((() => {
-               fV.classList.add("Copied"), setTimeout((() => {
-                 fV.classList.remove("Copied")
-               }), 1500)
-             })).catch((VV => {
-               console.warn("Could not copy documentation code", VV)
- ... (37 more removed lines; see GitHub link above)
+           }
+           getFormatOptions(ii) {
+             return this.projectService.getFormatCodeOptions(ii)
+           }
+           getPreferences(ii) {
+             return this.projectService.getPreferences(ii)
+           }
+           getHostFormatOptions() {
+             return this.projectService.getHostFormatCodeOptions()
+           }
+           getHostPreferences() {
+             return this.projectService.getHostPreferences()
+           }
+         };
+ 
+       function pti(ii) {
+ ... (550 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L227-L233` → after: `L125359-L125384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR125359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L125359-L125384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/363.js#L125359-L125384) · [Before (L227-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/363.js#L227-L233)

```diff
-             const FV = Array.from((null === (GV = CV.current) || void 0 === GV ? void 0 : GV.querySelectorAll(".DocsH2, .DocsH3")) || []).find((GV => {
-               var FV;
-               return null === (FV = GV.textContent) || void 0 === FV ? void 0 : FV.includes(VV)
-             }));
-             FV && FV.scrollIntoView({
-               block: "start",
-               behavior: "smooth"
+             return D8.validatePackageName(ii) === D8.NameValidationResult.Ok && (this.requestedRegistry || (this.requestedRegistry = !0, this.installer.send({
+               kind: "typesRegistry"
+             })), !!(null == (ui = this.typesRegistryCache) ? void 0 : ui.has(ii)))
+           }
+           installPackage(ii) {
+             this.packageInstallId++;
+             const ui = {
+                 kind: "installPackage",
+                 ...ii,
+                 id: this.packageInstallId
+               },
+               Ui = new Promise(((ii, ui) => {
+                 (this.packageInstalledPromise ?? (this.packageInstalledPromise = new Map)).set(this.packageInstallId, {
+                   resolve: ii,
+                   reject: ui
+                 })
+ ... (10 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L235-L236` → after: `L125386-L125391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR125386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L125386-L125391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/363.js#L125386-L125391) · [Before (L235-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/363.js#L235-L236)

```diff
-           }), [CV]),
-           yG = (0, kV.useCallback)((VV => {
+           }
+           enqueueInstallTypingsRequest(ii, ui, Ui) {
+             const ei = ssi(ii, ui, Ui);
+             this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Scheduling throttled operation:${j8(ei)}`), this.activeRequestCount < this.maxActiveRequestCount ? this.scheduleRequest(ei) : (this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Deferring request for: ${ei … [truncated]
+           }
+           handleMessage(ii) {
```

#### 11. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L238-L411` → after: `L125393-L125429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR125393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L125393-L125429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/363.js#L125393-L125429) · [Before (L238-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/363.js#L238-L411)

```diff
-             const kV = null !== (GV = null === (FV = DV.current) || void 0 === FV ? void 0 : FV.clientWidth) && void 0 !== GV ? GV : window.innerWidth,
-               iV = Math.max(120, kV - 200);
-             return Math.min(Math.max(VV, 120), iV)
-           }), []),
-           IG = (0, kV.useCallback)((() => {
-             var VV;
-             HV.current && (HV.current = !1, null === (VV = DV.current) || void 0 === VV || VV.classList.remove("DocsSidebarResizing"))
-           }), []),
-           dG = (0, kV.useCallback)((VV => {
-             var GV;
-             VV.preventDefault(), HV.current = !0, null === (GV = DV.current) || void 0 === GV || GV.classList.add("DocsSidebarResizing")
-           }), []);
-         (0, kV.useEffect)((() => {
-           const VV = DV.current,
-             GV = VV => {
-               if (!HV.current || !DV.current) return;
- ... (158 more removed lines; see GitHub link above)
+             switch (this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Received response:${j8(ii)}`), ii.kind) {
+               case d8:
+                 this.typesRegistryCache = new Map(Object.entries(ii.typesRegistry));
+                 break;
+               case Y8: {
+                 const ei = null == (ui = this.packageInstalledPromise) ? void 0 : ui.get(ii.id);
+                 de.assertIsDefined(ei, "Should find the promise for package install"), null == (Ui = this.packageInstalledPromise) || Ui.delete(ii.id), ii.success ? ei.resolve({
+                   successMessage: ii.message
+                 }) : ei.reject(ii.message), this.projectService.updateTypingsForProject(ii), this.event(ii, "setTypings");
+                 break
+               }
+               case t8: {
+                 const ui = {
+                     message: ii.message
+                   },
+                   Ui = "typesInstallerInitializationFailed";
+ ... (21 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L413-L419` → after: `L125431-L125451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR125431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L125431-L125451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/363.js#L125431-L125451) · [Before (L413-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/363.js#L413-L419)

```diff
-                     children: "\u25bc"
-                   })]
-                 }), (0, jV.jsx)("div", {
-                   className: "DocsContent",
-                   ref: CV,
-                   dangerouslySetInnerHTML: {
-                     __html: FG
+                     Ui = "telemetry";
+                   this.event(ui, Ui)
+                 }
+                 const ui = {
+                     eventId: ii.eventId,
+                     packages: ii.packagesToInstall,
+                     success: ii.installSuccess
+                   },
+                   Ui = "endInstallTypes";
+                 this.event(ui, Ui);
+                 break
+               }
+               case z8:
+                 this.projectService.updateTypingsForProject(ii);
+                 break;
+               case Q8:
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L421-L426` → after: `L125453-L125586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR125453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L125453-L125586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/363.js#L125453-L125586) · [Before (L421-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/363.js#L421-L426)

```diff
-                 })]
-               })]
-             })]
-           })
-         })
-       }))
+                   this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Skipping defunct request for: ${ii.projectName}`)
+                 }
+                 this.projectService.updateTypingsForProject(ii), this.event(ii, "setTypings");
+                 break;
+               case T8:
+                 this.projectService.watchTypingLocations(ii)
+             }
+           }
+           scheduleRequest(ui) {
+             this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Scheduling request for: ${ui.projectName}`), this.activeRequestCount++, this.host.setTimeout((() => {
+               this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Sending request:${j8(ui)}`), this.installer.send(ui)
+             }), ii.requestDelayMillis, `${ui.projectName}::${ui.kind}`)
+           }
+         };
+       DTi.requestDelayMillis = 100;
+       var ZTi = DTi,
+ ... (118 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/364.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/364.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e)

#### 1. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/364.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/364.js#L4-L6)

```diff
-   54799: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       handleLobbyPromoMessage: () => eV
+   55137: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       collectImportedWorldCodePluginNames: () => Ii
```

#### 2. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L8-L22` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/364.js#L8-L11) · [Before (L8-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/364.js#L8-L22)

```diff
-     var kV = FV(1828),
-       iV = FV(42499),
-       lV = FV(2727),
-       fV = FV(2645),
-       KV = FV(1795),
-       yV = FV(1841),
-       IV = FV(3340),
-       dV = FV(838);
-     let XV = null;
- 
-     function MV() {
-       var VV;
-       null === (VV = XV) || void 0 === VV || VV(), XV = null
-     }
-     const LV = 6e5;
+     var ei = Ui(4533),
+       Ri = Ui(42495),
+       Wi = Ui(54839),
+       mi = Ui.n(Wi);
```

#### 3. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L25-L35` → after: `L14-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L14-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/364.js#L14-L23) · [Before (L25-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/364.js#L25-L35)

```diff
-       if (null === (0, iV.q)(VV)) return;
-       const GV = function() {
-         MV();
-         let VV = !1,
-           GV = null;
-         const {
-           websocketUrl: FV,
-           lobbyName: kV
-         } = fV.gameBridge.latest("connectedGame"), iV = fV.gameBridge.subscribe("connectedGame", (VV => {
-           VV.websocketUrl === FV && VV.lobbyName === kV || lV()
-         }));
+       return mi().isImportDeclaration(ii) && mi().isStringLiteral(ii.moduleSpecifier) && function(ii) {
+         const ui = ii.importClause;
+         if (!ui) return !0;
+         if (ui.isTypeOnly) return !1;
+         const Ui = ui.namedBindings;
+         return !(Ui && !mi().isNamespaceImport(Ui)) || !!ui.name || Ui.elements.some((ii => !ii.isTypeOnly))
+       }(ii) || mi().isExportDeclaration(ii) && ii.moduleSpecifier && mi().isStringLiteral(ii.moduleSpecifier) && function(ii) {
+         return !ii.isTypeOnly && (!ii.exportClause || !mi().isNamedExports(ii.exportClause) || 0 === ii.exportClause.elements.length || ii.exportClause.elements.some((ii => !ii.isTypeOnly)))
+       }(ii) ? ii.moduleSpecifier.text : mi().isImportEqualsDeclaration(ii) && !ii.isTypeOnly && mi().isExternalModuleReference(ii.moduleReference) && ii.moduleReference.expression && mi().isStringLiteral(ii.moduleReference.expression) ? ii.moduleReference.expression.text : mi().i … [truncated]
+     }
```

#### 4. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L37-L60` → after: `L25-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L25-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/364.js#L25-L37) · [Before (L37-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/364.js#L37-L60)

```diff
-         function lV() {
-           var FV;
-           VV = !0, null === (FV = GV) || void 0 === FV || FV(), iV()
-         }
-         return XV = lV, () => {
-           if (VV) return;
-           (0, dV.m)("lobby_promo_v1"), (0, IV.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.exposure");
-           const FV = performance.now();
-           GV = (0, yV.o)((VV => {
-             let {
-               fps: GV,
-               startMs: kV
-             } = VV;
-             kV >= FV && (lV(), (0, IV.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.fps", GV.toFixed(1)))
-           }))
-         }
- ... (8 more removed lines; see GitHub link above)
+     function Gi(ii, ui, Ui) {
+       if (!ui.startsWith("./") && !ui.startsWith("../")) return;
+       const Ri = ((ii.includes("/") ? ii.slice(0, ii.lastIndexOf("/") + 1) : "") + ui).split("/"),
+         Wi = [];
+       for (const ei of Ri)
+         if ("" !== ei && "." !== ei)
+           if (".." !== ei) Wi.push(ei);
+           else {
+             if (0 === Wi.length) return;
+             Wi.pop()
+           } const mi = Wi.join("/");
+       for (const li of [mi, `${mi}.ts`, `${mi}.js`])
+         if (li in Ui && !(0, ei.j)(li)) return li
```

#### 5. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L64-L82` → after: `L40-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L40-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/364.js#L40-L63) · [Before (L64-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/364.js#L64-L82)

```diff
-     function eV(VV, GV) {
-       VV === iV.h ? jV(GV) : VV === iV.l ? function(VV) {
-         const GV = (0, iV.q)(VV);
-         null !== GV && (RV = !0, FV.e(263).then((() => FV(65983))).then((VV => {
-           let {
-             openLobbyPromoPopup: FV
-           } = VV;
-           FV(GV.pack)
-         })).catch((VV => {
-           console.error("Lobby promo popup failed to load", VV)
-         })))
-       }(GV) : VV === iV.e && (MV(), RV && FV.e(263).then((() => FV(65983))).then((VV => {
-         let {
-           closeLobbyPromoPopup: GV
-         } = VV;
-         GV()
- ... (3 more removed lines; see GitHub link above)
+     function Ii(ii) {
+       const ui = new Set,
+         Ui = (0, Ri.c)(ii);
+       if (!Ui) return [];
+       const ei = [Ui],
+         Wi = new Set;
+       for (; ei.length > 0;) {
+         const Ui = ei.pop();
+         if (!Ui || Wi.has(Ui)) continue;
+         Wi.add(Ui);
+         const Ii = mi().createSourceFile(Ui, ii[Ui], mi().ScriptTarget.Latest, !1),
+           vi = Ii => {
+             const Si = li(Ii),
+               Pi = Si ? (0, Ri.q)(Si) : null;
+             if (Pi) ui.add(Pi);
+             else if (Si) {
+ ... (8 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L84` → after: `L65-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L65-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/364.js#L65-L79) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/364.js#L84)

```diff
-   }
+   },
+   54879: ii => {
+     function ui(ii) {
+       var ui = new Error("Cannot find module '" + ii + "'");
+       throw ui.code = "MODULE_NOT_FOUND", ui
+     }
+     ui.keys = () => [], ui.resolve = ui, ui.id = 54879, ii.exports = ui
+   },
+   54868: () => {},
+   54853: () => {},
+   54888: () => {},
+   54864: () => {},
+   54861: () => {},
+   54844: () => {},
+   54871: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/365.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/365.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999)

#### 1. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/365.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/365.js#L4)

```diff
-   54802: (VV, GV, FV) => {
+   54910: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/365.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/365.js#L6)

```diff
-       openSeasonPassRewardsCreditedPopup: () => fV
+       default: () => qi
```

#### 3. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8-L10` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/365.js#L8-L19) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/365.js#L8-L10)

```diff
-     var kV = FV(1863),
-       iV = FV(1870),
-       lV = FV(1444);
+     var ei = Ui(80),
+       Ri = Ui(8037),
+       Wi = Ui(2304),
+       mi = Ui(1320),
+       li = Ui.n(mi),
+       Gi = Ui(1939),
+       Ii = Ui(1470),
+       vi = Ui(8017),
+       Si = Ui(8068),
+       Pi = Ui(8029),
+       Di = Ui(8034),
+       Zi = Ui(1366);
```

#### 4. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13-L31` → after: `L22-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L22-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/365.js#L22-L188) · [Before (L13-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/365.js#L13-L31)

```diff
-       kV.NotificationProvider.showCustomPopup({
-         body: GV => (0, lV.jsx)(iV.k, {
-           className: "SeasonPassRewardsCreditedPopup",
-           title: "seasonPass:rewardsCreditedTitle",
-           subtitle: "seasonPass:rewardsCreditedText",
-           confirm: {
-             text: "general:ok",
-             onClick: GV
-           },
-           children: (0, lV.jsx)("ul", {
-             className: "SeasonPassRewardsCreditedList",
-             children: VV.map((VV => {
-               let {
-                 name: GV,
-                 amount: FV
-               } = VV;
- ... (3 more removed lines; see GitHub link above)
+       return ii.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
+     }
+ 
+     function Qi(ii) {
+       const ui = [];
+       for (const Wi of ii.split("\n")) {
+         const ii = Wi.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
+         ii && ui.push({
+           indent: ii[1].replace(/\t/g, "  ").length,
+           marker: ii[2],
+           content: ii[3]
+         })
+       }
+       let Ui = "";
+       const ei = [],
+         Ri = "-" !== ui[0].marker ? "ol" : "ul";
+ ... (151 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L34-L37` → after: `L212-L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L212-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/365.js#L212-L426) · [Before (L34-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/365.js#L34-L37)

```diff
-         }),
-         unlockPointerKey: "seasonPassRewardsCredited"
-       })
-     }
+         }), [ci, Ru]);
+         const lu = (0, ei.useCallback)((ii => {
+             if (!Ei.current) return;
+             const ui = Ei.current.querySelectorAll(".DocsHighlight");
+             if (0 === ui.length) return;
+             const Ui = (yi + ii + ui.length) % ui.length;
+             Ki(Ui), oi(Ui)
+           }), [yi]),
+           Gu = (0, ei.useCallback)((ii => {
+             var ui;
+             const Ui = null === (ui = Ti[ii]) || void 0 === ui ? void 0 : ui.tabStep;
+             Ui && Ui === Ji && (0, ti.e)(Ui), ii !== ni ? (xi(!0), Vi(ii), Ki(0), Ei.current && (Ei.current.scrollTop = 0), Ci && oi(0)) : xi(!Fi)
+           }), [Ci, ni, Fi, Ji]),
+           Iu = (0, ei.useCallback)((ii => {
+             var ui;
+             const Ui = Array.from((null === (ui = Ei.current) || void 0 === ui ? void 0 : ui.querySelectorAll(".DocsH2, .DocsH3")) || []).find((ui => {
+ ... (199 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/366.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/366.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c)

#### 1. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/366.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/366.js#L4-L6)

```diff
-   54817: (VV, GV, FV) => {
-     FV.d(GV, {
-       ensureLocalBloxdTypes: () => gV
+   55113: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       handleLobbyPromoMessage: () => Qi
```

#### 2. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L8-L17` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L8-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/366.js#L8-L22) · [Before (L8-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/366.js#L8-L17)

```diff
-     var kV = FV(7818),
-       iV = FV(54524),
-       lV = FV(54522),
-       fV = FV(42520),
-       KV = FV(42531),
-       yV = FV(42542);
-     const IV = JSON.stringify({
-       name: "@bloxd",
-       types: "index.d.ts"
-     }, null, "\t") + "\n";
+     var ei = Ui(1746),
+       Ri = Ui(42478),
+       Wi = Ui(2696),
+       mi = Ui(2616),
+       li = Ui(1708),
+       Gi = Ui(1774),
+       Ii = Ui(3339),
+       vi = Ui(812);
+     let Si = null;
+ 
+     function Pi() {
+       var ii;
+       null === (ii = Si) || void 0 === ii || ii(), Si = null
+     }
+     const Di = 6e5;
```

#### 3. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L20` → after: `L25-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L25-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/366.js#L25-L60) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/366.js#L20)

```diff
-       return VV.replace(/^\//, "")
+       if (null === (0, Ri.m)(ii)) return;
+       const ui = function() {
+         Pi();
+         let ii = !1,
+           ui = null;
+         const {
+           websocketUrl: Ui,
+           lobbyName: ei
+         } = mi.gameBridge.latest("connectedGame"), Ri = mi.gameBridge.subscribe("connectedGame", (ii => {
+           ii.websocketUrl === Ui && ii.lobbyName === ei || Wi()
+         }));
+ 
+         function Wi() {
+           var Ui;
+           ii = !0, null === (Ui = ui) || void 0 === Ui || Ui(), Ri()
+         }
+ ... (20 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L23-L107` → after: `L64-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L64-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/366.js#L64-L82) · [Before (L23-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/366.js#L23-L107)

```diff
-     function XV(VV) {
-       return dV((0, KV.v)(VV.name, "")).replace(/\/$/, "")
-     }
- 
-     function MV(VV) {
-       return VV.typesVfsPath.slice(VV.typesVfsPath.lastIndexOf("/") + 1)
-     }
- 
-     function LV(VV) {
-       return JSON.stringify({
-         name: VV.specifier,
-         types: MV(VV)
-       }, null, "\t") + "\n"
-     }
-     async function jV(VV) {
-       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
- ... (69 more removed lines; see GitHub link above)
+     function Qi(ii, ui) {
+       ii === Ri.f ? Zi(ui) : ii === Ri.g ? function(ii) {
+         const ui = (0, Ri.m)(ii);
+         null !== ui && (Xi = !0, Ui.e(265).then((() => Ui(66103))).then((ii => {
+           let {
+             openLobbyPromoPopup: Ui
+           } = ii;
+           Ui(ui.pack)
+         })).catch((ii => {
+           console.error("Lobby promo popup failed to load", ii)
+         })))
+       }(ui) : ii === Ri.c && (Pi(), Xi && Ui.e(265).then((() => Ui(66103))).then((ii => {
+         let {
+           closeLobbyPromoPopup: ui
+         } = ii;
+         ui()
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/367.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/367.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4)

#### 1. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/367.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/367.js#L4-L6)

```diff
-   54840: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => IV
+   55121: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       openSeasonPassRewardsCreditedPopup: () => mi
```

#### 2. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L8-L156` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/367.js#L8-L10) · [Before (L8-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/367.js#L8-L156)

```diff
-     var kV = FV(43467),
-       iV = FV(43487),
-       lV = FV(43460),
-       fV = FV(43473),
-       KV = FV(43550);
-     class yV {
-       constructor(VV, GV, FV, kV) {
-         this.name = VV, this.worldAxisForNormal = GV, this.worldAxisForFileX = FV, this.worldAxisForFileY = kV
-       }
-     }
-     class IV {
-       static _NearestPow2Floor(VV) {
-         return VV <= 1 ? 1 : 1 << Math.floor(Math.log2(VV))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(VV) {
-         if (!VV.isCube) return null;
- ... (133 more removed lines; see GitHub link above)
+     var ei = Ui(1803),
+       Ri = Ui(1807),
+       Wi = Ui(1366);
```

#### 3. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L159` → after: `L13-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L13-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/367.js#L13-L36) · [Before (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/367.js#L159)

```diff
-       return VV.charCodeAt(0) + (VV.charCodeAt(1) << 8) + (VV.charCodeAt(2) << 16) + (VV.charCodeAt(3) << 24)
+       ei.NotificationProvider.showCustomPopup({
+         body: ui => (0, Wi.jsx)(Ri.j, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: ui
+           },
+           children: (0, Wi.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+             children: ii.map((ii => {
+               let {
+                 name: ui,
+                 amount: Ui
+               } = ii;
+ ... (8 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/368.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/368.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64)

#### 1. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/368.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/368.js#L2)

```diff
- export const ids = [367, 368];
+ export const ids = [368];
```

#### 2. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/368.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/368.js#L4-L6)

```diff
-   54850: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       _DDSTextureLoader: () => lV
+   55142: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       ensureLocalBloxdTypes: () => zi
```

#### 3. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L8-L12` → after: `L8-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L8-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/368.js#L8-L42) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/368.js#L8-L12)

```diff
-     var kV = FV(43460),
-       iV = FV(54834);
-     class lV {
-       constructor() {
-         this.supportCascades = !0
+     var ei = Ui(8074),
+       Ri = Ui(54818),
+       Wi = Ui(54814),
+       mi = Ui(42491),
+       li = Ui(42495),
+       Gi = Ui(42504);
+     const Ii = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
+ 
+     function vi(ii) {
+       return ii.replace(/^\//, "")
+     }
+ 
+     function Si(ii) {
+ ... (19 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L14-L32` → after: `L44-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L44-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/368.js#L44-L59) · [Before (L14-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/368.js#L14-L32)

```diff
-       loadCubeData(VV, GV, FV, lV) {
-         const fV = GV.JR();
-         let KV, yV = !1,
-           IV = 1e3;
-         if (Array.isArray(VV))
-           for (let kV = 0; kV < VV.length; kV++) {
-             const FV = VV[kV];
-             KV = iV.DDSTools.GetDDSInfo(FV), GV.width = KV.width, GV.height = KV.height, yV = (KV.isRGB || KV.isLuminance || KV.mipmapCount > 1) && GV.generateMipMaps, fV._unpackFlipY(KV.isCompressed), iV.DDSTools.UploadDDSLevels(fV, GV, FV, KV, yV, 6, -1, kV), KV.isFourCC || 1 ! … [truncated]
-           } else {
-             const lV = VV;
-             KV = iV.DDSTools.GetDDSInfo(lV), GV.width = KV.width, GV.height = KV.height, FV && (KV.sphericalPolynomial = new kV.h), yV = (KV.isRGB || KV.isLuminance || KV.mipmapCount > 1) && GV.generateMipMaps, fV._unpackFlipY(KV.isCompressed), iV.DDSTools.UploadDDSLevels(fV, GV, … [truncated]
-           }
-         fV._setCubeMapTextureParams(GV, yV, IV), GV.isReady = !0, GV.onLoadedObservable.notifyObservers(GV), GV.onLoadedObservable.clear(), lV && lV({
-           isDDS: !0,
-           width: GV.width,
-           info: KV,
- ... (3 more removed lines; see GitHub link above)
+       return Ui
+     }
+     async function Xi(ii, ui, Ui) {
+       const ei = Si(ui),
+         Ri = await (0, Gi.l)(ii, ei);
+       if (!Ri) return;
+       const Wi = new Set([Pi(ui), "package.json"]);
+       if (Ui)
+         for (const Gi of Object.keys(ui.files)) Wi.add(Gi);
+       const mi = await Zi(Ri),
+         li = new Set;
+       for (const Si of mi) {
+         if (Wi.has(Si)) continue;
+         await (0, Gi.z)(ii, `${ei}/${Si}`);
+         const ui = Si.split("/");
+         for (let ii = 1; ii < ui.length; ii++) li.add(ui.slice(0, ii).join("/"))
```

#### 5. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L34-L39` → after: `L61-L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L61-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/368.js#L61-L66) · [Before (L34-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/368.js#L34-L39)

```diff
-       loadData(VV, GV, FV) {
-         const kV = iV.DDSTools.GetDDSInfo(VV),
-           lV = (kV.isRGB || kV.isLuminance || kV.mipmapCount > 1) && GV.generateMipMaps && Math.max(kV.width, kV.height) >> kV.mipmapCount - 1 === 1;
-         FV(kV.width, kV.height, lV, kV.isFourCC, (() => {
-           iV.DDSTools.UploadDDSLevels(GV.JR(), GV, VV, kV, lV, 1)
-         }))
+       const Ii = [...li].sort(((ii, ui) => ui.split("/").length - ii.split("/").length));
+       for (const Si of Ii) try {
+         await (0, Gi.z)(ii, `${ei}/${Si}`)
+       } catch (vi) {
+         if (vi instanceof DOMException && "InvalidModificationError" === vi.name) continue;
+         throw vi
```

#### 6. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L198` → after: `L71-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L71-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/368.js#L71-L94) · [Before (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/368.js#L198)

```diff
-       return VV.charCodeAt(0) + (VV.charCodeAt(1) << 8) + (VV.charCodeAt(2) << 16) + (VV.charCodeAt(3) << 24)
+       const ui = {
+         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
+       };
+       for (const ei of Object.values(mi.g)) ui[ei.specifier] = [`.${ei.typesVfsPath}`];
+       const Ui = [];
+       for (const ei of ii)
+         for (const ii of Object.keys(ei.files)) Ui.push(vi((0, li.r)(ei.name, ii)));
+       return JSON.stringify({
+         compilerOptions: {
+           allowJs: !0,
+           checkJs: !1,
+           strict: !1,
+           module: "ESNext",
+           moduleResolution: "bundler",
+           target: "ES2015",
+           noEmit: !0,
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L200-L466` → after: `L96-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L96-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/368.js#L96-L107) · [Before (L200-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/368.js#L200-L466)

```diff
-     const dV = IV("DXT1"),
-       XV = IV("DXT3"),
-       MV = IV("DXT5"),
-       LV = IV("DX10");
-     class jV {
-       static GetDDSInfo(VV) {
-         const GV = new Int32Array(VV.buffer, VV.byteOffset, 31),
-           FV = new Int32Array(VV.buffer, VV.byteOffset, 35);
-         let kV = 1;
-         GV[2] & KV && (kV = Math.max(1, GV[7]));
-         const iV = GV[21],
-           lV = iV === LV ? FV[32] : 0;
-         let fV = 0;
-         switch (iV) {
-           case 113:
-             fV = 2;
- ... (251 more removed lines; see GitHub link above)
+     async function zi(ii) {
+       let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+       const Ui = new Set(ui.map((ii => ii.name))),
+         Pi = Object.values(mi.g).flatMap((ui => {
+           const ei = vi(ui.typesVfsPath),
+             Ri = `${Si(ui)}/package.json`;
+           return [...Ui.has(ui.name) ? Object.entries(ui.files).map((Ui => {
+             let [ei, Ri] = Ui;
+             return (0, Gi.F)(ii, vi((0, li.r)(ui.name, ei)), Ri)
+           })) : [], (0, Gi.F)(ii, ei, ui.types), (0, Gi.F)(ii, Ri, Di(ui))]
+         }));
+       await Promise.all([(0, Gi.F)(ii, "node_modules/@bloxd/index.d.ts", ei.default), (0, Gi.F)(ii, "node_modules/@bloxd/globals.d.ts", Wi.d), (0, Gi.F)(ii, "node_modules/@bloxd/lib.d.ts", Ri.c), (0, Gi.F)(ii, "node_modules/@bloxd/package.json", Ii), (0, Gi.F)(ii, "tsconfig.json" … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/369.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/369.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c)

#### 1. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L4-L1668` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/369.js#L4) · [Before (L4-L1668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/369.js#L4-L1668)

```diff
-   54868: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       _ENVTextureLoader: () => QV
-     });
-     var kV = FV(43422),
-       iV = FV(43467),
-       lV = FV(43487),
-       fV = FV(43460),
-       KV = FV(43315),
-       yV = FV(43505),
-       IV = (FV(43593), FV(43514)),
-       dV = FV(43614),
-       XV = FV(43319),
-       MV = FV(43331),
-       LV = FV(43523),
-       jV = FV(43541),
- ... (1649 more removed lines; see GitHub link above)
+   55166: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L1670-L1671` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/369.js#L6) · [Before (L1670-L1671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/369.js#L1670-L1671)

```diff
-       b: () => IV,
-       f: () => dV
+       e: () => Ii
```

#### 3. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L1673-L1865` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/369.js#L8-L12) · [Before (L1673-L1865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/369.js#L1673-L1865)

```diff
-     var kV = FV(43630),
-       iV = FV(43703),
-       lV = FV(43319),
-       fV = FV(43331),
-       KV = FV(43745);
-     const yV = {
-       positions: [1, 1, -1, 1, -1, -1, 1, -1],
-       indices: [0, 1, 2, 0, 2, 3]
-     };
-     class IV {
-       constructor(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yV;
-         this._fullscreenViewport = new iV.d(0, 0, 1, 1);
-         const FV = GV.positions ?? yV.positions,
-           lV = GV.indices ?? yV.indices;
-         this.engine = VV, this._vertexBuffers = {
- ... (177 more removed lines; see GitHub link above)
+     var ei = Ui(43414),
+       Ri = Ui(43429),
+       Wi = Ui(43405),
+       mi = Ui(43423),
+       li = Ui(43489);
```

#### 4. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L1877` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/369.js#L24) · [Before (L1877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/369.js#L1877)

```diff
-         VV.IFV()?.JR().flushFramebuffer();
+         ii.aui()?.FX().flushFramebuffer();
```

#### 5. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L1920` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/369.js#L67) · [Before (L1920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/369.js#L1920)

```diff
-         const iV = VV instanceof Float32Array ? VV : Float32Array.from(VV),
+         const Ri = ii instanceof Float32Array ? ii : Float32Array.from(ii),
```
