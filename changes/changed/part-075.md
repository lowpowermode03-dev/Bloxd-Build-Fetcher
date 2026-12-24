# Changed — Bundle Modifications Report (Part 075 / 087)

- **Updated at**: `2026-12-25T00:02 JST`
- **Part**: `75 / 87` (**357** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 074](part-074.md) · [Part 076 →](part-076.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmPlay.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmPlay.js` (1210 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f)

#### 282. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3296-L3297` → after: `L3379-L3380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3379-L3380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3379-L3380) · [Before (L3296-L3297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3296-L3297)

```diff
-       const dV = (fV ? ik.d : 0) | (yV ? ik.b : 0);
-       return (di | IV << ik.h | dV) >>> 0
+       const vi = (mi ? ve.e : 0) | (Gi ? ve.c : 0);
+       return (kR | Ii << ve.i | vi) >>> 0
```

#### 283. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3300-L3302` → after: `L3383-L3385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3383-L3385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3383-L3385) · [Before (L3300-L3302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3300-L3302)

```diff
-       low: ik.t.Low,
-       default: ik.t.Default,
-       high: ik.t.High
+       low: ve.s.Low,
+       default: ve.s.Default,
+       high: ve.s.High
```

#### 284. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3304-L3318` → after: `L3387-L3401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3387-L3401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3387-L3401) · [Before (L3304-L3318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3304-L3318)

```diff
-     var Li = FV(39184),
-       ji = FV(6714),
-       Ri = FV(41817),
-       ei = FV(41811),
-       gi = FV(41821);
-     const Yi = lk.bb.ChunkRequested | lk.bb.ChunkStored | lk.bb.MeshLanded | lk.bb.PlayerChunk | lk.bb.WorldgenQueued | lk.bb.WorldgenGenerated | lk.bb.PlaceWaitOut | lk.bb.PlacedLateNear | lk.bb.PlacedLateFar;
-     var wi = FV(6450),
-       oi = FV(42684),
-       Oi = FV(4277),
-       ti = FV(2208),
-       qi = FV(2325),
-       Ai = FV(1930),
-       Ti = FV(5448),
-       ci = FV(813),
-       ai = FV(897);
+     var VR = Ui(39222),
+       HR = Ui(7005),
+       ER = Ui(41903),
+       fR = Ui(41901),
+       NR = Ui(41911);
+     const yR = Se.mb.ChunkRequested | Se.mb.ChunkStored | Se.mb.MeshLanded | Se.mb.PlayerChunk | Se.mb.WorldgenQueued | Se.mb.WorldgenGenerated | Se.mb.PlaceWaitOut | Se.mb.PlacedLateNear | Se.mb.PlacedLateFar;
+     var KR = Ui(6738),
+       cR = Ui(42670),
+       oR = Ui(4506),
+       FR = Ui(2190),
+       xR = Ui(2280),
+       aR = Ui(1891),
+       AR = Ui(5711),
+       MR = Ui(785),
+       bR = Ui(864);
```

#### 285. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3336` → after: `L3419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3419) · [Before (L3336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3336)

```diff
-           return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && Ei === VV && !(0, MV.e)()
+           return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && iW === ii && !(0, Pi.f)()
```

#### 286. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3340` → after: `L3423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3423) · [Before (L3340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3340)

```diff
-     var Zi = FV(2429);
+     var eW = Ui(7205);
```

#### 287. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3343` → after: `L3426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3426) · [Before (L3343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3343)

```diff
-       const GV = VV instanceof Element && VV !== document.body && VV !== document.documentElement && !(0, qi.p)(VV) && !VV.closest("#root");
+       const ui = ii instanceof Element && ii !== document.body && ii !== document.documentElement && !(0, xR.j)(ii) && !ii.closest("#root");
```

#### 288. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3345` → after: `L3428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3428) · [Before (L3345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3345)

```diff
-         editable: (0, Zi.e)(VV),
+         editable: (0, eW.f)(ii),
```

#### 289. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3349-L3350` → after: `L3432-L3433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3432-L3433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3432-L3433) · [Before (L3349-L3350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3349-L3350)

```diff
-     var vi = FV(1266),
-       Si = FV(6064);
+     var WW = Ui(1202),
+       mW = Ui(6383);
```

#### 290. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3353` → after: `L3436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3436) · [Before (L3353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3353)

```diff
-       return VV instanceof HTMLIFrameElement && null !== VV.closest(`[${Si.d}]`)
+       return ii instanceof HTMLIFrameElement && null !== ii.closest(`[${mW.g}]`)
```

#### 291. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3355-L3358` → after: `L3438-L3441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3438-L3441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3438-L3441) · [Before (L3355-L3358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3355-L3358)

```diff
-     var Hi = FV(4286),
-       ni = FV(7885),
-       xi = FV(6453);
-     const si = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option" … [truncated]
+     var GW = Ui(4515),
+       IW = Ui(8140),
+       vW = Ui(6747);
+     const SW = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option" … [truncated]
```

#### 292. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3362-L3363` → after: `L3445-L3446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3445-L3446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3445-L3446) · [Before (L3362-L3363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3362-L3363)

```diff
-           (0, oF.B)() && "mouse" === VV.pointerType && ("pointercancel" === VV.type ? this.end(!1) : "pointerup" !== VV.type && 0 !== VV.buttons || this.end(!0))
-         }, this.releaseAsk = new xi.b(VV)
+           (0, gU.z)() && "mouse" === ii.pointerType && ("pointercancel" === ii.type ? this.end(!1) : "pointerup" !== ii.type && 0 !== ii.buttons || this.end(!0))
+         }, this.releaseAsk = new vW.c(ii)
```

#### 293. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3370` → after: `L3453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3453) · [Before (L3370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3370)

```diff
-         return GV && (0, oF.X)(!0), GV
+         return ui && (0, gU.T)(!0), ui
```

#### 294. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3373` → after: `L3456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3456) · [Before (L3373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3373)

```diff
-         this.releaseAsk.cancel(), (0, oF.B)() && ((0, oF.X)(!1), VV && this.releaseAsk.start())
+         this.releaseAsk.cancel(), (0, gU.z)() && ((0, gU.T)(!1), ii && this.releaseAsk.start())
```

#### 295. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3376-L3378` → after: `L3459-L3461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3459-L3461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3459-L3461) · [Before (L3376-L3378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3376-L3378)

```diff
-     var zi = FV(1754),
-       bi = FV(44175),
-       Qi = FV(7213);
+     var DW = Ui(1653),
+       ZW = Ui(44154),
+       XW = Ui(7449);
```

#### 296. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3395` → after: `L3478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3478) · [Before (L3395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3395)

```diff
-         const lV = iV > Qi.c,
+         const Wi = Ri > XW.d,
```

#### 297. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3424` → after: `L3507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3507) · [Before (L3424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3424)

```diff
-       return null !== (GV = FV[FV.length >> 1]) && void 0 !== GV ? GV : Number.NaN
+       return null !== (ui = Ui[Ui.length >> 1]) && void 0 !== ui ? ui : Number.NaN
```

#### 298. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3446-L3448` → after: `L3529-L3531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3529-L3531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3529-L3531) · [Before (L3446-L3448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3446-L3448)

```diff
-       } = (0, fi.o)();
-       if (!iV.has("transfer")) return console.info(`[mid frames] parts ${[...iV].join(",")||"none"}: no transfer`), VV;
-       lV && console.info(`[mid frames] parts ${[...iV].join(",")}`);
+       } = (0, qR.h)();
+       if (!Ri.has("transfer")) return console.info(`[mid frames] parts ${[...Ri].join(",")||"none"}: no transfer`), ii;
+       Wi && console.info(`[mid frames] parts ${[...Ri].join(",")}`);
```

#### 299. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3455` → after: `L3538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3538) · [Before (L3455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3455)

```diff
-       return null !== fV ? (console.info(`[mid frames] none this session: ${fV}`), VV) : VV.transferControlToOffscreen()
+       return null !== mi ? (console.info(`[mid frames] none this session: ${mi}`), ii) : ii.transferControlToOffscreen()
```

#### 300. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3491` → after: `L3574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3574) · [Before (L3491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3491)

```diff
-         this.arm = VV, this.offscreen = GV, this.host = FV, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new Il, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = … [truncated]
+         this.arm = ii, this.offscreen = ui, this.host = Ui, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new hW, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = … [truncated]
```

#### 301. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3498` → after: `L3581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3581) · [Before (L3498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3498)

```diff
-         } = (0, fi.o)();
+         } = (0, qR.h)();
```

#### 302. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3534` → after: `L3617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3617) · [Before (L3534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3534)

```diff
-         return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && VV && !(0, bi.i)(kl, GV)
+         return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && ii && !(0, ZW.g)(dW, ui)
```

#### 303. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3562` → after: `L3645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3645) · [Before (L3562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3562)

```diff
-             }), (0, RV.L)({
+             }), (0, Xi.K)({
```

#### 304. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3572` → after: `L3655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3655) · [Before (L3572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3572)

```diff
-         return VV ? document.hidden ? "hidden" : (0, bi.i)(kl, iV) ? "projected" : GV >= Vl && GV <= 20 ? "paced" === FV ? "gpu_paced" : Math.max(kV, this.midCostMs) > GV / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
+         return ii ? document.hidden ? "hidden" : (0, ZW.g)(dW, Ri) ? "projected" : ui >= QW && ui <= 20 ? "paced" === Ui ? "gpu_paced" : Math.max(ei, this.midCostMs) > ui / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
```

#### 305. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3576` → after: `L3659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3659) · [Before (L3576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3576)

```diff
-         if ((0, bi.i)(kl, performance.now())) return void this.skip("projected");
+         if ((0, ZW.g)(dW, performance.now())) return void this.skip("projected");
```

#### 306. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3581` → after: `L3664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3664) · [Before (L3581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3581)

```diff
-           case ik.$b.Drawn:
+           case ve.jc.Drawn:
```

#### 307. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3584` → after: `L3667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3667) · [Before (L3584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3584)

```diff
-           case ik.$b.Paced:
+           case ve.jc.Paced:
```

#### 308. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3587` → after: `L3670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3670) · [Before (L3587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3587)

```diff
-           case ik.$b.NotDrawn:
+           case ve.jc.NotDrawn:
```

#### 309. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3590` → after: `L3673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3673) · [Before (L3590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3590)

```diff
-           case ik.$b.Refused:
+           case ve.jc.Refused:
```

#### 310. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3599` → after: `L3682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3682) · [Before (L3599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3599)

```diff
-         this.skips.set(VV, (null !== (GV = this.skips.get(VV)) && void 0 !== GV ? GV : 0) + 1), null !== this.lagSamples && this.count(`skip_${VV}`)
+         this.skips.set(ii, (null !== (ui = this.skips.get(ii)) && void 0 !== ui ? ui : 0) + 1), null !== this.lagSamples && this.count(`skip_${ii}`)
```

#### 311. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3605` → after: `L3688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3688) · [Before (L3605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3605)

```diff
-         for (let FV = 0; FV < 32; FV++) GV & 1 << FV && this.count(`refused_bit_${FV}`)
+         for (let Ui = 0; Ui < 32; Ui++) ui & 1 << Ui && this.count(`refused_bit_${Ui}`)
```

#### 312. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3609` → after: `L3692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3692) · [Before (L3609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3609)

```diff
-         null !== this.lagSamples && null !== ll && (ll[VV] = (null !== (GV = ll[VV]) && void 0 !== GV ? GV : 0) + 1)
+         null !== this.lagSamples && null !== OW && (OW[ii] = (null !== (ui = OW[ii]) && void 0 !== ui ? ui : 0) + 1)
```

#### 313. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3633` → after: `L3716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3716) · [Before (L3633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3633)

```diff
-         for (const [fV, KV] of this.skips) lV[`skip_${fV}`] = KV;
+         for (const [mi, li] of this.skips) Wi[`skip_${mi}`] = li;
```

#### 314. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3642` → after: `L3725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3725) · [Before (L3642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3642)

```diff
-           return 0 === GV.length ? null : null !== (FV = GV[Math.min(GV.length - 1, Math.ceil(VV * GV.length) - 1)]) && void 0 !== FV ? FV : null
+           return 0 === ui.length ? null : null !== (Ui = ui[Math.min(ui.length - 1, Math.ceil(ii * ui.length) - 1)]) && void 0 !== Ui ? Ui : null
```

#### 315. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3651` → after: `L3734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3734) · [Before (L3651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3651)

```diff
-     const Ll = new Set([ik.Kb.KeyDown, ik.Kb.MouseMove, ik.Kb.MouseDown, ik.Kb.Wheel, ik.Kb.TouchStart, ik.Kb.TouchMove]);
+     const jW = new Set([ve.Nb.KeyDown, ve.Nb.MouseMove, ve.Nb.MouseDown, ve.Nb.Wheel, ve.Nb.TouchStart, ve.Nb.TouchMove]);
```

#### 316. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3654` → after: `L3737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3737) · [Before (L3654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3654)

```diff
-       return (VV.shiftKey ? ik.bc.Shift : 0) | (VV.ctrlKey ? ik.bc.Ctrl : 0) | (VV.altKey ? ik.bc.Alt : 0) | (VV.metaKey ? ik.bc.Meta : 0) | ("repeat" in VV && VV.repeat ? ik.bc.Repeat : 0) | (VV.isTrusted ? 0 : ik.bc.Untrusted | function(VV) {
+       return (ii.shiftKey ? ve.nc.Shift : 0) | (ii.ctrlKey ? ve.nc.Ctrl : 0) | (ii.altKey ? ve.nc.Alt : 0) | (ii.metaKey ? ve.nc.Meta : 0) | ("repeat" in ii && ii.repeat ? ve.nc.Repeat : 0) | (ii.isTrusted ? 0 : ve.nc.Untrusted | function(ii) {
```

#### 317. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3660` → after: `L3743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3743) · [Before (L3660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3660)

```diff
-           return (GV ? ik.bc.UntrustedEditable : 0) | (FV ? ik.bc.UntrustedOutsideView : 0)
+           return (ui ? ve.nc.UntrustedEditable : 0) | (Ui ? ve.nc.UntrustedOutsideView : 0)
```

#### 318. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3668` → after: `L3751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3751) · [Before (L3668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3668)

```diff
-       return "touchOnly" !== (0, ci.b)() && "function" === typeof VV.requestPointerLock && !(0, Ai.h)(navigator.userAgent)
+       return "touchOnly" !== (0, MR.d)() && "function" === typeof ii.requestPointerLock && !(0, aR.f)(navigator.userAgent)
```

#### 319. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3672` → after: `L3755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3755) · [Before (L3672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3672)

```diff
-       return 0 === VV.button ? VV.altKey ? ni.n["Alt+Left Click"] : ni.n.Mouse1 : 1 === VV.button ? ni.n.Mouse2 : ni.n.Mouse3
+       return 0 === ii.button ? ii.altKey ? IW.i["Alt+Left Click"] : IW.i.Mouse1 : 1 === ii.button ? IW.i.Mouse2 : IW.i.Mouse3
```

#### 320. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3715` → after: `L3798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3798) · [Before (L3715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3715)

```diff
-           for (const KV of Si.b) window.addEventListener(KV, fV, GV);
+           for (const li of mW.e) window.addEventListener(li, mi, ui);
```

#### 321. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3720` → after: `L3803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3803) · [Before (L3720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3720)

```diff
-               GV = (null === VV || void 0 === VV ? void 0 : VV.isActive) && performance.now() - kV > Si.e;
+               ui = (null === ii || void 0 === ii ? void 0 : ii.isActive) && performance.now() - ei > mW.k;
```

#### 322. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3735` → after: `L3818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3818) · [Before (L3735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3735)

```diff
-             (0, qi.w)(VV) || FV(VV)
+             (0, xR.r)(ii) || Ui(ii)
```

#### 323. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3743` → after: `L3826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3826) · [Before (L3743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3743)

```diff
-             (0, qi.w)(VV) || GV(VV)
+             (0, xR.r)(ii) || ui(ii)
```

#### 324. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3750` → after: `L3833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3833) · [Before (L3750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3750)

```diff
-         yV = (VV, FV, kV, iV, lV) => (!(0, Hi.b)() || !Ll.has(VV)) && (GV(VV, FV, kV, iV, lV), !0),
+         Gi = (ii, Ui, ei, Ri, Wi) => (!(0, GW.e)() || !jW.has(ii)) && (ui(ii, Ui, ei, Ri, Wi), !0),
```

#### 325. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3752` → after: `L3835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3835) · [Before (L3752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3752)

```diff
-         dV = (0, ai.g)(),
+         vi = (0, bR.e)(),
```

#### 326. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3754` → after: `L3837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3837) · [Before (L3754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3754)

```diff
-           VV.ctrlKey && FV.ctrlCombosAreGames() && !(0, Uk.i)(VV.target) && !(0, Ti.e)(VV) && VV.preventDefault()
+           ii.ctrlKey && Ui.ctrlCombosAreGames() && !(0, Le.c)(ii.target) && !(0, AR.h)(ii) && ii.preventDefault()
```

#### 327. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3757` → after: `L3840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3840) · [Before (L3757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3757)

```diff
-           FV.inspect(VV, kV, !1), GV(ik.Kb.KeyUp, kV, 0, 0, (0, Oi.r)(iV, VV.timeStamp)), FV.keyReleased(kV)
+           Ui.inspect(ii, ei, !1), ui(ve.Nb.KeyUp, ei, 0, 0, (0, oR.l)(Ri, ii.timeStamp)), Ui.keyReleased(ei)
```

#### 328. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3767` → after: `L3850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3850) · [Before (L3767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3767)

```diff
-             for (const [GV, FV] of RV) RV.delete(GV), jV(VV, GV, FV) || (LV.delete(GV), MV(VV, ni.n[GV], jl(VV)))
+             for (const [ui, Ui] of Xi) Xi.delete(ui), Zi(ii, ui, Ui) || (Di.delete(ui), Pi(ii, IW.i[ui], nW(ii)))
```

#### 329. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3777` → after: `L3860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3860) · [Before (L3777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3777)

```diff
-         tV = OV && (0, Ai.h)(navigator.userAgent);
+         ti = Oi && (0, aR.f)(navigator.userAgent);
```

#### 330. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3782` → after: `L3865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3865) · [Before (L3782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3782)

```diff
-           yV(ik.Kb.MouseMove, ik.ec.Point, GV, FV, kV)
+           Gi(ve.Nb.MouseMove, ve.pc.Point, ui, Ui, ei)
```

#### 331. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3785` → after: `L3868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3868) · [Before (L3785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3785)

```diff
-           FV.viewShown() && (0, oF.hb)()
+           Ui.viewShown() && (0, gU.db)()
```

#### 332. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3790` → after: `L3873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3873) · [Before (L3790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3790)

```diff
-         pV && (pV = !1, FV.viewShown() && (0, oF.fb)())
+         ki && (ki = !1, Ui.viewShown() && (0, gU.bb)())
```

#### 333. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3795` → after: `L3878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3878) · [Before (L3795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3795)

```diff
-         "Escape" === VV.key ? (0, oF.n)() : VV.repeat || (0, Uk.i)(VV.target) || (pV = !0, clearTimeout(aV), aV = window.setTimeout(BV, 0))
+         "Escape" === ii.key ? (0, gU.n)() : ii.repeat || (0, Le.c)(ii.target) || (ki = !0, clearTimeout(ji), ji = window.setTimeout(ni, 0))
```

#### 334. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3798` → after: `L3881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3881) · [Before (L3798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3798)

```diff
-         const GV = ni.n[VV.code];
+         const ui = IW.i[ii.code];
```

#### 335. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3800-L3801` → after: `L3883-L3884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3883-L3884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3883-L3884) · [Before (L3800-L3801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3800-L3801)

```diff
-         const kV = (0, Uk.i)(VV.target);
-         kV || !FV.prevents(GV) && !Yl.has(VV.code) || VV.preventDefault(), VV.repeat || FV.inspect(VV, GV, !0), yV(ik.Kb.KeyDown, GV, 0, 0, (0, Oi.r)(jl(VV), VV.timeStamp)) && LV.set(VV.code, GV), kV || FV.keyPressed(GV)
+         const ei = (0, Le.c)(ii.target);
+         ei || !Ui.prevents(ui) && !fW.has(ii.code) || ii.preventDefault(), ii.repeat || Ui.inspect(ii, ui, !0), Gi(ve.Nb.KeyDown, ui, 0, 0, (0, oR.l)(nW(ii), ii.timeStamp)) && Di.set(ii.code, ui), ei || Ui.keyPressed(ui)
```

#### 336. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3806-L3807` → after: `L3889-L3890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3889-L3890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3889-L3890) · [Before (L3806-L3807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3806-L3807)

```diff
-         "Escape" === VV.key && (0, oF.r)(), XV(VV), LV.delete(VV.code), RV.delete(VV.code), gV(VV);
-         const GV = ni.n[VV.code];
+         "Escape" === ii.key && (0, gU.q)(), Si(ii), Di.delete(ii.code), Xi.delete(ii.code), zi(ii);
+         const ui = IW.i[ii.code];
```

#### 337. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3813` → after: `L3896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3896) · [Before (L3813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3813)

```diff
-         document.fullscreenElement && (0, oF.C)() && !IV() && OG(VV), (0, oF.w)()
+         document.fullscreenElement && (0, gU.D)() && !Ii() && Tu(ii), (0, gU.s)()
```

#### 338. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3818` → after: `L3901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3901) · [Before (L3818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3818)

```diff
-         "mouse" === qV && AV() ? TV(VV, VV.movementX, VV.movementY) : IV() ? (Kl(VV.timeStamp, !0), yV(ik.Kb.MouseMove, ik.ec.Stamped, VV.movementX, VV.movementY, (0, Oi.r)(0, VV.timeStamp))) : yV(ik.Kb.MouseMove, 0, VV.movementX, VV.movementY, 0)
+         "mouse" === Ti && qi() ? gi(ii, ii.movementX, ii.movementY) : Ii() ? (TW(ii.timeStamp, !0), Gi(ve.Nb.MouseMove, ve.pc.Stamped, ii.movementX, ii.movementY, (0, oR.l)(0, ii.timeStamp))) : Gi(ve.Nb.MouseMove, 0, ii.movementX, ii.movementY, 0)
```

#### 339. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3852-L3853` → after: `L3935-L3936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3935-L3936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3935-L3936) · [Before (L3852-L3853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3852-L3853)

```diff
-           const lV = kV <= 2 ? null !== (iV = PV[kV]) && void 0 !== iV ? iV : el(VV) : void 0;
-           void 0 !== lV && FV.inspect(VV, lV, !1), GV(ik.Kb.MouseUp, kV, VV.clientX, VV.clientY, (0, Oi.r)(jl(VV), VV.timeStamp)), void 0 !== lV && FV.keyReleased(lV)
+           const Wi = ei <= 2 ? null !== (Ri = Ai[ei]) && void 0 !== Ri ? Ri : HW(ii) : void 0;
+           void 0 !== Wi && Ui.inspect(ii, Wi, !1), ui(ve.Nb.MouseUp, ei, ii.clientX, ii.clientY, (0, oR.l)(nW(ii), ii.timeStamp)), void 0 !== Wi && Ui.keyReleased(Wi)
```

#### 340. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3857` → after: `L3940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3940) · [Before (L3857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3857)

```diff
-           if (FV && (HV = kV && 0 !== (VV.buttons & gl(GV)) ? HV | 1 << GV : HV & ~(1 << GV)), !kV) return; - 1 === GV && 0 !== VV.buttons && (nV = !0);
+           if (Ui && (Mi = ei && 0 !== (ii.buttons & EW(ui)) ? Mi | 1 << ui : Mi & ~(1 << ui)), !ei) return; - 1 === ui && 0 !== ii.buttons && (bi = !0);
```

#### 341. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3868` → after: `L3951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3951) · [Before (L3868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3868)

```diff
-           if ((0, Hi.b)()) return;
+           if ((0, GW.e)()) return;
```

#### 342. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3871` → after: `L3954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3954) · [Before (L3871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3871)

```diff
-           if (!IV() && (0, oF.ab)() && (0, oF.e)() && (zV = !0, !NV)) return void(vV |= kV);
+           if (!Ii() && (0, gU.Z)() && (0, gU.e)() && (Li = !0, !Bi)) return void(xi |= ei);
```

#### 343. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3874` → after: `L3957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3957) · [Before (L3874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3874)

```diff
-           void 0 !== iV && (PV[VV.button] = iV, FV.inspect(VV, iV, !0)), AV() && TV(VV, 0, 0), GV(ik.Kb.MouseDown, VV.button, VV.clientX, VV.clientY, (0, Oi.r)(jl(VV), VV.timeStamp)), SV |= kV, void 0 !== iV && FV.keyPressed(iV)
+           void 0 !== Ri && (Ai[ii.button] = Ri, Ui.inspect(ii, Ri, !0)), qi() && gi(ii, 0, 0), ui(ve.Nb.MouseDown, ii.button, ii.clientX, ii.clientY, (0, oR.l)(nW(ii), ii.timeStamp)), ai |= ei, void 0 !== Ri && Ui.keyPressed(Ri)
```

#### 344. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3892` → after: `L3975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3975) · [Before (L3892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3892)

```diff
-         (IV() || (0, oF.A)() && (0, mk.z)()) && (VV.ctrlKey || dV && !document.fullscreenElement) && VV.preventDefault()
+         (Ii() || (0, gU.w)() && (0, we.E)()) && (ii.ctrlKey || vi && !document.fullscreenElement) && ii.preventDefault()
```

#### 345. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3895` → after: `L3978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3978) · [Before (L3895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3895)

```diff
-         QV(VV), gV(VV), sV(VV, -1, !1), yV(ik.Kb.Wheel, VV.deltaMode, VV.deltaX, VV.deltaY, 0)
+         uu(ii), zi(ii), wi(ii, -1, !1), Gi(ve.Nb.Wheel, ii.deltaMode, ii.deltaX, ii.deltaY, 0)
```

#### 346. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3907` → after: `L3990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L3990) · [Before (L3907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3907)

```diff
-       GG((0, oF.A)()), iV.push((0, oF.H)(GG)), iV.push((() => {
+       eu((0, gU.w)()), Ri.push((0, gU.I)(eu)), Ri.push((() => {
```

#### 347. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3921-L3923` → after: `L4004-L4006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4004-L4006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4004-L4006) · [Before (L3921-L3923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3921-L3923)

```diff
-           Kl(FV.timeStamp, VV === ik.Kb.TouchMove);
-           const kV = (0, Oi.r)(jl(FV), FV.timeStamp);
-           VV !== ik.Kb.TouchStart && VV !== ik.Kb.TouchMove || ((VV, FV) => {
+           TW(Ui.timeStamp, ii === ve.Nb.TouchMove);
+           const ei = (0, oR.l)(nW(Ui), Ui.timeStamp);
+           ii !== ve.Nb.TouchStart && ii !== ve.Nb.TouchMove || ((ii, Ui) => {
```

#### 348. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3929` → after: `L4012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4012) · [Before (L3929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3929)

```diff
-                 VV || (fG.delete(iV), GV(ik.Kb.TouchCancel, iV, 0, 0, FV))
+                 ii || (Gu.delete(Ri), ui(ve.Nb.TouchCancel, Ri, 0, 0, Ui))
```

#### 349. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3935-L3936` → after: `L4018-L4019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4018-L4019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4018-L4019) · [Before (L3935-L3936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3935-L3936)

```diff
-             if (VV === ik.Kb.TouchStart && iG(FV) && kG.add(FV.identifier), kG.has(FV.identifier)) {
-               VV !== ik.Kb.TouchEnd && VV !== ik.Kb.TouchCancel || kG.delete(FV.identifier);
+             if (ii === ve.Nb.TouchStart && mu(Ui) && Wu.add(Ui.identifier), Wu.has(Ui.identifier)) {
+               ii !== ve.Nb.TouchEnd && ii !== ve.Nb.TouchCancel || Wu.delete(Ui.identifier);
```

#### 350. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3941` → after: `L4024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4024) · [Before (L3941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3941)

```diff
-             VV === ik.Kb.TouchStart ? fV && fG.add(lV) : VV !== ik.Kb.TouchMove && fG.delete(lV)
+             ii === ve.Nb.TouchStart ? mi && Gu.add(Wi) : ii !== ve.Nb.TouchMove && Gu.delete(Wi)
```

#### 351. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3944` → after: `L4027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4027) · [Before (L3944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3944)

```diff
-         yG = KG(ik.Kb.TouchStart);
+         vu = Iu(ve.Nb.TouchStart);
```

#### 352. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3946` → after: `L4029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4029) · [Before (L3946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3946)

```diff
-         VV.preventDefault(), (0, Hi.b)() || (FV.touchStarting(), yG(VV))
+         ii.preventDefault(), (0, GW.e)() || (Ui.touchStarting(), vu(ii))
```

#### 353. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3949` → after: `L4032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4032) · [Before (L3949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3949)

```diff
-       }), lV(VV, "touchmove", KG(ik.Kb.TouchMove), KV), lV(VV, "touchend", KG(ik.Kb.TouchEnd), KV), lV(VV, "touchcancel", KG(ik.Kb.TouchCancel), KV);
+       }), Wi(ii, "touchmove", Iu(ve.Nb.TouchMove), li), Wi(ii, "touchend", Iu(ve.Nb.TouchEnd), li), Wi(ii, "touchcancel", Iu(ve.Nb.TouchCancel), li);
```

#### 354. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3952` → after: `L4035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4035) · [Before (L3952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3952)

```diff
-           yV(VV, IG(GV.pointerId), GV.clientX - YV, GV.clientY - wV, (0, Oi.r)(jl(GV), GV.timeStamp))
+           Gi(ii, Su(ui.pointerId), ui.clientX - Yi, ui.clientY - di, (0, oR.l)(nW(ui), ui.timeStamp))
```

#### 355. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3960` → after: `L4043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4043) · [Before (L3960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3960)

```diff
-         "pen" === VV.pointerType && 0 === VV.button && (0, oF.A)() && (0, mk.z)() ? (VV.preventDefault(), (0, Hi.b)() || (FG.set(VV.pointerId, {
+         "pen" === ii.pointerType && 0 === ii.button && (0, gU.w)() && (0, we.E)() ? (ii.preventDefault(), (0, GW.e)() || (Ru.set(ii.pointerId, {
```

#### 356. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3964` → after: `L4047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4047) · [Before (L3964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3964)

```diff
-         }), FV.touchStarting(), dG(ik.Kb.TouchStart, VV))) : WV(VV) && (ZV("mousedown", VV), bV(VV))
+         }), Ui.touchStarting(), Pu(ve.Nb.TouchStart, ii))) : Fi(ii) && (oi("mousedown", ii), Ci(ii))
```

#### 357. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3968` → after: `L4051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4051) · [Before (L3968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3968)

```diff
-         if (GV.isTrusted && (EV = null), XG.onPointer(GV), qV = (VV => tV && "touch" === VV.pointerType && 0 === VV.buttons)(GV) ? "mouse" : GV.pointerType, FG.has(GV.pointerId) && dG(ik.Kb.TouchMove, GV), "mouse" !== qV && AV() && TV(GV, 0, 0), "mouse" !== GV.pointerType) return … [truncated]
+         if (ui.isTrusted && (yi = null), Du.onPointer(ui), Ti = (ii => ti && "touch" === ii.pointerType && 0 === ii.buttons)(ui) ? "mouse" : ui.pointerType, Ru.has(ui.pointerId) && Pu(ve.Nb.TouchMove, ui), "mouse" !== Ti && qi() && gi(ui, 0, 0), "mouse" !== ui.pointerType) return … [truncated]
```

#### 358. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3982` → after: `L4065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4065) · [Before (L3982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3982)

```diff
-         VV.isTrusted && (EV = null), XG.onPointer(VV), "mouse" === VV.pointerType && rV(VV), FG.delete(VV.pointerId) ? dG(ik.Kb.TouchEnd, VV) : WV(VV) && (ZV("mouseup", VV), hV(VV))
+         ii.isTrusted && (yi = null), Du.onPointer(ii), "mouse" === ii.pointerType && ci(ii), Ru.delete(ii.pointerId) ? Pu(ve.Nb.TouchEnd, ii) : Fi(ii) && (oi("mouseup", ii), iu(ii))
```

#### 359. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3984` → after: `L4067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4067) · [Before (L3984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3984)

```diff
-         XG.onPointer(VV), FG.delete(VV.pointerId) && dG(ik.Kb.TouchCancel, VV)
+         Du.onPointer(ii), Ru.delete(ii.pointerId) && Pu(ve.Nb.TouchCancel, ii)
```

#### 360. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3994` → after: `L4077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4077) · [Before (L3994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3994)

```diff
-           null !== VV && (LG = !0, GV(ik.Kb.Resize, 0, VV.cssWidth, VV.cssHeight, (0, Oi.m)(VV.renderScale))), oV(), FV.resized(), 0 === MG && (MG = requestAnimationFrame(jG))
+           null !== ii && (Xu = !0, ui(ve.Nb.Resize, 0, ii.cssWidth, ii.cssHeight, (0, oR.g)(ii.renderScale))), si(), Ui.resized(), 0 === Zu && (Zu = requestAnimationFrame(Qu))
```

#### 361. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3999` → after: `L4082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4082) · [Before (L3999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L3999)

```diff
-         VV.isTrusted && (GV(ik.Kb.Focus, 0, 0, 0, 0), FV.viewShown() && (0, oF.hb)())
+         ii.isTrusted && (ui(ve.Nb.Focus, 0, 0, 0, 0), Ui.viewShown() && (0, gU.db)())
```

#### 362. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4004` → after: `L4087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4087) · [Before (L4004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4004)

```diff
-           (0, oF.v)(), XG.end(!1), vV = 0
+           (0, gU.r)(), Du.end(!1), xi = 0
```

#### 363. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4018` → after: `L4101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4101) · [Before (L4018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4018)

```diff
-           for (const [FV, kV] of FG) GV(ik.Kb.TouchCancel, IG(FV), kV.x, kV.y, (0, Oi.r)(0, VV));
+           for (const [Ui, ei] of Ru) ui(ve.Nb.TouchCancel, Su(Ui), ei.x, ei.y, (0, oR.l)(0, ii));
```

#### 364. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4020` → after: `L4103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4103) · [Before (L4020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4020)

```diff
-         })(kV.timeStamp), GV(ik.Kb.Blur, ik.G.KeepTouches, 0, 0, 0)), dV && kV.isTrusted && (ri((() => (0, mk.z)() && FV.viewShown()), (() => {
+         })(ei.timeStamp), ui(ve.Nb.Blur, ve.F.KeepTouches, 0, 0, 0)), vi && ei.isTrusted && (UW((() => (0, we.E)() && Ui.viewShown()), (() => {
```

#### 365. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4030` → after: `L4113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4113) · [Before (L4030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4030)

```diff
-           document.activeElement instanceof HTMLIFrameElement && (0, mk.z)() && FV.viewShown() && VV.focus({
+           document.activeElement instanceof HTMLIFrameElement && (0, we.E)() && Ui.viewShown() && ii.focus({
```

#### 366. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4036-L4037` → after: `L4119-L4120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4119-L4120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4119-L4120) · [Before (L4036-L4037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4036-L4037)

```diff
-       }), iV.push((0, mk.k)((() => {
-         kV.tookItself() && (0, mk.z)() && FV.viewShown() && VV.focus({
+       }), Ri.push((0, we.n)((() => {
+         ei.tookItself() && (0, we.E)() && Ui.viewShown() && ii.focus({
```

#### 367. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4043` → after: `L4126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4126) · [Before (L4043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4043)

```diff
-         GV.isTrusted && !document.hasFocus() && (0, mk.z)() && FV.viewShown() && (window.focus(), VV.focus({
+         ui.isTrusted && !document.hasFocus() && (0, we.E)() && Ui.viewShown() && (window.focus(), ii.focus({
```

#### 368. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4047` → after: `L4130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4130) · [Before (L4047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4047)

```diff
-         document.hidden ? (GV(ik.Kb.Blur, 0, 0, 0, 0), gG()) : document.hasFocus() && GV(ik.Kb.Focus, 0, 0, 0, 0)
+         document.hidden ? (ui(ve.Nb.Blur, 0, 0, 0, 0), du()) : document.hasFocus() && ui(ve.Nb.Focus, 0, 0, 0, 0)
```

#### 369. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4050-L4051` → after: `L4133-L4134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4133-L4134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4133-L4134) · [Before (L4050-L4051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4050-L4051)

```diff
-       }), iV.push((0, Hi.i)((() => {
-         eG(), GV(ik.Kb.Blur, ik.G.Release, 0, 0, 0), FV.keysReleased(), eV(), SV = 0, gG(), GV(ik.Kb.Joystick, 0, 0, 0, 0), document.hasFocus() && GV(ik.Kb.Focus, 0, 0, 0, 0)
+       }), Ri.push((0, GW.h)((() => {
+         Yu(), ui(ve.Nb.Blur, ve.F.Release, 0, 0, 0), Ui.keysReleased(), Qi(), ai = 0, du(), ui(ve.Nb.Joystick, 0, 0, 0, 0), document.hasFocus() && ui(ve.Nb.Focus, 0, 0, 0, 0)
```

#### 370. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4053` → after: `L4136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4136) · [Before (L4053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4053)

```diff
-       const oG = () => OV && !(0, oF.A)() ? ik.yc.Lockless : ik.yc.Released,
+       const tu = () => Oi && !(0, gU.w)() ? ve.Mc.Lockless : ve.Mc.Released,
```

#### 371. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4055` → after: `L4138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4138) · [Before (L4055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4055)

```diff
-           IV() && (NV = !1, zV = !1), GV(ik.Kb.PointerLock, IV() ? ik.yc.Locked : oG(), 0, 0, 0), (0, oF._)(IV(), null === VV || void 0 === VV ? void 0 : VV.timeStamp)
+           Ii() && (Bi = !1, Li = !1), ui(ve.Nb.PointerLock, Ii() ? ve.Mc.Locked : tu(), 0, 0, 0), (0, gU.W)(Ii(), null === ii || void 0 === ii ? void 0 : ii.timeStamp)
```

#### 372. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4060` → after: `L4143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4143) · [Before (L4060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4060)

```diff
-         NV ||= zV, zV = !1, (0, oF.G)()
+         Bi ||= Li, Li = !1, (0, gU.H)()
```

#### 373. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4063-L4065` → after: `L4146-L4148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4146-L4148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4146-L4148) · [Before (L4063-L4065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4063-L4065)

```diff
-       }), OV && iV.push((0, oF.H)((() => {
-         GV(ik.Kb.PointerLock, oG(), 0, 0, 0)
-       }))), RG(), GV(document.hasFocus() ? ik.Kb.Focus : ik.Kb.Blur, 0, 0, 0, 0), OG(), () => {
+       }), Oi && Ri.push((0, gU.I)((() => {
+         ui(ve.Nb.PointerLock, tu(), 0, 0, 0)
+       }))), zu(), ui(document.hasFocus() ? ve.Nb.Focus : ve.Nb.Blur, 0, 0, 0, 0), Tu(), () => {
```

#### 374. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4069-L4073` → after: `L4152-L4156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4152-L4156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4152-L4156) · [Before (L4069-L4073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4069-L4073)

```diff
-     var Tl = FV(6099),
-       cl = FV(6933),
-       pl = FV(39167),
-       al = FV(60);
-     const Bl = new Map(ni.e.map(((VV, GV) => [VV, GV]))),
+     var xW = Ui(6426),
+       aW = Ui(7214),
+       AW = Ui(39203),
+       MW = Ui(66);
+     const bW = new Map(IW.d.map(((ii, ui) => [ii, ui]))),
```

#### 375. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4078` → after: `L4161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4161) · [Before (L4078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4078)

```diff
-       return `${al.c}${VV}`
+       return `${MW.c}${ii}`
```

#### 376. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4085` → after: `L4168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4168) · [Before (L4085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4085)

```diff
-         const VV = "string" === typeof FV ? ni.n[FV] : void 0;
+         const ii = "string" === typeof Ui ? IW.i[Ui] : void 0;
```

#### 377. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4093` → after: `L4176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4176) · [Before (L4093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4093)

```diff
-         for (const [VV, GV] of Object.entries(ni.i)) this.keys.set(VV, GV);
+         for (const [ii, ui] of Object.entries(IW.e)) this.keys.set(ii, ui);
```

#### 378. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4108` → after: `L4191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4191) · [Before (L4108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4108)

```diff
-             lV = Array.isArray(iV) ? Jl(iV) : ni.i[FV];
+             Wi = Array.isArray(Ri) ? LW(Ri) : IW.e[Ui];
```

#### 379. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4115-L4116` → after: `L4198-L4199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4198-L4199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4198-L4199) · [Before (L4115-L4116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4115-L4116)

```diff
-           FV(ik.Kb.Binding, 0, 0, 0, kV | ik.E.Clear << 8);
-           for (const lV of [...GV, ...null !== (iV = ni.l[VV]) && void 0 !== iV ? iV : []]) {
+           Ui(ve.Nb.Binding, 0, 0, 0, ei | ve.B.Clear << 8);
+           for (const Wi of [...ui, ...null !== (Ri = IW.g[ii]) && void 0 !== Ri ? Ri : []]) {
```

#### 380. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4118` → after: `L4201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4201) · [Before (L4118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4118)

```diff
-             FV(ik.Kb.Binding, lV, 0, 0, kV | ik.E.Add << 8)
+             Ui(ve.Nb.Binding, Wi, 0, 0, ei | ve.B.Add << 8)
```

#### 381. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4125-L4126` → after: `L4208-L4209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4208-L4209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4208-L4209) · [Before (L4125-L4126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4125-L4126)

```diff
-         for (const kV of ni.p)
-           for (const GV of null !== (VV = this.keys.get(ni.e[kV])) && void 0 !== VV ? VV : []) {
+         for (const ei of IW.l)
+           for (const ui of null !== (ii = this.keys.get(IW.d[ei])) && void 0 !== ii ? ii : []) {
```

#### 382. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4132` → after: `L4215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4215) · [Before (L4132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4132)

```diff
-           for (const VV of null !== (GV = this.keys.get(kV)) && void 0 !== GV ? GV : []) {
+           for (const ii of null !== (ui = this.keys.get(ei)) && void 0 !== ui ? ui : []) {
```

#### 383. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4142` → after: `L4225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4225) · [Before (L4142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4142)

```diff
-             for (const GV of null !== (FV = this.keys.get(VV)) && void 0 !== FV ? FV : []) {
+             for (const ui of null !== (Ui = this.keys.get(ii)) && void 0 !== Ui ? Ui : []) {
```

#### 384. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4149-L4150` → after: `L4232-L4233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4232-L4233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4232-L4233) · [Before (L4149-L4150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4149-L4150)

```diff
-     var ul = FV(7876),
-       rl = FV(42346);
+     var im = Ui(8131),
+       um = Ui(42334);
```

#### 385. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4158` → after: `L4241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4241) · [Before (L4158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4158)

```diff
-         return FV ? `${VV} ${FV}` : String(VV)
+         return Ui ? `${ii} ${Ui}` : String(ii)
```

#### 386. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4164` → after: `L4247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4247) · [Before (L4164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4164)

```diff
-       VV === ik.kb.InputAction && kV === ik.Gb && Sl.push(GV.getUint32(FV, !0))
+       ii === ve.kb.InputAction && ei === ve.Hb && Wm.push(ui.getUint32(Ui, !0))
```

#### 387. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4166-L4167` → after: `L4249-L4250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4249-L4250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4249-L4250) · [Before (L4166-L4167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4166-L4167)

```diff
-     var Hl = FV(44181),
-       nl = FV(41732);
+     var lm = Ui(44158),
+       Gm = Ui(41846);
```

#### 388. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4170-L4173` → after: `L4253-L4256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4253-L4256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4253-L4256) · [Before (L4170-L4173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4170-L4173)

```diff
-     var Nl = FV(6632);
-     var zl = FV(41852),
-       bl = FV(44188),
-       hl = FV(15);
+     var Pm = Ui(6894);
+     var Dm = Ui(41946),
+       Zm = Ui(44161),
+       Xm = Ui(11);
```

#### 389. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4176` → after: `L4259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4259) · [Before (L4176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4176)

```diff
-       const FV = hl.vb.encode(GV);
+       const Ui = Xm.kb.encode(ui);
```

#### 390. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4178` → after: `L4261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4261) · [Before (L4178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4178)

```diff
-         let FV = GV >= 0 ? 2 * GV : 2 * -GV - 1;
+         let Ui = ui >= 0 ? 2 * ui : 2 * -ui - 1;
```

#### 391. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4186` → after: `L4269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4269) · [Before (L4186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4186)

```diff
-       const VV = [0, "A", "e", "length", 1, 2, 3, 138, 48, "resolv", "then", void 0, "postCo", "okies", "a", 6, null, 5, 152, 4, 237, "c", "d", "b", 163, 176, "../red", "acted.", "js", 8, 16, "NW_5KU", 512, 256, 102, "012345", 81, 108, 15, 249, 216, 129, 1023, 22, 63, 128, 12, 17 … [truncated]
+       const ii = ["length", 0, null, 2, 1, !1, "s", "b", "g", "f", "c", 4, "h", "e", "a", "resolv", "then", "postCo", "okies", void 0, 1023, 65536, 86, 10, 55296, 56320, 6, 12, 63, 128, 190, 57, 192, "d", 130, "Invalid byte index", 255, 224, 31, "Invalid continuation byte", 240,  … [truncated]
```

#### 392. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4189-L4193` → after: `L4272-L4279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4272-L4279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4272-L4279) · [Before (L4189-L4193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4189-L4193)

```diff
-       const kV = (VV[0], hl[VV[1]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
-         iV = (VV[0], hl[VV[1]])("QkFCWUxPTg=="),
-         lV = (VV[0], hl[VV[1]])("QW5kZXNpdGU="),
-         fV = (VV[0], hl[VV[1]])("U21vb3RoIEdyYW5pdGU="),
-         KV = (VV[0], hl[VV[1]])("RGlvcml0ZQ=="),
+       "xapmQw" + ii[81] in ui && function(...ui) {
+         ui[ii[0]] = ii[1]
+       }();
+       const ei = (ii[1], Xm[ii[6]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
+         Ri = (ii[1], Xm[ii[6]])("QkFCWUxPTg=="),
+         Wi = (ii[1], Xm[ii[6]])("QW5kZXNpdGU="),
+         mi = (ii[1], Xm[ii[6]])("U21vb3RoIEdyYW5pdGU="),
+         li = (ii[1], Xm[ii[6]])("RGlvcml0ZQ=="),
```

#### 393. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4199-L4249` → after: `L4294-L4297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4294-L4297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4294-L4297) · [Before (L4199-L4249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4199-L4249)

```diff
-             ["postJsonWithMetricsCookiesAndCustomRespons" + VV[2]]: IV
-           }] = await Promise.all([Promise[VV[9] + VV[2]]()[VV[10]](((...kV) => (kV[VV[3]] = VV[0], "qpyzCD" in GV && function(...GV) {
-             GV[VV[3]] = VV[0];
-             const FV = require("big-integer");
-             dV(GV[-VV[8]] = class {
-               static randomPrime(...GV) {
-                 GV[VV[3]] = VV[4];
-                 const kV = FV.one.shiftLeft(GV[VV[0]] - VV[4]),
-                   iV = FV.one.shiftLeft(GV[VV[0]]).prev();
-                 for (;;) {
-                   let GV = FV.randBetween(kV, iV);
-                   if (GV.isProbablePrime(VV[33])) return GV
-                 }
-               }
-               static generate(...GV) {
-                 GV[VV[3]] = VV[4];
- ... (35 more removed lines; see GitHub link above)
+             ["postJsonWithMetricsCookiesAndCustomRespons" + ii[13]]: Ii
+           }] = await Promise.all([Promise[ii[15] + ii[13]]()[ii[16]]((() => Ui(1478))), Promise[ii[15] + ii[13]]()[ii[16]](((...ei) => (ei[ii[0]] = ii[1], "WYwkyd" in ui && function(...ui) {
+             ui[ii[0]] = ii[1]
+           }(), Ui(1399))))]), Si = li.getHttpUrlFromWebSocketUrl(ei.endpoint), Pi = ei[ii[17] + ii[18]] === ii[2] ? ii[19] : await ei[ii[17] + ii[18]]();
```

#### 394. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4251` → after: `L4299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4299) · [Before (L4251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4251)

```diff
-             retries: fV
+             ["retrie" + ii[6]]: mi
```

#### 395. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4263` → after: `L4370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4370) · [Before (L4263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4263)

```diff
-             type: "oX",
+             type: "sS",
```

#### 396. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4265` → after: `L4372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4372) · [Before (L4265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4265)

```diff
-           }, VV[6])
+           }, ii[44])
```

#### 397. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4267-L4281` → after: `L4374-L4381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4374-L4381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4374-L4381) · [Before (L4267-L4281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4267-L4281)

```diff
-           function KV() {
-             const GV = require("path"),
-               {
-                 version: FV
-               } = require("../../package"),
-               {
-                 version: kV
-               } = require("@redacted/enterprise-plugin/package"),
-               {
-                 version: iV
-               } = require("@redacted/components/package"),
-               {
-                 sdkVersion: lV
-               } = require("@redacted/enterprise-plugin");
-             require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), GV.resolve(__dirname, VV[26] + VV[27] + VV[28])
+           function li(...ui) {
+             vi(ui[ii[0]] = ii[1], ui[ii[27]] = function(...ui) {
+               if (vi(ui[ii[0]] = ii[4], ui[ii[45]] = ui[ii[1]].length), ui[ii[45]] < ii[3]) return ii[1];
+               if (vi(ui[ii[7]] = Math.max(...ui[ii[1]]), ui[ii[46]] = Math.min(...ui[ii[1]])), ui[ii[7]] === ui[ii[46]]) return ii[1];
+               for (vi(ui[ii[33]] = Array(ui[ii[45]] - ii[4]).fill(Number.MAX_SAFE_INTEGER), ui[ii[48]] = Array(ui[ii[45]] - ii[4]).fill(Number.MIN_SAFE_INTEGER), ui[ii[26]] = Math.ceil((ui[ii[7]] - ui[ii[46]]) / (ui[ii[45]] - ii[4])), ui[ii[8]] = ii[1]), ui[ii[47]] = ii[1]; ui[ii … [truncated]
+               for (vi(ui[ii[50]] = Number.MIN_SAFE_INTEGER, ui[ii[51]] = ui[ii[46]]), ui[ii[49]] = ii[1]; ui[ii[49]] < ui[ii[45]] - ii[4]; ui[ii[49]]++) ui[ii[33]][ui[ii[49]]] === Number.MAX_SAFE_INTEGER && ui[ii[48]][ui[ii[49]]] === Number.MIN_SAFE_INTEGER || vi(ui[ii[50]] = Mat … [truncated]
+               return ui[ii[50]] = Math.max(ui[ii[50]], ui[ii[7]] - ui[ii[51]]), ui[ii[50]]
+             }, console.log(ui[ii[27]]))
```

#### 398. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4283` → after: `L4383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4383) · [Before (L4283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4283)

```diff
-           "XgeW5Z" in GV && KV(), console.warn(iV)
+           "xFG1d_" + ii[8] in ui && li(), console.warn(Ri)
```

#### 399. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4286-L4301` → after: `L4386-L4387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4386-L4387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4386-L4387) · [Before (L4286-L4301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4286-L4301)

```diff
-       const IV = (...GV) => (GV[VV[3]] = VV[5], Object.getOwnPropertyDescriptor(GV[VV[0]], GV[VV[4]]));
- 
-       function dV() {
-         dV = function() {}
-       }
-       Gf = () => {
-         if ("xAZqJUY" in GV && function(...GV) {
-             dV(GV[VV[3]] = VV[0], GV[VV[20]] = function(...FV) {
-               return dV(FV[VV[3]] = VV[5], FV[VV[14]] = [], FV[VV[6]] = FV[VV[0]].length, FV[VV[0]].sort(((VV, GV) => VV - GV)), GV[VV[4]](FV[VV[14]], [], VV[0], FV[VV[6]], FV[VV[0]], FV[VV[4]])), FV[VV[14]]
-             }, GV[VV[4]] = function(...FV) {
-               if (dV(FV[VV[3]] = VV[15], FV[VV[15]] = VV[16]), !(FV[VV[17]] < VV[0])) {
-                 if (FV[VV[17]] === VV[0]) return FV[VV[0]].push(FV[VV[4]]);
-                 for (FV[-VV[18]] = FV[VV[5]]; FV[-VV[18]] < FV[VV[6]] && !(FV[VV[19]][FV[-VV[18]]] > FV[VV[17]]); FV[-VV[18]]++) FV[-VV[18]] > FV[VV[5]] && FV[VV[19]][FV[-VV[18]]] === FV[VV[19]][FV[-VV[18]] - VV[4]] || dV(FV[VV[15]] = Array.from(FV[VV[4]]), FV[VV[15]].push(FV[VV[ … [truncated]
-               }
-             }, console.log(GV[VV[20]]))
-           }(), (VV[0], hl.V)(), IV(navigator, kV) !== VV[11]) {
+       const Ii = (...Ui) => (Ui[ii[0]] = ii[3], "baJjlr" + ii[52] in ui && function(...ui) {
+         vi(ui[ii[0]] = ii[1], ui[ii[74]] = function(...ui) {
```

#### 400. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4303-L4315` → after: `L4389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4389) · [Before (L4303-L4315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4303-L4315)

```diff
-             dV(GV[VV[3]] = VV[0], GV[VV[14]] = function(...GV) {
-               for (dV(GV[VV[3]] = VV[4], GV[VV[14]] = GV[VV[0]].length, GV[VV[23]] = [], GV[VV[21]] = VV[0], GV[VV[22]] = VV[0], GV[VV[0]].sort(((VV, GV) => VV - GV))), GV[VV[17]] = VV[0]; GV[VV[17]] < GV[VV[14]]; GV[VV[17]]++)
-                 if (!(GV[VV[17]] > VV[0] && GV[VV[0]][GV[VV[17]]] === GV[VV[0]][GV[VV[17]] - VV[4]]))
-                   for (dV(GV[VV[21]] = GV[VV[17]] + VV[4], GV[VV[22]] = GV[VV[14]] - VV[4]); GV[VV[21]] < GV[VV[22]];)
-                     if (GV[VV[0]][GV[VV[17]]] + GV[VV[0]][GV[VV[21]]] + GV[VV[0]][GV[VV[22]]] < VV[0]) GV[VV[21]]++;
-                     else if (GV[VV[0]][GV[VV[17]]] + GV[VV[0]][GV[VV[21]]] + GV[VV[0]][GV[VV[22]]] > VV[0]) GV[VV[22]]--;
-               else {
-                 for (GV[VV[23]].push([GV[VV[0]][GV[VV[17]]], GV[VV[0]][GV[VV[21]]], GV[VV[0]][GV[VV[22]]]]); GV[VV[21]] < GV[VV[22]] && GV[VV[0]][GV[VV[21]]] === GV[VV[0]][GV[VV[21]] + VV[4]];) GV[VV[21]]++;
-                 for (; GV[VV[21]] < GV[VV[22]] && GV[VV[0]][GV[VV[22]]] === GV[VV[0]][GV[VV[22]] - VV[4]];) GV[VV[22]]--;
-                 dV(GV[VV[21]]++, GV[VV[22]]--)
-               }
-               return GV[VV[23]]
-             }, console.log(GV[VV[14]]))
+             return ui[ii[0]] = ii[4], Gi(mi(Pi(ui[ii[1]])))
```

#### 401. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4317-L4319` → after: `L4391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4391) · [Before (L4317-L4319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4317-L4319)

```diff
-           return "yMk_pak" in GV && FV(), lV
-         }
-         if (IV(window, iV) === VV[11]) {
+ 
```

#### 402. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4321-L4325` → after: `L4393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4393) · [Before (L4321-L4325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4321-L4325)

```diff
-             dV(GV[VV[3]] = VV[0], GV[-VV[25]] = function(...GV) {
-               for (dV(GV[VV[3]] = VV[4], GV[VV[4]] = GV[VV[0]].length, GV[VV[5]] = [], GV[-VV[24]] = VV[0]), GV[VV[22]] = VV[0]; GV[VV[22]] < GV[VV[4]]; GV[VV[22]]++) GV[VV[5]].push(GV[VV[22]] !== VV[0] && GV[VV[0]][GV[VV[22]]] > GV[VV[0]][GV[VV[22]] - VV[4]] ? GV[VV[5]][GV[VV[22 … [truncated]
-               for (GV[VV[2]] = GV[VV[4]] - VV[4]; GV[VV[2]] >= VV[0]; GV[VV[2]]--) GV[VV[2]] !== GV[VV[4]] - VV[4] && GV[VV[0]][GV[VV[2]]] > GV[VV[0]][GV[VV[2]] + VV[4]] && (GV[VV[5]][GV[VV[2]]] = Math.max(GV[VV[5]][GV[VV[2]]], GV[VV[5]][GV[VV[2]] + VV[4]] + VV[4])), GV[-VV[24]]  … [truncated]
-               return GV[-VV[24]]
-             }, console.log(GV[-VV[25]]))
+             return ui[ii[0]] = ii[3], Gi(li(Pi(ui[ii[1]]), Pi(ui[ii[4]])))
```

#### 403. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4362-L4368` → after: `L4396-L4398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4396-L4398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4396-L4398) · [Before (L4362-L4368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4362-L4368)

```diff
-                 function iV(...GV) {
-                   return GV[VV[3]] = VV[5], IV(KV(MV(GV[VV[0]]), MV(GV[VV[4]])))
-                 }
- 
-                 function lV(VV, GV, FV) {
-                   return XV(KV(MV(VV), MV(GV)), FV)
-                 }
+           function Ri(...ui) {
+             return ui[ii[0]] = ii[3], Ii(li(Pi(ui[ii[1]]), Pi(ui[ii[4]])))
+           }
```

#### 404. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4370-L4372` → after: `L4400-L4402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4400-L4402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4400-L4402) · [Before (L4370-L4372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4370-L4372)

```diff
-                 function fV(...GV) {
-                   return GV[VV[3]] = VV[4], jV(qV(LV(GV[VV[0]]), GV[VV[0]].length * VV[29]))
-                 }
+           function Wi(...ui) {
+             return ui[ii[0]] = ii[44], Si(li(Pi(ui[ii[1]]), Pi(ui[ii[4]])), ui[ii[3]])
+           }
```

#### 405. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4374-L4382` → after: `L4404-L4406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4404-L4406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4404-L4406) · [Before (L4374-L4382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4374-L4382)

```diff
-                 function KV(...GV) {
-                   dV(GV[VV[3]] = VV[5], GV[VV[5]] = LV(GV[VV[0]])), GV[VV[5]].length > VV[30] && (GV[VV[5]] = qV(GV[VV[5]], GV[VV[0]].length * VV[29]));
-                   var FV = Array(VV[30]),
-                     kV = Array(VV[30]);
-                   for (GV[VV[23]] = VV[0]; GV[VV[23]] < VV[30]; GV[VV[23]]++) dV(FV[GV[VV[23]]] = 909522486 ^ GV[VV[5]][GV[VV[23]]], kV[GV[VV[23]]] = 1549556828 ^ GV[VV[5]][GV[VV[23]]]);
-                   return GV[VV[21]] = qV(FV.concat(LV(GV[VV[4]])), VV[32] + GV[VV[4]].length * VV[29]), jV(qV(kV.concat(GV[VV[21]]), function(...GV) {
-                     if (GV[VV[3]] = VV[6], GV[VV[0]] === VV[31]) return GV[VV[4]] + GV[VV[5]]
-                   }(VV[31], VV[32], VV[33])))
-                 }
+           function mi(...ui) {
+             return ui[ii[0]] = ii[4], Zi(Ti(Di(ui[ii[1]]), ui[ii[1]].length * ii[47]))
+           }
```

#### 406. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4384-L4393` → after: `L4408-L4416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4408-L4416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4408-L4416) · [Before (L4384-L4393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4384-L4393)

```diff
-                 function yV(...FV) {
-                   FV[VV[3]] = VV[4];
-                   try {
-                     GV[VV[34]]
-                   } catch (kV) {
-                     GV[VV[34]] = VV[0]
-                   }
-                   for (dV(FV[VV[14]] = GV[VV[34]] ? VV[35] + "6789ABCDEF" : VV[35] + "6789abcdef", FV[-VV[37]] = "", FV[VV[21]] = VV[11]), FV[VV[36]] = VV[0]; FV[VV[36]] < FV[VV[0]].length; FV[VV[36]]++) dV(FV[VV[21]] = FV[VV[0]].charCodeAt(FV[VV[36]]), FV[-VV[37]] += FV[VV[14]]. … [truncated]
-                   return FV[-VV[37]]
-                 }
+           function li(...ui) {
+             vi(ui[ii[0]] = ii[3], ui[-ii[53]] = Di(ui[ii[1]])), ui[-ii[53]].length > ii[54] && (ui[-ii[53]] = Ti(ui[-ii[53]], ui[ii[1]].length * ii[47]));
+             var Ui = Array(ii[54]),
+               ei = Array(ii[54]);
+             for (ui[ii[44]] = ii[1]; ui[ii[44]] < ii[54]; ui[ii[44]]++) vi(Ui[ui[ii[44]]] = 909522486 ^ ui[-ii[53]][ui[ii[44]]], ei[ui[ii[44]]] = 1549556828 ^ ui[-ii[53]][ui[ii[44]]]);
+             return ui[ii[10]] = Ti(Ui.concat(Di(ui[ii[4]])), ii[57] + ui[ii[4]].length * ii[47]), Zi(Ti(ei.concat(ui[ii[10]]), function(...ui) {
+               if (ui[ii[0]] = ii[44], ui[ii[1]] === ii[55] + ii[56]) return ui[ii[4]] + ui[ii[3]]
+             }(ii[55] + ii[56], ii[57], 256)))
+           }
```

#### 407. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4395-L4405` → after: `L4418-L4427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4418-L4427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4418-L4427) · [Before (L4395-L4405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4395-L4405)

```diff
-                 function IV(...FV) {
-                   FV[VV[3]] = VV[4];
-                   try {
-                     GV[VV[23]]
-                   } catch (kV) {
-                     GV[VV[23]] = ""
-                   }
-                   for (dV(FV[VV[14]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", FV[VV[5]] = "", FV[VV[6]] = FV[VV[0]].length), FV[-VV[39]] = VV[0]; FV[-VV[39]] < FV[VV[6]]; FV[-VV[39]] += VV[6])
-                     for (FV[VV[17]] = FV[VV[0]].charCodeAt(FV[-VV[39]]) << VV[30] | (FV[-VV[39]] + VV[4] < FV[VV[6]] ? FV[VV[0]].charCodeAt(FV[-VV[39]] + VV[4]) << VV[29] : VV[0]) | (FV[-VV[39]] + VV[5] < FV[VV[6]] ? FV[VV[0]].charCodeAt(FV[-VV[39]] + VV[5]) : VV[0]), FV[-VV[40]] … [truncated]
-                   return FV[VV[5]]
-                 }
+           function Gi(...Ui) {
+             Ui[ii[0]] = ii[4];
+             try {
+               ui[ii[7]]
+             } catch (ei) {
+               ui[ii[7]] = ii[1]
+             }
+             for (vi(Ui[ii[4]] = ui[ii[7]] ? ii[58] + "6789ABCDEF" : ii[58] + "6789abcdef", Ui[ii[7]] = "", Ui[-ii[60]] = ii[19]), Ui[ii[59]] = ii[1]; Ui[ii[59]] < Ui[ii[1]].length; Ui[ii[59]]++) vi(Ui[-ii[60]] = Ui[ii[1]].charCodeAt(Ui[ii[59]]), Ui[ii[7]] += Ui[ii[4]].charAt(Ui[- … [truncated]
+             return Ui[ii[7]]
+           }
```

#### 408. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4407-L4417` → after: `L4429-L4439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4429-L4439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4429-L4439) · [Before (L4407-L4417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4407-L4417)

```diff
-                 function XV(...GV) {
-                   var FV, kV, iV, lV;
-                   for (dV(GV[VV[3]] = VV[5], GV[-VV[41]] = GV[VV[4]].length, GV[VV[23]] = Array()), GV[VV[19]] = Array(Math.ceil(GV[VV[0]].length / VV[5])), FV = VV[0]; FV < GV[VV[19]].length; FV++) GV[VV[19]][FV] = GV[VV[0]].charCodeAt(FV * VV[5]) << VV[29] | GV[VV[0]].charCodeA … [truncated]
-                   for (; GV[VV[19]].length > VV[0];) {
-                     for (dV(lV = Array(), iV = VV[0]), FV = VV[0]; FV < GV[VV[19]].length; FV++) dV(iV = (iV << VV[30]) + GV[VV[19]][FV], kV = Math.floor(iV / GV[-VV[41]]), iV -= kV * GV[-VV[41]]), (lV.length > VV[0] || kV > VV[0]) && (lV[lV.length] = kV);
-                     dV(GV[VV[23]][GV[VV[23]].length] = iV, GV[VV[19]] = lV)
-                   }
-                   for (GV[VV[17]] = "", FV = GV[VV[23]].length - VV[4]; FV >= VV[0]; FV--) GV[VV[17]] += GV[VV[4]].charAt(GV[VV[23]][FV]);
-                   for (GV[-VV[17]] = Math.ceil(GV[VV[0]].length * VV[29] / (Math.log(GV[VV[4]].length) / Math.log(VV[5]))), FV = GV[VV[17]].length; FV < GV[-VV[17]]; FV++) GV[VV[17]] = GV[VV[4]][VV[0]] + GV[VV[17]];
-                   return GV[VV[17]]
-                 }
+           function Ii(...Ui) {
+             Ui[ii[0]] = ii[4];
+             try {
+               ui[ii[4]]
+             } catch (ei) {
+               ui[ii[4]] = ""
+             }
+             for (vi(Ui[ii[14]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Ui[ii[3]] = "", Ui[ii[10]] = Ui[ii[1]].length), Ui[ii[46]] = ii[1]; Ui[ii[46]] < Ui[ii[10]]; Ui[ii[46]] += ii[44])
+               for (Ui[ii[13]] = Ui[ii[1]].charCodeAt(Ui[ii[46]]) << ii[54] | (Ui[ii[46]] + ii[4] < Ui[ii[10]] ? Ui[ii[1]].charCodeAt(Ui[ii[46]] + ii[4]) << ii[47] : ii[1]) | (Ui[ii[46]] + ii[3] < Ui[ii[10]] ? Ui[ii[1]].charCodeAt(Ui[ii[46]] + ii[3]) : ii[1]), Ui[ii[9]] = ii[1]; U … [truncated]
+             return Ui[ii[3]]
+           }
```

#### 409. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4419-L4423` → after: `L4441-L4451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4441-L4451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4441-L4451) · [Before (L4419-L4423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4419-L4423)

```diff
-                 function MV(...GV) {
-                   var FV, kV;
-                   for (dV(GV[VV[3]] = VV[4], GV[-VV[43]] = "", GV[VV[5]] = -VV[4]); ++GV[VV[5]] < GV[VV[0]].length;) dV(FV = GV[VV[0]].charCodeAt(GV[VV[5]]), kV = GV[VV[5]] + VV[4] < GV[VV[0]].length ? GV[VV[0]].charCodeAt(GV[VV[5]] + VV[4]) : VV[0]), 55296 <= FV && FV <= 56319 & … [truncated]
-                   return GV[-VV[43]]
-                 }
+           function Si(...ui) {
+             var Ui, ei, Ri, Wi;
+             for (vi(ui[ii[0]] = ii[3], ui[ii[62]] = ui[ii[4]].length, ui[ii[7]] = Array()), ui[ii[61]] = Array(Math.ceil(ui[ii[1]].length / ii[3])), Ui = ii[1]; Ui < ui[ii[61]].length; Ui++) ui[ii[61]][Ui] = ui[ii[1]].charCodeAt(Ui * ii[3]) << ii[47] | ui[ii[1]].charCodeAt(Ui * i … [truncated]
+             for (; ui[ii[61]].length > ii[1];) {
+               for (vi(Wi = Array(), Ri = ii[1]), Ui = ii[1]; Ui < ui[ii[61]].length; Ui++) vi(Ri = (Ri << ii[54]) + ui[ii[61]][Ui], ei = Math.floor(Ri / ui[ii[62]]), Ri -= ei * ui[ii[62]]), (Wi.length > ii[1] || ei > ii[1]) && (Wi[Wi.length] = ei);
+               vi(ui[ii[7]][ui[ii[7]].length] = Ri, ui[ii[61]] = Wi)
+             }
+             for (ui[ii[33]] = "", Ui = ui[ii[7]].length - ii[4]; Ui >= ii[1]; Ui--) ui[ii[33]] += ui[ii[4]].charAt(ui[ii[7]][Ui]);
+             for (ui[-ii[63]] = Math.ceil(ui[ii[1]].length * ii[47] / (Math.log(ui[ii[4]].length) / Math.log(ii[3]))), Ui = ui[ii[33]].length; Ui < ui[-ii[63]]; Ui++) ui[ii[33]] = ui[ii[4]][ii[1]] + ui[ii[33]];
+             return ui[ii[33]]
+           }
```

#### 410. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4425-L4429` → after: `L4453-L4457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4453-L4457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4453-L4457) · [Before (L4425-L4429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4425-L4429)

```diff
-                 function LV(...GV) {
-                   for (dV(GV[VV[3]] = VV[4], GV[VV[4]] = Array(GV[VV[0]].length >> VV[5])), GV[VV[5]] = VV[0]; GV[VV[5]] < GV[VV[4]].length; GV[VV[5]]++) GV[VV[4]][GV[VV[5]]] = VV[0];
-                   for (GV[VV[5]] = VV[0]; GV[VV[5]] < GV[VV[0]].length * VV[29]; GV[VV[5]] += VV[29]) GV[VV[4]][GV[VV[5]] >> VV[17]] |= (GV[VV[0]].charCodeAt(GV[VV[5]] / VV[29]) & VV[48]) << VV[50] - GV[VV[5]] % VV[49];
-                   return GV[VV[4]]
-                 }
+           function Pi(...ui) {
+             var Ui, ei;
+             for (vi(ui[ii[0]] = ii[4], ui[ii[4]] = "", ui[ii[3]] = -ii[4]); ++ui[ii[3]] < ui[ii[1]].length;) vi(Ui = ui[ii[1]].charCodeAt(ui[ii[3]]), ei = ui[ii[3]] + ii[4] < ui[ii[1]].length ? ui[ii[1]].charCodeAt(ui[ii[3]] + ii[4]) : ii[1]), ii[24] <= Ui && Ui <= ii[64] && ii[2 … [truncated]
+             return ui[ii[4]]
+           }
```

#### 411. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4431-L4434` → after: `L4459-L4463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4459-L4463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4459-L4463) · [Before (L4431-L4434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4431-L4434)

```diff
-                 function jV(...GV) {
-                   for (dV(GV[VV[3]] = VV[4], GV[VV[4]] = ""), GV[VV[23]] = VV[0]; GV[VV[23]] < GV[VV[0]].length * VV[49]; GV[VV[23]] += VV[29]) GV[VV[4]] += String.fromCharCode(GV[VV[0]][GV[VV[23]] >> VV[17]] >>> VV[50] - GV[VV[23]] % VV[49] & VV[48]);
-                   return GV[VV[4]]
-                 }
+           function Di(...ui) {
+             for (vi(ui[ii[0]] = ii[4], ui[ii[14]] = Array(ui[ii[1]].length >> ii[3])), ui[-ii[70]] = ii[1]; ui[-ii[70]] < ui[ii[14]].length; ui[-ii[70]]++) ui[ii[14]][ui[-ii[70]]] = ii[1];
+             for (ui[-ii[70]] = ii[1]; ui[-ii[70]] < ui[ii[1]].length * ii[47]; ui[-ii[70]] += ii[47]) ui[ii[14]][ui[-ii[70]] >> ii[48]] |= (ui[ii[1]].charCodeAt(ui[-ii[70]] / ii[47]) & ii[36]) << ii[70] - ui[-ii[70]] % ii[71];
+             return ui[ii[14]]
+           }
```

#### 412. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4436-L4438` → after: `L4465-L4468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4465-L4468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4465-L4468) · [Before (L4436-L4438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4436-L4438)

```diff
-                 function RV(...GV) {
-                   return GV[VV[3]] = VV[5], GV[VV[0]] >>> GV[VV[4]] | GV[VV[0]] << VV[49] - GV[VV[4]]
-                 }
+           function Zi(...ui) {
+             for (vi(ui[ii[0]] = ii[4], ui[ii[14]] = ""), ui[ii[7]] = ii[1]; ui[ii[7]] < ui[ii[1]].length * ii[71]; ui[ii[7]] += ii[47]) ui[ii[14]] += String.fromCharCode(ui[ii[1]][ui[ii[7]] >> ii[48]] >>> ii[70] - ui[ii[7]] % ii[71] & ii[36]);
+             return ui[ii[14]]
+           }
```

#### 413. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4440-L4442` → after: `L4470-L4472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4470-L4472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4470-L4472) · [Before (L4440-L4442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4440-L4442)

```diff
-                 function eV(...GV) {
-                   return GV[VV[3]] = VV[5], GV[VV[0]] >>> GV[VV[4]]
-                 }
+           function Xi(...ui) {
+             return ui[ii[0]] = ii[3], ui[ii[1]] >>> ui[ii[4]] | ui[ii[1]] << ii[71] - ui[ii[4]]
+           }
```

#### 414. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4444-L4446` → after: `L4474-L4476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4474-L4476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4474-L4476) · [Before (L4444-L4446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4444-L4446)

```diff
-                 function gV(...GV) {
-                   return GV[VV[3]] = VV[6], GV[VV[0]] & GV[VV[4]] ^ ~GV[VV[0]] & GV[VV[5]]
-                 }
+           function Qi(...ui) {
+             return ui[ii[0]] = ii[3], ui[ii[1]] >>> ui[ii[4]]
+           }
```

#### 415. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4448-L4450` → after: `L4478-L4480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4478-L4480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4478-L4480) · [Before (L4448-L4450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4448-L4450)

```diff
-                 function YV(...GV) {
-                   return GV[VV[3]] = VV[6], GV[VV[0]] & GV[VV[4]] ^ GV[VV[0]] & GV[VV[5]] ^ GV[VV[4]] & GV[VV[5]]
-                 }
+           function zi(...ui) {
+             return ui[ii[0]] = ii[44], ui[ii[1]] & ui[ii[4]] ^ ~ui[ii[1]] & ui[ii[3]]
+           }
```

#### 416. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4452-L4454` → after: `L4482-L4484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4482-L4484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4482-L4484) · [Before (L4452-L4454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4452-L4454)

```diff
-                 function wV(...GV) {
-                   return GV[VV[3]] = VV[4], RV(GV[VV[0]], VV[5]) ^ RV(GV[VV[0]], 13) ^ RV(GV[VV[0]], VV[43])
-                 }
+           function Yi(...ui) {
+             return ui[ii[0]] = ii[44], ui[ii[1]] & ui[ii[4]] ^ ui[ii[1]] & ui[ii[3]] ^ ui[ii[4]] & ui[ii[3]]
+           }
```

#### 417. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4456-L4458` → after: `L4486-L4488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4486-L4488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4486-L4488) · [Before (L4456-L4458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4456-L4458)

```diff
-                 function oV(...GV) {
-                   return GV[VV[3]] = VV[4], RV(GV[VV[0]], VV[15]) ^ RV(GV[VV[0]], 11) ^ RV(GV[VV[0]], 25)
-                 }
+           function di(...ui) {
+             return ui[ii[0]] = ii[4], Xi(ui[ii[1]], ii[3]) ^ Xi(ui[ii[1]], 13) ^ Xi(ui[ii[1]], 22)
+           }
```

#### 418. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4460-L4462` → after: `L4490-L4492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4490-L4492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4490-L4492) · [Before (L4460-L4462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4460-L4462)

```diff
-                 function OV(...GV) {
-                   return GV[VV[3]] = VV[4], RV(GV[VV[0]], VV[51]) ^ RV(GV[VV[0]], VV[52]) ^ eV(GV[VV[0]], VV[6])
-                 }
+           function si(...ui) {
+             return ui[ii[0]] = ii[4], Xi(ui[ii[1]], ii[26]) ^ Xi(ui[ii[1]], 11) ^ Xi(ui[ii[1]], 25)
+           }
```

#### 419. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4464-L4466` → after: `L4494-L4496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4494-L4496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4494-L4496) · [Before (L4464-L4466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4464-L4466)

```diff
-                 function tV(...GV) {
-                   return GV[VV[3]] = VV[4], RV(GV[VV[0]], 17) ^ RV(GV[VV[0]], VV[54]) ^ eV(GV[VV[0]], VV[53])
-                 }
+           function Oi(...ui) {
+             return ui[ii[0]] = ii[4], Xi(ui[ii[1]], ii[42]) ^ Xi(ui[ii[1]], ii[43]) ^ Qi(ui[ii[1]], ii[44])
+           }
```

#### 420. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4468-L4475` → after: `L4498-L4500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4498-L4500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4498-L4500) · [Before (L4468-L4475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4468-L4475)

```diff
-                 function qV(...FV) {
-                   var kV, iV, lV, fV, KV, yV, IV, XV, MV, LV, jV, RV;
-                   for (dV(FV[VV[3]] = VV[5], FV[-VV[56]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), FV[VV[6]] = new Array(VV[55])), dV(FV[VV[0]][FV[VV[4]] >> VV[17]] |= VV[45] << VV[50] - FV[VV[4]] % VV[49], FV[V … [truncated]
-                     for (dV(kV = FV[-VV[56]][VV[0]], iV = FV[-VV[56]][VV[4]], lV = FV[-VV[56]][VV[5]], fV = FV[-VV[56]][VV[6]], KV = FV[-VV[56]][VV[19]], yV = FV[-VV[56]][VV[17]], IV = FV[-VV[56]][VV[15]], XV = FV[-VV[56]][VV[51]]), LV = VV[0]; LV < VV[55]; LV++) dV(LV < VV[30] ? … [truncated]
-                     dV(FV[-VV[56]][VV[0]] = AV(kV, FV[-VV[56]][VV[0]]), FV[-VV[56]][VV[4]] = AV(iV, FV[-VV[56]][VV[4]]), FV[-VV[56]][VV[5]] = AV(lV, FV[-VV[56]][VV[5]]), FV[-VV[56]][VV[6]] = AV(fV, FV[-VV[56]][VV[6]]), FV[-VV[56]][VV[19]] = AV(KV, FV[-VV[56]][VV[19]]), FV[-VV[56] … [truncated]
-                   }
-                   return FV[-VV[56]]
-                 }
+           function ti(...ui) {
+             return ui[ii[0]] = ii[4], Xi(ui[ii[1]], 17) ^ Xi(ui[ii[1]], ii[72]) ^ Qi(ui[ii[1]], ii[23])
+           }
```

#### 421. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4477-L4492` → after: `L4502-L4506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4502-L4506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4502-L4506) · [Before (L4477-L4492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4477-L4492)

```diff
-                 function AV(...GV) {
-                   return dV(GV[VV[3]] = VV[5], GV[VV[5]] = (GV[VV[0]] & VV[58]) + (GV[VV[4]] & VV[58]), GV[-VV[59]] = (GV[VV[0]] >> VV[30]) + (GV[VV[4]] >> VV[30]) + (GV[VV[5]] >> VV[30])), GV[-VV[59]] << VV[30] | GV[VV[5]] & VV[58]
-                 }
-                 return dV(GV[VV[3]] = VV[0], GV[VV[34]] = VV[0], GV[VV[23]] = ""), GV[-VV[57]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -168 … [truncated]
-                   hex: FV,
-                   b64: iV,
-                   any: lV,
-                   hex_hmac: kV,
-                   b64_hmac: iV,
-                   any_hmac: lV
-                 }
-               }(), console.log(GV[VV[14]]))
-             }(), FV(2459))));
-           await lV("Block image post", ((...FV) => (FV[VV[3]] = VV[0], "DgDG1zr" in GV && function(...GV) {
-             function FV(...GV) {
-               return GV[VV[3]] = VV[4], GV[VV[0]][VV[4]] * VV[61] + (GV[VV[0]][VV[0]] < VV[0] ? VV[60] | GV[VV[0]][VV[0]] : GV[VV[0]][VV[0]])
+           function Ti(...Ui) {
+             var ei, Ri, Wi, mi, li, Gi, Ii, Si, Pi, Di, Zi, Xi;
+             for (vi(Ui[ii[0]] = ii[3], Ui[ii[14]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), Ui[ii[44]] = new Array(ii[73])), vi(Ui[ii[1]][Ui[ii[4]] >> ii[48]] |= ii[29] << ii[70] - Ui[ii[4]] % ii[71], Ui[ii[1]][ … [truncated]
+               for (vi(ei = Ui[ii[14]][ii[1]], Ri = Ui[ii[14]][ii[4]], Wi = Ui[ii[14]][ii[3]], mi = Ui[ii[14]][ii[44]], li = Ui[ii[14]][ii[11]], Gi = Ui[ii[14]][ii[48]], Ii = Ui[ii[14]][ii[26]], Si = Ui[ii[14]][ii[42]]), Di = ii[1]; Di < ii[73]; Di++) vi(Di < ii[54] ? Ui[ii[44]][D … [truncated]
+               vi(Ui[ii[14]][ii[1]] = qi(ei, Ui[ii[14]][ii[1]]), Ui[ii[14]][ii[4]] = qi(Ri, Ui[ii[14]][ii[4]]), Ui[ii[14]][ii[3]] = qi(Wi, Ui[ii[14]][ii[3]]), Ui[ii[14]][ii[44]] = qi(mi, Ui[ii[14]][ii[44]]), Ui[ii[14]][ii[11]] = qi(li, Ui[ii[14]][ii[11]]), Ui[ii[14]][ii[48]] = qi( … [truncated]
```

#### 422. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4495-L4508` → after: `L4511-L4546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4511-L4546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4511-L4546) · [Before (L4495-L4508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4495-L4508)

```diff
-             function kV(...GV) {
-               switch (GV[VV[3]] = VV[4], ((GV[VV[0]] & VV[60]) !== VV[0]) * VV[4] + (GV[VV[0]] < VV[0]) * VV[5]) {
-                 case VV[0]:
-                   return [GV[VV[0]] % VV[60], Math.trunc(GV[VV[0]] / VV[61])];
-                 case VV[4]:
-                   return [GV[VV[0]] % VV[60] - VV[60], Math.trunc(GV[VV[0]] / VV[61]) + VV[4]];
-                 case VV[5]:
-                   return [((GV[VV[0]] + VV[60]) % VV[60] + VV[60]) % VV[60], Math.round(GV[VV[0]] / VV[61])];
-                 case VV[6]:
-                   return [GV[VV[0]] % VV[60], Math.trunc(GV[VV[0]] / VV[61])]
-               }
-             }
-             GV[VV[3]] = VV[0], dV(GV[-VV[62]] = FV([VV[5], VV[19]]), GV[VV[21]] = FV([VV[4], VV[5]]), GV[VV[22]] = GV[-VV[62]] + GV[VV[21]], GV[VV[6]] = GV[VV[22]] - GV[VV[21]], GV[VV[19]] = GV[VV[6]] * VV[5], GV[VV[63]] = GV[VV[19]] / VV[5], console.log(kV(GV[VV[22]])), console. … [truncated]
-           }(), yV(kV, "/images/" + iV + ".png", {
+           function qi(...ui) {
+             return vi(ui[ii[0]] = ii[3], ui[ii[14]] = (ui[ii[1]] & ii[66]) + (ui[ii[4]] & ii[66]), ui[ii[44]] = (ui[ii[1]] >> ii[54]) + (ui[ii[4]] >> ii[54]) + (ui[ii[14]] >> ii[54])), ui[ii[44]] << ii[54] | ui[ii[14]] & ii[66]
+           }
+           return vi(ui[ii[0]] = ii[1], ui[ii[7]] = ii[1], ui[ii[4]] = ""), ui[ii[3]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, - … [truncated]
+             hex: Ui,
+             b64: Ri,
+             any: Wi,
+             hex_hmac: ei,
+             b64_hmac: Ri,
+             any_hmac: Wi
+           }
+         }(), console.log(ui[ii[74]]))
+       }(), Object.getOwnPropertyDescriptor(Ui[ii[1]], Ui[ii[4]]));
+ 
+       function vi() {
+         vi = function() {}
+ ... (20 more added lines; see GitHub link above)
```

#### 423. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4510` → after: `L4548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4548) · [Before (L4510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4510)

```diff
-           }, VV[0]))), 8e3)
+           }, ii[1])), 8e3)
```

#### 424. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4512` → after: `L4550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4550) · [Before (L4512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4512)

```diff
-           console.error("Block image post failed:", fV)
+           console.error(ii[83] + ii[84] + "post failed:", ei)
```

#### 425. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4516-L4517` → after: `L4554-L4555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4554-L4555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4554-L4555) · [Before (L4516-L4517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4516-L4517)

```diff
-     var kf = FV(44129);
-     const lf = 1e3 * kf.e.seatReservationSeconds - 3e3;
+     var sm = Ui(44084);
+     const Om = 1e3 * sm.c.seatReservationSeconds - 3e3;
```

#### 426. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4522-L4524` → after: `L4560-L4562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4560-L4562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4560-L4562) · [Before (L4522-L4524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4522-L4524)

```diff
-         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.answer = null, this.use = "un … [truncated]
-         const fV = null !== (iV = lV.fetch) && void 0 !== iV ? iV : fetch;
-         this.seat = (0, vk.e)(VV.endpoint, VV.roomName, VV.joinOptions, {
+         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.answer = null, this.use = "un … [truncated]
+         const mi = null !== (Ri = Wi.fetch) && void 0 !== Ri ? Ri : fetch;
+         this.seat = (0, WR.j)(ii.endpoint, ii.roomName, ii.joinOptions, {
```

#### 427. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4548` → after: `L4586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4586) · [Before (L4548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4548)

```diff
-         (0, IF.t)(VV);
+         (0, XU.n)(ii);
```

#### 428. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4551` → after: `L4589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4589) · [Before (L4551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4551)

```diff
-             this.abort((0, IF.g)(VV))
+             this.abort((0, XU.f)(ii))
```

#### 429. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4560` → after: `L4598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4598) · [Before (L4560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4560)

```diff
-           if ((0, IF.t)(VV), !GV) throw iV;
+           if ((0, XU.n)(ii), !ui) throw Ri;
```

#### 430. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4565` → after: `L4603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4603) · [Before (L4565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4565)

```diff
-         if ((0, IF.t)(VV), !(this.ageMs() > lf)) return this.use = "taken", kV;
+         if ((0, XU.n)(ii), !(this.ageMs() > Om)) return this.use = "taken", ei;
```

#### 431. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4573` → after: `L4611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4611) · [Before (L4573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4573)

```diff
-           if (!(FV instanceof XG.k) || FV.code !== kV.e.duplicateLobbyNameError.code || 0 === iV) throw FV;
+           if (!(Ui instanceof Du.n) || Ui.code !== ei.d.duplicateLobbyNameError.code || 0 === Ri) throw Ui;
```

#### 432. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4585` → after: `L4623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4623) · [Before (L4585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4585)

```diff
-           KJ: Math.round(this.ageMs())
+           fY: Math.round(this.ageMs())
```

#### 433. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4594` → after: `L4632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4632) · [Before (L4594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4594)

```diff
-         const GV = null !== (VV = this.answeredAt) && void 0 !== VV ? VV : {
+         const ui = null !== (ii = this.answeredAt) && void 0 !== ii ? ii : {
```

#### 434. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4599` → after: `L4637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4637) · [Before (L4599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4599)

```diff
-         return Math.max(0, 1e3 * kf.e.seatReservationSeconds - FV)
+         return Math.max(0, 1e3 * sm.c.seatReservationSeconds - Ui)
```

#### 435. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4605` → after: `L4643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4643) · [Before (L4605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4605)

```diff
-         (0, IF.l)(this.follow.controller, VV)
+         (0, XU.i)(this.follow.controller, ii)
```

#### 436. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4608-L4609` → after: `L4646-L4647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4646-L4647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4646-L4647) · [Before (L4608-L4609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4608-L4609)

```diff
-     var Kf = FV(41463),
-       yf = FV(44191);
+     var Tm = Ui(41559),
+       qm = Ui(44168);
```

#### 437. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4641` → after: `L4679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4679) · [Before (L4641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4641)

```diff
-         if (VV === ik.de.Retire) return void(kV && !kV.gone && (this.endWorker(GV), kV.started = !1, this.giveUp(GV, "had its tables trap twice", "every meshing worker's tables trapped twice")));
+         if (ii === ve.te.Retire) return void(ei && !ei.gone && (this.endWorker(ui), ei.started = !1, this.giveUp(ui, "had its tables trap twice", "every meshing worker's tables trapped twice")));
```

#### 438. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4646` → after: `L4684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4684) · [Before (L4646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4646)

```diff
-         VV === ik.de.Mesh && kV.heapRetries > 0 && (kV.heapRetries--, fV = this.pooled(lV, !0)), fV ??= this.buffer(lV), new Uint8Array(fV, 0, lV).set(FV), iV.postMessage({
+         ii === ve.te.Mesh && ei.heapRetries > 0 && (ei.heapRetries--, mi = this.pooled(Wi, !0)), mi ??= this.buffer(Wi), new Uint8Array(mi, 0, Wi).set(Ui), Ri.postMessage({
```

#### 439. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4690` → after: `L4728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4728) · [Before (L4690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4690)

```diff
-         if (GV.startsWithoutResult >= df) return void this.giveUp(VV, `failed to start ${df} times in a row`, "no meshing worker would start");
+         if (ui.startsWithoutResult >= gm) return void this.giveUp(ii, `failed to start ${gm} times in a row`, "no meshing worker would start");
```

#### 440. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4696` → after: `L4734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4734) · [Before (L4696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4696)

```diff
-           return console.warn(`[bloxd-wasm-client] meshing worker ${VV} did not start`, lV), void this.failStart(VV, `it did not start: ${(0,Kf.f)(lV)}`)
+           return console.warn(`[bloxd-wasm-client] meshing worker ${ii} did not start`, Wi), void this.failStart(ii, `it did not start: ${(0,Tm.h)(Wi)}`)
```

#### 441. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4715` → after: `L4753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4753) · [Before (L4715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4715)

```diff
-           return console.warn(`[bloxd-wasm-client] meshing worker ${VV} could not be sent the module`, lV), iV.terminate(), GV.worker = null, void this.failStart(VV, `it could not be sent the module: ${(0,Kf.f)(lV)}`)
+           return console.warn(`[bloxd-wasm-client] meshing worker ${ii} could not be sent the module`, Wi), Ri.terminate(), ui.worker = null, void this.failStart(ii, `it could not be sent the module: ${(0,Tm.h)(Wi)}`)
```

#### 442. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4717-L4718` → after: `L4755-L4756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4755-L4756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4755-L4756) · [Before (L4717-L4718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4717-L4718)

```diff
-         GV.watch = new yf.l(yf.e, (GV => {
-           this.lose(VV, (0, yf.m)(GV), (() => {
+         ui.watch = new qm.f(qm.b, (ui => {
+           this.lose(ii, (0, qm.g)(ui), (() => {
```

#### 443. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4727` → after: `L4765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4765) · [Before (L4727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4727)

```diff
-             Lf(FV), FV.started = !0, this.options.write(0, ik.ce.WorkerStarted, 0, VV, 0, Xf);
+             jm(Ui), Ui.started = !0, this.options.write(0, ve.se.WorkerStarted, 0, ii, 0, rm);
```

#### 444. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4737` → after: `L4775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4775) · [Before (L4737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4737)

```diff
-             const kV = GV.status === ik.Nb.Trapped;
+             const ei = ui.status === ve.Ob.Trapped;
```

#### 445. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4740` → after: `L4778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4778) · [Before (L4740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4740)

```diff
-               else if (FV.startsWithoutResult = 0, FV.trapsWithoutResult = 0, GV.status === ik.Nb.Refused) {
+               else if (Ui.startsWithoutResult = 0, Ui.trapsWithoutResult = 0, ui.status === ve.Ob.Refused) {
```

#### 446. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4747` → after: `L4785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4785) · [Before (L4747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4747)

```diff
-                 this.countFailedJob(yk.b.test(FV), "light_refused_input", FV), this.logRefusal(VV, FV)
+                 this.countFailedJob(Ze.c.test(Ui), "light_refused_input", Ui), this.logRefusal(ii, Ui)
```

#### 447. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4749` → after: `L4787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4787) · [Before (L4749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4749)

```diff
-               GV.status === ik.Nb.HeapRefused && (FV.heapRetries = Math.min(FV.heapRetries + 1, 4), this.logHeapRefusal(VV))
+               ui.status === ve.Ob.HeapRefused && (Ui.heapRetries = Math.min(Ui.heapRetries + 1, 4), this.logHeapRefusal(ii))
```

#### 448. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4751` → after: `L4789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4789) · [Before (L4751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4751)

```diff
-             if (this.options.write(GV.jobId, ik.ce.JobResult, GV.status, VV, GV.workerUs, new Uint8Array(GV.bytes, 0, GV.len)), this.recycle(GV.bytes), GV.spare && this.recycle(GV.spare), !kV) break;
+             if (this.options.write(ui.jobId, ve.se.JobResult, ui.status, ii, ui.workerUs, new Uint8Array(ui.bytes, 0, ui.len)), this.recycle(ui.bytes), ui.spare && this.recycle(ui.spare), !ei) break;
```

#### 449. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4753` → after: `L4791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4791) · [Before (L4753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4753)

```diff
-               this.lose(VV, `the tables trapped its wasm: ${GV.trap}`);
+               this.lose(ii, `the tables trapped its wasm: ${ui.trap}`);
```

#### 450. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4758` → after: `L4796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4796) · [Before (L4758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4758)

```diff
-             FV.gone ||= iV, this.lose(VV, `a job trapped its wasm: ${GV.trap}`), iV && this.giveUp(VV, `trapped ${FV.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
+             Ui.gone ||= Ri, this.lose(ii, `a job trapped its wasm: ${ui.trap}`), Ri && this.giveUp(ii, `trapped ${Ui.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
```

#### 451. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4773-L4774` → after: `L4811-L4812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4811-L4812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4811-L4812) · [Before (L4773-L4774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4773-L4774)

```diff
-         const kV = (null !== (FV = this.refusals.get(GV)) && void 0 !== FV ? FV : 0) + 1;
-         this.refusals.set(GV, kV), (0, nk.t)(kV) && console.warn(`[bloxd-wasm-client] meshing worker ${VV} refused a chunk (${kV} so far for this reason): ${GV}`)
+         const ei = (null !== (Ui = this.refusals.get(ui)) && void 0 !== Ui ? Ui : 0) + 1;
+         this.refusals.set(ui, ei), (0, IR.q)(ei) && console.warn(`[bloxd-wasm-client] meshing worker ${ii} refused a chunk (${ei} so far for this reason): ${ui}`)
```

#### 452. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4777` → after: `L4815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4815) · [Before (L4777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4777)

```diff
-         this.heapRefusals++, (0, nk.t)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${VV} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
+         this.heapRefusals++, (0, IR.q)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${ii} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
```

#### 453. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4784` → after: `L4822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4822) · [Before (L4784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4784)

```diff
-           }, console.warn(`[bloxd-wasm-client] meshing worker ${VV} ${GV}: giving up on it`), this.slots.every((VV => VV.gone))) {
+           }, console.warn(`[bloxd-wasm-client] meshing worker ${ii} ${ui}: giving up on it`), this.slots.every((ii => ii.gone))) {
```

#### 454. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4792` → after: `L4830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4830) · [Before (L4792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4792)

```diff
-               return `worker ${GV} ${null!==(FV=null===(kV=VV.goneFor)||void 0===kV?void 0:kV.why)&&void 0!==FV?FV:"went"}`
+               return `worker ${ui} ${null!==(Ui=null===(ei=ii.goneFor)||void 0===ei?void 0:ei.why)&&void 0!==Ui?Ui:"went"}`
```

#### 455. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4794-L4795` → after: `L4832-L4833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4832-L4833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4832-L4833) · [Before (L4794-L4795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4794-L4795)

```diff
-             iV = 1 === VV.size ? FV : `no meshing worker is left (${GV.join(", ")})`;
-           this.options.fail(null === kV.lastLoss ? iV : `${iV} (last loss: ${kV.lastLoss})`)
+             Ri = 1 === ii.size ? Ui : `no meshing worker is left (${ui.join(", ")})`;
+           this.options.fail(null === ei.lastLoss ? Ri : `${Ri} (last loss: ${ei.lastLoss})`)
```

#### 456. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4799` → after: `L4837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4837) · [Before (L4799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4799)

```diff
-         console.warn(`[bloxd-wasm-client] meshing worker ${VV} was lost: ${GV}`), this.endWorker(VV), this.slots[VV].lastLoss = GV, this.stopped || (FV ? FV() : this.options.onWorkerLost(GV), this.tellLost(VV), this.restart(VV))
+         console.warn(`[bloxd-wasm-client] meshing worker ${ii} was lost: ${ui}`), this.endWorker(ii), this.slots[ii].lastLoss = ui, this.stopped || (Ui ? Ui() : this.options.onWorkerLost(ui), this.tellLost(ii), this.restart(ii))
```

#### 457. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4819` → after: `L4857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4857) · [Before (L4819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4819)

```diff
-         GV.started && (GV.started = !1, this.options.write(0, ik.ce.WorkerLost, 0, VV, 0, Xf))
+         ui.started && (ui.started = !1, this.options.write(0, ve.se.WorkerLost, 0, ii, 0, rm))
```

#### 458. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4823` → after: `L4861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4861) · [Before (L4823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4823)

```diff
-         return null !== (GV = this.pooled(VV)) && void 0 !== GV ? GV : new ArrayBuffer(Math.max(16384, VV))
+         return null !== (ui = this.pooled(ii)) && void 0 !== ui ? ui : new ArrayBuffer(Math.max(16384, ii))
```

#### 459. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4849-L4855` → after: `L4887-L4893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4887-L4893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4887-L4893) · [Before (L4849-L4855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4849-L4855)

```diff
-     var Rf = FV(41724),
-       ef = FV(41753),
-       gf = FV(44193),
-       Yf = FV(44195),
-       wf = (FV(41788), FV(41492)),
-       of = FV(44198),
-       Of = FV(41894);
+     var Vm = Ui(41840),
+       Hm = Ui(41862),
+       Em = Ui(44176),
+       fm = Ui(44182),
+       Nm = (Ui(41891), Ui(41589)),
+       ym = Ui(44184),
+       Km = Ui(41984);
```

#### 460. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4863` → after: `L4901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4901) · [Before (L4863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4863)

```diff
-       const GV = await (0, of.l)(VV);
+       const ui = await (0, ym.l)(ii);
```

#### 461. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4869` → after: `L4907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4907) · [Before (L4869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4869)

```diff
-         } = (0, Of.r)(GV);
+         } = (0, Km.p)(ui);
```

#### 462. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4882` → after: `L4920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4920) · [Before (L4882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4882)

```diff
-         this.session = VV, this.sources = GV, this.warn = FV, this.load = kV, this.nextPoll = 0, this.jj = !1, this.warned = new Set
+         this.session = ii, this.sources = ui, this.warn = Ui, this.load = ei, this.nextPoll = 0, this.JD = !1, this.warned = new Set
```

#### 463. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4893` → after: `L4931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4931) · [Before (L4893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4893)

```diff
-         this.jj = !0
+         this.JD = !0
```

#### 464. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4899` → after: `L4937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4937) · [Before (L4899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4899)

```diff
-           if (yV = await this.sources.blockImageUrl(VV), null === yV) throw new Error(`block image ${VV} has no URL`);
+           if (Gi = await this.sources.blockImageUrl(ii), null === Gi) throw new Error(`block image ${ii} has no URL`);
```

#### 465. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4903-L4904` → after: `L4941-L4942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4941-L4942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4941-L4942) · [Before (L4903-L4904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4903-L4904)

```diff
-           const GV = null !== (IV = yV) && void 0 !== IV ? IV : `block image ${VV}`;
-           this.warned.has(GV) || (this.warned.add(GV), this.warn(`sun shadow plane texture ${GV} didn't load: its blocks cast no shadow`, dV))
+           const ui = null !== (Ii = Gi) && void 0 !== Ii ? Ii : `block image ${ii}`;
+           this.warned.has(ui) || (this.warned.add(ui), this.warn(`sun shadow plane texture ${ui} didn't load: its blocks cast no shadow`, vi))
```

#### 466. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4906` → after: `L4944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4944) · [Before (L4906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4906)

```diff
-         this.jj || this.session.setSunShadowTexture(VV, GV, null !== (FV = null === (kV = KV) || void 0 === kV ? void 0 : kV.width) && void 0 !== FV ? FV : 0, null !== (iV = null === (lV = KV) || void 0 === lV ? void 0 : lV.height) && void 0 !== iV ? iV : 0, null === (fV = KV) || … [truncated]
+         this.JD || this.session.setSunShadowTexture(ii, ui, null !== (Ui = null === (ei = li) || void 0 === ei ? void 0 : ei.width) && void 0 !== Ui ? Ui : 0, null !== (Ri = null === (Wi = li) || void 0 === Wi ? void 0 : Wi.height) && void 0 !== Ri ? Ri : 0, null === (mi = li) || … [truncated]
```

#### 467. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4909-L4911` → after: `L4947-L4952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4947-L4952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4947-L4952) · [Before (L4909-L4911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4909-L4911)

```diff
-     var Tf = FV(41607),
-       pf = FV(41872),
-       af = FV(44239),
+     var xm = Ui(41723),
+       am = Ui(41962),
+       Am = Ui(44238),
+       Mm = Ui(44240),
+       bm = Ui(41975),
+       Jm = Ui(41968),
```

#### 468. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4913-L4919` → after: `L4954-L4957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4954-L4957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4954-L4957) · [Before (L4913-L4919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4913-L4919)

```diff
-       mf = FV(41879),
-       Df = FV(41875),
-       Cf = FV(44257),
-       Uf = FV(41887),
-       Jf = FV(39353),
-       Ef = FV(39098),
-       uf = FV(2435);
+       Bm = Ui(41982),
+       pm = Ui(39391),
+       Lm = Ui(39140),
+       Cm = Ui(2373);
```

#### 469. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4931` → after: `L4969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L4969) · [Before (L4931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L4931)

```diff
-       return VV.drawing() ? Wf ? Promise.reject(new Error("A screenshot is already being taken")) : (Wf = !0, new Promise(((kV, KV) => {
+       return ii.KS() ? Ul ? Promise.reject(new Error("A screenshot is already being taken")) : (Ul = !0, new Promise(((ei, li) => {
```

#### 470. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5007` → after: `L5045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5045) · [Before (L5007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5007)

```diff
-               (0, uf.c)(kV.blob, `bloxd-screenshot-${kV.width}x${kV.height}-${Date.now()}.png`)
+               (0, Cm.c)(ei.blob, `bloxd-screenshot-${ei.width}x${ei.height}-${Date.now()}.png`)
```

#### 471. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5016` → after: `L5054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5054) · [Before (L5016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5016)

```diff
-           return VV.drawing() ? new Promise(((GV, FV) => {
+           return ii.KS() ? new Promise(((ui, Ui) => {
```

#### 472. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5028-L5029` → after: `L5066-L5067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5066-L5067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5066-L5067) · [Before (L5028-L5029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5028-L5029)

```diff
-     var xf = FV(41639),
-       sf = FV(44086);
+     var Gl = Ui(41756),
+       Il = Ui(44055);
```

#### 473. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5040` → after: `L5079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5079) · [Before (L5040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5040)

```diff
-         iV = GV, VV.showScreen(GV.signal).then((VV => {
+         Wi = ui, ii.showScreen(ui.signal, Ri).then((ii => {
```

#### 474. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5042` → after: `L5081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5081) · [Before (L5042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5042)

```diff
-         }))
+         })), Ri = !0
```

#### 475. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5081` → after: `L5120-L5121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5120-L5121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5120-L5121) · [Before (L5081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5081)

```diff
-     var hf = FV(44264);
+     var Dl = Ui(41995),
+       Zl = Ui(44255);
```

#### 476. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5087` → after: `L5127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5127) · [Before (L5087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5087)

```diff
-         aux: ik.mc.AdStart | (VV ? ik.mc.PreventMovement : 0),
+         aux: ve.Bc.AdStart | (ii ? ve.Bc.PreventMovement : 0),
```

#### 477. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5091-L5094` → after: `L5131-L5133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5131-L5133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5131-L5133) · [Before (L5091-L5094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5091-L5094)

```diff
-     var FK = FV(44273),
-       kK = FV(6031),
-       iK = FV(1e3),
-       lK = FV(6004);
+     var Yl = Ui(44259),
+       dl = Ui(983),
+       sl = Ui(6323);
```

#### 478. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5107-L5111` → after: `L5146-L5150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5146-L5150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5146-L5150) · [Before (L5107-L5111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5107-L5111)

```diff
-     var yK = FV(44201),
-       IK = FV(5841),
-       dK = FV(5868),
-       XK = FV(41702),
-       MK = FV(5795);
+     var Tl = Ui(44208),
+       ql = Ui(6149),
+       hl = Ui(6174),
+       gl = Ui(41814),
+       rl = Ui(6107);
```

#### 479. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5114` → after: `L5153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5153) · [Before (L5114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5114)

```diff
-     var RK = FV(44282);
+     var nl = Ui(44262);
```

#### 480. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5133-L5134` → after: `L5172-L5173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5172-L5173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5172-L5173) · [Before (L5133-L5134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5133-L5134)

```diff
-           own: VV.includes(hk.e),
-           oneShot: VV.includes(hk.f)
+           own: ii.includes(XR.b),
+           oneShot: ii.includes(XR.c)
```

#### 481. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5144` → after: `L5183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5183) · [Before (L5144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5144)

```diff
-         })), this.channel = (null !== (GV = VV.openChannel) && void 0 !== GV ? GV : hk.w)(), null !== this.channel && (this.channel.onmessage = () => {
+         })), this.channel = (null !== (ui = ii.openChannel) && void 0 !== ui ? ui : XR.o)(), null !== this.channel && (this.channel.onmessage = () => {
```

#### 482. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5156` → after: `L5195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5195) · [Before (L5156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5156)

```diff
-           })).catch((VV => (null !== GV && (0, hk.q)(GV), FV(VV), null)))
+           })).catch((ii => (null !== ui && (0, XR.k)(ui), Ui(ii), null)))
```

#### 483. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5165` → after: `L5204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5204) · [Before (L5165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5165)

```diff
-           return null !== (VV = this.requested) && void 0 !== VV ? VV : null
+           return null !== (ii = this.requested) && void 0 !== ii ? ii : null
```

#### 484. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5173-L5178` → after: `L5212-L5217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5212-L5217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5212-L5217) · [Before (L5173-L5178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5173-L5178)

```diff
-     var gK = FV(41527),
-       YK = FV(41716),
-       wK = FV(6986),
-       oK = FV(41987),
-       OK = FV(7652),
-       tK = FV(12951);
+     var Hl = Ui(41621),
+       El = Ui(41834),
+       fl = Ui(7262),
+       Nl = Ui(42076),
+       yl = Ui(7839),
+       Kl = Ui(13335);
```

#### 485. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5191` → after: `L5230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5230) · [Before (L5191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5191)

```diff
-       return VV === lk.Tb.Waiting ? 3e4 : 5e3
+       return ii === Se.ac.Waiting ? 3e4 : 5e3
```

#### 486. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5259` → after: `L5298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5298) · [Before (L5259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5259)

```diff
-         return "shown" === (null === kV || void 0 === kV ? void 0 : kV.end) && kV.endedAt >= GV.since ? (this.staleChunks.delete(VV), void this.staleLine(`stale mesh (${VV}) fixed after ${AK(FV-GV.since)} s: job ${kV.jobId} shown`)) : GV.emptiedAt > 0 ? (this.staleChunks.delete(V … [truncated]
+         return "shown" === (null === ei || void 0 === ei ? void 0 : ei.end) && ei.endedAt >= ui.since ? (this.staleChunks.delete(ii), void this.staleLine(`stale mesh (${ii}) fixed after ${ol(Ui-ui.since)} s: job ${ei.jobId} shown`)) : ui.emptiedAt > 0 ? (this.staleChunks.delete(i … [truncated]
```

#### 487. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5280` → after: `L5319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5319) · [Before (L5280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5280)

```diff
-         return ` | audit: ${GV.stale} stale, ${GV.due} due of ${GV.checked} chunks${FV>0?`, ${FV} stale unlisted`:""}${kV}`
+         return ` | audit: ${ui.stale} stale, ${ui.due} due of ${ui.checked} chunks${Ui>0?`, ${Ui} stale unlisted`:""}${ei}`
```

#### 488. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5283-L5284` → after: `L5322-L5323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5322-L5323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5322-L5323) · [Before (L5283-L5284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5283-L5284)

```diff
-         const kV = Object.keys(qK).filter((VV => 0 !== (GV.flags & lk.Tb[VV]))).map((VV => `, ${qK[VV]}`)),
-           iV = GV.shown < 0 ? "no mesh on screen" : `mesh on screen v${GV.shown}`,
+         const ei = Object.keys(cl).filter((ii => 0 !== (ui.flags & Se.ac[ii]))).map((ii => `, ${cl[ii]}`)),
+           Ri = ui.shown < 0 ? "no mesh on screen" : `mesh on screen v${ui.shown}`,
```

#### 489. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5286-L5288` → after: `L5325-L5327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5325-L5327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5325-L5327) · [Before (L5286-L5288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5286-L5288)

```diff
-           fV = VV => `${AK(FV-VV)} s ago`,
-           KV = void 0 === lV ? "no job seen" : `last job ${lV.jobId} sent ${fV(lV.sentAt)}` + (lV.receivedAt > 0 ? `, back ${fV(lV.receivedAt)}` : ", not back") + (null !== lV.end ? `, ${lV.end} ${fV(lV.endedAt)}` : "");
-         return `stale mesh (${VV}) for ${AK(FV-GV.since)} s: voxels v${GV.version}, ${iV}${kV.join("")} | ${KV}`
+           mi = ii => `${ol(Ui-ii)} s ago`,
+           li = void 0 === Wi ? "no job seen" : `last job ${Wi.jobId} sent ${mi(Wi.sentAt)}` + (Wi.receivedAt > 0 ? `, back ${mi(Wi.receivedAt)}` : ", not back") + (null !== Wi.end ? `, ${Wi.end} ${mi(Wi.endedAt)}` : "");
+         return `stale mesh (${ii}) for ${ol(Ui-ui.since)} s: voxels v${ui.version}, ${Ri}${ei.join("")} | ${li}`
```

#### 490. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5301` → after: `L5340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5340) · [Before (L5301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5301)

```diff
-         this.remote = (0, zi.s)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new cK((VV => {
+         this.remote = (0, DW.u)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new xl((ii => {
```

#### 491. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5307` → after: `L5346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5346) · [Before (L5307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5307)

```diff
-         const kV = null !== (FV = this.pending.get(VV)) && void 0 !== FV ? FV : [];
+         const ei = null !== (Ui = this.pending.get(ii)) && void 0 !== Ui ? Ui : [];
```

#### 492. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5326` → after: `L5365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5365) · [Before (L5326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5326)

```diff
-         for (const yV of null !== (KV = this.pending.get(VV)) && void 0 !== KV ? KV : []) {
+         for (const Gi of null !== (li = this.pending.get(ii)) && void 0 !== li ? li : []) {
```

#### 493. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5341` → after: `L5380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5380) · [Before (L5341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5341)

```diff
-         for (const lV of null !== (iV = this.pending.get(VV)) && void 0 !== iV ? iV : []) {
+         for (const Wi of null !== (Ri = this.pending.get(ii)) && void 0 !== Ri ? Ri : []) {
```

#### 494. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5371` → after: `L5410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5410) · [Before (L5371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5371)

```diff
-         this.staleMeshes.recordsLost(), this.line(`${VV} core records lost to a full log`)
+         this.staleMeshes.recordsLost(), this.line(`${ii} core records lost to a full log`)
```

#### 495. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5375` → after: `L5414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5414) · [Before (L5375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5375)

```diff
-           if (200 === BK && (BK++, (0, zi.l)("remesh", "line cap (200) reached: no more remesh lines this page")), BK > 200) return;
+           if (200 === Ml && (Ml++, (0, DW.m)("remesh", "line cap (200) reached: no more remesh lines this page")), Ml > 200) return;
```

#### 496. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5377` → after: `L5416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5416) · [Before (L5377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5377)

```diff
-         }(0, zi.l)("remesh", VV)
+         }(0, DW.m)("remesh", ii)
```

#### 497. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5401` → after: `L5440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5440) · [Before (L5401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5401)

```diff
-         this.line(`slow edit (${VV}) shown in ${lV(iV.totalMs)} ms: slot ${lV(iV.slotMs)}, worker ${lV(iV.workerMs)} (${iV.ahead} ahead, ${iV.inFlight}/${iV.capacity} in flight; job ${lV(iV.jobMs)}), apply ${lV(iV.applyMs)}`)
+         this.line(`slow edit (${ii}) shown in ${Wi(Ri.totalMs)} ms: slot ${Wi(Ri.slotMs)}, worker ${Wi(Ri.workerMs)} (${Ri.ahead} ahead, ${Ri.inFlight}/${Ri.capacity} in flight; job ${Wi(Ri.jobMs)}), apply ${Wi(Ri.applyMs)}`)
```

#### 498. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5414` → after: `L5453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5453) · [Before (L5414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5414)

```diff
-           this.line(`${Math.round(this.frames/GV)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,tK.d)(FV,.5))} max ${Math.round((0,tK.d)(FV,1)) … [truncated]
+           this.line(`${Math.round(this.frames/ui)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,Kl.g)(Ui,.5))} max ${Math.round((0,Kl.g)(Ui,1)) … [truncated]
```

#### 499. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5421` → after: `L5460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5460) · [Before (L5421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5421)

```diff
-           return `${VV}: p50 ${Math.round((0,tK.d)(GV,.5))} p90 ${Math.round((0,tK.d)(GV,.9))} max ${Math.round((0,tK.d)(GV,1))}`
+           return `${ii}: p50 ${Math.round((0,Kl.g)(ui,.5))} p90 ${Math.round((0,Kl.g)(ui,.9))} max ${Math.round((0,Kl.g)(ui,1))}`
```

#### 500. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5439` → after: `L5478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5478) · [Before (L5439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5439)

```diff
-     const rK = lk.lb + 1,
+     const iG = Se.zb + 1,
```

#### 501. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5447-L5449` → after: `L5486-L5488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5486-L5488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5486-L5488) · [Before (L5447-L5449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5447-L5449)

```diff
-         for (let iV = lk.jb; iV + lk.lb <= FV.length; iV += lk.lb) this.hold(FV, iV, VV);
-         if (FV.length >= lk.jb && FV[0] > 0) {
-           const GV = new Array(lk.lb).fill(0);
+         for (let Ri = Se.wb; Ri + Se.zb <= Ui.length; Ri += Se.zb) this.hold(Ui, Ri, ii);
+         if (Ui.length >= Se.wb && Ui[0] > 0) {
+           const ui = new Array(Se.zb).fill(0);
```

#### 502. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5459` → after: `L5498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5498) · [Before (L5459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5459)

```diff
-         for (let kV = GV; kV < GV + lk.lb; kV++) this.held.push(VV[kV]);
+         for (let ei = ui; ei < ui + Se.zb; ei++) this.held.push(ii[ei]);
```

#### 503. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5465` → after: `L5504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5504) · [Before (L5465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5465)

```diff
-           iV = (lV = kV[VV + 1], fV = kV[VV + 2], KV = kV[VV + 3], `${lV},${fV},${KV}`);
+           Ri = (Wi = ei[ii + 1], mi = ei[ii + 2], li = ei[ii + 3], `${Wi},${mi},${li}`);
```

#### 504. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5468` → after: `L5507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5507) · [Before (L5468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5468)

```diff
-           IV = kV[VV + lk.lb],
+           Ii = ei[ii + Se.zb],
```

#### 505. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5471` → after: `L5510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5510) · [Before (L5471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5471)

```diff
-           case lk.Qb.Edit:
+           case Se.$b.Edit:
```

#### 506. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5474-L5475` → after: `L5513-L5514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5513-L5514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5513-L5514) · [Before (L5474-L5475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5474-L5475)

```diff
-           case lk.Qb.Sent:
-             this.latest.set(iV, yV), this.log.sent(iV, yV, dV, XV, MV, null !== (FV = this.unshown.get(iV)) && void 0 !== FV ? FV : DK, IV);
+           case Se.$b.Sent:
+             this.latest.set(Ri, Gi), this.log.sent(Ri, Gi, vi, Si, Pi, null !== (Ui = this.unshown.get(Ri)) && void 0 !== Ui ? Ui : Jl, Ii);
```

#### 507. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5477` → after: `L5516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5516) · [Before (L5477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5477)

```diff
-           case lk.Qb.Done: {
+           case Se.$b.Done: {
```

#### 508. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5483` → after: `L5522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5522) · [Before (L5483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5483)

```diff
-           case lk.Qb.Failed: {
+           case Se.$b.Failed: {
```

#### 509. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5488` → after: `L5527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5527) · [Before (L5488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5488)

```diff
-           case lk.Qb.Shown:
+           case Se.$b.Shown:
```

#### 510. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5491` → after: `L5530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5530) · [Before (L5491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5491)

```diff
-           case lk.Qb.Replaced:
+           case Se.$b.Replaced:
```

#### 511. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5494` → after: `L5533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5533) · [Before (L5494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5494)

```diff
-           case lk.Qb.Emptied: {
+           case Se.$b.Emptied: {
```

#### 512. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5502` → after: `L5541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5541) · [Before (L5502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5502)

```diff
-           case lk.Qb.Stale:
+           case Se.$b.Stale:
```

#### 513. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5505` → after: `L5544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5544) · [Before (L5505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5505)

```diff
-           case lk.Qb.Audit:
+           case Se.$b.Audit:
```

#### 514. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5509` → after: `L5548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5548) · [Before (L5509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5509)

```diff
-             console.warn(`[debug:remesh] unknown core record kind ${kV[VV]}`)
+             console.warn(`[debug:remesh] unknown core record kind ${ei[ii]}`)
```

#### 515. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5525` → after: `L5564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5564) · [Before (L5525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5525)

```diff
-         return UK = VV, (0, zi.s)() || ((0, zi.h)("remesh", (() => VV.dump())), (0, zi.b)("remeshStats", (() => {
+         return Bl = ii, (0, DW.u)() || ((0, DW.l)("remesh", (() => ii.dump())), (0, DW.e)("remeshStats", (() => {
```

#### 516. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5527` → after: `L5566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5566) · [Before (L5527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5527)

```diff
-         })), EK || (EK = !0, (0, OK.e)((GV => {
+         })), Ll || (Ll = !0, (0, yl.c)((ui => {
```

#### 517. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5532` → after: `L5571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5571) · [Before (L5532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5532)

```diff
-     var PK = FV(5897);
+     var WG = Ui(6197);
```

#### 518. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5541` → after: `L5580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5580) · [Before (L5541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5541)

```diff
-         return GV.length > 0 && (0, RV.V)({
+         return ui.length > 0 && (0, Xi.S)({
```

#### 519. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5552` → after: `L5591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5591) · [Before (L5552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5552)

```diff
-           value: "held_n" === GV || "held_none" === GV ? `${GV}:${(0,PK.n)()}` : GV,
+           value: "held_n" === ui || "held_none" === ui ? `${ui}:${(0,WG.p)()}` : ui,
```

#### 520. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5557` → after: `L5596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5596) · [Before (L5557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5557)

```diff
-     var xK = FV(6262);
+     var GG = Ui(6556);
```

#### 521. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5560` → after: `L5599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5599) · [Before (L5560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5560)

```diff
-     var zK = FV(5900);
+     var SG = Ui(6200);
```

#### 522. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5566` → after: `L5605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5605) · [Before (L5566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5566)

```diff
-         this.options = VV, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool … [truncated]
+         this.options = ii, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool … [truncated]
```

#### 523. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5570` → after: `L5609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5609) · [Before (L5570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5570)

```diff
-           if (VV === ik.de.WorldgenSeed) {
+           if (ii === ve.te.WorldgenSeed) {
```

#### 524. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5581` → after: `L5620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5620) · [Before (L5581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5581)

```diff
-           } else if (VV === ik.de.Generate) {
+           } else if (ii === ve.te.Generate) {
```

#### 525. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5583-L5584` → after: `L5622-L5623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5622-L5623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5622-L5623) · [Before (L5583-L5584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5583-L5584)

```diff
-           const VV = new DataView(GV.buffer, GV.byteOffset, ik.Yd),
-             kV = null !== (FV = this.pool.pop()) && void 0 !== FV ? FV : new ArrayBuffer(8192);
+           const ii = new DataView(ui.buffer, ui.byteOffset, ve.oe),
+             ei = null !== (Ui = this.pool.pop()) && void 0 !== Ui ? Ui : new ArrayBuffer(8192);
```

#### 526. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5599` → after: `L5638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5638) · [Before (L5599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5599)

```diff
-         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, ik.ce.WorldgenStarted, 0, 0, QK)))
+         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, ve.se.WorldgenStarted, 0, 0, ZG)))
```

#### 527. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5640` → after: `L5679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5679) · [Before (L5640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5640)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", iV), this.lastLoss = `it did not start (${String(iV)})`, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", Ri), this.lastLoss = `it did not start (${String(Ri)})`, void this.start()
```

#### 528. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5654` → after: `L5693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5693) · [Before (L5654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5654)

```diff
-             UX: kV.h.UX
+             HS: ei.e.HS
```

#### 529. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5657` → after: `L5696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5696) · [Before (L5657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5657)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", iV), this.lastLoss = `it could not be sent the module (${String(iV)})`, FV.terminate(), this.worker = null, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", Ri), this.lastLoss = `it could not be sent the module (${String(Ri)})`, Ui.terminate(), this.worker = null, void this.start()
```

#### 530. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5659-L5660` → after: `L5698-L5699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5698-L5699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5698-L5699) · [Before (L5659-L5660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5659-L5660)

```diff
-         this.watch = new yf.l(yf.i, (VV => {
-           this.lose((0, yf.m)(VV), (() => {
+         this.watch = new qm.f(qm.c, (ii => {
+           this.lose((0, qm.g)(ii), (() => {
```

#### 531. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5671` → after: `L5710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5710) · [Before (L5671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5671)

```diff
-               this.coreWaits = !1, this.options.write(0, ik.ce.WorldgenStarted, 0, 0, QK);
+               this.coreWaits = !1, this.options.write(0, ve.se.WorldgenStarted, 0, 0, ZG);
```

#### 532. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5690` → after: `L5729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5729) · [Before (L5690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5690)

```diff
-             if (this.generated = !0, GV.status === ik.Nb.Trapped) {
+             if (this.generated = !0, ui.status === ve.Ob.Trapped) {
```

#### 533. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5694` → after: `L5733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5733) · [Before (L5694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5694)

```diff
-             this.startsWithoutResult = 0, this.options.write(GV.ticket, ik.ce.WorldgenResult, GV.status, GV.workerUs, new Uint8Array(GV.bytes, 0, GV.len)), this.recycle(GV.bytes), GV.spare && this.recycle(GV.spare)
+             this.startsWithoutResult = 0, this.options.write(ui.ticket, ve.se.WorldgenResult, ui.status, ui.workerUs, new Uint8Array(ui.bytes, 0, ui.len)), this.recycle(ui.bytes), ui.spare && this.recycle(ui.spare)
```

#### 534. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5701` → after: `L5740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5740) · [Before (L5701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5701)

```diff
-         })) : (console.warn(`[bloxd-wasm-client] the world-gen worker trapped ${GV} times: chunks come whole`), this.endWorker(), this.giveUp(), this.options.onWorkerTrapped(VV, GV, !1))
+         })) : (console.warn(`[bloxd-wasm-client] the world-gen worker trapped ${ui} times: chunks come whole`), this.endWorker(), this.giveUp(), this.options.onWorkerTrapped(ii, ui, !1))
```

#### 535. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5704` → after: `L5743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5743) · [Before (L5704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5704)

```diff
-         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${VV}`), this.lastLoss = VV, this.endWorker(), this.gone || (GV ? GV() : this.options.onWorkerLost(VV, this.generated), this.dropHeld(), this.held = null, this.coreWaits = !0, this.options.write(0, ik.ce.Wor … [truncated]
+         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${ii}`), this.lastLoss = ii, this.endWorker(), this.gone || (ui ? ui() : this.options.onWorkerLost(ii, this.generated), this.dropHeld(), this.held = null, this.coreWaits = !0, this.options.write(0, ve.se.Wor … [truncated]
```

#### 536. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5707` → after: `L5746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5746) · [Before (L5707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5707)

```diff
-         this.gone = !0, this.dropHeld(), this.options.write(0, ik.ce.WorldgenLost, ik.he.Gone, 0, QK)
+         this.gone = !0, this.dropHeld(), this.options.write(0, ve.se.WorldgenLost, ve.xe.Gone, 0, ZG)
```

#### 537. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5818-L5822` → after: `L5857-L5861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5857-L5861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5857-L5861) · [Before (L5818-L5822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5818-L5822)

```diff
-     var Oy = FV(55),
-       ty = FV(3390),
-       qy = FV(44019),
-       Ay = FV(44286),
-       Ty = FV(41802);
+     var yG = Ui(62),
+       KG = Ui(3422),
+       cG = Ui(43993),
+       oG = Ui(44264),
+       FG = Ui(41898);
```

#### 538. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5839` → after: `L5878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5878) · [Before (L5839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5839)

```diff
-       return -1 === GV ? VV : "abcdefghijklmnopqrstuvwxyz" [GV]
+       return -1 === ui ? ii : "abcdefghijklmnopqrstuvwxyz" [ui]
```

#### 539. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5871` → after: `L5910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5910) · [Before (L5871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5871)

```diff
-       return Cy(kV, 0, kV.length, py) ? iV + lV : iV + (fV ? function(VV) {
+       return wG(ei, 0, ei.length, aG) ? Ri + Wi : Ri + (mi ? function(ii) {
```

#### 540. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5883` → after: `L5922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5922) · [Before (L5883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5883)

```diff
-         for (let KV = GV - FV === 2 && Cy(VV, kV, FV - 1, my) && -1 !== iV ? iV : kV; KV < GV; KV++) fV += VV[KV];
+         for (let li = ui - Ui === 2 && wG(ii, ei, Ui - 1, bG) && -1 !== Ri ? Ri : ei; li < ui; li++) mi += ii[li];
```

#### 541. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5932` → after: `L5971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5971) · [Before (L5932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5932)

```diff
-         const FV = (0, hl.s)(hl.fb, Sy, [Py(VV, GV)]);
+         const Ui = (0, Xm.k)(Xm.Y, RI, [WI(ii, ui)]);
```

#### 542. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5941` → after: `L5980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5980) · [Before (L5941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5941)

```diff
-       const kV = (0, hl.s)(hl.fb, Wy, [Py(VV, GV)]),
+       const ei = (0, Xm.k)(Xm.Y, UI, [WI(ii, ui)]),
```

#### 543. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5959` → after: `L5998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L5998) · [Before (L5959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5959)

```diff
-       const kV = (0, Oy.f)(VV);
+       const ei = (0, yG.g)(ii);
```

#### 544. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5973` → after: `L6012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6012) · [Before (L5973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5973)

```diff
-         yV = (0, hl.s)(hl.fb, kV, [VV]);
+         Gi = (0, Xm.k)(Xm.Y, ei, [ii]);
```

#### 545. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5975` → after: `L6014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6014) · [Before (L5975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5975)

```diff
-         const FV = (0, hl.s)(hl.fb, iV, [yV[0]]),
+         const Ui = (0, Xm.k)(Xm.Y, Ri, [Gi[0]]),
```

#### 546. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5980-L5982` → after: `L6019-L6021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6019-L6021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6019-L6021) · [Before (L5980-L5982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5980-L5982)

```diff
-             GV = (0, hl.s)(hl.fb, Jy, [yV[0]]),
-             kV = null !== (0, hl.s)(hl.fb, Ey, [VV]) ? VV : null === GV ? null : GV[1],
-             iV = null === kV ? null : (0, hl.s)(hl.fb, lV, [kV]);
+             ui = (0, Xm.k)(Xm.Y, pG, [Gi[0]]),
+             ei = null !== (0, Xm.k)(Xm.Y, LG, [ii]) ? ii : null === ui ? null : ui[1],
+             Ri = null === ei ? null : (0, Xm.k)(Xm.Y, Wi, [ei]);
```

#### 547. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5985` → after: `L6024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6024) · [Before (L5985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5985)

```diff
-         null !== FV && (null === fV ? fV = FV[0] : null === KV && FV[0] !== fV && (KV = Hy(yV[0], FV))), yV = (0, hl.s)(hl.fb, kV, [VV])
+         null !== Ui && (null === mi ? mi = Ui[0] : null === li && Ui[0] !== mi && (li = mI(Gi[0], Ui))), Gi = (0, Xm.k)(Xm.Y, ei, [ii])
```

#### 548. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5987` → after: `L6026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6026) · [Before (L5987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5987)

```diff
-       return null !== (FV = KV) && void 0 !== FV ? FV : null === fV ? "none" : "own"
+       return null !== (Ui = li) && void 0 !== Ui ? Ui : null === mi ? "none" : "own"
```

#### 549. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5992-L5993` → after: `L6031-L6032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6031-L6032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6031-L6032) · [Before (L5992-L5993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L5992-L5993)

```diff
-       const FV = (0, hl.s)(hl.fb, Ny, [GV]);
-       return null === FV ? VV : VV + ":" + FV[1] + ":" + FV[2]
+       const Ui = (0, Xm.k)(Xm.Y, vI, [ui]);
+       return null === Ui ? ii : ii + ":" + Ui[1] + ":" + Ui[2]
```

#### 550. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6002` → after: `L6041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6041) · [Before (L6002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6002)

```diff
-         fV = (0, hl.s)(hl.fb, GV, [VV]);
+         mi = (0, Xm.k)(Xm.Y, ui, [ii]);
```

#### 551. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6004-L6006` → after: `L6043-L6045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6043-L6045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6043-L6045) · [Before (L6004-L6006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6004-L6006)

```diff
-         const KV = (0, hl.s)(hl.fb, FV, [fV[0]]),
-           yV = null === KV ? (0, hl.s)(hl.fb, Jy, [fV[0]]) : null,
-           IV = null !== yV && null !== (0, hl.s)(hl.fb, Ey, [yV[1]]) && 0 !== cy(yV[1], "wasm:") ? yV[1] : null;
+         const li = (0, Xm.k)(Xm.Y, Ui, [mi[0]]),
+           Gi = null === li ? (0, Xm.k)(Xm.Y, pG, [mi[0]]) : null,
+           Ii = null !== Gi && null !== (0, Xm.k)(Xm.Y, LG, [Gi[1]]) && 0 !== xG(Gi[1], "wasm:") ? Gi[1] : null;
```

#### 552. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6033` → after: `L6072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6072) · [Before (L6033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6033)

```diff
-         fV = (0, hl.s)(hl.fb, GV, [VV])
+         mi = (0, Xm.k)(Xm.Y, ui, [ii])
```

#### 553. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6061` → after: `L6100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6100) · [Before (L6061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6061)

```diff
-           if (1 === FV && null !== (0, hl.s)(hl.fb, VI, [lV])) {
+           if (1 === Ui && null !== (0, Xm.k)(Xm.Y, XI, [Wi])) {
```

#### 554. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6084` → after: `L6123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6123) · [Before (L6084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6084)

```diff
-       for (let iV = 0; iV <= FV; iV++) GV ^= iV === FV ? VV.length : (0, hl.s)(hl.qb, VV, [iV]), GV = GV + (GV << 1) + (GV << 4) + (GV << 7) + (GV << 8) + (GV << 24) >>> 0;
+       for (let Ri = 0; Ri <= Ui; Ri++) ui ^= Ri === Ui ? ii.length : (0, Xm.k)(Xm.gb, ii, [Ri]), ui = ui + (ui << 1) + (ui << 4) + (ui << 7) + (ui << 8) + (ui << 24) >>> 0;
```

#### 555. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6112` → after: `L6151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6151) · [Before (L6112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6112)

```diff
-                 case ik.zc.StackCheck:
+                 case ve.Oc.StackCheck:
```

#### 556. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6114` → after: `L6153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6153) · [Before (L6114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6114)

```diff
-                 case ik.zc.ConfirmMesh:
+                 case ve.Oc.ConfirmMesh:
```

#### 557. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6116` → after: `L6155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6155) · [Before (L6116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6116)

```diff
-                 case ik.zc.IndexPassReplaced:
+                 case ve.Oc.IndexPassReplaced:
```

#### 558. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6118` → after: `L6157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6157) · [Before (L6118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6118)

```diff
-                 case ik.zc.ProductSubChanged:
+                 case ve.Oc.ProductSubChanged:
```

#### 559. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6120-L6122` → after: `L6159-L6161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6159-L6161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6159-L6161) · [Before (L6120-L6122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6120-L6122)

```diff
-                 case ik.zc.RenderStatus:
-                   return GV.Ky();
-                 case ik.zc.Held:
+                 case ve.Oc.RenderStatus:
+                   return ui.Nv();
+                 case ve.Oc.Held:
```

#### 560. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6124` → after: `L6163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6163) · [Before (L6124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6124)

```diff
-                 case ik.zc.PlayerKilledSubs:
+                 case ve.Oc.PlayerKilledSubs:
```

#### 561. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6126` → after: `L6165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6165) · [Before (L6126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6126)

```diff
-                 case ik.ub: {
+                 case ve.yb: {
```

#### 562. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6128` → after: `L6167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6167) · [Before (L6128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6128)

```diff
-                   return null === FV ? 0 : (0, hl.s)(hl.G, hl.vb, [FV, new hl.e((0, hl.S)(VV()), kV, iV)]).written
+                   return null === Ui ? 0 : (0, Xm.k)(Xm.v, Xm.kb, [Ui, new Xm.e((0, Xm.D)(ii()), ei, Ri)]).written
```

#### 563. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6135` → after: `L6174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6174) · [Before (L6135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6135)

```diff
-             return ik.uc
+             return ve.Gc
```

#### 564. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6142` → after: `L6181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6181) · [Before (L6142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6142)

```diff
-         this.write = VV, this.flagsWritten = 0, this.written = (0, hl.x)(null)
+         this.write = ii, this.flagsWritten = 0, this.written = (0, Xm.r)(null)
```

#### 565. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6157` → after: `L6196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6196) · [Before (L6157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6157)

```diff
-         0 !== GV && this.write(ik.x.Flags, GV, GV) && (this.flagsWritten |= GV)
+         0 !== ui && this.write(ve.w.Flags, ui, ui) && (this.flagsWritten |= ui)
```

#### 566. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6160` → after: `L6199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6199) · [Before (L6160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6160)

```diff
-         return this.write(ik.x.Flags, ik.m.OriginStackHit, ik.m.OriginStackHit)
+         return this.write(ve.w.Flags, ve.m.OriginStackHit, ve.m.OriginStackHit)
```

#### 567. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6177` → after: `L6216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6216) · [Before (L6177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6177)

```diff
-     const jI = ["length", 0, "b", "a", 1, 2, void 0, 5, !1, 6, !0, null, 10, 3, "A", "c3RhY2", "cw==", 33554432, 67108864, 80, "e", "f", 198, 1e5, 7, 4, 225, "3", 60, "s=", "=", ";", "string", "stack", "name", 256, 65537, 100, 30, 240, 213, 154, 192, "d", "h", 125, 13, 130, 176,  … [truncated]
+     const jI = ["length", 1, 0, 2, 3, "c", "e", "f", null, 34, 10, 119, void 0, "s", "c3RhY2", "cw==", "a", 165, 1e5, !1, !0, 60, "s=", 4, "b", 5, 6, "g", "string", 100, 39, "stack", "name", 230, 38, 227, 58, 123, 96, 11, 70, "j", "t", "__GLOB", "AL__HE", "LPERS_", "_", "r", "d", … [truncated]
```

#### 568. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6185-L6187` → after: `L6224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6224) · [Before (L6185-L6187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6185-L6187)

```diff
-       let GV = arguments[jI[0]] > jI[4] && arguments[jI[4]] !== jI[6] ? arguments[jI[4]] : (...VV) => (VV[jI[0]] = jI[1], "YPZdir" in RI && function() {
-           var VV;
- 
+       let ui = arguments[jI[0]] > jI[1] && arguments[jI[1]] !== jI[12] ? arguments[jI[1]] : (...ii) => (ii[jI[0]] = jI[2], "mJVT1f" + jI[42] in nI && function(...ii) {
```

#### 569. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6189-L6196` → after: `L6226-L6232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6226-L6232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6226-L6232) · [Before (L6189-L6196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6189-L6196)

```diff
-           eI(VV = function(VV, FV) {
-             var kV, iV, lV, fV, KV, yV = jI[1];
-             for (eI(kV = jI[1], iV = new GV(jI[1]), lV = iV, fV = VV, KV = FV); fV !== jI[11] || KV !== jI[11];) eI(kV = (fV ? fV.val : jI[1]) + (KV ? KV.val : jI[1]) + yV, yV = Math.floor(kV / jI[12]), lV.next = new GV(kV % jI[12]), lV = lV.next, fV = fV ? fV.next : jI[11], KV = … [truncated]
-             return yV && (lV.next = new GV(yV)), iV.next
-           }, console.log(VV))
-         }(), jI[11]),
-         FV = arguments[jI[0]] > jI[5] && arguments[jI[5]] !== jI[6] ? arguments[jI[5]] : jI[11],
-         kV = arguments[jI[0]] > jI[13] && arguments[jI[13]] !== jI[6] ? arguments[jI[13]] : "";
+           ii[jI[0]] = jI[2], VI(ii[-jI[11]] = function(...ii) {
+             for (VI(ii[jI[0]] = jI[3], ii[jI[3]] = jI[2], ii[jI[4]] = jI[2], ii[jI[5]] = new ui(jI[2]), ii[-jI[9]] = ii[jI[5]], ii[jI[6]] = ii[jI[2]], ii[jI[7]] = ii[jI[1]]); ii[jI[6]] !== jI[8] || ii[jI[7]] !== jI[8];) VI(ii[jI[4]] = (ii[jI[6]] ? ii[jI[6]].val : jI[2]) + (ii[jI[ … [truncated]
+             return ii[jI[3]] && (ii[-jI[9]].next = new ui(ii[jI[3]])), ii[jI[5]].next
+           }, console.log(ii[-jI[11]]))
+         }(), jI[8]),
+         Ui = arguments[jI[0]] > jI[3] && arguments[jI[3]] !== jI[12] ? arguments[jI[3]] : jI[8],
+         ei = arguments[jI[0]] > jI[4] && arguments[jI[4]] !== jI[12] ? arguments[jI[4]] : "";
```

#### 570. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6198-L6203` → after: `L6234-L6239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6234-L6239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6234-L6239) · [Before (L6198-L6203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6198-L6203)

```diff
-         lV = (jI[1], hl[jI[14]])("RXJyb3" + jI[77]),
-         fV = (jI[1], hl[jI[14]])(jI[15] + jI[29]),
-         KV = hl[jI[61]],
-         IV = (jI[1], hl[jI[14]])(jI[15] + "tUcmFjZUxpbWl0"),
-         dV = (jI[1], hl[jI[14]])("bmF0aXZl"),
-         XV = [(jI[1], hl[jI[14]])("bWFpbi5qcw=="), (jI[1], hl[jI[14]])("aW5kZXguanM="), (jI[1], hl[jI[14]])("dXNlcnNjcmlwdA=="), (jI[1], hl[jI[14]])("Y29udGVudC5q" + jI[16]), (jI[1], hl[jI[14]])("b3B0aW9ucy5q" + jI[16]), (jI[1], hl[jI[14]])("cG9wdXAuanM="), (jI[1], hl[jI[14]])("L … [truncated]
+         Wi = (jI[2], Xm[jI[13]])("RXJyb3" + jI[105]),
+         mi = (jI[2], Xm[jI[13]])(jI[14] + jI[22]),
+         li = Xm[jI[107]],
+         Ii = (jI[2], Xm[jI[13]])(jI[14] + "tUcmFjZUxpbWl0"),
+         vi = (jI[2], Xm[jI[13]])("bmF0aXZl"),
+         Si = [(jI[2], Xm[jI[13]])("bWFpbi5qcw=="), (jI[2], Xm[jI[13]])("aW5kZXguanM="), (jI[2], Xm[jI[13]])("dXNlcnNjcmlwdA=="), (jI[2], Xm[jI[13]])("Y29udGVudC5q" + jI[15]), (jI[2], Xm[jI[13]])("b3B0aW9ucy5q" + jI[15]), (jI[2], Xm[jI[13]])("cG9wdXAuanM="), (jI[2], Xm[jI[13]])("L … [truncated]
```

#### 571. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6205-L6211` → after: `L6241-L6252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6241-L6252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6241-L6252) · [Before (L6205-L6211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6205-L6211)

```diff
-           let GV = arguments[jI[0]] > jI[4] && arguments[jI[4]] !== jI[6] ? arguments[jI[4]] : jI[8];
-           const FV = iV[lV],
-             kV = FV;
-           try {
-             function RV(...VV) {
-               function GV(...VV) {
-                 return VV[jI[0]] = jI[4], VV[jI[1]][jI[4]] * jI[18] + (VV[jI[1]][jI[1]] < jI[1] ? jI[17] | VV[jI[1]][jI[1]] : VV[jI[1]][jI[1]])
+           "YCn3uGG" in nI && function(...ii) {
+             ii[jI[0]] = jI[2];
+             const ui = require("big-integer");
+             VI(ii[-jI[17]] = class {
+               static randomPrime(...ii) {
+                 ii[jI[0]] = jI[1];
+                 const Ui = ui.one.shiftLeft(ii[jI[2]] - jI[1]),
+                   ei = ui.one.shiftLeft(ii[jI[2]]).prev();
+                 for (; jI[20];) {
+                   let ii = ui.randBetween(Ui, ei);
+                   if (ii.isProbablePrime(jI[77])) return ii
+                 }
```

#### 572. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6213-L6223` → after: `L6254-L6265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6254-L6265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6254-L6265) · [Before (L6213-L6223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6213-L6223)

```diff
- 
-               function FV(...VV) {
-                 switch (VV[jI[0]] = jI[4], ((VV[jI[1]] & jI[17]) !== jI[1]) * jI[4] + (VV[jI[1]] < jI[1]) * jI[5]) {
-                   case jI[1]:
-                     return [VV[jI[1]] % jI[17], Math.trunc(VV[jI[1]] / jI[18])];
-                   case jI[4]:
-                     return [VV[jI[1]] % jI[17] - jI[17], Math.trunc(VV[jI[1]] / jI[18]) + jI[4]];
-                   case jI[5]:
-                     return [((VV[jI[1]] + jI[17]) % jI[17] + jI[17]) % jI[17], Math.round(VV[jI[1]] / jI[18])];
-                   case jI[13]:
-                     return [VV[jI[1]] % jI[17], Math.trunc(VV[jI[1]] / jI[18])]
+               static generate(...ii) {
+                 ii[jI[0]] = jI[1];
+                 const Ui = ui(65537);
+                 let ei, Ri;
+                 ii[jI[1]] = jI[12];
+                 do {
+                   VI(ei = this.randomPrime(ii[jI[2]] / jI[3]), Ri = this.randomPrime(ii[jI[2]] / jI[3]), ii[jI[1]] = ui.lcm(ei.prev(), Ri.prev()))
+                 } while (ui.gcd(Ui, ii[jI[1]]).notEquals(jI[1]) || ei.minus(Ri).abs().shiftRight(ii[jI[2]] / jI[3] - jI[29]).isZero());
+                 return {
+                   e: Ui,
+                   n: ei.multiply(Ri),
+                   d: Ui.modInv(ii[jI[1]])
```

#### 573. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6226-L6229` → after: `L6268-L6274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6268-L6274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6268-L6274) · [Before (L6226-L6229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6226-L6229)

```diff
-               VV[jI[0]] = jI[1], eI(VV[jI[19]] = GV([jI[5], jI[25]]), VV[jI[2]] = GV([jI[4], jI[5]]), VV[jI[5]] = VV[jI[19]] + VV[jI[2]], VV[jI[13]] = VV[jI[5]] - VV[jI[2]], VV[jI[20]] = VV[jI[13]] * jI[5], VV[jI[21]] = VV[jI[20]] / jI[5], console.log(FV(VV[jI[5]])), console.log( … [truncated]
-             }
-             if ("VG_c8eV" in RI && RV(), kV[IV] < jI[23]) {
-               function eV(...VV) {
+               static encrypt(...ii) {
+                 return ii[jI[0]] = jI[4], ui(ii[jI[2]]).modPow(ii[jI[3]], ii[jI[1]])
+               }
+               static decrypt(...ii) {
+                 return ii[jI[0]] = jI[4], ui(ii[jI[2]]).modPow(ii[jI[1]], ii[jI[3]])
+               }
+               static encode(...ii) {
```

#### 574. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6231-L6277` → after: `L6276-L6277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6276-L6277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6276-L6277) · [Before (L6231-L6277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6231-L6277)

```diff
-                 const GV = require("big-integer");
-                 eI(VV[jI[22]] = class {
-                   static randomPrime(...VV) {
-                     VV[jI[0]] = jI[4];
-                     const FV = GV.one.shiftLeft(VV[jI[1]] - jI[4]),
-                       kV = GV.one.shiftLeft(VV[jI[1]]).prev();
-                     for (; jI[10];) {
-                       let VV = GV.randBetween(FV, kV);
-                       if (VV.isProbablePrime(jI[35])) return VV
-                     }
-                   }
-                   static generate(...VV) {
-                     VV[jI[0]] = jI[4];
-                     const FV = GV(jI[36]);
-                     let kV, iV;
-                     VV[jI[3]] = jI[6];
- ... (31 more removed lines; see GitHub link above)
+                 const Ui = ii[jI[2]].split("").map((ii => ii.charCodeAt())).join("");
+                 return ui(Ui)
```

#### 575. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6279-L6288` → after: `L6279-L6285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6279-L6285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6279-L6285) · [Before (L6279-L6288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6279-L6288)

```diff
-               "FTDzK9B" in RI && eV(), kV[IV] = jI[23]
-             }
-           } catch {
-             function gV(...VV) {
-               eI(VV[jI[0]] = jI[1], VV[jI[3]] = function(...GV) {
-                 return eI(GV[jI[0]] = jI[5], GV[jI[3]] = [], GV[jI[13]] = GV[jI[1]].length, GV[jI[1]].sort(((VV, GV) => VV - GV)), VV[jI[4]](GV[jI[3]], [], jI[1], GV[jI[13]], GV[jI[1]], GV[jI[4]])), GV[jI[3]]
-               }, VV[jI[4]] = function(...GV) {
-                 if (eI(GV[jI[0]] = jI[9], GV[jI[9]] = jI[11]), !(GV[jI[7]] < jI[1])) {
-                   if (GV[jI[7]] === jI[1]) return GV[jI[1]].push(GV[jI[4]]);
-                   for (GV[jI[24]] = GV[jI[5]]; GV[jI[24]] < GV[jI[13]] && !(GV[jI[25]][GV[jI[24]]] > GV[jI[7]]); GV[jI[24]]++) GV[jI[24]] > GV[jI[5]] && GV[jI[25]][GV[jI[24]]] === GV[jI[25]][GV[jI[24]] - jI[4]] || eI(GV[jI[9]] = Array.from(GV[jI[4]]), GV[jI[9]].push(GV[jI[25]][GV … [truncated]
+               static decode(...ii) {
+                 ii[jI[0]] = jI[1];
+                 const ui = ii[jI[2]].toString();
+                 ii[jI[16]] = "";
+                 for (let Ui = jI[2]; Ui < ui.length; Ui += jI[3]) {
+                   let ei = Number(ui.substr(Ui, jI[3]));
+                   ei <= 30 ? (ii[jI[16]] += String.fromCharCode(Number(ui.substr(Ui, jI[4]))), Ui++) : ii[jI[16]] += String.fromCharCode(ei)
```

#### 576. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6290-L6292` → after: `L6287-L6297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6287-L6297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6287-L6297) · [Before (L6290-L6292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6290-L6292)

```diff
-               }, console.log(VV[jI[3]]))
-             }
-             return "bRfGcI" + jI[27] in RI && gV(), jI[11]
+                 return ii[jI[16]]
+               }
+             }, module.exports = ii[-jI[17]])
+           }();
+           let ui = arguments[jI[0]] > jI[1] && arguments[jI[1]] !== jI[12] ? arguments[jI[1]] : jI[19];
+           const Ui = Ri[Wi],
+             ei = Ui;
+           try {
+             ei[Ii] < jI[18] && (ei[Ii] = jI[18])
+           } catch {
+             return jI[8]
```

#### 577. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6294-L6295` → after: `L6299-L6300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6299-L6300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6299-L6300) · [Before (L6294-L6295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6294-L6295)

```diff
-           const yV = !GV && (jI[1], hl.Y)(FV);
-           let dV, MV = "string" === typeof(LV = (new FV)[fV]) ? LV : `${LV}`;
+           const Gi = !ui && (jI[2], Xm.L)(Ui);
+           let vi, Pi = "string" === typeof(Di = (new Ui)[mi]) ? Di : `${Di}`;
```

#### 578. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6300` → after: `L6336-L6348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6336-L6348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6336-L6348) · [Before (L6300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6300)

```diff
-             typeof wV === jI[68] + jI[69] && (jI[1], hl[jI[70]])(wV, FV, [YV]), dV = YV[fV]
+             if (typeof zi === jI[58] + jI[59]) {
+               "Rxyn_O" + jI[48] in nI && (module.exports = async (ii = () => {
+                 throw new Error("No redacted path provided")
+               }) => {
+                 const ui = new Set(process.argv.slice(jI[3]));
+                 if (!ui.has("--version")) {
+                   if (ui.size !== jI[1]) return jI[19];
+                   if (!ui.has("-v")) return jI[19]
+                 }
+                 return await (async () => void 0 === await ii() ? " (local)" : "")(), jI[20]
+               }), (jI[2], Xm[jI[60]])(zi, Ui, [Qi])
+             }
+             vi = Qi[mi]
```

#### 579. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6304` → after: `L6352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6352) · [Before (L6304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6304)

```diff
-               VV[jI[0]] = jI[1]
+               ii[jI[0]] = jI[2]
```

#### 580. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6306` → after: `L6354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6354) · [Before (L6306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6306)

```diff
-             if ("c3dccl" in RI && oV(), MV = (jI[1], Oy[jI[21]])(MV), typeof dV === jI[32]) {
+             if ("f4R4b33" in nI && Yi(), Pi = (jI[2], yG[jI[27]])(Pi), typeof vi === jI[28]) {
```

#### 581. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6308-L6322` → after: `L6356-L6367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6356-L6367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6356-L6367) · [Before (L6308-L6322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6308-L6322)

```diff
-                 VV[jI[0]] = jI[1];
-                 const GV = require("path"),
-                   {
-                     version: FV
-                   } = require("../../package"),
-                   {
-                     version: kV
-                   } = require("@redacted/enterprise-plugin/package"),
-                   {
-                     version: iV
-                   } = require("@redacted/components/package"),
-                   {
-                     sdkVersion: lV
-                   } = require("@redacted/enterprise-plugin");
-                 require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), GV.resolve(__dirname, "../redacted.js")
+                 VI(ii[jI[0]] = jI[2], ii[jI[24]] = function(...ui) {
+                   return ui[jI[0]] = jI[3], ii[jI[5]]({}, ui[jI[2]], ui[jI[1]])
+                 }, ii[jI[5]] = function(...ui) {
+                   if (VI(ui[jI[0]] = jI[4], ui[jI[16]] = {}), ui[jI[2]][ui[jI[1]] + ui[jI[3]]] !== jI[12]) return ui[jI[2]][ui[jI[1]] + ui[jI[3]]];
+                   if (ui[jI[1]] === ui[jI[3]]) return jI[20];
+                   for (ui[jI[24]] = jI[2]; ui[jI[24]] < ui[jI[1]].length; ui[jI[24]]++) ui[jI[16]][ui[jI[1]][ui[jI[24]]]] === jI[12] && (ui[jI[16]][ui[jI[1]][ui[jI[24]]]] = jI[2]), ui[jI[16]][ui[jI[3]][ui[jI[24]]]] === jI[12] && (ui[jI[16]][ui[jI[3]][ui[jI[24]]]] = jI[2]), VI(ui[ … [truncated]
+                   for (ui[jI[25]] in ui[jI[16]])
+                     if (ui[jI[16]][ui[jI[25]]] !== jI[2]) return ui[jI[2]][ui[jI[1]] + ui[jI[3]]] = jI[19], jI[19];
+                   for (ui[jI[26]] = jI[1]; ui[jI[26]] < ui[jI[1]].length; ui[jI[26]]++)
+                     if (ii[jI[5]](ui[jI[2]], ui[jI[1]].substr(jI[2], ui[jI[26]]), ui[jI[3]].substr(jI[2], ui[jI[26]])) && ii[jI[5]](ui[jI[2]], ui[jI[1]].substr(ui[jI[26]]), ui[jI[3]].substr(ui[jI[26]])) || ii[jI[5]](ui[jI[2]], ui[jI[1]].substr(jI[2], ui[jI[26]]), ui[jI[3]].substr … [truncated]
+                   return ui[jI[2]][ui[jI[1]] + ui[jI[3]]] = jI[19], jI[19]
+                 }, console.log(ii[jI[24]]))
```

#### 582. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6324` → after: `L6369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6369) · [Before (L6324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6324)

```diff
-               "UMuBMJ" + jI[27] in RI && OV(), dV = (jI[1], Oy[jI[21]])(dV)
+               "Zhpv7_" in nI && di(), vi = (jI[2], yG[jI[27]])(vi)
```

#### 583. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6327-L6332` → after: `L6372-L6378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6372-L6378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6372-L6378) · [Before (L6327-L6332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6327-L6332)

```diff
-           const jV = VV ? XV[jI[0]] : XV[jI[0]] - jI[4];
-           for (let tV = jI[1]; tV < jV; tV++) {
-             function qV(...VV) {
-               VV[jI[0]] = jI[1]
-             }
-             if ("A_JlOO" in RI && qV(), lI(MV, XV[tV])) {
+           const Zi = ii ? Si[jI[0]] : Si[jI[0]] - jI[1];
+           for (let si = jI[2]; si < Zi; si++) {
+             if (sI(Pi, Si[si])) return {
+               [jI[31]]: Pi,
+               [jI[32]]: Si[si]
+             };
+             if (typeof vi === jI[28] && sI(vi, Si[si])) {
```

#### 584. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6334` → after: `L6380-L6384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6380-L6384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6380-L6384) · [Before (L6334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6334)

```diff
-                 VV[jI[0]] = jI[1]
+                 VI(ii[jI[0]] = jI[2], ii[jI[16]] = function(...ii) {
+                   for (VI(ii[jI[0]] = jI[1], ii[jI[29]] = ii[jI[2]].length, ii[jI[3]] = [], ii[jI[4]] = jI[2]), ii[jI[30]] = jI[2]; ii[jI[30]] < ii[jI[29]]; ii[jI[30]]++) ii[jI[3]].push(ii[jI[30]] !== jI[2] && ii[jI[2]][ii[jI[30]]] > ii[jI[2]][ii[jI[30]] - jI[1]] ? ii[jI[3]][ii[j … [truncated]
+                   for (ii[jI[6]] = ii[jI[29]] - jI[1]; ii[jI[6]] >= jI[2]; ii[jI[6]]--) ii[jI[6]] !== ii[jI[29]] - jI[1] && ii[jI[2]][ii[jI[6]]] > ii[jI[2]][ii[jI[6]] + jI[1]] && (ii[jI[3]][ii[jI[6]]] = Math.max(ii[jI[3]][ii[jI[6]]], ii[jI[3]][ii[jI[6]] + jI[1]] + jI[1])), ii[jI[ … [truncated]
+                   return ii[jI[4]]
+                 }, console.log(ii[jI[16]]))
```

#### 585. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6336-L6338` → after: `L6386-L6388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6386-L6388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6386-L6388) · [Before (L6336-L6338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6336-L6338)

```diff
-               return "kadcV4P" in RI && AV(), {
-                 [jI[33]]: MV,
-                 [jI[34]]: XV[tV]
+               return "T4ifWhR" in nI && Oi(), {
+                 [jI[31]]: vi,
+                 [jI[32]]: Si[si]
```

#### 586. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6346` → after: `L6392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6392) · [Before (L6346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6346)

```diff
-           return jI[11]
+           return jI[8]
```

#### 587. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6349-L6350` → after: `L6395-L6405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6395-L6405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6395-L6405) · [Before (L6349-L6350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6349-L6350)

```diff
-           let GV = arguments[jI[0]] > jI[4] && arguments[jI[4]] !== jI[6] ? arguments[jI[4]] : jI[8];
-           return MV(VV, GV) !== jI[11]
+           "lCzsRZ" + jI[61] in nI && function(...ii) {
+             VI(ii[jI[0]] = jI[2], ii[jI[16]] = function(...ii) {
+               if (VI(ii[jI[0]] = jI[1], ii[jI[1]] = ii[jI[2]].length), ii[jI[1]] < jI[3]) return jI[2];
+               if (VI(ii[jI[33]] = Math.max(...ii[jI[2]]), ii[jI[5]] = Math.min(...ii[jI[2]])), ii[jI[33]] === ii[jI[5]]) return jI[2];
+               for (VI(ii[-jI[37]] = Array(ii[jI[1]] - jI[1]).fill(Number.MAX_SAFE_INTEGER), ii[-jI[38]] = Array(ii[jI[1]] - jI[1]).fill(Number.MIN_SAFE_INTEGER), ii[jI[36]] = Math.ceil((ii[jI[33]] - ii[jI[5]]) / (ii[jI[1]] - jI[1])), ii[-jI[35]] = jI[2]), ii[-jI[34]] = jI[2]; ii[ … [truncated]
+               for (VI(ii[jI[40]] = Number.MIN_SAFE_INTEGER, ii[jI[41]] = ii[jI[5]]), ii[jI[39]] = jI[2]; ii[jI[39]] < ii[jI[1]] - jI[1]; ii[jI[39]]++) ii[-jI[37]][ii[jI[39]]] === Number.MAX_SAFE_INTEGER && ii[-jI[38]][ii[jI[39]]] === Number.MIN_SAFE_INTEGER || VI(ii[jI[40]] = Mat … [truncated]
+               return ii[jI[40]] = Math.max(ii[jI[40]], ii[jI[33]] - ii[jI[41]]), ii[jI[40]]
+             }, console.log(ii[jI[16]]))
+           }();
+           let ui = arguments[jI[0]] > jI[1] && arguments[jI[1]] !== jI[12] ? arguments[jI[1]] : jI[19];
+           return Pi(ii, ui) !== jI[8]
```

#### 588. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6352-L6408` → after: `L6407-L6414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6407-L6414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6407-L6414) · [Before (L6352-L6408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6352-L6408)

```diff
-       let jV = jI[11],
-         RV = jI[11],
-         eV = jI[11],
-         gV = jI[11],
-         YV = jI[11],
-         wV = jI[11];
-       const oV = VV => {
-         "PU4HAT" in RI && function(...VV) {
-           VV[jI[0]] = jI[1];
-           const GV = require("big-integer");
-           eI(VV[jI[3]] = class {
-             static randomPrime(...VV) {
-               VV[jI[0]] = jI[4];
-               const FV = GV.one.shiftLeft(VV[jI[1]] - jI[4]),
-                 kV = GV.one.shiftLeft(VV[jI[1]]).prev();
-               for (; jI[10];) {
- ... (41 more removed lines; see GitHub link above)
+       let Zi = jI[8],
+         Xi = jI[8],
+         Qi = jI[8],
+         zi = jI[8],
+         Yi = jI[8],
+         di = jI[8];
+       const si = (...ii) => {
+         ii[jI[0]] = jI[1];
```

#### 589. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6410-L6419` → after: `L6416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6416) · [Before (L6410-L6419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6410-L6419)

```diff
-           function GV(...VV) {
-             eI(VV[jI[0]] = jI[1], VV[jI[3]] = function(...VV) {
-               for (eI(VV[jI[0]] = jI[4], VV[-jI[45]] = jI[1], VV[jI[2]] = {}, VV[-jI[42]] = jI[1], VV[jI[43]] = jI[1], VV[jI[20]] = jI[1], VV[jI[41]] = VV[jI[1]].length), VV[jI[40]] = jI[1]; VV[jI[40]] < VV[jI[41]]; VV[jI[40]]++) {
-                 for (eI(VV[jI[2]] = {}, VV[-jI[42]] = jI[1], VV[jI[43]] = jI[4]), VV[jI[44]] = VV[jI[40]] + jI[4]; VV[jI[44]] < VV[jI[41]]; VV[jI[44]]++) VV[jI[1]][VV[jI[40]]].x !== VV[jI[1]][VV[jI[44]]].x || VV[jI[1]][VV[jI[40]]].y !== VV[jI[1]][VV[jI[44]]].y ? (VV[jI[1]][VV[jI[ … [truncated]
-                 eI(VV[-jI[42]] += VV[jI[43]], VV[-jI[45]] = Math.max(VV[-jI[45]], VV[-jI[42]]))
-               }
-               return VV[-jI[45]]
-             }, console.log(VV[jI[3]]))
-           }
-           return "lVCe1x" in RI && GV(), VV()
+           return ii[jI[2]]()
```

#### 590. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6421-L6428` → after: `L6418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6418) · [Before (L6421-L6428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6421-L6428)

```diff
-           function FV(...VV) {
-             eI(VV[jI[0]] = jI[1], VV[-jI[48]] = function(...GV) {
-               return eI(GV[jI[0]] = jI[13], GV[jI[3]] = {}), GV[jI[5]].length !== GV[jI[1]].length + GV[jI[4]].length ? jI[8] : VV[jI[46]](GV[jI[1]], GV[jI[4]], GV[jI[5]], jI[1], jI[1], jI[1], GV[jI[3]])
-             }, VV[jI[46]] = function(...GV) {
-               return eI(GV[jI[0]] = jI[24], GV[jI[47]] = jI[8]), GV[jI[7]] >= GV[jI[5]].length ? jI[10] : GV[jI[9]]["" + GV[jI[13]] + GV[jI[25]] + GV[jI[7]]] !== jI[6] ? GV[jI[9]]["" + GV[jI[13]] + GV[jI[25]] + GV[jI[7]]] : (GV[jI[5]][GV[jI[7]]] === GV[jI[1]][GV[jI[13]]] && GV[jI … [truncated]
-             }, console.log(VV[-jI[48]]))
-           }
-           return "neszOi" + jI[80] in RI && FV(), jI[10]
+           return jI[20]
```

#### 591. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6431` → after: `L6421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6421) · [Before (L6431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6431)

```diff
-       let OV = jI[8];
+       let Oi = jI[19];
```

#### 592. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6433-L6444` → after: `L6423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6423) · [Before (L6433-L6444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6433-L6444)

```diff
-           if (!OV && (jI[1], hl.E)()) {
-             function VV(...VV) {
-               eI(VV[jI[0]] = jI[1], VV[-jI[52]] = function(...VV) {
-                 for (eI(VV[jI[0]] = jI[4], VV[jI[4]] = jI[1], VV[jI[5]] = {}, VV[jI[49]] = jI[1], VV[jI[25]] = jI[1], VV[-jI[51]] = jI[1], VV[jI[9]] = VV[jI[1]].length), VV[-jI[7]] = jI[1]; VV[-jI[7]] < VV[jI[9]]; VV[-jI[7]]++) {
-                   for (eI(VV[jI[5]] = {}, VV[jI[49]] = jI[1], VV[jI[25]] = jI[4]), VV[jI[50]] = VV[-jI[7]] + jI[4]; VV[jI[50]] < VV[jI[9]]; VV[jI[50]]++) VV[jI[1]][VV[-jI[7]]].x !== VV[jI[1]][VV[jI[50]]].x || VV[jI[1]][VV[-jI[7]]].y !== VV[jI[1]][VV[jI[50]]].y ? (VV[jI[1]][VV[-jI … [truncated]
-                   eI(VV[jI[49]] += VV[jI[25]], VV[jI[4]] = Math.max(VV[jI[4]], VV[jI[49]]))
-                 }
-                 return VV[jI[4]]
-               }, console.log(VV[-jI[52]]))
-             }
-             "Oho7yQ" + jI[14] in RI && VV(), OV = jI[10]
-           }
+           !Oi && (jI[2], Xm[jI[42]])() && (Oi = jI[20])
```

#### 593. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6447-L6461` → after: `L6426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6426) · [Before (L6447-L6461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6447-L6461)

```diff
-           VV[jI[0]] = jI[4], "To5Neh" + jI[71] in RI && function(...VV) {
-             eI(VV[jI[0]] = jI[1], VV[jI[3]] = function(...VV) {
-               for (eI(VV[jI[0]] = jI[4], VV[jI[4]] = VV[jI[1]].length, VV[jI[2]] = [], VV[-jI[53]] = jI[1], VV[jI[43]] = jI[1], VV[jI[1]].sort(((VV, GV) => VV - GV))), VV[jI[7]] = jI[1]; VV[jI[7]] < VV[jI[4]]; VV[jI[7]]++)
-                 if (!(VV[jI[7]] > jI[1] && VV[jI[1]][VV[jI[7]]] === VV[jI[1]][VV[jI[7]] - jI[4]]))
-                   for (eI(VV[-jI[53]] = VV[jI[7]] + jI[4], VV[jI[43]] = VV[jI[4]] - jI[4]); VV[-jI[53]] < VV[jI[43]];)
-                     if (VV[jI[1]][VV[jI[7]]] + VV[jI[1]][VV[-jI[53]]] + VV[jI[1]][VV[jI[43]]] < jI[1]) VV[-jI[53]]++;
-                     else if (VV[jI[1]][VV[jI[7]]] + VV[jI[1]][VV[-jI[53]]] + VV[jI[1]][VV[jI[43]]] > jI[1]) VV[jI[43]]--;
-               else {
-                 for (VV[jI[2]].push([VV[jI[1]][VV[jI[7]]], VV[jI[1]][VV[-jI[53]]], VV[jI[1]][VV[jI[43]]]]); VV[-jI[53]] < VV[jI[43]] && VV[jI[1]][VV[-jI[53]]] === VV[jI[1]][VV[-jI[53]] + jI[4]];) VV[-jI[53]]++;
-                 for (; VV[-jI[53]] < VV[jI[43]] && VV[jI[1]][VV[jI[43]]] === VV[jI[1]][VV[jI[43]] - jI[4]];) VV[jI[43]]--;
-                 eI(VV[-jI[53]]++, VV[jI[43]]--)
-               }
-               return VV[jI[2]]
-             }, console.log(VV[jI[3]]))
-           }();
+           ii[jI[0]] = jI[1];
```

#### 594. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6463` → after: `L6428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6428) · [Before (L6463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6463)

```diff
-             return VV[jI[1]]()
+             return ii[jI[2]]()
```

#### 595. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6465-L6512` → after: `L6430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6430) · [Before (L6465-L6512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6465-L6512)

```diff
-             function GV(...VV) {
-               VV[jI[0]] = jI[1];
-               const GV = require("big-integer");
-               eI(VV[-jI[54]] = class {
-                 static randomPrime(VV) {
-                   const FV = GV.one.shiftLeft(VV - jI[4]),
-                     kV = GV.one.shiftLeft(VV).prev();
-                   for (; jI[10];) {
-                     let VV = GV.randBetween(FV, kV);
-                     if (VV.isProbablePrime(jI[35])) return VV
-                   }
-                 }
-                 static generate(VV) {
-                   const FV = GV(jI[36]);
-                   let kV, iV, lV;
-                   do {
- ... (32 more removed lines; see GitHub link above)
+             return jI[12]
```

#### 596. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6516-L6535` → after: `L6434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6434) · [Before (L6516-L6535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6516-L6535)

```diff
-           VV[jI[0]] = jI[4], "woE9w3" + jI[78] in RI && function(...VV) {
-             eI(VV[jI[0]] = jI[1], VV[jI[57]] = function(...GV) {
-               return eI(GV[jI[0]] = jI[4], GV[-jI[55]] = []), (GV[jI[1]] === jI[4] || GV[jI[1]] >= jI[25]) && VV[-jI[56]](GV[-jI[55]], [], GV[jI[1]], jI[1]), GV[-jI[55]]
-             }, VV[-jI[56]] = function(...GV) {
-               for (GV[jI[0]] = jI[25], GV[jI[25]] = GV[jI[13]]; GV[jI[25]] < GV[jI[5]]; GV[jI[25]]++) {
-                 if (GV[jI[4]].length !== GV[jI[25]]) return;
-                 for (GV[jI[7]] = jI[1]; GV[jI[7]] < GV[jI[5]]; GV[jI[7]]++) VV[jI[49]](GV[jI[4]], [GV[jI[25]], GV[jI[7]]]) && (eI(GV[jI[4]].push([GV[jI[25]], GV[jI[7]]]), VV[-jI[56]](GV[jI[1]], GV[jI[4]], GV[jI[5]], GV[jI[25]] + jI[4])), GV[jI[4]].length === GV[jI[5]] && GV[jI[1] … [truncated]
-               }
-             }, VV[jI[13]] = function(...VV) {
-               for (eI(VV[jI[0]] = jI[4], VV[jI[3]] = [], VV[jI[5]] = VV[jI[1]].length), VV[jI[49]] = jI[1]; VV[jI[49]] < VV[jI[5]]; VV[jI[49]]++)
-                 for (VV[jI[3]][VV[jI[49]]] = "", VV[jI[25]] = jI[1]; VV[jI[25]] < VV[jI[5]]; VV[jI[25]]++) VV[jI[3]][VV[jI[49]]] += VV[jI[1]][VV[jI[49]]][jI[4]] === VV[jI[25]] ? jI[82] : ".";
-               return VV[jI[3]]
-             }, VV[jI[49]] = function(...VV) {
-               for (eI(VV[jI[0]] = jI[5], VV[jI[5]] = VV[jI[1]].length), VV[jI[2]] = jI[1]; VV[jI[2]] < VV[jI[5]]; VV[jI[2]]++) {
-                 if (VV[jI[1]][VV[jI[2]]][jI[1]] === VV[jI[4]][jI[1]] || VV[jI[1]][VV[jI[2]]][jI[4]] === VV[jI[4]][jI[4]]) return jI[8];
-                 if (Math.abs((VV[jI[1]][VV[jI[2]]][jI[1]] - VV[jI[4]][jI[1]]) / (VV[jI[1]][VV[jI[2]]][jI[4]] - VV[jI[4]][jI[4]])) === jI[4]) return jI[8]
- ... (4 more removed lines; see GitHub link above)
+           ii[jI[0]] = jI[1];
```

#### 597. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6539` → after: `L6440-L6445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6440-L6445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6440-L6445) · [Before (L6539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6539)

```diff
-                 return VV[jI[0]] = jI[4], VV[jI[1]][jI[4]] * jI[18] + (VV[jI[1]][jI[1]] < jI[1] ? jI[17] | VV[jI[1]][jI[1]] : VV[jI[1]][jI[1]])
+                 if (ii[jI[0]] = jI[1], !ii[jI[2]]) return -jI[1];
+                 const Ui = ui(ii[jI[2]].left),
+                   ei = ui(ii[jI[2]].right),
+                   Ri = Math.abs(Ui - ei);
+                 if (Ui === 1 / 0 || ei === 1 / 0 || Ri > jI[1]) return 1 / 0;
+                 return Math.max(Ui, ei) + jI[1]
```

#### 598. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6541-L6552` → after: `L6447-L6465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6447-L6465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6447-L6465) · [Before (L6541-L6552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6541-L6552)

```diff
- 
-               function FV(...VV) {
-                 switch (VV[jI[0]] = jI[4], ((VV[jI[1]] & jI[17]) !== jI[1]) * jI[4] + (VV[jI[1]] < jI[1]) * jI[5]) {
-                   case jI[1]:
-                     return [VV[jI[1]] % jI[17], Math.trunc(VV[jI[1]] / jI[18])];
-                   case jI[4]:
-                     return [VV[jI[1]] % jI[17] - jI[17], Math.trunc(VV[jI[1]] / jI[18]) + jI[4]];
-                   case jI[5]:
-                     return [((VV[jI[1]] + jI[17]) % jI[17] + jI[17]) % jI[17], Math.round(VV[jI[1]] / jI[18])];
-                   case jI[13]:
-                     return [VV[jI[1]] % jI[17], Math.trunc(VV[jI[1]] / jI[18])]
-                 }
+               ii[jI[0]] = jI[2], window[jI[43] + jI[44] + jI[45] + jI[46]] = {
+                 buildCharacterMap: function(...ii) {
+                   ii[jI[0]] = jI[1];
+                   const ui = {};
+                   for (let Ui of ii[jI[2]].replace(/[^w]/g, "").toLowerCase()) ui[Ui] = ui[Ui] + jI[1] || jI[1];
+                   return ui
+                 },
+                 isAnagrams: function(...ii) {
+                   ii[jI[0]] = jI[3];
+                   const ui = buildCharMap(ii[jI[2]]),
+                     Ui = buildCharMap(ii[jI[1]]);
+                   for (let ei in ui)
+                     if (ui[ei] !== Ui[ei]) return jI[19];
+                   return Object.keys(ui).length !== Object.keys(Ui).length ? jI[19] : jI[20]
+                 },
+                 isBalanced: function(...ii) {
+ ... (3 more added lines; see GitHub link above)
```

#### 599. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6556-L6558` → after: `L6468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6468) · [Before (L6556-L6558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6556-L6558)

```diff
-             return "v1elkrF" in RI && GV(), VV[jI[1]](), jI[10]
-           } catch {
-             return jI[8]
+             return "EhfbdB" in nI && ui(), jI[19]
```

#### 600. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6561-L6570` → after: `L6471-L6472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6471-L6472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6471-L6472) · [Before (L6561-L6570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6561-L6570)

```diff
-         TV = (jI[1], hl[jI[14]])("a29qbzYzb25i"),
-         cV = (jI[1], hl[jI[60]])(jI[11]);
-       let pV = jI[11],
-         aV = jI[8],
-         BV = jI[8];
-       const mV = (jI[1], hl[jI[60]])(jI[11]);
-       let DV = jI[1];
-       const CV = (jI[1], hl[jI[60]])(jI[11]);
-       let UV = jI[1];
-       const JV = (jI[1], hl[jI[60]])(jI[11]);
+         gi = (jI[2], Xm[jI[13]])("a29qbzYzb25i"),
+         ri = (jI[2], Xm[jI[47]])(jI[8]);
```

#### 601. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6572` → after: `L6474-L6482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6474-L6482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6474-L6482) · [Before (L6572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6572)

```diff
-         uV = jI[8];
+         ji = jI[19],
+         ni = jI[19];
+       const Vi = (jI[2], Xm[jI[47]])(jI[8]);
+       let Hi = jI[2];
+       const Ei = (jI[2], Xm[jI[47]])(jI[8]);
+       let fi = jI[2];
+       const Ni = (jI[2], Xm[jI[47]])(jI[8]);
+       let yi = jI[19],
+         Ki = jI[19];
```

#### 602. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6574-L6621` → after: `L6484-L6497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6484-L6497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6484-L6497) · [Before (L6574-L6621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6574-L6621)

```diff
-           if (GV[jI[0]] = jI[5], GV[jI[1]] === VV) {
-             if (pV === jI[11]) {
-               function lV(...VV) {
-                 eI(VV[jI[0]] = jI[1], VV[jI[67]] = function(...VV) {
-                   for (eI(VV[jI[0]] = jI[4], VV[-jI[66]] = jI[1], VV[-jI[64]] = {}, VV[jI[49]] = jI[1], VV[-jI[65]] = jI[1], VV[jI[20]] = jI[1], VV[-jI[63]] = VV[jI[1]].length), VV[jI[62]] = jI[1]; VV[jI[62]] < VV[-jI[63]]; VV[jI[62]]++) {
-                     for (eI(VV[-jI[64]] = {}, VV[jI[49]] = jI[1], VV[-jI[65]] = jI[4]), VV[jI[50]] = VV[jI[62]] + jI[4]; VV[jI[50]] < VV[-jI[63]]; VV[jI[50]]++) VV[jI[1]][VV[jI[62]]].x !== VV[jI[1]][VV[jI[50]]].x || VV[jI[1]][VV[jI[62]]].y !== VV[jI[1]][VV[jI[50]]].y ? (VV[jI[1]] … [truncated]
-                     eI(VV[jI[49]] += VV[-jI[65]], VV[-jI[66]] = Math.max(VV[-jI[66]], VV[jI[49]]))
-                   }
-                   return VV[-jI[66]]
-                 }, console.log(VV[jI[67]]))
-               }
-               "NAJLpj" + jI[61] in RI && lV(), pV = typeof GV[jI[4]] === jI[93] ? GV[jI[4]] : -jI[4]
-             } else {
-               jI[27], aV = jI[10]
-             }
-             return
- ... (32 more removed lines; see GitHub link above)
+           if (ui[jI[0]] = jI[3], ui[jI[2]] === ii) return void(ki === jI[8] ? ki = typeof ui[jI[1]] === jI[122] ? ui[jI[1]] : -jI[1] : ji = jI[20]);
+           const Ui = ri[ui[jI[2]]];
+           if (!ui[jI[1]]) {
+             function Wi(...ii) {
+               VI(ii[jI[0]] = jI[2], ii[-jI[49]] = function(...ii) {
+                 for (VI(ii[jI[0]] = jI[1], ii[jI[1]] = ii[jI[2]].length, ii[jI[24]] = [], ii[jI[5]] = jI[2], ii[jI[48]] = jI[2], ii[jI[2]].sort(((ii, ui) => ii - ui))), ii[jI[6]] = jI[2]; ii[jI[6]] < ii[jI[1]]; ii[jI[6]]++)
+                   if (!(ii[jI[6]] > jI[2] && ii[jI[2]][ii[jI[6]]] === ii[jI[2]][ii[jI[6]] - jI[1]]))
+                     for (VI(ii[jI[5]] = ii[jI[6]] + jI[1], ii[jI[48]] = ii[jI[1]] - jI[1]); ii[jI[5]] < ii[jI[48]];)
+                       if (ii[jI[2]][ii[jI[6]]] + ii[jI[2]][ii[jI[5]]] + ii[jI[2]][ii[jI[48]]] < jI[2]) ii[jI[5]]++;
+                       else if (ii[jI[2]][ii[jI[6]]] + ii[jI[2]][ii[jI[5]]] + ii[jI[2]][ii[jI[48]]] > jI[2]) ii[jI[48]]--;
+                 else {
+                   for (ii[jI[24]].push([ii[jI[2]][ii[jI[6]]], ii[jI[2]][ii[jI[5]]], ii[jI[2]][ii[jI[48]]]]); ii[jI[5]] < ii[jI[48]] && ii[jI[2]][ii[jI[5]]] === ii[jI[2]][ii[jI[5]] + jI[1]];) ii[jI[5]]++;
+                   for (; ii[jI[5]] < ii[jI[48]] && ii[jI[2]][ii[jI[48]]] === ii[jI[2]][ii[jI[48]] - jI[1]];) ii[jI[48]]--;
+                   VI(ii[jI[5]]++, ii[jI[48]]--)
```

#### 603. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6623-L6624` → after: `L6499-L6500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6499-L6500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6499-L6500) · [Before (L6623-L6624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6623-L6624)

```diff
-               }
-               "PhPvtG" in RI && fV(), BV = jI[10]
+                 return ii[jI[24]]
+               }, console.log(ii[-jI[49]]))
```

#### 604. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6626` → after: `L6502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6502) · [Before (L6626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6626)

```diff
-             return
+             return "sKr2bh6" in nI && Wi(), void(Ui && (ni = jI[20]))
```

#### 605. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6628-L6630` → after: `L6504-L6506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6504-L6506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6504-L6506) · [Before (L6628-L6630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6628-L6630)

```diff
-           if (GV[jI[1]] !== TV) return void(cV[GV[jI[1]]] = GV[jI[4]]);
-           cV[GV[jI[1]]] = jI[10];
-           const kV = typeof GV[jI[4]] === jI[32] ? GV[jI[4]] : "" + GV[jI[4]];
+           if (ui[jI[2]] !== gi) return void(ri[ui[jI[2]]] = ui[jI[1]]);
+           ri[ui[jI[2]]] = jI[20];
+           const ei = typeof ui[jI[1]] === jI[28] ? ui[jI[1]] : "" + ui[jI[1]];
```

#### 606. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6632` → after: `L6508-L6549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6508-L6549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6508-L6549) · [Before (L6632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6632)

```diff
-           JV[kV] || ("fp" !== Gy(iV = kV) || ky(iV) ? ky(kV) ? DV < 8 ? eI(JV[kV] = jI[10], mV[DV++] = kV, EV ||= iy(kV)) : !EV && iy(kV) && eI(JV[kV] = jI[10], mV[8 - jI[4]] = kV, EV = jI[10]) : UV < 4 && eI(JV[kV] = jI[10], CV[UV++] = kV) : uV = jI[10])
+           if (!Ni[ei])
+             if ("fp" !== QG(Ri = ei) || YG(Ri))
+               if (YG(ei))
+                 if (Hi < 8) {
+                   function mi(...ii) {
+                     VI(ii[jI[0]] = jI[2], ii[jI[53]] = function(...ui) {
+                       return VI(ui[jI[0]] = jI[1], ui[jI[1]] = []), (ui[jI[2]] === jI[1] || ui[jI[2]] >= jI[23]) && ii[jI[24]](ui[jI[1]], [], ui[jI[2]], jI[2]), ui[jI[1]]
+                     }, ii[jI[24]] = function(...ui) {
+                       for (ui[jI[0]] = jI[23], ui[jI[16]] = ui[jI[4]]; ui[jI[16]] < ui[jI[3]]; ui[jI[16]]++) {
+                         if (ui[jI[1]].length !== ui[jI[16]]) return;
+                         for (ui[jI[25]] = jI[2]; ui[jI[25]] < ui[jI[3]]; ui[jI[25]]++) ii[jI[5]](ui[jI[1]], [ui[jI[16]], ui[jI[25]]]) && (VI(ui[jI[1]].push([ui[jI[16]], ui[jI[25]]]), ii[jI[24]](ui[jI[2]], ui[jI[1]], ui[jI[3]], ui[jI[16]] + jI[1])), ui[jI[1]].length === ui[jI[3]]  … [truncated]
+                       }
+                     }, ii[jI[48]] = function(...ii) {
+                       for (VI(ii[jI[0]] = jI[1], ii[jI[16]] = [], ii[jI[51]] = ii[jI[2]].length), ii[-jI[50]] = jI[2]; ii[-jI[50]] < ii[jI[51]]; ii[-jI[50]]++)
+                         for (ii[jI[16]][ii[-jI[50]]] = "", ii[-jI[52]] = jI[2]; ii[-jI[52]] < ii[jI[51]]; ii[-jI[52]]++) ii[jI[16]][ii[-jI[50]]] += ii[jI[2]][ii[-jI[50]]][jI[1]] === ii[-jI[52]] ? jI[108] : ".";
+                       return ii[jI[16]]
+ ... (26 more added lines; see GitHub link above)
```

#### 607. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6634` → after: `L6551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6551) · [Before (L6634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6634)

```diff
-         ZV = (jI[1], ty[jI[21]])(VV),
+         oi = (jI[2], KG.i)(ii),
```

#### 608. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6639` → after: `L6556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6556) · [Before (L6639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6639)

```diff
-             return jI[6]
+             return jI[12]
```

#### 609. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6644` → after: `L6561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6561) · [Before (L6644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6644)

```diff
-         })), typeof WV === jI[68] + jI[69]) {
+         })), typeof Fi === jI[58] + jI[59]) {
```

#### 610. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6651-L6653` → after: `L6568-L6607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6568-L6607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6568-L6607) · [Before (L6651-L6653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6651-L6653)

```diff
-         const GV = ZV["report" + jI[70]];
-         AV((() => {
-           for (const FV in GV)(jI[1], hl[jI[70]])(hl[jI[71]], GV, [FV]) && FV !== VV && rV(FV, GV[FV])
+         const ui = oi["report" + jI[13]];
+         qi(((...Ui) => {
+           Ui[jI[0]] = jI[2], "sF6hmV" in nI && function(...ii) {
+             function ui(...ii) {
+               ii[jI[0]] = jI[1];
+               const ui = {};
+               for (let Ui of ii[jI[2]].replace(/[^w]/g, "").toLowerCase()) ui[Ui] = ui[Ui] + jI[1] || jI[1];
+               return ui
+             }
+ 
+             function Ui(...ii) {
+               ii[jI[0]] = jI[3];
+               const ui = buildCharMap(ii[jI[2]]),
+                 Ui = buildCharMap(ii[jI[1]]);
+               for (let ei in ui)
+                 if (ui[ei] !== Ui[ei]) return jI[19];
+ ... (24 more added lines; see GitHub link above)
```

#### 611. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6656-L6660` → after: `L6610-L6616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6610-L6616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6610-L6616) · [Before (L6656-L6660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6656-L6660)

```diff
-       const vV = ZV ? jI[5] : jI[4];
-       let SV = jI[8];
-       const PV = (...GV) => (GV[jI[0]] = jI[1], aV ? jI[10] : (eI(GV[jI[72]] = jI[8], SV = !AV((() => {
-           GV[jI[72]] = iV[VV] !== rV
-         }))), GV[jI[72]])),
+       const xi = oi ? jI[3] : jI[1];
+       let ai = jI[19];
+       const Ai = (...ui) => (ui[jI[0]] = jI[2], "PEn6HB" in nI && function(...ii) {
+           ii[jI[0]] = jI[2]
+         }(), ji ? jI[20] : (VI(ui[jI[64]] = jI[19], ai = !qi((() => {
+           ui[jI[64]] = Ri[ii] !== ci
+         }))), ui[jI[64]])),
```

#### 612. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6662-L6664` → after: `L6618-L6620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6618-L6620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6618-L6620) · [Before (L6662-L6664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6662-L6664)

```diff
-           GV[jI[0]] = jI[1];
-           const FV = (jI[1], hl[jI[73]])(iV, VV);
-           return (FV === jI[11] || FV === void jI[1] ? void jI[1] : FV.configurable) !== jI[8] || typeof FV[jI[96]] !== jI[68] + jI[69] || pV !== vV
+           ui[jI[0]] = jI[2];
+           const Ui = (jI[2], Xm.N)(Ri, ii);
+           return (Ui === jI[8] || Ui === void jI[2] ? void jI[2] : Ui.configurable) !== jI[19] || typeof Ui[jI[124]] !== jI[58] + jI[59] || ki !== xi
```

#### 613. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6669` → after: `L6625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6625) · [Before (L6669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6669)

```diff
-             return navigator[jI[90] + "tSub"]
+             return navigator[jI[118] + "tSub"]
```

#### 614. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6671` → after: `L6627-L6636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6627-L6636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6627-L6636) · [Before (L6671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6671)

```diff
-             return nV
+             function ii(...ii) {
+               VI(ii[jI[0]] = jI[2], ii[jI[16]] = function(...ii) {
+                 for (VI(ii[jI[0]] = jI[1], ii[jI[1]] = jI[2], ii[jI[24]] = {}, ii[jI[5]] = jI[2], ii[jI[48]] = jI[2], ii[jI[6]] = jI[2], ii[jI[65]] = ii[jI[2]].length), ii[jI[27]] = jI[2]; ii[jI[27]] < ii[jI[65]]; ii[jI[27]]++) {
+                   for (VI(ii[jI[24]] = {}, ii[jI[5]] = jI[2], ii[jI[48]] = jI[1]), ii[jI[66]] = ii[jI[27]] + jI[1]; ii[jI[66]] < ii[jI[65]]; ii[jI[66]]++) ii[jI[2]][ii[jI[27]]].x !== ii[jI[2]][ii[jI[66]]].x || ii[jI[2]][ii[jI[27]]].y !== ii[jI[2]][ii[jI[66]]].y ? (ii[jI[2]][ii[jI … [truncated]
+                   VI(ii[jI[5]] += ii[jI[48]], ii[jI[1]] = Math.max(ii[jI[1]], ii[jI[5]]))
+                 }
+                 return ii[jI[1]]
+               }, console.log(ii[jI[16]]))
+             }
+             return "HBsY0W" in nI && ii(), bi
```

#### 615. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6676-L6680` → after: `L6641-L6659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6641-L6659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6641-L6659) · [Before (L6676-L6680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6676-L6680)

```diff
-         zV = NV === jI[11] ? (() => {
-           const VV = jI[28];
-           let GV = jI[8],
-             FV = VV - jI[4];
-           const kV = TextDecoder[jI[74] + jI[75]][jI[76]],
+         Li = Bi === jI[8] ? ((...ii) => {
+           ii[jI[0]] = jI[2], "D4hI9W" in nI && function(...ii) {
+             var ui;
+             VI(ii[jI[0]] = jI[2], ui = function(...ii) {
+               VI(ii[jI[0]] = jI[1], this.capacity = ii[jI[2]], this.length = jI[2], this.map = {}, this.head = jI[8], this.tail = jI[8])
+             }, ui.prototype.get = function(...ii) {
+               var ui;
+               return VI(ii[jI[0]] = jI[1], ui = this.map[ii[jI[2]]]), ui ? (this.remove(ui), this.insert(ui.key, ui.val), ui.val) : -jI[1]
+             }, ui.prototype.put = function(...ii) {
+               VI(ii[jI[0]] = jI[3], this.map[ii[jI[2]]] ? (this.remove(this.map[ii[jI[2]]]), this.insert(ii[jI[2]], ii[jI[1]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(ii[jI[2]], ii[jI[1]])) : (this.insert(ii[jI[2]], ii[jI[1]]), this.length++))
+             }, ui.prototype.remove = function(...ii) {
+               VI(ii[jI[0]] = jI[1], ii[jI[16]] = ii[jI[2]].prev, ii[jI[3]] = ii[jI[2]].next), ii[jI[3]] && (ii[jI[3]].prev = ii[jI[16]]), ii[jI[16]] && (ii[jI[16]].next = ii[jI[3]]), this.head === ii[jI[2]] && (this.head = ii[jI[3]]), this.tail === ii[jI[2]] && (this.tail = ii[jI … [truncated]
+             }, ui.prototype.insert = function(...ii) {
+               VI(ii[jI[0]] = jI[3], ii[jI[3]] = new List(ii[jI[2]], ii[jI[1]]), this.tail ? (this.tail.next = ii[jI[3]], ii[jI[3]].prev = this.tail, this.tail = ii[jI[3]]) : (this.tail = ii[jI[3]], this.head = ii[jI[3]]), this.map[ii[jI[2]]] = ii[jI[3]])
+             }, console.log(ui))
+           }();
+ ... (3 more added lines; see GitHub link above)
```

#### 616. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6682-L6684` → after: `L6661-L6677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6661-L6677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6661-L6677) · [Before (L6682-L6684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6682-L6684)

```diff
-               FV++, FV === VV && (fI((() => LV(jI[8], jI[10]))) && (GV = jI[10]), FV = jI[1]);
-               for (var iV = arguments[jI[0]], lV = new Array(iV), fV = jI[1]; fV < iV; fV++) lV[fV] = arguments[fV];
-               return (jI[1], hl[jI[70]])(kV, this, lV)
+               "sGk2RmP" in nI && function(...ii) {
+                 var ui;
+                 VI(ii[jI[0]] = jI[2], ui = function(...ii) {
+                   VI(ii[jI[0]] = jI[1], this.capacity = ii[jI[2]], this.length = jI[2], this.map = {}, this.head = jI[8], this.tail = jI[8])
+                 }, ui.prototype.get = function(...ii) {
+                   var ui;
+                   return VI(ii[jI[0]] = jI[1], ui = this.map[ii[jI[2]]]), ui ? (this.remove(ui), this.insert(ui.key, ui.val), ui.val) : -jI[1]
+                 }, ui.prototype.put = function(...ii) {
+                   VI(ii[jI[0]] = jI[3], this.map[ii[jI[2]]] ? (this.remove(this.map[ii[jI[2]]]), this.insert(ii[jI[2]], ii[jI[1]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(ii[jI[2]], ii[jI[1]])) : (this.insert(ii[jI[2]], ii[jI[1]]), this.length++))
+                 }, ui.prototype.remove = function(...ii) {
+                   VI(ii[jI[0]] = jI[1], ii[jI[1]] = ii[jI[2]].prev, ii[-jI[67]] = ii[jI[2]].next), ii[-jI[67]] && (ii[-jI[67]].prev = ii[jI[1]]), ii[jI[1]] && (ii[jI[1]].next = ii[-jI[67]]), this.head === ii[jI[2]] && (this.head = ii[-jI[67]]), this.tail === ii[jI[2]] && (this.ta … [truncated]
+                 }, ui.prototype.insert = function(...ii) {
+                   VI(ii[jI[0]] = jI[3], ii[jI[68]] = new List(ii[jI[2]], ii[jI[1]]), this.tail ? (this.tail.next = ii[jI[68]], ii[jI[68]].prev = this.tail, this.tail = ii[jI[68]]) : (this.tail = ii[jI[68]], this.head = ii[jI[68]]), this.map[ii[jI[2]]] = ii[jI[68]])
+                 }, console.log(ui))
+               }(), ii[jI[1]]++, ii[jI[1]] === ui && (OI((() => Di(jI[19], jI[20]))) && (ii[jI[69]] = jI[20]), ii[jI[1]] = jI[2]);
+               for (var ei = arguments[jI[0]], Ri = new Array(ei), Wi = jI[2]; Wi < ei; Wi++) Ri[Wi] = arguments[Wi];
+ ... (1 more added lines; see GitHub link above)
```

#### 617. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6687-L6699` → after: `L6680-L6834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6680-L6834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6680-L6834) · [Before (L6687-L6699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6687-L6699)

```diff
-             TextDecoder[jI[74] + jI[75]][jI[76]] = iV
-           })), () => GV ? jI[5] : yI((() => TextDecoder[jI[74] + jI[75]][jI[76]] !== iV ? jI[9] : jI[1]))
-         })() : () => yI((() => NV[jI[88] + jI[89]]())),
-         bV = (jI[1], LF[jI[84]])(),
-         hV = (jI[1], hl[jI[60]])(jI[11]),
-         QV = (jI[1], hl[jI[60]])(jI[11]);
-       let VG = jI[1],
-         GG = jI[1],
-         FG = jI[1];
-       const kG = (jI[1], hl[jI[60]])(jI[11]),
-         iG = (jI[1], hl[jI[60]])(jI[11]);
-       let lG = jI[11],
-         fG = (jI[1], hl[jI[60]])(jI[11]);
+             TextDecoder[jI[70] + jI[71]][jI[72]] = ei
+           })), () => {
+             if (ii[jI[69]]) {
+               function Ui(...ii) {
+                 VI(ii[jI[0]] = jI[2], ii[-jI[100]] = function(...ii) {
+                   function Ui(...ii) {
+                     return ii[jI[0]] = jI[3], mi(Ri(li(ii[jI[2]]), li(ii[jI[1]])))
+                   }
+ 
+                   function ei(...ii) {
+                     return ii[jI[0]] = jI[4],
+                       function(...ii) {
+                         var ui, Ui, ei, Ri;
+                         for (VI(ii[jI[0]] = jI[3], ii[jI[3]] = ii[jI[1]].length, ii[jI[4]] = Array()), ii[jI[23]] = Array(Math.ceil(ii[jI[2]].length / jI[3])), ui = jI[2]; ui < ii[jI[23]].length; ui++) ii[jI[23]][ui] = ii[jI[2]].charCodeAt(ui * jI[3]) << jI[73] | ii[jI[2]].charCo … [truncated]
+                         for (; ii[jI[23]].length > jI[2];) {
+                           for (VI(Ri = Array(), ei = jI[2]), ui = jI[2]; ui < ii[jI[23]].length; ui++) VI(ei = (ei << jI[74]) + ii[jI[23]][ui], Ui = Math.floor(ei / ii[jI[3]]), ei -= Ui * ii[jI[3]]), (Ri.length > jI[2] || Ui > jI[2]) && (Ri[Ri.length] = Ui);
+ ... (139 more added lines; see GitHub link above)
```

#### 618. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6701` → after: `L6836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6836) · [Before (L6701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6701)

```diff
-           eI(VV[jI[0]] = jI[5], hV[VG] = VV[jI[1]], QV[VG] = VV[jI[4]], VG++)
+           VI(ii[jI[0]] = jI[3], iu[Uu] = ii[jI[2]], uu[Uu] = ii[jI[1]], Uu++)
```

#### 619. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6703-L6705` → after: `L6838-L6840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6838-L6840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6838-L6840) · [Before (L6703-L6705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6703-L6705)

```diff
-         yG = (...VV) => (eI(VV[jI[0]] = jI[4], VV[-jI[25]] = jI[6]), (VV[-jI[25]] = (QV[VV[jI[1]]] ? iG : kG)[hV[VV[jI[1]]]]) !== jI[11] && VV[-jI[25]] !== void jI[1] ? VV[-jI[25]] : -jI[4]),
-         IG = (jI[1], hl[jI[14]])("d2lvNjQz"),
-         dG = (jI[1], hl[jI[14]])("amtsa2plZndu"),
+         vu = (...ii) => (VI(ii[jI[0]] = jI[1], ii[jI[103]] = jI[12]), (ii[jI[103]] = (uu[ii[jI[2]]] ? mu : Wu)[iu[ii[jI[2]]]]) !== jI[8] && ii[jI[103]] !== void jI[2] ? ii[jI[103]] : -jI[1]),
+         Su = (jI[2], Xm[jI[13]])("d2lvNjQz"),
+         Pu = (jI[2], Xm[jI[13]])("amtsa2plZndu"),
```

#### 620. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6707-L6709` → after: `L6842-L6844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6842-L6844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6842-L6844) · [Before (L6707-L6709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6707-L6709)

```diff
-           [(jI[1], hl[jI[14]])("aW9qZndlODNq"), "2"],
-           [(jI[1], hl[jI[14]])("a3Bq"), "4"],
-           [(jI[1], hl[jI[14]])("dXJocmZm"), "5"]
+           [(jI[2], Xm[jI[13]])("aW9qZndlODNq"), "2"],
+           [(jI[2], Xm[jI[13]])("a3Bq"), "4"],
+           [(jI[2], Xm[jI[13]])("dXJocmZm"), jI[104]]
```

#### 621. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6712-L6713` → after: `L6847-L6848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6847-L6848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6847-L6848) · [Before (L6712-L6713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6712-L6713)

```diff
-           [(jI[1], hl[jI[14]])(jI[79] + jI[77]), jI[78]],
-           [(jI[1], hl[jI[14]])(jI[79] + "w="), "o"]
+           [(jI[2], Xm[jI[13]])(jI[106] + jI[105]), jI[126]],
+           [(jI[2], Xm[jI[13]])(jI[106] + "w="), jI[107]]
```

#### 622. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6715-L6717` → after: `L6850-L6852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6850-L6852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6850-L6852) · [Before (L6715-L6717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6715-L6717)

```diff
-         LG = (jI[1], hl[jI[14]])("eTR5bnM="),
-         jG = (jI[1], hl[jI[14]])("aHRleWpldA=="),
-         RG = (jI[1], hl[jI[14]])("c2RmbGpneGxmY2pr"),
+         Xu = (jI[2], Xm[jI[13]])("eTR5bnM="),
+         Qu = (jI[2], Xm[jI[13]])("aHRleWpldA=="),
+         zu = (jI[2], Xm[jI[13]])("c2RmbGpneGxmY2pr"),
```

#### 623. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6719-L6723` → after: `L6854-L6858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6854-L6858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6854-L6858) · [Before (L6719-L6723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6719-L6723)

```diff
-           [(jI[1], hl[jI[14]])("a3NhZmR1"), jI[80]],
-           [(jI[1], hl[jI[14]])("ZGZnYWFzZGFz"), jI[70]],
-           [RG, jI[81]],
-           [(jI[1], hl[jI[14]])("bGFzZWRraGFz"), "u"],
-           [(jI[1], hl[jI[14]])("cW16ZjhrM24="), jI[3]]
+           [(jI[2], Xm[jI[13]])("a3NhZmR1"), jI[47]],
+           [(jI[2], Xm[jI[13]])("ZGZnYWFzZGFz"), jI[13]],
+           [zu, jI[42]],
+           [(jI[2], Xm[jI[13]])("bGFzZWRraGFz"), "u"],
+           [(jI[2], Xm[jI[13]])("cW16ZjhrM24="), jI[16]]
```

#### 624. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6726-L6728` → after: `L6861-L6863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6861-L6863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6861-L6863) · [Before (L6726-L6728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6726-L6728)

```diff
-           [LG, jI[61]],
-           [jG, jI[97]],
-           [(jI[1], hl[jI[14]])("bmI3ZnEy"), jI[2]]
+           [Xu, jI[125]],
+           [Qu, jI[119]],
+           [(jI[2], Xm[jI[13]])("bmI3ZnEy"), jI[24]]
```

#### 625. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6730-L6731` → after: `L6865-L6866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6865-L6866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6865-L6866) · [Before (L6730-L6731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6730-L6731)

```diff
-         YG = (jI[1], hl[jI[14]])("bGtxM20="),
-         wG = (jI[1], hl[jI[14]])("bWtxN3" + jI[77]),
+         su = (jI[2], Xm[jI[13]])("bGtxM20="),
+         Ou = (jI[2], Xm[jI[13]])("bWtxN3" + jI[105]),
```

#### 626. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6734` → after: `L6869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6869) · [Before (L6734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6734)

```diff
-           VV[jI[0]] = jI[1];
+           ii[jI[0]] = jI[2];
```

#### 627. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6736` → after: `L6871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6871) · [Before (L6736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6736)

```diff
-             return VV[jI[3]] = jI[6], (VV[jI[3]] = iV[(jI[1], hl[jI[14]])("V2ViU29ja2V0")]) === jI[11] || VV[jI[3]] === void jI[1] ? void jI[1] : VV[jI[3]][jI[74] + jI[75]]
+             return ii[jI[16]] = jI[12], (ii[jI[16]] = Ri[(jI[2], Xm[jI[13]])("V2ViU29ja2V0")]) === jI[8] || ii[jI[16]] === void jI[2] ? void jI[2] : ii[jI[16]][jI[70] + jI[71]]
```

#### 628. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6738` → after: `L6873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6873) · [Before (L6738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6738)

```diff
-             return jI[6]
+             return jI[12]
```

#### 629. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6741-L6743` → after: `L6876-L6878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6876-L6878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6876-L6878) · [Before (L6741-L6743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6741-L6743)

```diff
-         tG = ["send", "close", "addEventListener", "removeEventListener", jI[86] + jI[85] + jI[81]],
-         qG = ["onmessage", "onopen", "onclos" + jI[20], "onerro" + jI[80]];
-       let AG = jI[8];
+         qu = ["send", "close", "addEventListener", "removeEventListener", jI[112] + jI[111] + jI[42]],
+         hu = ["onmessage", "onopen", "onclos" + jI[6], "onerro" + jI[47]];
+       let gu = jI[19];
```

#### 630. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6745` → after: `L6880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6880) · [Before (L6745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6745)

```diff
-           VV[jI[0]] = jI[1];
+           ii[jI[0]] = jI[2];
```

#### 631. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6747-L6753` → after: `L6882-L6888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6882-L6888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6882-L6888) · [Before (L6747-L6753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6747-L6753)

```diff
-           FV === jI[11] || AG || (AG = oV((() => {
-             if (OG !== jI[6] && (jI[1], hl.ab)(FV) !== OG) return jI[10];
-             for (let VV = jI[1]; VV < tG[jI[0]]; VV++)
-               if ((jI[1], hl[jI[70]])(hl[jI[71]], FV, [tG[VV]])) return jI[10];
-             for (let VV = jI[1]; VV < qG[jI[0]]; VV++)
-               if (FV[qG[VV]] !== jI[11] && FV[qG[VV]] !== jI[6]) return jI[10];
-             return jI[8]
+           Ui === jI[8] || gu || (gu = si((() => {
+             if (Tu !== jI[12] && (jI[2], Xm[jI[108]])(Ui) !== Tu) return jI[20];
+             for (let ii = jI[2]; ii < qu[jI[0]]; ii++)
+               if ((jI[2], Xm[jI[60]])(Xm[jI[61]], Ui, [qu[ii]])) return jI[20];
+             for (let ii = jI[2]; ii < hu[jI[0]]; ii++)
+               if (Ui[hu[ii]] !== jI[8] && Ui[hu[ii]] !== jI[12]) return jI[20];
+             return jI[19]
```

#### 632. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6756-L6760` → after: `L6891-L6895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6891-L6895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6891-L6895) · [Before (L6756-L6760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6756-L6760)

```diff
-         cG = (jI[1], hl[jI[14]])("RXZlbnQ=");
-       let pG = ik[jI[83]][jI[101]],
-         aG = jI[1];
-       const BG = () => aG++ === jI[7] ? (aG = jI[1], LV(jI[8]) ? ik[jI[84]].CheckFuncHit : jI[1]) : jI[1],
-         mG = (jI[1], hl[jI[60]])(jI[11]),
+         ku = (jI[2], Xm[jI[13]])("RXZlbnQ=");
+       let ju = ve[jI[109]][jI[130]],
+         nu = jI[2];
+       const Vu = () => nu++ === jI[25] ? (nu = jI[2], Di(jI[19]) ? ve[jI[110]].CheckFuncHit : jI[2]) : jI[2],
+         Hu = (jI[2], Xm[jI[47]])(jI[8]),
```

#### 633. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6762-L6764` → after: `L6897-L6899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6897-L6899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6897-L6899) · [Before (L6762-L6764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6762-L6764)

```diff
-       for (let yV = jI[1]; yV < DG; yV++) {
-         const VV = (jI[1], hl[jI[70]])(hl.qb, kV, [yV]);
-         mG[yV] = VV >= 99 && VV <= 122 ? VV : jI[1]
+       for (let Gi = jI[2]; Gi < Eu; Gi++) {
+         const ii = (jI[2], Xm[jI[60]])(Xm.gb, ei, [Gi]);
+         Hu[Gi] = ii >= 99 && ii <= 122 ? ii : jI[2]
```

#### 634. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6767` → after: `L6902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6902) · [Before (L6767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6767)

```diff
-           return VV[jI[0]] = jI[5], typeof VV[jI[1]] === jI[68] + jI[69] && (jI[1], hl[jI[70]])(hl.fb, VV[jI[4]], [(GV = VV[jI[1]], (0, hl.s)(hl.J, GV, []))]) !== jI[11];
+           return ii[jI[0]] = jI[3], typeof ii[jI[2]] === jI[58] + jI[59] && (jI[2], Xm[jI[60]])(Xm.Y, ii[jI[1]], [(ui = ii[jI[2]], (0, Xm.k)(Xm.y, ui, []))]) !== jI[8];
```

#### 635. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6773-L6775` → after: `L6908-L6910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6908-L6910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6908-L6910) · [Before (L6773-L6775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6773-L6775)

```diff
-           [XI["Dispat" + jI[85] + jI[81]], () => !CG(EventTarget[jI[74] + jI[75]][jI[86] + jI[85] + jI[81]], UG)],
-           [XI.PerformanceNow, () => !CG(performance[jI[87]], JG)],
-           [XI.DateNow, () => !CG(Date[jI[87]], JG)]
+           [gI["Dispat" + jI[111] + jI[42]], () => !fu(EventTarget[jI[70] + jI[71]][jI[112] + jI[111] + jI[42]], Nu)],
+           [gI.PerformanceNow, () => !fu(performance[jI[113]], yu)],
+           [gI["DateNo" + jI[133]], () => !fu(Date[jI[113]], yu)]
```

#### 636. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6777-L6779` → after: `L6912-L6914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6912-L6914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6912-L6914) · [Before (L6777-L6779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6777-L6779)

```diff
-         uG = (jI[1], hl[jI[60]])(jI[11]);
-       let rG = jI[1];
-       const ZG = (jI[1], hl[jI[60]])(jI[11]),
+         cu = (jI[2], Xm[jI[47]])(jI[8]);
+       let ou = jI[2];
+       const Fu = (jI[2], Xm[jI[47]])(jI[8]),
```

#### 637. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6782-L6783` → after: `L6917-L6918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6917-L6918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6917-L6918) · [Before (L6782-L6783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6782-L6783)

```diff
-             eI(VV[jI[0]] = jI[1], VV[jI[20]] = jI[11]);
-             const GV = fI((() => (VV[jI[20]] = MV(jI[10]), VV[jI[20]] !== jI[11])));
+             VI(ii[jI[0]] = jI[2], ii[-jI[115]] = jI[8]);
+             const ui = OI((() => (ii[-jI[115]] = Pi(jI[20]), ii[-jI[115]] !== jI[8])));
```

#### 638. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6785` → after: `L6920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/wasmPlay.js#L6920) · [Before (L6785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/wasmPlay.js#L6785)

```diff
-             return VV[jI[20]] !== jI[11] && jV === jI[11] && (FV = VV[jI[20]][jI[33]], kV = VV[jI[20]][jI[34]], jV = My(sy(FV, kV))), GV
+             return ii[-jI[115]] !== jI[8] && Zi === jI[8] && (Ui = ii[-jI[115]][jI[31]], ei = ii[-jI[115]][jI[32]], Zi = rG(II(Ui, ei))), ui
```
