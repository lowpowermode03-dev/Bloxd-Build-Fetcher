# Changed — Bundle Modifications Report (Part 039 / 123)

- **Updated at**: `2026-12-28T01:01 JST`
- **Part**: `39 / 123` (**340** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 038](part-038.md) · [Part 040 →](part-040.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/307.js` (bh5xp.f7492d1c → vulf6.a745cd61 · continued)

- **File**: `bundles/bloxd.io/chunks/js/307.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a)

#### 16. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L95` → after: `L783-L801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L783-L801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L783-L801) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L95)

```diff
-       gt() && Nt.workerStartedMs < 0 && (Nt.workerStartedMs = performance.now())
+       return (0, sZ.h)().catch((() => null))
+     }
+ 
+     function rZ(ZZ, fZ, QZ) {
+       return NZ(ZZ, (async () => {
+         var ZZ;
+         const QZ = await yZ(),
+           aZ = null === QZ ? null : fZ(QZ),
+           sZ = null !== (ZZ = null === aZ || void 0 === aZ ? void 0 : aZ.slice(aZ.lastIndexOf("/") + 1)) && void 0 !== ZZ ? ZZ : null;
+         return "Player_Atlas" === sZ ? null : sZ
+       }), QZ)
+     }
+     async function NZ(ZZ, fZ, QZ) {
+       if (null !== ZZ) {
+         const QZ = await fZ(),
+           aZ = null === QZ ? null : ZZ.textureUrl(QZ);
+ ... (3 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L97` → after: `L803-L826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L803-L826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L803-L826) · [Before (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L97)

```diff
-     let nt = null;
+     const gZ = 0;
+ 
+     function IZ(ZZ) {
+       const fZ = [aZ.e.ArmourAtlas, aZ.e.LifeformAtlas, aZ.e.GroupAtlas, aZ.e.BlockImage, aZ.e.Particle];
+       ZZ.reload(fZ, (ZZ => {
+         switch (ZZ.kind) {
+           case aZ.e.Particle:
+             return ZZ.index === aZ.h.Item;
+           case aZ.e.LifeformAtlas:
+             return ZZ.word !== gZ;
+           default:
+             return !0
+         }
+       }))
+     }
+   },
+ ... (8 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L100` → after: `L829-L831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L829-L831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L829-L831) · [Before (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L100)

```diff
-       return nt
+       rZ((() => {
+         window.location.reload()
+       }))
```

#### 19. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L104-L106` → after: `L835-L868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L835-L868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L835-L868) · [Before (L104-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L104-L106)

```diff
-       return {
-         ...Nt
-       }
+       return new Promise((() => {}))
+     }
+ 
+     function pZ(ZZ) {
+       rZ((() => {
+         window.location.replace(ZZ(window.location.href))
+       }))
+     }
+ 
+     function yZ(ZZ) {
+       Promise.resolve().then((() => QZ(128))).then((fZ => {
+         let {
+           currentUrl: QZ
+         } = fZ;
+         pZ((() => QZ.mergeSearchParamsInto(ZZ)))
+       }), (() => {
+ ... (18 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L115` → after: `L871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L871) · [Before (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L115)

```diff
-   44262: (tt, rt, Bt) => {
+   42087: (ZZ, fZ, QZ) => {
```

#### 21. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L117` → after: `L873-L877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L873-L877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L873-L877) · [Before (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L117)

```diff
-       e: () => qt,
+       A: () => LZ,
+       B: () => cZ,
+       F: () => AZ,
+       d: () => dZ,
+       h: () => oZ,
```

#### 22. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L120-L123` → after: `L880-L884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L880-L884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L880-L884) · [Before (L120-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L120-L123)

```diff
-       n: () => At,
-       o: () => Pt,
-       s: () => ct,
-       w: () => yt
+       m: () => JZ,
+       q: () => bZ,
+       r: () => nZ,
+       u: () => EZ,
+       y: () => SZ
```

#### 23. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L125-L140` → after: `L886-L895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L886-L895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L886-L895) · [Before (L125-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L125-L140)

```diff
-     var kt = Bt(831),
-       St = Bt(112);
-     const Nt = new(Bt(41667).e)(new URL(Bt.p + Bt.u(2), Bt.b), {
-       name: "blockIconWorker",
-       type: "module"
-     });
-     var gt = Bt(1110),
-       Lt = Bt(3001),
-       Yt = Bt(44268),
-       Dt = Bt(44270);
-     const dt = 1e4,
-       xt = 3e4,
-       nt = 2e3,
-       Ut = 1e4;
-     let Mt = null,
-       it = null,
+     var aZ = QZ(7599);
+     const sZ = 30,
+       GZ = 4,
+       pZ = 10,
+       yZ = 5,
+       rZ = 3;
+     let NZ = 0,
+       gZ = [],
+       IZ = !1,
+       CZ = !1,
```

#### 24. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L144-L150` → after: `L898-L901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L898-L901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L898-L901) · [Before (L144-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L144-L150)

```diff
-       Zt = 0;
-     const Xt = new Map;
-     let Qt = null;
-     const wt = new Map,
-       ht = new Map,
-       Ot = new Map,
-       jt = new Map;
+       uZ = Number.NEGATIVE_INFINITY,
+       qZ = [],
+       zZ = [],
+       hZ = [];
```

#### 25. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L152-L161` → after: `L903-L908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L903-L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L903-L908) · [Before (L152-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L152-L161)

```diff
-     function Pt(tt) {
-       const rt = new Promise(((rt, Bt) => {
-         const kt = new Image;
-         kt.crossOrigin = "anonymous", kt.fetchPriority = "high", kt.onload = () => {
-           rt(kt)
-         }, kt.onerror = () => {
-           Bt(new Error(`A block icon's texture did not load: ${tt.slice(0,100)}`))
-         }, kt.src = tt
-       }));
-       return (0, Lt.g)(rt)
+     function oZ() {
+       0 === NZ && (IZ = !1, CZ = !1, KZ = null, vZ = !1), NZ++;
+       let ZZ = !1;
+       return () => {
+         ZZ || (ZZ = !0, NZ--)
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L164-L171` → after: `L911-L922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L911-L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L911-L922) · [Before (L164-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L164-L171)

```diff
-     function ct(tt) {
-       let rt = jt.get(tt);
-       if (void 0 === rt) {
-         rt = (0, gt.i)(Pt(tt), Ut, "the block atlas sheet timed out"), jt.set(tt, rt);
-         const Bt = () => {
-           jt.delete(tt)
-         };
-         rt.then(Bt, Bt)
+     function nZ() {
+       var ZZ;
+       let fZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sZ,
+         QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       NZ + gZ.length === 0 && (IZ = !1);
+       const aZ = {
+         fps: fZ,
+         costAware: null !== (ZZ = QZ.costAware) && void 0 !== ZZ && ZZ
+       };
+       return aZ.costAware && !gZ.some(eZ) && (zZ = []), gZ.push(aZ), () => {
+         const ZZ = gZ.indexOf(aZ);
+         ZZ >= 0 && gZ.splice(ZZ, 1)
```

#### 27. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L177-L180` → after: `L927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L927) · [Before (L177-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L177-L180)

```diff
-       var rt, Bt;
-       Kt || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${tt}`), Kt = !0, null === (rt = Mt) || void 0 === rt || rt.terminate(), Mt = null, it = null, wt.clear(), Ot.clear(), ht.clear();
-       for (const kt of Xt.values()) kt(null);
-       Xt.clear(), null === (Bt = Qt) || void 0 === Bt || Bt()
+       ZZ && !CZ && (CZ = !0, KZ = performance.now())
```

#### 28. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L184` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L931) · [Before (L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L184)

```diff
-       return null !== it
+       return KZ
```

#### 29. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L187-L220` → after: `L934-L935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L934-L935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L934-L935) · [Before (L187-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L187-L220)

```diff
-     function yt() {
-       return (0, Dt.f)(), Wt ??= async function() {
-         if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
-         if ("page" === kt.d.ios_icon_worker_v1 && (0, St.isWebKit)()) return;
-         try {
-           Mt = await async function() {
-             return await Nt.ready(), Nt.start()
-           }()
-         } catch (Lt) {
-           return void bt(`did not start (${String(Lt)})`)
-         }
-         let tt = () => {};
-         const rt = new Promise((rt => {
-           tt = rt
-         }));
-         Mt.onmessage = rt => {
- ... (18 more removed lines; see GitHub link above)
+     function bZ(ZZ) {
+       vZ = ZZ
```

#### 30. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L224-L233` → after: `L939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L939) · [Before (L224-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L224-L233)

```diff
-       if (null !== Qt || 0 === Xt.size) return;
-       const tt = new Promise((tt => {
-           Qt = tt
-         })),
-         rt = `did not answer in ${dt/1e3} s`;
-       (0, gt.i)(tt, dt, rt).then((() => {
-         Qt = null, Ft()
-       }), (() => {
-         Qt = null, bt(rt)
-       }))
+       return vZ
```

#### 31. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L236-L238` → after: `L942-L943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L942-L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L942-L943) · [Before (L236-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L236-L238)

```diff
-     function pt(tt, rt) {
-       let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-       tt.postMessage(rt, Bt)
+     function WZ(ZZ) {
+       IZ = ZZ
```

#### 32. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L241-L253` → after: `L946-L947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L946-L947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L946-L947) · [Before (L241-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L241-L253)

```diff
-     function st(tt, rt, Bt) {
-       let kt = tt.get(rt);
-       return void 0 === kt && (kt = Bt(), kt.catch((() => {
-         tt.get(rt) === kt && tt.delete(rt)
-       })), tt.set(rt, kt)), kt
-     }
-     async function Ct(tt, rt, Bt) {
-       try {
-         const kt = await createImageBitmap(rt);
-         pt(tt, Bt(kt), [kt])
-       } catch (kt) {
-         bt(`could not take an image (${String(kt)})`)
-       }
+     function SZ() {
+       return NZ > 0
```

#### 33. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L256-L299` → after: `L950-L955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L950-L955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L950-L955) · [Before (L256-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L256-L299)

```diff
-     function Vt(tt, rt) {
-       const Bt = (0, Yt.f)(rt);
-       return st(wt, Bt, (async () => {
-         if ("string" !== typeof rt) try {
-           return void await
-           function(tt, rt) {
-             let {
-               sheetUrl: Bt,
-               key: kt,
-               top: St,
-               size: Nt
-             } = rt, gt = Ot.get(Bt);
-             if (void 0 === gt) {
-               const rt = [];
-               gt = {
-                 cells: rt,
- ... (28 more removed lines; see GitHub link above)
+     function LZ(ZZ) {
+       if ((0, aZ.c)(ZZ), NZ + gZ.length > 0) {
+         const fZ = MZ() ? zZ.length < rZ ? 0 : Math.min(...zZ) : 0;
+         if (IZ || ZZ - uZ < function(ZZ, fZ) {
+             return Math.max(1e3 / ZZ, pZ * fZ)
+           }(Math.min(NZ > 0 ? sZ : 1 / 0, ...gZ.map((ZZ => ZZ.fps))), fZ) - GZ) return !1
```

#### 34. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L302-L308` → after: `L959-L961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L959-L961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L959-L961) · [Before (L302-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L302-L308)

```diff
-     async function ut(tt, rt) {
-       yt();
-       const Bt = it;
-       if (null === Bt) return null;
-       if (await tt(Bt), it !== Bt) return null;
-       const kt = await Jt(Bt, rt);
-       return "drawn" === (null === kt || void 0 === kt ? void 0 : kt.type) ? kt.url : null
+ 
+     function eZ(ZZ) {
+       return ZZ.costAware
```

#### 35. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L311-L315` → after: `L964-L965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L964-L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L964-L965) · [Before (L311-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L311-L315)

```diff
-     function Jt(tt, rt, Bt) {
-       const kt = ++Zt;
-       return new Promise((St => {
-         Xt.set(kt, St), pt(tt, rt(kt), Bt), Ft()
-       }))
+     function MZ() {
+       return 0 === NZ && gZ.length > 0 && gZ.every(eZ)
```

#### 36. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L317-L344` → after: `L967-L974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L967-L974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L967-L974) · [Before (L317-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L317-L344)

```diff
-     async function At(tt, rt, Bt) {
-       const kt = yt();
-       if (Kt) return "no_worker";
-       if (ft > 0) return "late";
-       let St = !1;
-       const Nt = (async () => {
-         var Nt;
-         if (null === it && await kt, null === it || St) return "no_worker";
-         const gt = tt.slice(),
-           Lt = await Jt(it, (tt => ({
-             type: "levels",
-             id: tt,
-             png: gt,
-             flipY: rt,
-             bleed: Bt
-           })), [gt.buffer]);
- ... (12 more removed lines; see GitHub link above)
+ 
+     function XZ() {
+       const ZZ = {
+         draws: 0,
+         costMs: 0,
+         maxMs: 0
+       };
+       return hZ.push(ZZ), () => (hZ = hZ.filter((fZ => fZ !== ZZ)), ZZ)
```

#### 37. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L347-L365` → after: `L977-L980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L977-L980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L977-L980) · [Before (L347-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L347-L365)

```diff
-     function qt(tt, rt, Bt) {
-       return ut((rt => Promise.all([tt.top, tt.left, tt.right].map((tt => Vt(rt, tt))))), (kt => {
-         const {
-           top: St,
-           left: Nt,
-           right: gt,
-           itemType: Lt
-         } = tt;
-         return {
-           type: "draw",
-           id: kt,
-           top: (0, Yt.f)(St),
-           left: (0, Yt.f)(Nt),
-           right: (0, Yt.f)(gt),
-           itemType: Lt,
-           size: rt,
- ... (3 more removed lines; see GitHub link above)
+     function dZ(ZZ) {
+       return qZ.push(ZZ), () => {
+         qZ = qZ.filter((fZ => fZ !== ZZ))
+       }
```

#### 38. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L368-L388` → after: `L983-L993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L983-L993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L983-L993) · [Before (L368-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L368-L388)

```diff
-     function zt(tt, rt, Bt, kt) {
-       return ut((Bt => function(tt, rt, Bt) {
-         return st(ht, rt, (async () => {
-           const {
-             texture: kt,
-             ...St
-           } = await Bt();
-           await Ct(tt, await Pt(kt), (tt => ({
-             type: "model",
-             name: rt,
-             bitmap: tt,
-             geometry: St
-           })))
-         }))
-       }(Bt, tt, rt)), (rt => ({
-         type: "drawModel",
- ... (5 more removed lines; see GitHub link above)
+     function EZ(ZZ) {
+       MZ() && (zZ.push(ZZ), zZ.length > yZ && zZ.shift());
+       for (const aZ of hZ) aZ.draws++, aZ.costMs += ZZ, aZ.maxMs = Math.max(aZ.maxMs, ZZ);
+       if (0 === qZ.length) return;
+       const fZ = qZ;
+       qZ = [];
+       for (const aZ of fZ) try {
+         aZ()
+       } catch (QZ) {
+         console.warn("[bloxd-previews] an after-draw callback threw", QZ)
+       }
```

#### 39. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L391` → after: `L996`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L996) · [Before (L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L391)

```diff
-   41667: (tt, rt, Bt) => {
+   44799: (ZZ, fZ, QZ) => {
```

#### 40. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L395-L403` → after: `L1000-L1002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1000-L1002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L1000-L1002) · [Before (L395-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L395-L403)

```diff
-     const kt = {
-       wait: function(tt) {
-         return new Promise((rt => {
-           setTimeout(rt, tt)
-         }))
-       },
-       stallMs: 2e4
-     };
-     class St {
+     var aZ = QZ(44805),
+       sZ = QZ(44795);
+     const GZ = new class {
```

#### 41. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L405-L412` → after: `L1004-L1020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1004-L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L1004-L1020) · [Before (L405-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L405-L412)

```diff
-         let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-           Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kt;
-         this.url = tt, this.options = rt, this.timing = Bt, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = tt
-       }
-       ready() {
-         if (null === this.fetched) {
-           const tt = new AbortController;
-           this.fetchAbort = tt, this.fetched = this.fetchWithRetries(tt.signal).then((rt => (this.fetchAbort === tt && (this.fetchAbort = null), rt)))
+         this.pack = ZZ, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, ZZ.onWanted((() => {
+           this.release()
+         }))
+       }
+       setGame(ZZ) {
+         if (void 0 === ZZ && null !== this.hold) return void(this.endedWhileHeld = !0);
+         this.hold = null, this.endedWhileHeld = !1;
+         const fZ = this.inGame();
+         if (this.game = ZZ, this.update(), this.inGame() !== fZ)
+           for (const QZ of this.gameListeners) QZ()
+       }
+       inGame() {
+         return void 0 !== this.game
+       }
+       onGameChange(ZZ) {
+         return this.gameListeners.add(ZZ), () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L416-L417` → after: `L1023-L1026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1023-L1026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L1023-L1026) · [Before (L416-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L416-L417)

```diff
-       cancel() {
-         null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
+       unwantedLeave(ZZ) {
+         ZZ && void 0 !== this.game ? this.hold = {
+           game: this.game
+         } : this.release()
```

#### 43. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L419-L420` → after: `L1028-L1029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1028-L1029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L1028-L1029) · [Before (L419-L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L419-L420)

```diff
-       forgetFailedFetch() {
-         this.fetched = null
+       rejoinHold() {
+         return this.hold
```

#### 44. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L422-L423` → after: `L1031-L1032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1031-L1032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L1031-L1032) · [Before (L422-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L422-L423)

```diff
-       get href() {
-         return this.url.href
+       releaseHold(ZZ) {
+         null !== ZZ && ZZ === this.hold && this.release()
```

#### 45. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L425-L426` → after: `L1034-L1037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1034-L1037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L1034-L1037) · [Before (L425-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L425-L426)

```diff
-       start() {
-         return new Worker(this.scriptUrl, this.options)
+       release() {
+         if (null === this.hold) return;
+         const ZZ = this.endedWhileHeld;
+         this.hold = null, this.endedWhileHeld = !1, ZZ && this.setGame(void 0)
```

#### 46. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L428-L434` → after: `L1039-L1040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1039-L1040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L1039-L1040) · [Before (L428-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L428-L434)

```diff
-       async fetchWithRetries(tt) {
-         for (let rt = 0;; rt++) {
-           const Bt = new URL(this.url);
-           if (rt > 0 && Bt.searchParams.set("cache-bust", `${Date.now()}-${rt}`), await this.fetchWhole(Bt, tt)) return this.scriptUrl = Bt, !0;
-           if (rt >= 3 || tt.aborted) return !1;
-           if (await this.timing.wait(500 * 2 ** rt), tt.aborted) return !1
-         }
+       setSettled(ZZ) {
+         this.settle = ZZ, this.update()
```

#### 47. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L436-L469` → after: `L1042-L1043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1042-L1043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L1042-L1043) · [Before (L436-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L436-L469)

```diff
-       async fetchWhole(tt, rt) {
-         const Bt = new AbortController;
-         let kt;
-         const St = () => {
-             clearTimeout(kt), kt = setTimeout((() => {
-               Bt.abort()
-             }), this.timing.stallMs)
-           },
-           Nt = () => {
-             Bt.abort()
-           };
-         rt.addEventListener("abort", Nt, {
-           once: !0
-         }), St();
-         try {
-           var gt;
- ... (18 more removed lines; see GitHub link above)
+       update() {
+         void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, aZ.d)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
```

#### 48. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L471` → after: `L1045-L1060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1045-L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L1045-L1060) · [Before (L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L471)

```diff
-     }
+     }(sZ.e)
+   },
+   44789: ZZ => {
+     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
+   },
+   44772: ZZ => {
+     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
+   },
+   44779: ZZ => {
+     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
+   },
+   44769: ZZ => {
+     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
+   },
+   44784: ZZ => {
+     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/308.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/308.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e)

#### 1. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4-L6` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/308.js#L4-L10) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/308.js#L4-L6)

```diff
-   41675: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       rasterNametag: () => gt
+   44747: (ZZ, fZ, QZ) => {
+     function aZ(ZZ) {
+       return "string" === typeof ZZ ? ZZ : ZZ.key
+     }
+     QZ.d(fZ, {
+       b: () => sZ,
+       d: () => aZ
```

#### 2. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L8-L33` → after: `L12-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L12-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/308.js#L12-L38) · [Before (L8-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/308.js#L8-L33)

```diff
-     var kt = Bt(41681),
-       St = Bt(41685),
-       Nt = Bt(41770);
-     async function gt(tt) {
-       var rt;
-       await Nt.l.load();
-       const Bt = {
-           name: tt.name,
-           info: null,
-           colour: null !== (rt = tt.nameColour) && void 0 !== rt ? rt : "default",
-           ranks: tt.ranks,
-           effects: [],
-           health: null,
-           ud: null,
-           hideNameSeed: null,
-           player: !tt.isYou && void 0 === tt.relation
- ... (10 more removed lines; see GitHub link above)
+     class sZ {
+       constructor(ZZ, fZ) {
+         this.layout = fZ, this.layers = new Map;
+         const QZ = ZZ.split("\n"),
+           aZ = fZ.imagesPerAtlas.reduce(((ZZ, fZ) => ZZ + fZ), 0);
+         QZ.length === aZ && fZ.blockAtlasUrls.length === fZ.imagesPerAtlas.length ? QZ.forEach(((ZZ, fZ) => {
+           this.layers.set(ZZ, fZ)
+         })) : console.warn(`[blockIcon] icons draw from texture files: ${QZ.length} texture names for the built atlas's ${aZ} layers`)
+       }
+       cell(ZZ, fZ) {
+         const QZ = this.layers.get(ZZ);
+         if (void 0 === QZ) return null;
+         const {
+           blockAtlasUrls: aZ,
+           imagesPerAtlas: sZ,
+           blockAtlasWidth: GZ
+ ... (11 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L37` → after: `L42-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L42-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/308.js#L42-L240) · [Before (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/308.js#L37)

```diff
-   41688: (tt, rt, Bt) => {
+   44752: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => vZ,
+       d: () => KZ,
+       g: () => gZ,
+       j: () => IZ,
+       k: () => rZ,
+       n: () => NZ,
+       r: () => yZ
+     });
+     var aZ = QZ(2275),
+       sZ = QZ(23);
+     const GZ = {
+       pageDraws: 0,
+       modelPageDraws: 0,
+       textureMs: 0,
+ ... (183 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L39-L41` → after: `L242-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L242-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/308.js#L242-L253) · [Before (L39-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/308.js#L39-L41)

```diff
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(tt, rt).getContext("2d", Bt);
-       const kt = document.createElement("canvas");
-       return kt.width = tt, kt.height = rt, kt.getContext("2d", Bt)
+       let aZ = ZZ.get(fZ);
+       return void 0 === aZ && (aZ = QZ(), aZ.catch((() => {
+         ZZ.get(fZ) === aZ && ZZ.delete(fZ)
+       })), ZZ.set(fZ, aZ)), aZ
+     }
+     async function iZ(ZZ, fZ, QZ) {
+       try {
+         const aZ = await createImageBitmap(fZ);
+         EZ(ZZ, QZ(aZ), [aZ])
+       } catch (aZ) {
+         eZ(`could not take an image (${String(aZ)})`)
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L45-L46` → after: `L257-L391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L257-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/308.js#L257-L391) · [Before (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/308.js#L45-L46)

```diff
-       return tt.getContext("2d", rt)
-     }
+       const QZ = (0, rZ.d)(fZ);
+       return tZ(cZ, QZ, (async () => {
+         if ("string" !== typeof fZ) try {
+           return void await
+           function(ZZ, fZ) {
+             let {
+               sheetUrl: QZ,
+               key: aZ,
+               top: sZ,
+               size: GZ
+             } = fZ, pZ = AZ.get(QZ);
+             if (void 0 === pZ) {
+               const fZ = [];
+               pZ = {
+                 cells: fZ,
+                 sent: PZ(ZZ, QZ, fZ)
+ ... (119 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L48-L50` → after: `L393-L471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L393-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/308.js#L393-L471) · [Before (L48-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/308.js#L48-L50)

```diff
-       d: () => St,
-       h: () => kt
-     })
+       d: () => sZ
+     });
+     const aZ = {
+       wait: function(ZZ) {
+         return new Promise((fZ => {
+           setTimeout(fZ, ZZ)
+         }))
+       },
+       stallMs: 2e4
+     };
+     class sZ {
+       constructor(ZZ) {
+         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+           QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aZ;
+         this.url = ZZ, this.options = fZ, this.timing = QZ, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ZZ
+       }
+ ... (63 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/309.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/309.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868)

#### 1. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/309.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/309.js#L4-L6)

```diff
-   44439: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       c: () => Lt
+   42114: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       rasterNametag: () => pZ
```

#### 2. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L8-L19` → after: `L8-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L8-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/309.js#L8-L23) · [Before (L8-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/309.js#L8-L19)

```diff
-     var kt = Bt(42134),
-       St = Bt(2591),
-       Nt = Bt(5331);
-     const gt = 1e3;
- 
-     function Lt(tt) {
-       let rt;
-       const Bt = () => {
-           clearTimeout(rt);
-           const tt = (0, Nt.w)(),
-             Bt = (0, kt.h)(tt);
-           null !== Bt && (rt = setTimeout(Lt, Math.min(Bt - tt + gt, St.e)))
+     var aZ = QZ(42120),
+       sZ = QZ(42129),
+       GZ = QZ(42205);
+     async function pZ(ZZ) {
+       var fZ;
+       await GZ.l.load();
+       const QZ = {
+           name: ZZ.name,
+           info: null,
+           colour: null !== (fZ = ZZ.nameColour) && void 0 !== fZ ? fZ : "default",
+           ranks: ZZ.ranks,
+           effects: [],
+           health: null,
+           lg: null,
+           hideNameSeed: null,
+           player: !ZZ.isYou && void 0 === ZZ.relation
```

#### 3. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L21-L26` → after: `L25-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L25-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/309.js#L25-L33) · [Before (L21-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/309.js#L21-L26)

```diff
-         Lt = () => {
-           tt(), Bt()
-         },
-         Yt = (0, Nt.n)(Lt);
-       return Bt(), () => {
-         clearTimeout(rt), Yt()
+         pZ = document.createElement("canvas");
+       pZ.getContext("2d", {
+         willReadFrequently: !0
+       });
+       const [yZ, rZ] = (0, sZ.b)((0, sZ.f)(aZ.c.Nametag, QZ), pZ, !0);
+       return 0 === yZ || 0 === rZ ? null : {
+         src: pZ.toDataURL("image/png"),
+         width: yZ,
+         height: rZ
```

#### 4. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L30-L74` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L37-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/309.js#L37-L41) · [Before (L30-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/309.js#L30-L74)

```diff
-   44436: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       d: () => Nt,
-       g: () => gt,
-       k: () => St
-     });
-     var kt = Bt(41701);
- 
-     function St(tt) {
-       const rt = new Map;
-       for (const kt of tt) {
-         var Bt;
-         if (kt) rt.set(kt.currency, (null !== (Bt = rt.get(kt.currency)) && void 0 !== Bt ? Bt : 0) + kt.amount)
-       }
-       return [...rt].map((tt => {
-         let [rt, Bt] = tt;
- ... (29 more removed lines; see GitHub link above)
+   42131: (ZZ, fZ, QZ) => {
+     function aZ(ZZ, fZ, QZ) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ZZ, fZ).getContext("2d", QZ);
+       const aZ = document.createElement("canvas");
+       return aZ.width = ZZ, aZ.height = fZ, aZ.getContext("2d", QZ)
```

#### 5. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L78-L84` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/309.js#L45) · [Before (L78-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/309.js#L78-L84)

```diff
-       const Bt = [tt.newLevel, rt.newLevel].filter((tt => null !== tt));
-       return {
-         keys: [...tt.keys, ...rt.keys],
-         xp: tt.xp + rt.xp,
-         rewards: St([...tt.rewards, ...rt.rewards]),
-         newLevel: 0 === Bt.length ? null : Math.max(...Bt)
-       }
+       return ZZ.getContext("2d", fZ)
```

#### 6. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L788-L949` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L49-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/309.js#L49-L50) · [Before (L788-L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/309.js#L788-L949)

```diff
-       e: () => Lt,
-       f: () => nt,
-       i: () => Dt,
-       m: () => Ut
-     });
-     var kt = Bt(147),
-       St = Bt(4607),
-       Nt = Bt(4610),
-       gt = Bt(4603);
-     const Lt = 3,
-       Yt = 64,
-       Dt = 20,
-       dt = 64,
-       xt = 1;
-     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
- 
- ... (146 more removed lines; see GitHub link above)
+       d: () => aZ
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/310.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/310.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d)

#### 1. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4-L15` → after: `L4-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/310.js#L4-L30) · [Before (L4-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/310.js#L4-L15)

```diff
-   41778: (tt, rt, Bt) => {
-     function kt() {
-       return Bt(41784)
-     }
- 
-     function St() {
-       return Bt(41788)
-     }
- 
-     function Nt(tt) {
-       return ["pl", "ru", "tr", "uk", "vi"].includes(tt)
-     }
+   44970: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => yZ
+     });
+     var aZ = QZ(42589),
+       sZ = QZ(2662),
+       GZ = QZ(5046);
+     const pZ = 1e3;
+ 
+     function yZ(ZZ) {
+       let fZ;
+       const QZ = () => {
+           clearTimeout(fZ);
+           const ZZ = (0, GZ.x)(),
+             QZ = (0, aZ.i)(ZZ);
+           null !== QZ && (fZ = setTimeout(yZ, Math.min(QZ - ZZ + pZ, sZ.c)))
+ ... (11 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L18-L19` → after: `L33-L677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L33-L677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/310.js#L33-L677) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/310.js#L18-L19)

```diff
-       h: () => kt,
-       l: () => St
+       g: () => pZ,
+       h: () => sZ
+     });
+     var aZ = QZ(42144);
+ 
+     function sZ(ZZ) {
+       const fZ = new Map;
+       for (const aZ of ZZ) {
+         var QZ;
+         if (aZ) fZ.set(aZ.currency, (null !== (QZ = fZ.get(aZ.currency)) && void 0 !== QZ ? QZ : 0) + aZ.amount)
+       }
+       return [...fZ].map((ZZ => {
+         let [fZ, QZ] = ZZ;
+         return {
+           currency: fZ,
+           amount: QZ
+ ... (629 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L22-L23` → after: `L680-L712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L680-L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/310.js#L680-L712) · [Before (L22-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/310.js#L22-L23)

```diff
-   41784: (tt, rt, Bt) => {
-     tt.exports = Bt.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
+   44944: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => gZ,
+       g: () => rZ,
+       i: () => NZ
+     });
+     var aZ = QZ(42582),
+       sZ = QZ(4783),
+       GZ = QZ(4768),
+       pZ = QZ(4775);
+ 
+     function yZ(ZZ) {
+       return (0, sZ.f)() || aZ.k.includes(ZZ)
+     }
+ 
+     function rZ(ZZ, fZ) {
+ ... (17 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L25-L26` → after: `L714-L949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L714-L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/310.js#L714-L949) · [Before (L25-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/310.js#L25-L26)

```diff
-   41788: (tt, rt, Bt) => {
-     tt.exports = Bt.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   42144: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => sZ,
+       f: () => uZ,
+       i: () => vZ,
+       m: () => IZ
+     });
+     var aZ = QZ(39965);
+     const sZ = !1,
+       GZ = 12e3,
+       pZ = 101,
+       yZ = aZ.b,
+       rZ = (() => {
+         const ZZ = (GZ / 1e3) ** (1 / (pZ - 2)),
+           fZ = 1e3 / yZ,
+           QZ = [0, 0];
+ ... (220 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/311.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/311.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab)

#### 1. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L4-L1393` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/311.js#L4) · [Before (L4-L1393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/311.js#L4-L1393)

```diff
-   41817: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       d: () => kt,
-       h: () => St
-     });
-     const kt = "renderer",
-       St = "bloxdRenderer"
-   },
-   41808: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       e: () => ZB,
-       i: () => Zr,
-       m: () => dr,
-       p: () => hB,
-       q: () => cr,
-       r: () => ur,
- ... (1374 more removed lines; see GitHub link above)
+   42213: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L1395-L1417` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/311.js#L6) · [Before (L1395-L1417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/311.js#L1395-L1417)

```diff
-       if (null === ot) {
-         nt.i.removeItem("wasmLastPick"), nt.i.removeItem("wasmGuessVerdict");
-         try {
-           localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
-         } catch {}(0, dt.j)(), ot = (0, Mt.k)().then((() => (0, it.P)(bt.g))).then((tt => (Ut.c.notePick(tt, (0, gt.pageOperatingSystem)()), function(tt) {
-           if (null !== tt && !("missing" in tt) && "not_requested" === tt.reason) try {
-             (0, Jt.g)({
-               id: "device.webgpu_not_requested",
-               value: qt(tt.source, (0, it.V)())
-             })
-           } catch (rt) {
-             console.error("Failed to report device.webgpu_not_requested", rt)
-           }
-         }(tt), Bt.e(354).then((() => Bt(45251))).then((tt => {
-           let {
-             scheduleWebGpuOffReset: rt
- ... (7 more removed lines; see GitHub link above)
+       return QZ(42221)
```

#### 3. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L1421` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/311.js#L10) · [Before (L1421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/311.js#L1421)

```diff
-       return et
+       return QZ(42230)
```

#### 4. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L1425-L1428` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/311.js#L14) · [Before (L1425-L1428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/311.js#L1425-L1428)

```diff
-       return tt ? tt.load() : Promise.resolve().then((function() {
-         var tt = new Error("Cannot find module '@bloxd/wasm/client'");
-         throw tt.code = "MODULE_NOT_FOUND", tt
-       })).then((tt => tt.bloxdWasmClient))
+       return ["pl", "ru", "tr", "uk", "vi"].includes(ZZ)
```

#### 5. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L1558-L1559` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/311.js#L17) · [Before (L1558-L1559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/311.js#L1558-L1559)

```diff
-       d: () => Dt,
-       f: () => Lt,
+       c: () => GZ,
```

#### 6. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L1561-L1598` → after: `L19-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L19-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/311.js#L19-L20) · [Before (L1561-L1598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/311.js#L1561-L1598)

```diff
-       i: () => gt
-     });
-     var kt = Bt(1008),
-       St = Bt(1015);
-     let Nt;
- 
-     function gt(tt) {
-       var rt;
-       const Bt = Nt;
-       return Nt = void 0, null !== (rt = Yt(tt)) && void 0 !== rt ? rt : Bt
-     }
- 
-     function Lt(tt) {
-       let rt;
-       try {
-         rt = Yt(tt), void 0 !== rt && (Nt = rt, (0, St.e)((0, kt.s)(rt.reason, rt.message)))
- ... (22 more removed lines; see GitHub link above)
+       h: () => sZ
+     })
```

#### 7. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L1600-L1631` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L22-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/311.js#L22-L23) · [Before (L1600-L1631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/311.js#L1600-L1631)

```diff
-   41888: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       d: () => gt,
-       g: () => Nt
-     });
-     var kt = Bt(41893);
-     const St = new WeakSet;
-     const Nt = {
-         webgpu: async () => (function() {
-           let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
-           if (void 0 === tt || St.has(tt.prototype)) return;
-           St.add(tt.prototype);
-           const rt = tt.prototype.requestDevice;
-           tt.prototype.requestDevice = function(tt) {
-             var Bt;
-             const St = null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.requiredLimits) && void 0 !== Bt ? Bt : {},
- ... (16 more removed lines; see GitHub link above)
+   42221: (ZZ, fZ, QZ) => {
+     ZZ.exports = QZ.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
```

#### 8. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L1633-L1709` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L25-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/311.js#L25-L26) · [Before (L1633-L1709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/311.js#L1633-L1709)

```diff
-   41886: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       e: () => Dt
-     });
-     var kt = Bt(969),
-       St = Bt(112),
-       Nt = Bt(824);
-     const gt = new Set(["android", "ios"]);
-     let Lt = null;
- 
-     function Yt() {
-       return Lt ??= function() {
-         let tt = null;
-         try {
-           var rt, Bt, St;
-           const gt = document.createElement("canvas"),
- ... (61 more removed lines; see GitHub link above)
+   42230: (ZZ, fZ, QZ) => {
+     ZZ.exports = QZ.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/312.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/312.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986)

#### 1. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L4)

```diff
-   41861: (tt, rt, Bt) => {
+   42259: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6-L7` → after: `L6-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L6-L15) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L6-L7)

```diff
-       d: () => mt,
-       e: () => vt,
+       c: () => aZ,
+       d: () => sZ
+     });
+     const aZ = "renderer",
+       sZ = "bloxdRenderer"
+   },
+   42254: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => nQ,
+       f: () => hf,
```

#### 3. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L9-L12` → after: `L17-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L17-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L17-L56) · [Before (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L9-L12)

```diff
-       i: () => et,
-       k: () => ut,
-       m: () => ot,
-       n: () => zt
+       l: () => AQ,
+       n: () => Lf,
+       o: () => Vf,
+       r: () => kf,
+       s: () => CQ,
+       w: () => Af,
+       x: () => bf,
+       A: () => hQ,
+       D: () => rQ,
+       F: () => NQ,
+       I: () => qQ,
+       M: () => vQ,
+       O: () => bQ,
+       S: () => Of,
+       T: () => Pf,
+       X: () => Xf,
+ ... (24 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L14-L63` → after: `L58-L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L58-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L58-L206) · [Before (L14-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L14-L63)

```diff
-     var kt = Bt(931),
-       St = Bt(112),
-       Nt = Bt(855),
-       gt = Bt(976),
-       Lt = Bt(6106),
-       Yt = Bt(6967),
-       Dt = Bt(1178),
-       dt = Bt(1601),
-       xt = Bt(6969),
-       nt = Bt(3097),
-       Ut = Bt(6977),
-       Mt = Bt(41863),
-       it = Bt(41872),
-       Wt = Bt(41880);
-     const ft = 1048576,
-       Kt = 1024 * ft,
- ... (34 more removed lines; see GitHub link above)
+     var aZ = QZ(817),
+       sZ = QZ(481),
+       GZ = QZ(957),
+       pZ = QZ(965),
+       yZ = QZ(20),
+       rZ = QZ(2275),
+       NZ = QZ(1626),
+       gZ = QZ(7430),
+       IZ = QZ(42259),
+       CZ = QZ(6240),
+       KZ = QZ(116),
+       vZ = QZ(806),
+       uZ = QZ(826),
+       qZ = QZ(1024),
+       zZ = QZ(34),
+       hZ = QZ(1018),
+ ... (133 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L66-L77` → after: `L250-L320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L250-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L250-L320) · [Before (L66-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L66-L77)

```diff
-       return "number" === typeof kt && Number.isFinite(kt) && kt > 0 ? {
-         footprintBytes: kt * Kt * Qt,
-         basis: `memory-${kt}`,
-         namesLimit: !0
-       } : "android" === Bt ? {
-         footprintBytes: Ot,
-         basis: "android",
-         namesLimit: !0
-       } : {
-         footprintBytes: bt(Mt.j, rt),
-         basis: "unreported",
-         namesLimit: !1
+       const KZ = [kZ, kZ],
+         vZ = ZZ.createTexture({
+           size: KZ,
+           format: QZ,
+           sampleCount: 4,
+           usage: GPUTextureUsage.RENDER_ATTACHMENT
+         }),
+         uZ = ZZ.createTexture({
+           size: KZ,
+           format: QZ,
+           usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC
+         }),
+         qZ = ZZ.createBuffer({
+           size: OZ * kZ,
+           usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
+         }),
+ ... (55 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L82-L83` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L343) · [Before (L82-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L82-L83)

```diff
-       var rt;
-       return Zt + (0, it.l)(null !== (rt = tt.jsFloor) && void 0 !== rt ? rt : null) - it.i
+       return ZZ.includes("Web page caused context loss and was blocked")
```

#### 7. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L87` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L347) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L87)

```diff
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zt) + tt * Xt
+       return /\bGL_(?:VENDOR|RENDERER) = Disabled\b/.test(ZZ) || ZZ.includes("disabled by enterprise policy or commandline switch")
```

#### 8. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L91-L98` → after: `L351-L386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L351-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L351-L386) · [Before (L91-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L91-L98)

```diff
-       let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vt(),
-         rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Nt.siteUsed;
-       if ("android" !== tt.os || "mobileAndroid" === rt) return !0;
-       const {
-         footprintBytes: Bt,
-         basis: kt
-       } = Pt(tt, ct(tt));
-       return "android" === kt || Bt > 2 * Kt
+       const ZZ = document.createElement("canvas");
+       let fZ = "";
+       ZZ.addEventListener("webglcontextcreationerror", (ZZ => {
+         fZ = ZZ.statusMessage
+       }));
+       try {
+         var QZ, aZ;
+         null === (QZ = ZZ.getContext("webgl")) || void 0 === QZ || null === (aZ = QZ.getExtension("WEBGL_lose_context")) || void 0 === aZ || aZ.loseContext()
+       } catch (sZ) {
+         return String(sZ)
+       }
+       return fZ
+     }
+ 
+     function rf(ZZ) {
+       let fZ;
+ ... (20 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L102-L103` → after: `L401-L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L401-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L401-L418) · [Before (L102-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L102-L103)

```diff
-       const Bt = Math.min(tt, bt(Mt.b, rt));
-       return rt + Math.max(0, Bt - rt) / 2
+       return uf.has(fZ) || "chrome_os" === ZZ && qf.has(fZ)
+     }
+     const hf = new Map([
+       ["1636", ["gcn-5"]],
+       ["1638", ["gcn-5"]],
+       ["164c", ["rdna-2", "gcn-5"]],
+       ["15e7", ["rdna-2", "gcn-5"]]
+     ]);
+     const of = 2, nf = new Set(["powervr_rogue"]);
+ 
+     function Jf(ZZ, fZ) {
+       if ("chrome_os" !== ZZ) return !1;
+       const QZ = fZ();
+       return null !== QZ && nf.has((0, pZ.l)(QZ.vendor, QZ.renderer))
+     }
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L107-L130` → after: `L422-L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L422-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L422-L460) · [Before (L107-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L107-L130)

```diff
-       var St, Nt, gt, Yt, Dt;
-       let dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const nt = ct(tt);
-       let {
-         footprintBytes: it,
-         basis: Wt,
-         namesLimit: ft
-       } = Pt(tt, nt);
-       Bt && (it = yt(it, nt), Wt += "+killed", ft = !0), null !== rt && bt(rt, nt) < it && (it = bt(rt, nt), Wt += "+learned", ft = !0), Wt += (0, Ut.C)(null !== (St = tt.x32) && void 0 !== St ? St : null) + (0, xt.k)(null !== (Nt = tt.lowRam) && void 0 !== Nt ? Nt : null) + (0,  … [truncated]
-       const Kt = function(tt) {
-           let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zt;
-           const Bt = Math.floor((tt - rt) / Xt);
-           return Math.min(Mt.b, Math.max(Mt.h, Bt))
-         }(it, nt),
-         Qt = ft && Kt < Mt.b ? Math.min(Kt, Mt.e) : Kt,
-         ht = (0, Mt.n)(Qt);
- ... (8 more removed lines; see GitHub link above)
+       if ("android_qualcomm" === ZZ && fZ === Cf && "mobileAndroid" === QZ) return "adreno6_webgl2";
+       if (!Nf.has(ZZ)) return null;
+       if ("android_arm" === ZZ && fZ === If) return "bifrost_webgl2";
+       if ("chromeos_intel" === ZZ) return "cros_intel_webgl2";
+       const aZ = "windows_intel_low" === ZZ ? Kf.get(fZ) : void 0;
+       return void 0 !== aZ ? aZ : "android_arm" === ZZ && fZ === gf && "mobileAndroid" !== QZ ? "webgpu_default" : "webgl_default"
+     }
+ 
+     function Wf(ZZ) {
+       let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       return Ef((() => {
+         var QZ, aZ, sZ, yZ;
+         const rZ = null !== (QZ = null === (aZ = ZZ.info) || void 0 === aZ ? void 0 : aZ.vendor) && void 0 !== QZ ? QZ : "";
+         return "windows" === (0, KZ.getOperatingSystem)() && "" !== rZ && "intel" !== (0, KZ.normaliseGpuVendor)(rZ) ? null : ((0, KZ.seedGpuVendor)(rZ), (0, cZ.i)() ? "webgl_default" : Af((0, GZ.e)(), function(ZZ, fZ, QZ) {
+           let aZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+           return QZ !== If || "" !== ZZ && !(0, pZ.t)(ZZ, If) ? aZ && null !== QZ && (0, pZ.t)(ZZ, QZ) ? QZ : (0, pZ.h)(ZZ, fZ) : If
+ ... (23 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L137-L147` → after: `L464-L562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L464-L562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L464-L562) · [Before (L137-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L137-L147)

```diff
-       var tt, rt, Bt;
-       return pt ??= {
-         os: (0, St.getOperatingSystem)(),
-         deviceMemory: navigator.deviceMemory,
-         ...(0, gt.d)(),
-         oldIosLowMem: (0, nt.e)()
-       }, {
-         ...pt,
-         x32: null !== (tt = (0, Ut.A)()) && void 0 !== tt ? tt : void 0,
-         lowRam: null !== (rt = (0, xt.h)()) && void 0 !== rt ? rt : void 0,
-         jsFloor: null !== (Bt = (0, Lt.e)()) && void 0 !== Bt ? Bt : void 0
+       var ZZ;
+       return {
+         gpu: null !== (ZZ = navigator.gpu) && void 0 !== ZZ ? ZZ : null,
+         webgl2: UZ.g,
+         webgl1: () => function(ZZ) {
+           let fZ, QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MZ.b;
+           try {
+             fZ = ZZ.getContext("webgl")
+           } catch {
+             fZ = null
+           }
+           if (null === fZ) return [af];
+           const aZ = [];
+           try {
+             for (const sZ of QZ.extensions) null === fZ.getExtension(sZ) && aZ.push(sZ);
+             for (const [sZ, GZ] of Object.entries(QZ.limits)) {
+ ... (83 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L152` → after: `L567-L568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L567-L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L567-L568) · [Before (L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L152)

```diff
-       return Ft(Vt(), (0, Yt.g)(), (0, Dt.Y)("wasm").length > 0, zt())
+       var ZZ, fZ;
+       return null !== (ZZ = null === (fZ = df(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === fZ ? void 0 : fZ.asked) && void 0 !== ZZ ? ZZ : null
```

#### 13. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L156` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L573) · [Before (L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L156)

```diff
-       return Ct ??= (0, Wt.j)(Ft(Vt(), null, !1, zt()).chunkCap), Ct
+       return Mf
```

#### 14. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L165` → after: `L577-L603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L577-L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L577-L603) · [Before (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L165)

```diff
-       let tt = null;
+       let ZZ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       if ((0, rZ.l)("render") && "webgl1" === (0, rZ.k)("renderer")) return {
+         asked: "webgl1",
+         from: "debug"
+       };
+       const fZ = [
+         ["url", () => new URLSearchParams(window.location.search).get(IZ.c)],
+         ["key", () => zZ.j.getItem(IZ.d)],
+         ["legacy", () => {
+           const fZ = localStorage.getItem(Qf);
+           return null !== fZ && ZZ && localStorage.removeItem(Qf), "1" === fZ ? "webgl2" : null
+         }]
+       ];
+       for (const [QZ, aZ] of fZ) {
+         let ZZ = null;
+         try {
+ ... (11 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L167-L168` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L605) · [Before (L167-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L167-L168)

```diff
-         var rt;
-         tt = JSON.parse(null !== (rt = (0, dt.p)((0, dt.v)(), Jt)) && void 0 !== rt ? rt : "null")
+         return ZZ()
```

#### 16. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L172-L175` → after: `L728-L734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L728-L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L728-L734) · [Before (L172-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L172-L175)

```diff
-       if ("object" !== typeof tt || null === tt) return At;
-       const {
-         halvedAt: Bt,
-         reloadSpent: kt
+     }
+ 
+     function kf(ZZ, fZ, QZ) {
+       let {
+         intelGen9: aZ,
+         webGlArm: sZ,
+         webGlDefaultFamily: GZ
```

#### 17. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L177-L179` → after: `L736-L795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L736-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L736-L795) · [Before (L177-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L177-L179)

```diff
-       return {
-         halvedAt: "number" === typeof Bt && Number.isFinite(Bt) ? Bt : null,
-         reloadSpent: !0 === kt
+       return "default" !== ZZ ? null : aZ && QZ.intelGen9OnWebGl() ? "intel_gen9" : null !== sZ && QZ.gpuClassOnWebGl(sZ) ? "gpu_class_webgl" : GZ ? "gpu_wasm_arm" : null
+     }
+ 
+     function Vf(ZZ, fZ) {
+       let {
+         source: QZ
+       } = fZ;
+       return "pack" === QZ || "claim" === QZ ? void 0 : (0, PZ.j)(QZ, ZZ.defaultCompatibility)
+     }
+ 
+     function Df(ZZ) {
+       const fZ = ZZ.override(),
+         QZ = ZZ.webGpuSetting(),
+         aZ = null === fZ && !0 !== QZ && ZZ.VK(),
+         sZ = null !== fZ || null !== QZ || aZ ? null : ZZ.claimed(),
+         GZ = null !== fZ ? "override" : !0 === QZ ? "setting" : aZ ? "pack" : !1 === QZ ? "setting" : null !== sZ ? "claim" : "default",
+ ... (44 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L183-L184` → after: `L799-L916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L799-L916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L799-L916) · [Before (L183-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L183-L184)

```diff
-     function zt() {
-       return null !== qt().halvedAt
+     function Ff(ZZ, fZ, QZ) {
+       var aZ;
+       return "webgpu" === ZZ.backend && (null !== (aZ = yQ(ZZ, fZ, "indirectDraws", "off", "on")) && void 0 !== aZ ? aZ : Tf(ZZ, QZ))
+     }
+ 
+     function Tf(ZZ, fZ) {
+       return "vega_webgpu_no_indirect" === ZZ.vegaArm || (!(null === ZZ.adapter || !(0, oZ.x)(ZZ.adapter, fZ) || "gen9_no_indirect" !== vZ.c.intel_gen9_indirect_v1) || (!(null === ZZ.adapter || !(0, oZ.w)(ZZ.adapter, fZ)) || null))
+     }
+     async function Rf(ZZ, fZ) {
+       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lf().gpu,
+         aZ = arguments.length > 3 ? arguments[3] : void 0;
+       const sZ = Ff(ZZ, fZ, aZ);
+       if (null !== sZ) return sZ;
+       if (null === QZ) return !1;
+       try {
+         var GZ;
+ ... (102 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L188-L189` → after: `L920-L946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L920-L946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L920-L946) · [Before (L188-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L188-L189)

```diff
-       const rt = (0, dt.v)(),
-         Bt = JSON.stringify(tt);
+       let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !KQ(),
+         QZ = arguments.length > 2 ? arguments[2] : void 0;
+       return fZ ? function(ZZ) {
+         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yZ.e,
+           QZ = arguments.length > 2 ? arguments[2] : void 0;
+         try {
+           const aZ = "start_failed" === ZZ || "pipeline_failed" === ZZ,
+             sZ = (0, ff.f)(ZZ, QZ),
+             GZ = fZ.turnOffWebGpuAfterDeviceLoss(aZ ? "visible" : (0, hZ.l)((0, qZ.j)()), aZ, sZ);
+           return Yf && (0, NZ.r)("webgpuLoss"), fZ.isWebGpuOffAfterLoss() && "webgpu" === Hf(zZ.j.getItem(IZ.d)) && zZ.j.removeItem(IZ.d), (0, rZ.l)("webgpuloss") && (0, gZ.d)((fZ => {
+             var QZ;
+             fZ.noteWebGpuLoss(GZ ? ZZ : `${ZZ}, which storage didn't keep`, null !== (QZ = sZ.message) && void 0 !== QZ ? QZ : null)
+           })), GZ
+         } catch {
+           return !1
+         }
+ ... (11 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L191` → after: `L948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L948) · [Before (L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L191)

```diff
-         null === rt || void 0 === rt || rt.setItem(Jt, Bt)
+         return "webgpu" === Hf(new URLSearchParams(ZZ).get(IZ.c))
```

#### 21. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L198-L208` → after: `L954-L955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L954-L955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L954-L955) · [Before (L198-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L198-L208)

```diff
-     function ot() {
-       let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
-         rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const Bt = qt();
-       return null === Bt.halvedAt ? lt({
-         halvedAt: tt,
-         reloadSpent: rt
-       }) ? (Ct = null, st = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : Bt.reloadSpent ? "spent" : lt({
-         ...Bt,
-         reloadSpent: !0
-       }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
+     function vQ(ZZ) {
+       return !!qQ(ZZ) || ZZ instanceof Error && !(ZZ instanceof WebAssembly.RuntimeError) && ZZ.message.startsWith(`${eZ.H.RenderSurfaceUnusable}:`)
```

#### 22. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L211-L212` → after: `L959-L1034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L959-L1034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L959-L1034) · [Before (L211-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L211-L212)

```diff
-     function et() {
-       return st ??= Tt(), st
+     function qQ(ZZ) {
+       const fZ = ZZ instanceof dZ.b ? ZZ.trap : ZZ,
+         {
+           name: QZ,
+           message: aZ
+         } = null !== fZ && void 0 !== fZ ? fZ : {};
+       return "InvalidStateError" === QZ && "string" === typeof aZ && (aZ.startsWith("GPUDevice.") || uQ.test(aZ))
+     }
+ 
+     function zQ(ZZ, fZ) {
+       return ZZ === nQ ? vQ(fZ) ? "start_failed" : null : qQ(fZ) ? "frames_refused" : null
+     }
+ 
+     function hQ(ZZ) {
+       const fZ = ZZ;
+       return "function" === typeof fZ.rT && "function" === typeof fZ.jT ? fZ : null
+ ... (60 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L216-L217` → after: `L1049-L1119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1049-L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L1049-L1119) · [Before (L216-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L216-L217)

```diff
-       var tt;
-       return (null !== (tt = st) && void 0 !== tt ? tt : Tt()).basis
+       return (0, sZ.i)() || (0, pZ.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, GZ.f)() ? "low" : "classic"
+     }
+     const rZ = {
+         classic: 0,
+         low: 1
+       },
+       NZ = 0,
+       gZ = 1,
+       IZ = 2,
+       CZ = 3,
+       KZ = {
+         [gZ]: "another build's",
+         [IZ]: "altered",
+         [CZ]: "not a look's file"
+       },
+       vZ = {};
+ ... (55 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L221` → after: `L1171-L1184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1171-L1184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L1171-L1184) · [Before (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L221)

```diff
-       return tt.setChunkCap(rt.chunkCap)
+       return ZZ && (0, aZ.f)(pZ, fZ, aZ.c), (0, aZ.f)(GZ, fZ, aZ.c) ? "full" : ZZ && NZ(fZ) > 0 ? "blockLeft" : null
+     }
+ 
+     function NZ(ZZ) {
+       var fZ;
+       const QZ = Number(null !== (fZ = (0, aZ.p)((0, aZ.v)(), pZ)) && void 0 !== fZ ? fZ : NaN) + yZ - ZZ;
+       return QZ > 0 && QZ <= yZ ? QZ : 0
+     }
+ 
+     function gZ() {
+       try {
+         var ZZ;
+         null === (ZZ = (0, aZ.v)()) || void 0 === ZZ || ZZ.removeItem(pZ)
+       } catch {}
```

#### 25. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L224` → after: `L1187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L1187) · [Before (L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L224)

```diff
-   41872: (tt, rt, Bt) => {
+   42291: (ZZ, fZ, QZ) => {
```

#### 26. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L229` → after: `L1237-L1253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1237-L1253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L1237-L1253) · [Before (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L229)

```diff
-       m: () => Dt
+       n: () => wZ,
+       o: () => Zf,
+       q: () => lZ,
+       u: () => sf,
+       x: () => pf,
+       z: () => Af,
+       A: () => bf,
+       C: () => If,
+       F: () => Qf,
+       H: () => Nf,
+       I: () => Sf,
+       L: () => Wf,
+       P: () => gf,
+       R: () => zf,
+       T: () => Kf,
+       U: () => yf,
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L231-L236` → after: `L1255-L1278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1255-L1278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L1255-L1278) · [Before (L231-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L231-L236)

```diff
-     var kt = Bt(41610);
-     const St = 216 * kt.f,
-       Nt = 92 * kt.e,
-       gt = 64 * kt.f,
-       Lt = 136 * kt.f,
-       Yt = 16 * kt.f;
+     var aZ = QZ(155),
+       sZ = QZ(20),
+       GZ = QZ(6982),
+       pZ = QZ(116),
+       yZ = QZ(796),
+       rZ = QZ(6311),
+       NZ = QZ(2475),
+       gZ = QZ(1024),
+       IZ = QZ(1018),
+       CZ = QZ(34),
+       KZ = QZ(2466),
+       vZ = QZ(1003),
+       uZ = QZ(42254),
+       qZ = QZ(42310),
+       zZ = QZ(42316),
+       hZ = QZ(42282),
+ ... (8 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L238-L240` → after: `L1280-L1285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1280-L1285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L1280-L1285) · [Before (L238-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L238-L240)

```diff
-     function Dt() {
-       var tt, rt;
-       return null !== (tt = null === (rt = performance.memory) || void 0 === rt ? void 0 : rt.bK) && void 0 !== tt ? tt : null
+     function LZ(ZZ) {
+       return function(ZZ, fZ, QZ, aZ) {
+         if ("webgl" !== ZZ || "windows" !== fZ) return;
+         const sZ = aZ();
+         return null !== sZ && (AZ.has(sZ) || WZ.has(sZ) && "capped" === QZ) ? bZ : void 0
+       }(ZZ.backend, (0, pZ.pageOperatingSystem)(), JZ.c.khr_warm_links_v1, (() => (0, cZ.b)(ZZ)))
```

#### 29. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L244` → after: `L1289-L1294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1289-L1294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L1289-L1294) · [Before (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L244)

```diff
-       return "floor" === tt ? Lt : gt
+       return function(ZZ, fZ, QZ) {
+         if ("android" === fZ) return !1;
+         if ("webgl" !== ZZ || "windows" !== fZ) return;
+         const aZ = QZ();
+         return (null === aZ || !SZ.has(aZ)) && void 0
+       }(ZZ.backend, (0, pZ.pageOperatingSystem)(), (() => (0, cZ.b)(ZZ)))
```

#### 30. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L246-L248` → after: `L1296-L1321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1296-L1321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L1296-L1321) · [Before (L246-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L246-L248)

```diff
-     class xt {
-       constructor(tt, rt) {
-         this.budgetBytes = tt, this.reads = rt, this.estimate = null, this.shedAt = null
+     var MZ = QZ(42356),
+       XZ = (QZ(42411), QZ(42544)),
+       dZ = QZ(957),
+       EZ = QZ(965),
+       tZ = QZ(826),
+       iZ = QZ(877);
+     const HZ = new Set(["windows", "macos", "chrome_os"]);
+ 
+     function PZ() {
+       const ZZ = (0, pZ.getOperatingSystem)();
+       if ((0, pZ.isWebKit)()) return {
+         vendor: "apple",
+         family: "apple",
+         gpuClass: "ios" === ZZ ? "ios" : "other",
+         os: ZZ
+       };
+ ... (10 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L250-L262` → after: `L1323-L1345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1323-L1345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L1323-L1345) · [Before (L250-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L250-L262)

```diff
-       read(tt) {
-         var rt;
-         const Bt = this.reads.storedChunks(),
-           kt = this.reads.gpuBytes(),
-           gt = Math.max(null !== (rt = this.reads.jsHeapBytes()) && void 0 !== rt ? rt : 0, this.reads.jsHeapFloorBytes),
-           Lt = St + tt + gt + kt + Bt * Nt;
-         this.estimate = {
-           wasmBytes: tt,
-           jsHeapBytes: gt,
-           gpuBytes: kt,
-           storedChunks: Bt,
-           totalBytes: Lt
-         }
+     }
+ 
+     function UZ() {
+       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           ...(0, uZ.n)(),
+           override: () => (0, uZ.Z)(!1)
+         },
+         fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PZ;
+       try {
+         const QZ = fZ();
+         if (null === QZ) return !1;
+         const aZ = (0, uZ.Vb)(ZZ);
+         if (!("gpu" in aZ) || aZ.heldBack && (!ZZ.windows() || !(0, uZ.x)(QZ.family))) return !1;
+         if ("windows" === QZ.os && "qualcomm" === QZ.vendor && void 0 === (0, uZ.o)(ZZ, aZ)) return !1;
+         const sZ = "windows" === QZ.os && "intel_gen9" === QZ.family,
+           GZ = {
+ ... (7 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L264-L265` → after: `L1347-L1365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1347-L1365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L1347-L1365) · [Before (L264-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L264-L265)

```diff
-       last() {
-         return this.estimate
+     }
+     var kZ = QZ(42380),
+       VZ = QZ(2232),
+       DZ = QZ(1045);
+ 
+     function YZ(ZZ, fZ) {
+       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       switch (ZZ) {
+         case "override":
+           return `override:${null!==fZ&&void 0!==fZ?fZ:"unknown"}`;
+         case "setting":
+           return `setting:${(0,DZ.l)(!1,QZ)}`;
+         case "claim":
+           return "claim:diag";
+         case "pack":
+         case "default":
+ ... (3 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L267-L273` → after: `L1367-L1443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1367-L1443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L1367-L1443) · [Before (L267-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L267-L273)

```diff
-       takeShed() {
-         const {
-           estimate: tt,
-           budgetBytes: rt,
-           shedAt: Bt
-         } = this;
-         return !(null === tt || null === rt || tt.totalBytes < rt || null !== Bt && tt.totalBytes < Bt + Yt) && (this.shedAt = tt.totalBytes, !0)
+     }
+     var OZ = QZ(42293);
+     const FZ = "wasmJoinBuild";
+     let TZ = null,
+       RZ = null,
+       mZ = null;
+ 
+     function lZ(ZZ) {
+       mZ = ZZ
+     }
+     let xZ = !1;
+ 
+     function wZ() {
+       xZ = !0
+     }
+ 
+ ... (61 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L275-L280` → after: `L1445-L1580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1445-L1580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L1445-L1580) · [Before (L275-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L275-L280)

```diff
-       describe() {
-         const {
-           estimate: tt,
-           budgetBytes: rt
-         } = this;
-         return null === tt ? null : `estimate ${(0,kt.g)(tt.totalBytes)} MiB of budget ${null===rt?"none":(0,kt.g)(rt)}: wasm ${(0,kt.g)(tt.wasmBytes)} js ${(0,kt.g)(tt.jsHeapBytes)} gpu ${(0,kt.g)(tt.gpuBytes)} chunks ${tt.storedChunks}`
+       return TZ
+     }
+ 
+     function If() {
+       return RZ
+     }
+ 
+     function Cf(ZZ) {
+       return ZZ ? ZZ.load() : Promise.resolve().then((function() {
+         var ZZ = new Error("Cannot find module '@bloxd/wasm/client'");
+         throw ZZ.code = "MODULE_NOT_FOUND", ZZ
+       })).then((ZZ => ZZ.bloxdWasmClient))
+     }
+ 
+     function Kf(ZZ) {
+       CZ.j.setItem(FZ, ZZ)
+ ... (120 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L282-L294` → after: `L1582-L1691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1582-L1691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/312.js#L1582-L1691) · [Before (L282-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/312.js#L282-L294)

```diff
-       snapshot() {
-         const {
-           estimate: tt,
-           budgetBytes: rt
-         } = this;
-         return {
-           ...null === tt ? {} : {
-             footprintMiB: Number((0, kt.g)(tt.totalBytes)),
-             footprintJsMiB: Number((0, kt.g)(tt.jsHeapBytes)),
-             gpuMiB: Number((0, kt.g)(tt.gpuBytes)),
-             storedChunks: tt.storedChunks
-           },
-           footprintBudgetMiB: null === rt ? -1 : Number((0, kt.g)(rt))
+     }
+   },
+   42302: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => NZ,
+       e: () => yZ,
+       f: () => gZ,
+       h: () => pZ
+     });
+     var aZ = QZ(1030),
+       sZ = QZ(1043);
+     let GZ;
+ 
+     function pZ(ZZ) {
+       var fZ;
+       const QZ = GZ;
+ ... (94 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/313.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/313.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333)

#### 1. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/313.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/313.js#L4)

```diff
-   42105: (tt, rt, Bt) => {
+   42321: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/313.js#L6-L12) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/313.js#L6)

```diff
-       c: () => it
+       d: () => MZ,
+       e: () => mZ,
+       i: () => RZ,
+       j: () => TZ,
+       k: () => UZ,
+       l: () => FZ,
+       m: () => YZ
```

#### 3. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L8-L18` → after: `L14-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L14-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/313.js#L14-L79) · [Before (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/313.js#L8-L18)

```diff
-     var kt = Bt(69),
-       St = Bt(1313),
-       Nt = Bt.n(St),
-       gt = Bt(42123),
-       Lt = Bt(4607),
-       Yt = Bt(42114),
-       Dt = Bt(1815),
-       dt = Bt(1338);
-     const xt = new Map;
-     const nt = 128;
-     let Ut = 0;
+     var aZ = QZ(913),
+       sZ = QZ(116),
+       GZ = QZ(826),
+       pZ = QZ(977),
+       yZ = QZ(6341),
+       rZ = QZ(7295),
+       NZ = QZ(1224),
+       gZ = QZ(1631),
+       IZ = QZ(7301),
+       CZ = QZ(3180),
+       KZ = QZ(7313),
+       vZ = QZ(42326),
+       uZ = QZ(42335),
+       qZ = QZ(42338);
+     const zZ = 1048576,
+       hZ = 1024 * zZ,
+ ... (50 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L22-L23` → after: `L111-L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L111-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/313.js#L111-L175) · [Before (L22-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/313.js#L22-L23)

```diff
-         src: rt,
-         silhouette: Bt
+         footprintBytes: uZ,
+         basis: qZ,
+         namesLimit: zZ
+       } = SZ(ZZ, CZ);
+       QZ && (uZ = XZ(uZ, CZ), qZ += "+killed", zZ = !0), null !== fZ && eZ(fZ, CZ) < uZ && (uZ = eZ(fZ, CZ), qZ += "+learned", zZ = !0), qZ += (0, KZ.A)(null !== (sZ = ZZ.x32) && void 0 !== sZ ? sZ : null) + (0, IZ.j)(null !== (GZ = ZZ.lowRam) && void 0 !== GZ ? GZ : null) + (0,  … [truncated]
+       const hZ = function(ZZ) {
+           let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oZ;
+           const QZ = Math.floor((ZZ - fZ) / nZ);
+           return Math.min(vZ.c, Math.max(vZ.f, QZ))
+         }(uZ, CZ),
+         JZ = zZ && hZ < vZ.c ? Math.min(hZ, vZ.d) : hZ,
+         bZ = (0, vZ.o)(JZ);
+       return {
+         footprintBytes: uZ,
+         shedFootprintBytes: zZ ? Math.max(uZ, eZ(JZ, CZ)) : null,
+         chunkCap: JZ,
+ ... (49 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L25-L129` → after: `L177-L222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L177-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/313.js#L177-L222) · [Before (L25-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/313.js#L25-L129)

```diff
-       const [St] = (0, kt.useState)((() => Ut++)), [Nt, gt] = (0, kt.useState)(!1);
-       if (Nt) return null;
-       const Lt = `AchievementArtOutline${St}${Bt?"Silhouette":""}`;
-       return (0, dt.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, dt.jsxs)("filter", {
-           id: Lt,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, dt.jsx)("feComponentTransfer", {
-             in: Bt ? "SourceAlpha" : "SourceGraphic",
-             result: "art",
-             children: (0, dt.jsx)("feFuncA", {
-               type: "table",
-               tableValues: "0 1 1 1"
-             })
- ... (89 more removed lines; see GitHub link above)
+       return {
+         halvedAt: "number" === typeof QZ && Number.isFinite(QZ) ? QZ : null,
+         reloadSpent: !0 === aZ
+       }
+     }
+ 
+     function YZ() {
+       return null !== DZ().halvedAt
+     }
+ 
+     function OZ(ZZ) {
+       const fZ = (0, gZ.v)(),
+         QZ = JSON.stringify(ZZ);
+       try {
+         null === fZ || void 0 === fZ || fZ.setItem(kZ, QZ)
+       } catch {
+ ... (30 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L131` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/313.js#L224) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/313.js#L131)

```diff
-   42114: (tt, rt, Bt) => {
+   42335: (ZZ, fZ, QZ) => {
```

#### 7. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L133-L134` → after: `L226-L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L226-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/313.js#L226-L229) · [Before (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/313.js#L133-L134)

```diff
-       b: () => Nt,
-       e: () => gt
+       c: () => IZ,
+       e: () => pZ,
+       f: () => gZ,
+       h: () => NZ
```

#### 8. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L136-L139` → after: `L231-L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L231-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/313.js#L231-L241) · [Before (L136-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/313.js#L136-L139)

```diff
-     var kt = Bt(4610);
-     const St = new Map([
-       [kt.db, () => Bt.e(355).then((() => Bt(54198))).then((tt => tt.default))]
-     ]);
+     var aZ = QZ(42048);
+     const sZ = 216 * aZ.f,
+       GZ = 92 * aZ.e,
+       pZ = 64 * aZ.f,
+       yZ = 136 * aZ.f,
+       rZ = 16 * aZ.f;
+ 
+     function NZ() {
+       var ZZ, fZ;
+       return null !== (ZZ = null === (fZ = performance.memory) || void 0 === fZ ? void 0 : fZ.mJ) && void 0 !== ZZ ? ZZ : null
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L142-L202` → after: `L244-L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L244-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/313.js#L244-L250) · [Before (L142-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/313.js#L142-L202)

```diff
-       return St.has(tt)
-     }
-     async function gt(tt) {
-       const rt = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : St).get(tt);
-       return rt ? rt().catch((rt => (console.error(`Failed to load achievement art for ${tt}`, rt), null))) : null
-     }
-   },
-   42139: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       A: () => ct,
-       B: () => Xt,
-       D: () => dt,
-       F: () => Wt,
-       J: () => Kt,
-       M: () => Ut,
-       P: () => ft,
- ... (45 more removed lines; see GitHub link above)
+       return "floor" === ZZ ? yZ : pZ
+     }
+     class IZ {
+       constructor(ZZ, fZ) {
+         this.budgetBytes = ZZ, this.reads = fZ, this.estimate = null, this.shedAt = null
+       }
+       read(ZZ) {
```

#### 10. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L204-L345` → after: `L252-L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L252-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/313.js#L252-L297) · [Before (L204-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/313.js#L204-L345)

```diff
-         return (null === (rt = (0, St.l)(tt)) || void 0 === rt ? void 0 : rt.scope) === Bt
-       })).length;
-       if (Bt === kt.db) return 1 === gt ? tt("achievements:toastBackfillAccountOne") : tt("achievements:toastBackfillAccountMany", {
-         count: gt.toLocaleString(rt)
-       });
-       const Yt = Lt(tt, Bt);
-       return 1 === gt ? tt("achievements:toastBackfillOne", {
-         game: Yt
-       }) : tt("achievements:toastBackfillMany", {
-         count: gt.toLocaleString(rt),
-         game: Yt
-       })
-     }
- 
-     function xt(tt, rt, Bt) {
-       const kt = Bt.amount.toLocaleString(rt);
- ... (126 more removed lines; see GitHub link above)
+         const QZ = this.reads.storedChunks(),
+           aZ = this.reads.gpuBytes(),
+           pZ = Math.max(null !== (fZ = this.reads.jsHeapBytes()) && void 0 !== fZ ? fZ : 0, this.reads.jsHeapFloorBytes),
+           yZ = sZ + ZZ + pZ + aZ + QZ * GZ;
+         this.estimate = {
+           wasmBytes: ZZ,
+           jsHeapBytes: pZ,
+           gpuBytes: aZ,
+           storedChunks: QZ,
+           totalBytes: yZ
+         }
+       }
+       last() {
+         return this.estimate
+       }
+       takeShed() {
+ ... (30 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/314.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/314.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65)

#### 1. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/314.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/314.js#L4)

```diff
-   42105: (tt, rt, Bt) => {
+   42560: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/314.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/314.js#L6)

```diff
-       c: () => it
+       d: () => uZ
```

#### 3. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/314.js#L8-L9) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/314.js#L8-L9)

```diff
-     var kt = Bt(69),
-       St = Bt(1313),
+     var aZ = QZ(74),
+       sZ = QZ(1360),
```

#### 4. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L11-L15` → after: `L11-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L11-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/314.js#L11-L15) · [Before (L11-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/314.js#L11-L15)

```diff
-       gt = Bt(42123),
-       Lt = Bt(4607),
-       Yt = Bt(42114),
-       Dt = Bt(1815),
-       dt = Bt(1338);
+       pZ = QZ(42574),
+       yZ = QZ(4768),
+       rZ = QZ(42565),
+       NZ = QZ(1829),
+       gZ = QZ(1395);
```

#### 5. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/314.js#L27) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/314.js#L27)

```diff
-       const Lt = `AchievementArtOutline${St}${Bt?"Silhouette":""}`;
+       const yZ = `AchievementArtOutline${sZ}${QZ?"Silhouette":""}`;
```

#### 6. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/314.js#L71) · [Before (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/314.js#L71)

```diff
-           filter: `url(#${Lt})`,
+           filter: `url(#${yZ})`,
```

#### 7. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/314.js#L91) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/314.js#L91)

```diff
-             if (null === tt || xt.has(tt) || !(0, Yt.b)(tt)) return;
+             if (null === ZZ || IZ.has(ZZ) || !(0, rZ.e)(ZZ)) return;
```

#### 8. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/314.js#L93) · [Before (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/314.js#L93)

```diff
-             return (0, Yt.e)(tt).then((Bt => {
+             return (0, rZ.i)(ZZ).then((QZ => {
```

#### 9. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/314.js#L101) · [Before (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/314.js#L101)

```diff
-           }), [tt]), null === tt ? null : (null === Bt || void 0 === Bt ? void 0 : Bt.scope) === tt ? Bt.art : null !== (rt = xt.get(tt)) && void 0 !== rt ? rt : null
+           }), [ZZ]), null === ZZ ? null : (null === QZ || void 0 === QZ ? void 0 : QZ.scope) === ZZ ? QZ.art : null !== (fZ = IZ.get(ZZ)) && void 0 !== fZ ? fZ : null
```

#### 10. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/314.js#L106) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/314.js#L106)

```diff
-           return null !== (Bt = null === (kt = gt.d.getDefinition((0, Lt.f)(tt, rt))) || void 0 === kt ? void 0 : kt.category) && void 0 !== Bt ? Bt : null
+           return null !== (QZ = null === (aZ = pZ.e.getDefinition((0, yZ.e)(ZZ, fZ))) || void 0 === aZ ? void 0 : aZ.category) && void 0 !== QZ ? QZ : null
```

#### 11. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L109` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/314.js#L109) · [Before (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/314.js#L109)

```diff
-         className: Nt()("AchievementIcon", Kt && `AchievementTile-${Kt}`, it, {
+         className: GZ()("AchievementIcon", hZ && `AchievementTile-${hZ}`, uZ, {
```

#### 12. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/314.js#L124) · [Before (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/314.js#L124)

```diff
-           children: (0, dt.jsx)(Dt.b, {
+           children: (0, gZ.jsx)(NZ.d, {
```

#### 13. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/314.js#L131) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/314.js#L131)

```diff
-   42114: (tt, rt, Bt) => {
+   42565: (ZZ, fZ, QZ) => {
```

#### 14. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L133-L134` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/314.js#L133-L134) · [Before (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/314.js#L133-L134)

```diff
-       b: () => Nt,
-       e: () => gt
+       e: () => GZ,
+       i: () => pZ
```

#### 15. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/314.js#L136) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/314.js#L136)

```diff
-     var kt = Bt(4610);
+     var aZ = QZ(4775);
```

#### 16. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/314.js#L138) · [Before (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/314.js#L138)

```diff
-       [kt.db, () => Bt.e(355).then((() => Bt(54198))).then((tt => tt.default))]
+       [aZ.pb, () => QZ.e(355).then((() => QZ(54719))).then((ZZ => ZZ.default))]
```

#### 17. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/314.js#L146) · [Before (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/314.js#L146)

```diff
-       return rt ? rt().catch((rt => (console.error(`Failed to load achievement art for ${tt}`, rt), null))) : null
+       return fZ ? fZ().catch((fZ => (console.error(`Failed to load achievement art for ${ZZ}`, fZ), null))) : null
```

#### 18. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L149-L154` → after: `L149-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L149-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/314.js#L149-L169) · [Before (L149-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/314.js#L149-L154)

```diff
-   55369: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       FriendsFeedAchievementIcon: () => xt,
-       getFriendsFeedAchievementDescription: () => Dt,
-       getFriendsFeedAchievementTitle: () => Yt,
-       hasFriendsFeedAchievementIcon: () => dt
+   42598: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       B: () => JZ,
+       C: () => LZ,
+       D: () => nZ,
+       H: () => gZ,
+       J: () => qZ,
+       L: () => hZ,
+       P: () => KZ,
+       Q: () => zZ,
+       R: () => MZ,
+       V: () => CZ,
+       c: () => WZ,
+       g: () => SZ,
+       j: () => NZ,
+       m: () => cZ,
+ ... (5 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L156-L185` → after: `L171-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L171-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/314.js#L171-L238) · [Before (L156-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/314.js#L156-L185)

```diff
-     var kt = Bt(42123),
-       St = Bt(4607),
-       Nt = Bt(42105),
-       gt = Bt(42114),
-       Lt = Bt(1338);
- 
-     function Yt(tt) {
-       var rt, Bt;
-       return null !== (rt = null === (Bt = kt.d.getDefinition(tt)) || void 0 === Bt ? void 0 : Bt.title) && void 0 !== rt ? rt : null
-     }
- 
-     function Dt(tt) {
-       var rt, Bt;
-       return null !== (rt = null === (Bt = kt.d.getDefinition(tt)) || void 0 === Bt ? void 0 : Bt.description) && void 0 !== rt ? rt : null
-     }
- 
- ... (14 more removed lines; see GitHub link above)
+     var aZ = QZ(4775),
+       sZ = QZ(4768),
+       GZ = QZ(42589),
+       pZ = QZ(5046);
+ 
+     function yZ(ZZ, fZ) {
+       return ZZ(`achievements:set_${fZ}`)
+     }
+     const rZ = {
+       anyLobby: "achievements:countsInAnyLobby",
+       publicLobbies: "achievements:countsInPublicLobbies",
+       publicGames: "achievements:countsInPublicGames",
+       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
+       publicGameVisits: "achievements:countsInPublicGameVisits",
+       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
+       everywhere: "achievements:countsEverywhere"
+ ... (52 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/315.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/315.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b)

#### 1. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/315.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/315.js#L4)

```diff
-   42126: (tt, rt, Bt) => {
+   42560: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/315.js#L6) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/315.js#L6-L8)

```diff
-       d: () => dt,
-       f: () => nt,
-       j: () => xt
+       d: () => uZ
```

#### 3. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L10` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/315.js#L8-L18) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/315.js#L10)

```diff
-     var kt = Bt(4610);
+     var aZ = QZ(74),
+       sZ = QZ(1360),
+       GZ = QZ.n(sZ),
+       pZ = QZ(42574),
+       yZ = QZ(4768),
+       rZ = QZ(42565),
+       NZ = QZ(1829),
+       gZ = QZ(1395);
+     const IZ = new Map;
+     const CZ = 128;
+     let KZ = 0;
```

#### 4. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L13` → after: `L21-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L21-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/315.js#L21-L76) · [Before (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/315.js#L13)

```diff
-       return Number.isInteger(tt) && tt > 0 && tt <= kt.n
+       let {
+         src: fZ,
+         silhouette: QZ
+       } = ZZ;
+       const [sZ] = (0, aZ.useState)((() => KZ++)), [GZ, pZ] = (0, aZ.useState)(!1);
+       if (GZ) return null;
+       const yZ = `AchievementArtOutline${sZ}${QZ?"Silhouette":""}`;
+       return (0, gZ.jsxs)("svg", {
+         className: "AchievementIconArt",
+         viewBox: "-8 -8 144 144",
+         children: [(0, gZ.jsxs)("filter", {
+           id: yZ,
+           colorInterpolationFilters: "sRGB",
+           children: [(0, gZ.jsx)("feComponentTransfer", {
+             in: QZ ? "SourceAlpha" : "SourceGraphic",
+             result: "art",
+ ... (40 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L15-L20` → after: `L78-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L78-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/315.js#L78-L139) · [Before (L15-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/315.js#L15-L20)

```diff
- 
-     function Nt(tt, rt, Bt, Nt) {
-       const Yt = (0, kt.lb)(rt);
-       return void 0 === rt.reward || Nt && St(rt.reward) || Yt.push(`reward must be an integer 1-${kt.n}, in a set with a reward`), (0, kt.fb)(tt) || Yt.push(`id must match ${kt.e} and not be a prototype key`), rt.progress && (Object.hasOwn(Bt, rt.progress.counter) || Yt.push(`pr … [truncated]
-     }
-     const gt = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
+     const uZ = (0, aZ.memo)((function(ZZ) {
+       let {
+         scope: fZ,
+         id: QZ,
+         locked: sZ,
+         hidden: CZ = !1,
+         lockBadge: KZ = !0,
+         className: uZ
+       } = ZZ;
+       const qZ = function(ZZ) {
+           var fZ;
+           const [QZ, sZ] = (0, aZ.useState)(null);
+           return (0, aZ.useEffect)((() => {
+             if (null === ZZ || IZ.has(ZZ) || !(0, rZ.e)(ZZ)) return;
+             let fZ = !0;
+             return (0, rZ.i)(ZZ).then((QZ => {
+ ... (46 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L23` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/315.js#L142) · [Before (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/315.js#L23)

```diff
-       return void 0 === tt || /(Z|[+-]\d\d:\d\d)$/.test(tt) && !Number.isNaN(Date.parse(tt))
+       return sZ.has(ZZ)
```

#### 7. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L25-L702` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L144-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/315.js#L144-L146) · [Before (L25-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/315.js#L25-L702)

```diff
- 
-     function Yt(tt, rt) {
-       return void 0 === rt || void 0 !== tt.retiresAt && Date.parse(tt.retiresAt) <= Date.parse(rt) ? tt : {
-         ...tt,
-         retiresAt: rt
-       }
-     }
-     const Dt = function(tt) {
-         var rt, Bt, Dt, dt, xt;
-         const nt = null !== (rt = tt.counters) && void 0 !== rt ? rt : {},
-           Ut = function(tt) {
-             const rt = [],
-               Bt = tt.scope === kt.db;
-             (0, kt.fb)(tt.scope) || rt.push(`scope must match ${kt.e} and not be a prototype key`), Bt !== (tt.games === kt.s) ? rt.push(`games is "${kt.s}" exactly for the ${kt.db} set`) : 0 === tt.games.length && rt.push("games must list at least one analytics id"), Number.isNa … [truncated]
-             const {
-               seedVersion: St = null
- ... (662 more removed lines; see GitHub link above)
+     async function pZ(ZZ) {
+       const fZ = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sZ).get(ZZ);
+       return fZ ? fZ().catch((fZ => (console.error(`Failed to load achievement art for ${ZZ}`, fZ), null))) : null
```

#### 8. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L705-L710` → after: `L149-L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L149-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/315.js#L149-L154) · [Before (L705-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/315.js#L705-L710)

```diff
-   42134: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       b: () => Lt,
-       d: () => gt,
-       h: () => Yt,
-       k: () => Nt
+   55893: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       FriendsFeedAchievementIcon: () => IZ,
+       getFriendsFeedAchievementDescription: () => NZ,
+       getFriendsFeedAchievementTitle: () => rZ,
+       hasFriendsFeedAchievementIcon: () => gZ
```

#### 9. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L712-L713` → after: `L156-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L156-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/315.js#L156-L160) · [Before (L712-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/315.js#L712-L713)

```diff
-     var kt = Bt(2028),
-       St = Bt(4610);
+     var aZ = QZ(42574),
+       sZ = QZ(4768),
+       GZ = QZ(42560),
+       pZ = QZ(42565),
+       yZ = QZ(1395);
```

#### 10. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L716-L726` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L163-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/315.js#L163-L164) · [Before (L716-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/315.js#L716-L726)

```diff
-       return null !== function(tt) {
-         return (0, kt.c)(tt)
-       }(tt)
-     }
- 
-     function gt(tt, rt) {
-       return Nt(rt) ? (0, St.Z)(tt) : 0
-     }
- 
-     function Lt(tt, rt, Bt) {
-       return null !== rt || gt(tt, Bt) > 0
+       var fZ, QZ;
+       return null !== (fZ = null === (QZ = aZ.e.getDefinition(ZZ)) || void 0 === QZ ? void 0 : QZ.title) && void 0 !== fZ ? fZ : null
```

#### 11. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L730-L737` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L168-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/315.js#L168-L169) · [Before (L730-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/315.js#L730-L737)

```diff
-       let rt = null;
-       for (const {
-           startsAtMs: Bt,
-           endsAtMs: St
-         }
-         of kt.o)
-         for (const kt of [Bt, St]) kt > tt && (null === rt || kt < rt) && (rt = kt);
-       return rt
+       var fZ, QZ;
+       return null !== (fZ = null === (QZ = aZ.e.getDefinition(ZZ)) || void 0 === QZ ? void 0 : QZ.description) && void 0 !== fZ ? fZ : null
```

#### 12. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L739-L801` → after: `L171-L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L171-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/315.js#L171-L174) · [Before (L739-L801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/315.js#L739-L801)

```diff
-   },
-   42123: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       c: () => Lt,
-       d: () => Yt
-     });
-     var kt = Bt(4607),
-       St = Bt(4610),
-       Nt = Bt(42126),
-       gt = Bt(42134);
-     class Lt {
-       constructor(tt) {
-         this.sets = tt, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
-         const rt = tt.filter((tt => tt.games === St.s));
-         if (1 !== rt.length) throw new Error(`Expected one global achievement set, got ${rt.length}`);
-         this.globalSet = rt[0];
- ... (47 more removed lines; see GitHub link above)
+ 
+     function gZ(ZZ) {
+       const fZ = (0, sZ.i)(ZZ);
+       return null !== fZ && void 0 !== aZ.e.getDefinition(ZZ) && (0, pZ.e)(fZ.scope)
```

#### 13. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L803` → after: `L176-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L176-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/315.js#L176-L177) · [Before (L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/315.js#L803)

```diff
-     const Yt = new Lt(Nt.d.map((tt => {
+ 
+     function IZ(ZZ) {
```

#### 14. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L805` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/315.js#L179) · [Before (L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/315.js#L805)

```diff
-         set: rt
+         achievementKey: fZ
```

#### 15. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L807-L808` → after: `L181-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L181-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/315.js#L181-L187) · [Before (L807-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/315.js#L807-L808)

```diff
-       return rt
-     })).sort(((tt, rt) => Number(rt.games === St.s) - Number(tt.games === St.s) || (tt.scope < rt.scope ? -1 : tt.scope > rt.scope ? 1 : 0))))
+       const QZ = (0, sZ.i)(fZ);
+       return QZ && aZ.e.getDefinition(fZ) ? (0, yZ.jsx)(GZ.d, {
+         scope: QZ.scope,
+         id: QZ.name,
+         locked: !1
+       }) : null
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/316.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/316.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064)

#### 1. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L4-L9` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/316.js#L4-L8) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/316.js#L4-L9)

```diff
-   42152: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       getPlayerAchievementsRequest: () => Qt,
-       invalidatePlayerAchievements: () => it,
-       prefetchPlayerAchievements: () => wt,
-       usePlayerAchievements: () => ht
+   42582: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => gZ,
+       g: () => CZ,
+       k: () => IZ
```

#### 2. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L11-L30` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/316.js#L10) · [Before (L11-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/316.js#L11-L30)

```diff
-     var kt = Bt(69),
-       St = Bt(2188),
-       Nt = Bt.n(St),
-       gt = Bt(459),
-       Lt = Bt(467),
-       Yt = Bt(2362),
-       Dt = Bt(1960),
-       dt = Bt(2200),
-       xt = Bt(2194),
-       nt = Bt(1366);
-     const Ut = new(Nt())({
-         ttl: 6e4,
-         max: 100
-       }),
-       Mt = new Set;
- 
- ... (4 more removed lines; see GitHub link above)
+     var aZ = QZ(4775);
```

#### 3. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L33-L38` → after: `L13-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L13-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/316.js#L13-L24) · [Before (L33-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/316.js#L33-L38)

```diff
-       var rt, Bt, kt;
-       return `${null!==(rt=tt.playerUrlId)&&void 0!==rt?rt:""}|${null!==(Bt=tt.playerLowerCaseName)&&void 0!==Bt?Bt:""}|${null!==(kt=tt.achScope)&&void 0!==kt?kt:""}|${!0===tt.achAll}`
-     }
-     const ft = new Set([420, 435]),
-       Kt = new WeakSet;
-     const Zt = 1500;
+       return Number.isInteger(ZZ) && ZZ > 0 && ZZ <= aZ.v
+     }
+ 
+     function GZ(ZZ, fZ, QZ, GZ) {
+       const rZ = (0, aZ.Ab)(fZ);
+       return void 0 === fZ.reward || GZ && sZ(fZ.reward) || rZ.push(`reward must be an integer 1-${aZ.v}, in a set with a reward`), (0, aZ.tb)(ZZ) || rZ.push(`id must match ${aZ.j} and not be a prototype key`), fZ.progress && (Object.hasOwn(QZ, fZ.progress.counter) || rZ.push(`pr … [truncated]
+     }
+     const pZ = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
+ 
+     function yZ(ZZ) {
+       return void 0 === ZZ || /(Z|[+-]\d\d:\d\d)$/.test(ZZ) && !Number.isNaN(Date.parse(ZZ))
+     }
```

#### 4. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L41-L51` → after: `L27-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L27-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/316.js#L27-L71) · [Before (L41-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/316.js#L41-L51)

```diff
-       const Bt = Wt(rt),
-         kt = Ut.get(Bt);
-       if ((null === kt || void 0 === kt ? void 0 : kt.userContext) === tt) return kt.response;
-       const St = async function(tt, rt) {
-         try {
-           return await tt()
-         } catch (kt) {
-           var Bt;
-           if (!(kt instanceof gt.c) || 429 !== kt.httpCode) throw kt;
-           if (await (0, Lt.I)((0, dt.l)(Math.max(Zt, null !== (Bt = kt.retryAfterMs) && void 0 !== Bt ? Bt : 0))), !rt()) throw Kt.add(kt), kt;
-           return tt()
+       return void 0 === fZ || void 0 !== ZZ.retiresAt && Date.parse(ZZ.retiresAt) <= Date.parse(fZ) ? ZZ : {
+         ...ZZ,
+         retiresAt: fZ
+       }
+     }
+     const NZ = function(ZZ) {
+         var fZ, QZ, NZ, gZ, IZ;
+         const CZ = null !== (fZ = ZZ.counters) && void 0 !== fZ ? fZ : {},
+           KZ = function(ZZ) {
+             const fZ = [],
+               QZ = ZZ.scope === aZ.pb;
+             (0, aZ.tb)(ZZ.scope) || fZ.push(`scope must match ${aZ.j} and not be a prototype key`), QZ !== (ZZ.games === aZ.D) ? fZ.push(`games is "${aZ.D}" exactly for the ${aZ.pb} set`) : 0 === ZZ.games.length && fZ.push("games must list at least one analytics id"), Number.isNa … [truncated]
+             const {
+               seedVersion: sZ = null
+             } = ZZ;
+             null === sZ || Number.isInteger(sZ) && sZ > 0 || fZ.push("seedVersion must be a positive integer");
+ ... (29 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L53-L61` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L73-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/316.js#L73-L75) · [Before (L53-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/316.js#L53-L61)

```diff
-       }((() => Dt.e.makeSocialApiRequest("/social/get-player-achievements", tt, rt)), (() => {
-         var tt;
-         return (null === (tt = Ut.get(Bt)) || void 0 === tt ? void 0 : tt.response) === St
-       })).then((tt => function(tt) {
-         var rt, Bt;
-         return null === tt.achView ? tt : {
-           ...tt,
-           achReleasedScopes: null !== (rt = tt.achReleasedScopes) && void 0 !== rt ? rt : [],
-           achOwnAll: null !== (Bt = tt.achOwnAll) && void 0 !== Bt ? Bt : null
+         if (KZ.length > 0) {
+           const fZ = `Invalid achievement set "${ZZ.scope}":\n${KZ.join("\n")}`;
+           0, console.error(fZ)
```

#### 6. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L63-L73` → after: `L77-L713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L77-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/316.js#L77-L713) · [Before (L63-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/316.js#L63-L73)

```diff
-       }(tt)));
-       return Ut.set(Bt, {
-         userContext: tt,
-         response: St
-       }), St.catch((tt => {
-         var rt;
-         ! function(tt) {
-           tt instanceof gt.c && ft.has(tt.httpCode) || tt instanceof Error && Kt.has(tt) || (0, Yt.reportClientError)("uncaught", tt, `achievements_${(0,xt.g)(tt)}`)
-         }(tt), (null === (rt = Ut.get(Bt)) || void 0 === rt ? void 0 : rt.response) === St && Ut.delete(Bt)
-       })), St
-     }
+         return {
+           scope: ZZ.scope,
+           games: ZZ.games,
+           earnIn: null !== (NZ = ZZ.earnIn) && void 0 !== NZ ? NZ : "publicLobbies",
+           seedVersion: null !== (gZ = ZZ.seedVersion) && void 0 !== gZ ? gZ : null,
+           killsPerVictim: null !== (IZ = ZZ.killsPerVictim) && void 0 !== IZ ? IZ : 3,
+           reward: uZ,
+           launchedAt: ZZ.launchedAt,
+           counters: CZ,
+           achievements: zZ
+         }
+       }({
+         scope: aZ.pb,
+         games: aZ.D,
+         launchedAt: "2026-11-12",
+         seedVersion: 3,
+ ... (621 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L76-L80` → after: `L716-L718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L716-L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/316.js#L716-L718) · [Before (L76-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/316.js#L76-L80)

```diff
-       return tt.urlId ? {
-         playerUrlId: tt.urlId
-       } : {
-         playerLowerCaseName: tt.name.toLowerCase()
-       }
+       return null !== function(ZZ) {
+         return (0, aZ.e)(ZZ)
+       }(ZZ)
```

#### 8. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L84` → after: `L722-L726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L722-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/316.js#L722-L726) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/316.js#L84)

```diff
-       Xt(tt, Qt(rt))
+       return GZ(fZ) ? (0, sZ.ib)(ZZ) : 0
+     }
+ 
+     function yZ(ZZ, fZ, QZ) {
+       return null !== fZ || pZ(ZZ, QZ) > 0
```

#### 9. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L88-L95` → after: `L730-L733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L730-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/316.js#L730-L733) · [Before (L88-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/316.js#L88-L95)

```diff
-       const {
-         userContext: rt,
-         isUserContextUpdating: Bt
-       } = (0, nt.e)(), St = null === tt || void 0 === tt ? void 0 : tt.playerUrlId, Nt = null === tt || void 0 === tt ? void 0 : tt.playerLowerCaseName, gt = null === tt || void 0 === tt ? void 0 : tt.achScope, Lt = null === tt || void 0 === tt ? void 0 : tt.achAll, Yt = tt && Wt … [truncated]
-         key: null,
-         userContext: null,
-         state: {
-           status: "loading"
+       let fZ = null;
+       for (const {
+           startsAtMs: QZ,
+           endsAtMs: sZ
```

#### 10. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L97-L112` → after: `L735-L764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L735-L764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/316.js#L735-L764) · [Before (L97-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/316.js#L97-L112)

```diff
-       }), [xt, Ut] = (0, kt.useState)(0);
-       return (0, kt.useEffect)((() => {
-         const tt = () => {
-           Ut((tt => tt + 1))
-         };
-         return Mt.add(tt), () => {
-           Mt.delete(tt)
-         }
-       }), []), (0, kt.useEffect)((() => {
-         if (null === Yt || Bt) return;
-         let tt = !0;
-         return dt((tt => tt.key === Yt && tt.userContext === rt && "loaded" === tt.state.status ? tt : {
-           key: Yt,
-           userContext: rt,
-           state: {
-             status: "loading"
+         of aZ.l)
+         for (const aZ of [QZ, sZ]) aZ > ZZ && (null === fZ || aZ < fZ) && (fZ = aZ);
+       return fZ
+     }
+   },
+   42574: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       b: () => yZ,
+       e: () => rZ
+     });
+     var aZ = QZ(4768),
+       sZ = QZ(4775),
+       GZ = QZ(42582),
+       pZ = QZ(42589);
+     class yZ {
+       constructor(ZZ) {
+ ... (14 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L114-L142` → after: `L766-L808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L766-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/316.js#L766-L808) · [Before (L114-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/316.js#L114-L142)

```diff
-         })), Xt(rt, {
-           playerUrlId: St,
-           playerLowerCaseName: Nt,
-           achScope: gt,
-           achAll: Lt
-         }).then((Bt => {
-           tt && dt({
-             key: Yt,
-             userContext: rt,
-             state: {
-               status: "loaded",
-               response: Bt
-             }
-           })
-         })).catch((Bt => {
-           console.error("Failed to load player achievements", Bt), tt && dt({
- ... (13 more removed lines; see GitHub link above)
+       }
+       getAchievementSet(ZZ) {
+         var fZ;
+         return null !== (fZ = this.setByScope.get(ZZ)) && void 0 !== fZ ? fZ : null
+       }
+       getAchievementSetsForGame(ZZ) {
+         var fZ;
+         return null !== (fZ = this.setsByGame.get(ZZ)) && void 0 !== fZ ? fZ : []
+       }
+       getModeKey(ZZ) {
+         var fZ, QZ;
+         return null !== (fZ = null === (QZ = this.getAchievementSetsForGame(ZZ)[0]) || void 0 === QZ ? void 0 : QZ.scope) && void 0 !== fZ ? fZ : ZZ
+       }
+       getDefinition(ZZ) {
+         const fZ = (0, aZ.i)(ZZ),
+           QZ = fZ && this.getAchievementSet(fZ.scope);
+ ... (27 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/317.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/317.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9)

#### 1. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/317.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/317.js#L2)

```diff
- export const ids = [316, 317];
+ export const ids = [317];
```

#### 2. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L4-L681` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/317.js#L4) · [Before (L4-L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/317.js#L4-L681)

```diff
-   44458: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       b: () => Yt,
-       e: () => Lt
-     });
-     var kt = Bt(4610),
-       St = Bt(1452),
-       Nt = Bt(42139),
-       gt = Bt(1338);
- 
-     function Lt(tt) {
-       return `AchievementDifficulty-${tt}`
-     }
- 
-     function Yt(tt) {
-       let {
- ... (662 more removed lines; see GitHub link above)
+   42612: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L688-L689` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/317.js#L11-L12) · [Before (L688-L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/317.js#L688-L689)

```diff
-     var kt = Bt(69),
-       St = Bt(2188),
+     var aZ = QZ(74),
+       sZ = QZ(2174),
```

#### 4. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L692-L697` → after: `L15-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L15-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/317.js#L15-L20) · [Before (L692-L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/317.js#L692-L697)

```diff
-       Lt = Bt(467),
-       Yt = Bt(2362),
-       Dt = Bt(1960),
-       dt = Bt(2200),
-       xt = Bt(2194),
-       nt = Bt(1366);
+       yZ = QZ(472),
+       rZ = QZ(2379),
+       NZ = QZ(1957),
+       gZ = QZ(2195),
+       IZ = QZ(2188),
+       CZ = QZ(1422);
```

#### 5. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L711` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/317.js#L34) · [Before (L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/317.js#L711)

```diff
-       return `${null!==(rt=tt.playerUrlId)&&void 0!==rt?rt:""}|${null!==(Bt=tt.playerLowerCaseName)&&void 0!==Bt?Bt:""}|${null!==(kt=tt.achScope)&&void 0!==kt?kt:""}|${!0===tt.achAll}`
+       return `${null!==(fZ=ZZ.playerUrlId)&&void 0!==fZ?fZ:""}|${null!==(QZ=ZZ.playerLowerCaseName)&&void 0!==QZ?QZ:""}|${null!==(aZ=ZZ.achScope)&&void 0!==aZ?aZ:""}|${!0===ZZ.achAll}`
```

#### 6. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L726-L727` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L49-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/317.js#L49-L50) · [Before (L726-L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/317.js#L726-L727)

```diff
-           if (!(kt instanceof gt.c) || 429 !== kt.httpCode) throw kt;
-           if (await (0, Lt.I)((0, dt.l)(Math.max(Zt, null !== (Bt = kt.retryAfterMs) && void 0 !== Bt ? Bt : 0))), !rt()) throw Kt.add(kt), kt;
+           if (!(aZ instanceof pZ.e) || 429 !== aZ.httpCode) throw aZ;
+           if (await (0, yZ.N)((0, gZ.k)(Math.max(oZ, null !== (QZ = aZ.retryAfterMs) && void 0 !== QZ ? QZ : 0))), !fZ()) throw hZ.add(aZ), aZ;
```

#### 7. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L730` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/317.js#L53) · [Before (L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/317.js#L730)

```diff
-       }((() => Dt.e.makeSocialApiRequest("/social/get-player-achievements", tt, rt)), (() => {
+       }((() => NZ.c.makeSocialApiRequest("/social/get-player-achievements", ZZ, fZ)), (() => {
```

#### 8. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L735` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/317.js#L58) · [Before (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/317.js#L735)

```diff
-         return null === tt.achView ? tt : {
+         return null === ZZ.achView ? ZZ : {
```

#### 9. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L737-L738` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L60-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/317.js#L60-L61) · [Before (L737-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/317.js#L737-L738)

```diff
-           achReleasedScopes: null !== (rt = tt.achReleasedScopes) && void 0 !== rt ? rt : [],
-           achOwnAll: null !== (Bt = tt.achOwnAll) && void 0 !== Bt ? Bt : null
+           achReleasedScopes: null !== (fZ = ZZ.achReleasedScopes) && void 0 !== fZ ? fZ : [],
+           achOwnAll: null !== (QZ = ZZ.achOwnAll) && void 0 !== QZ ? QZ : null
```

#### 10. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L747` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R70) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/317.js#L70) · [Before (L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/317.js#L747)

```diff
-           tt instanceof gt.c && ft.has(tt.httpCode) || tt instanceof Error && Kt.has(tt) || (0, Yt.reportClientError)("uncaught", tt, `achievements_${(0,xt.g)(tt)}`)
+           ZZ instanceof pZ.e && zZ.has(ZZ.httpCode) || ZZ instanceof Error && hZ.has(ZZ) || (0, rZ.reportClientError)("uncaught", ZZ, `achievements_${(0,IZ.i)(ZZ)}`)
```

#### 11. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L768` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/317.js#L91) · [Before (L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/317.js#L768)

```diff
-       } = (0, nt.e)(), St = null === tt || void 0 === tt ? void 0 : tt.playerUrlId, Nt = null === tt || void 0 === tt ? void 0 : tt.playerLowerCaseName, gt = null === tt || void 0 === tt ? void 0 : tt.achScope, Lt = null === tt || void 0 === tt ? void 0 : tt.achAll, Yt = tt && Wt … [truncated]
+       } = (0, CZ.d)(), sZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.playerUrlId, GZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.playerLowerCaseName, pZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.achScope, yZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.achAll, rZ = ZZ && qZ … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L785` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/317.js#L108) · [Before (L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/317.js#L785)

```diff
-         return dt((tt => tt.key === Yt && tt.userContext === rt && "loaded" === tt.state.status ? tt : {
+         return gZ((ZZ => ZZ.key === rZ && ZZ.userContext === fZ && "loaded" === ZZ.state.status ? ZZ : {
```

#### 13. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L820-L839` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/317.js#L143) · [Before (L820-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/317.js#L820-L839)

```diff
-   },
-   42593: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       e: () => St,
-       f: () => kt,
-       h: () => Lt
-     });
-     const kt = "Plugin|Achievements",
-       St = 8,
-       Nt = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
- 
-     function gt(tt) {
-       return "object" === typeof tt && null !== tt && !Array.isArray(tt)
-     }
- 
-     function Lt(tt) {
- ... (4 more removed lines; see GitHub link above)
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/318.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/318.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c)

#### 1. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/318.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/318.js#L2)

```diff
- export const ids = [318];
+ export const ids = [317, 318];
```

#### 2. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L4` → after: `L4-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L4-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/318.js#L4-L115) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/318.js#L4)

```diff
-   42171: (tt, rt, Bt) => {
+   44994: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => rZ,
+       f: () => yZ
+     });
+     var aZ = QZ(4775),
+       sZ = QZ(1509),
+       GZ = QZ(42598),
+       pZ = QZ(1395);
+ 
+     function yZ(ZZ) {
+       return `AchievementDifficulty-${ZZ}`
+     }
+ 
+     function rZ(ZZ) {
+       let {
+ ... (96 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L9-L10` → after: `L363-L365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L363-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/318.js#L363-L365) · [Before (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/318.js#L9-L10)

```diff
-       j: () => Yt,
-       k: () => Zt
+       k: () => zZ,
+       o: () => qZ,
+       r: () => JZ
```

#### 4. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L12-L100` → after: `L367-L415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L367-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/318.js#L367-L415) · [Before (L12-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/318.js#L12-L100)

```diff
-     var kt = Bt(469),
-       St = Bt(2329),
-       Nt = Bt(8095);
-     class gt {
-       constructor(tt, rt) {
-         this.width = tt, this.capacity = rt, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(tt * rt)
-       }
-       push(tt) {
-         let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const Bt = this.data,
-           kt = this.next * this.width;
-         for (let St = 0; St < this.width; St++) Bt[kt + St] = tt[rt + St];
-         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
-       }
-       rows() {
-         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
- ... (73 more removed lines; see GitHub link above)
+     var aZ = QZ(74),
+       sZ = QZ(4775),
+       GZ = QZ(45008),
+       pZ = QZ(42598),
+       yZ = QZ(45015);
+     const rZ = 6e4,
+       NZ = 60 * rZ,
+       gZ = 24 * NZ;
+ 
+     function IZ(ZZ, fZ) {
+       const QZ = ZZ - fZ;
+       return QZ <= 0 ? null : QZ >= gZ ? {
+         unit: "days",
+         count: Math.floor(QZ / gZ)
+       } : QZ >= NZ ? {
+         unit: "hours",
+ ... (33 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L102-L104` → after: `L417-L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L417-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/318.js#L417-L604) · [Before (L102-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/318.js#L102-L104)

```diff
-         tt[rt + 6] !== Yt.kM && (null === (Bt = this.rings) || void 0 === Bt || Bt.steps.push(tt, rt))
-       }
-       cameraSet(tt, rt) {
+         return null !== (fZ = KZ(ZZ)) && void 0 !== fZ ? fZ : Number.NaN
+       }));
+       return fZ.length > 0 && !Number.isNaN(fZ[0]) && fZ.every((ZZ => ZZ === fZ[0])) ? fZ[0] : null
+     }
+ 
+     function zZ(ZZ) {
+       if (void 0 === ZZ.retiresAt) return null;
+       const fZ = void 0 === ZZ.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(ZZ.addedAt);
+       return Math.max(fZ, Date.parse(ZZ.retiresAt) - gZ)
+     }
+ 
+     function hZ(ZZ, fZ, QZ, aZ) {
+       let {
+         definition: GZ,
+         unlockedAt: yZ
+       } = QZ;
+ ... (172 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L106-L130` → after: `L606-L733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L606-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/318.js#L606-L733) · [Before (L106-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/318.js#L106-L130)

```diff
-         null === (Bt = this.rings) || void 0 === Bt || Bt.cameraSets.push(tt, rt)
-       }
-       mouseMove(tt, rt) {
-         const Bt = this.rings;
-         if (null === Bt) return;
-         const kt = this.sample;
-         kt[0] = tt.timeStamp, kt[1] = performance.now(), kt[2] = tt.movementX, kt[3] = tt.movementY, kt[4] = rt ? 1 : 0, Bt.events.push(kt)
-       }
-       frame(tt, rt, Bt, kt) {
-         const St = this.rings;
-         if (null === St || kt === Dt.none) return;
-         const Nt = this.sample;
-         Nt[0] = performance.now(), Nt[1] = tt, Nt[2] = rt, Nt[3] = Bt, Nt[4] = kt, St.frames.push(Nt)
-       }
-       change(tt) {
-         let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
- ... (9 more removed lines; see GitHub link above)
+         if (aZ.hint) fZ.set(aZ.hint, (null !== (QZ = fZ.get(aZ.hint)) && void 0 !== QZ ? QZ : 0) + 1)
+       }
+       return [...fZ]
+     }
+ 
+     function zZ(ZZ, fZ) {
+       const QZ = (0, GZ.i)(fZ),
+         aZ = QZ && ZZ.shown.getAchievementSet(QZ.scope);
+       return aZ && Object.hasOwn(aZ.achievements, QZ.name) ? KZ(ZZ, aZ, QZ.name) : null
+     }
+ 
+     function hZ(ZZ, fZ) {
+       return (0, NZ.d)(fZ) || Object.hasOwn(ZZ.unlocks, fZ)
+     }
+ 
+     function oZ(ZZ, fZ) {
+ ... (112 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L132-L135` → after: `L735-L744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L735-L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/318.js#L735-L744) · [Before (L132-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/318.js#L132-L135)

```diff
-         const Bt = this.rings;
-         return [`look records (${this.startedClient}): ${nt.join(",")}`, ...null !== (tt = null === Bt || void 0 === Bt ? void 0 : Bt.steps.lines()) && void 0 !== tt ? tt : [], `mousemove events: ${Ut.join(",")}`, ...null !== (rt = null === Bt || void 0 === Bt ? void 0 : Bt.event … [truncated]
-       }
-       toJson(tt, rt) {
+         return null === ZZ.achView ? ZZ : {
+           ...ZZ,
+           achReleasedScopes: null !== (fZ = ZZ.achReleasedScopes) && void 0 !== fZ ? fZ : [],
+           achOwnAll: null !== (QZ = ZZ.achOwnAll) && void 0 !== QZ ? QZ : null
+         }
+       }(ZZ)));
+       return KZ.set(QZ, {
+         userContext: ZZ,
+         response: sZ
+       }), sZ.catch((ZZ => {
```

#### 8. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L137-L146` → after: `L746-L802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L746-L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/318.js#L746-L802) · [Before (L137-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/318.js#L137-L146)

```diff
-         const St = tt - 6e4,
-           Nt = this.rings,
-           gt = function(tt, rt) {
-             var Bt;
-             let kt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const Nt = null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.rows(kt, St)) && void 0 !== Bt ? Bt : [];
-             return {
-               columns: rt,
-               fromMs: 0 === Nt.length ? null : Nt[0][kt],
-               rows: Nt
+         ! function(ZZ) {
+           ZZ instanceof pZ.e && zZ.has(ZZ.httpCode) || ZZ instanceof Error && hZ.has(ZZ) || (0, rZ.reportClientError)("uncaught", ZZ, `achievements_${(0,IZ.i)(ZZ)}`)
+         }(ZZ), (null === (fZ = KZ.get(QZ)) || void 0 === fZ ? void 0 : fZ.response) === sZ && KZ.delete(QZ)
+       })), sZ
+     }
+ 
+     function JZ(ZZ) {
+       return ZZ.urlId ? {
+         playerUrlId: ZZ.urlId
+       } : {
+         playerLowerCaseName: ZZ.name.toLowerCase()
+       }
+     }
+ 
+     function cZ(ZZ, fZ) {
+       nZ(ZZ, JZ(fZ))
+ ... (41 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L148-L179` → after: `L804-L817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L804-L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/318.js#L804-L817) · [Before (L148-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/318.js#L148-L179)

```diff
-           };
-         return {
-           version: kt.d,
-           client: null !== (Bt = this.startedClient) && void 0 !== Bt ? Bt : "not started",
-           savedAt: (new Date).toISOString(),
-           savedAtMs: tt,
-           keptMs: 6e4,
-           page: window.location.href,
-           userAgent: navigator.userAgent,
-           devicePixelRatio: window.devicePixelRatio,
-           screen: {
-             width: window.screen.width,
-             height: window.screen.height
-           },
-           IU: null !== document.pointerLockElement,
-           visibility: document.visibilityState,
- ... (16 more removed lines; see GitHub link above)
+           })
+         })).catch((QZ => {
+           console.error("Failed to load player achievements", QZ), ZZ && gZ({
+             key: rZ,
+             userContext: fZ,
+             state: {
+               status: "failed"
+             }
+           })
+         })), () => {
+           ZZ = !1
+         }
+       }), [rZ, QZ, fZ, IZ]), NZ.key === rZ ? NZ.state : {
+         status: "loading"
```

#### 10. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L183-L188` → after: `L821-L825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L821-L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/318.js#L821-L825) · [Before (L183-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/318.js#L183-L188)

```diff
-   42163: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       LOOK_DEBUG_HEADER: () => xt,
-       endLookDebugTake: () => Kt,
-       saveLookCapture: () => Zt,
-       startLookDebug: () => ft
+   43044: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => sZ,
+       f: () => aZ,
+       j: () => yZ
```

#### 11. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L190-L373` → after: `L827-L839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L827-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/318.js#L827-L839) · [Before (L190-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/318.js#L190-L373)

```diff
-     var kt = Bt(8095),
-       St = Bt(1652),
-       Nt = Bt(2525);
-     const gt = new Map(Object.entries(kt.A).map((tt => {
-       let [rt, Bt] = tt;
-       return [Bt, rt]
-     })));
- 
-     function Lt(tt) {
-       return (0, Nt.v)(tt).toFixed(1)
-     }
- 
-     function Yt(tt, rt) {
-       return `camera set by ${gt.get(tt[rt+1])}: heading ${`${Lt(tt[rt+2])} -> ${Lt(tt[rt+4])}`} deg, pitch ${`${Lt(tt[rt+3])} -> ${Lt(tt[rt+5])}`} deg, at ${tt[rt].toFixed(1)} ms`
-     }
-     var Dt = Bt(42171),
- ... (168 more removed lines; see GitHub link above)
+     const aZ = "Plugin|Achievements",
+       sZ = 8,
+       GZ = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
+ 
+     function pZ(ZZ) {
+       return "object" === typeof ZZ && null !== ZZ && !Array.isArray(ZZ)
+     }
+ 
+     function yZ(ZZ) {
+       return pZ(ZZ) && GZ.includes(ZZ.achKind) ? ZZ : (console.warn("Ignored a malformed achievements message"), null)
+     }
+   },
+   44987: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/319.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/319.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9)

#### 1. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4-L13` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/319.js#L4-L9) · [Before (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/319.js#L4-L13)

```diff
-   42177: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       showInterestPopup: () => Yt
-     });
-     Bt(7265);
-     var kt = Bt(69),
-       St = Bt(1781),
-       Nt = Bt(7271),
-       gt = Bt(6847),
-       Lt = Bt(1338);
+   44679: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => pZ
+     });
+     var aZ = QZ(1866),
+       sZ = QZ(859);
```

#### 2. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L17` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/319.js#L446) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/319.js#L17)

```diff
-         saved: !1
+         ...pZ.c[ZZ]
```

#### 3. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L19-L22` → after: `L448-L489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L448-L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/319.js#L448-L489) · [Before (L19-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/319.js#L19-L22)

```diff
-       return St.NotificationProvider.showCustomPopup({
-         body: rt => (0, Lt.jsx)(Dt, {
-           onSave: Bt => {
-             tt.saved = !0, (0, gt.o)(Bt), rt()
+       for (const QZ of Object.keys(rZ[ZZ])) delete fZ[QZ];
+       return fZ
+     }
+ 
+     function gZ() {
+       var ZZ, fZ;
+       return null === (ZZ = null === (fZ = (0, GZ.h)()) || void 0 === fZ ? void 0 : fZ.localPlayerAlive()) || void 0 === ZZ || ZZ
+     }
+ 
+     function IZ() {
+       var ZZ, fZ;
+       return null !== (ZZ = null === (fZ = (0, GZ.h)()) || void 0 === fZ ? void 0 : fZ.localDeaths()) && void 0 !== ZZ ? ZZ : null
+     }
+     const CZ = {
+         current: gZ,
+         watch: ZZ => {
+ ... (26 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L24-L33` → after: `L491-L556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L491-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/319.js#L491-L556) · [Before (L24-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/319.js#L24-L33)

```diff
-           onSkip: rt
-         }),
-         middleScreenPopupClassName: "InterestPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         onClose: () => {
-           tt.saved || (0, gt.q)("popup")
-         }
-       })
-     }
+           playEmote: ZZ => {
+             var fZ;
+             null === (fZ = (0, GZ.h)()) || void 0 === fZ || fZ.send(yZ.b.PlayEmote, (0, yZ.K)({
+               Xy: ZZ
+             }))
+           },
+           applyTemporaryThirdPerson: ZZ => {
+             var fZ;
+             let {
+               durationMs: QZ
+             } = ZZ;
+             null === (fZ = (0, GZ.h)()) || void 0 === fZ || fZ.thirdPersonFor(QZ)
+           },
+           bindCustomButtonKeys: ZZ => {
+             var fZ;
+             null === (fZ = (0, GZ.h)()) || void 0 === fZ || fZ.bindCustomButtonKeys(ZZ)
+ ... (50 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L36-L46` → after: `L559-L634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L559-L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/319.js#L559-L634) · [Before (L36-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/319.js#L36-L46)

```diff
-       let {
-         onSave: rt,
-         onSkip: Bt
-       } = tt;
-       return (0, kt.useEffect)((() => {
-         (0, gt.k)()
-       }), []), (0, Lt.jsx)(Nt.d, {
-         onSave: rt,
-         onSkip: Bt,
-         padDefaultFocus: !0
-       })
+       pZ = !0;
+       try {
+         ZZ()
+       } finally {
+         pZ = !1
+       }
+     }
+ 
+     function NZ(ZZ, fZ) {
+       if (pZ) return !1;
+       switch (ZZ) {
+         case aZ.hb.MouseDown:
+         case aZ.hb.MouseUp:
+         case aZ.hb.TouchStart:
+         case aZ.hb.TouchEnd:
+         case aZ.hb.TouchCancel:
+ ... (60 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/320.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/320.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d)

#### 1. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/320.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/320.js#L4-L6)

```diff
-   42226: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       PartyStripFigures: () => Xt
+   42640: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       showInterestPopup: () => rZ
```

#### 2. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L8-L16` → after: `L8-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/320.js#L8-L33) · [Before (L8-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/320.js#L8-L16)

```diff
-     var kt = Bt(69),
-       St = Bt(7341),
-       Nt = Bt(39432),
-       gt = Bt(42235),
-       Lt = Bt(42248),
-       Yt = Bt(7336),
-       Dt = Bt(41648),
-       dt = Bt(41661),
-       xt = Bt(7338);
+     QZ(7550);
+     var aZ = QZ(74),
+       sZ = QZ(1782),
+       GZ = QZ(7555),
+       pZ = QZ(7175),
+       yZ = QZ(1395);
+ 
+     function rZ() {
+       const ZZ = {
+         saved: !1
+       };
+       return sZ.NotificationProvider.showCustomPopup({
+         body: fZ => (0, yZ.jsx)(NZ, {
+           onSave: QZ => {
+             ZZ.saved = !0, (0, pZ.m)(QZ), fZ()
+           },
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L19` → after: `L36-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L36-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/320.js#L36-L46) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/320.js#L19)

```diff
-       return (0, Dt.c)(tt)
+       let {
+         onSave: fZ,
+         onSkip: QZ
+       } = ZZ;
+       return (0, aZ.useEffect)((() => {
+         (0, pZ.l)()
+       }), []), (0, yZ.jsx)(GZ.b, {
+         onSave: fZ,
+         onSkip: QZ,
+         padDefaultFocus: !0
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/321.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/321.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49)

#### 1. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/321.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/321.js#L4)

```diff
-   54576: (tt, rt, Bt) => {
+   42678: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/321.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/321.js#L6)

```diff
-       PostMatchWinners: () => Ut
+       PartyStripFigures: () => nZ
```

#### 3. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L8-L17` → after: `L8-L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L8-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/321.js#L8-L127) · [Before (L8-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/321.js#L8-L17)

```diff
-     var kt = Bt(69),
-       St = Bt(1313),
-       Nt = Bt.n(St),
-       gt = Bt(39432),
-       Lt = Bt(42235),
-       Yt = Bt(42248),
-       Dt = Bt(2625),
-       dt = Bt(10406),
-       xt = Bt(10399),
-       nt = Bt(1338);
+     var aZ = QZ(74),
+       sZ = QZ(7618),
+       GZ = QZ(39895),
+       pZ = QZ(42682),
+       yZ = QZ(42698),
+       rZ = QZ(7610),
+       NZ = QZ(42087),
+       gZ = QZ(42100),
+       IZ = QZ(7615);
+ 
+     function CZ(ZZ) {
+       return (0, NZ.d)(ZZ)
+     }
+     class KZ {
+       constructor(ZZ, fZ, QZ) {
+         this.container = ZZ, this.onDone = QZ, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.oC = () => {
+ ... (104 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L21` → after: `L130-L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L130-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/321.js#L130-L132) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/321.js#L21)

```diff
-         view: St
+         people: fZ,
+         onShown: QZ,
+         onStills: NZ
```

#### 5. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L23` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L134-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/321.js#L134-L137) · [Before (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/321.js#L23)

```diff
-       const Ut = (0, Dt.h)("players"),
+       const gZ = (0, aZ.useRef)(null),
+         IZ = (0, aZ.useRef)(QZ);
+       IZ.current = QZ;
+       const CZ = (0, aZ.useRef)(!1),
```

#### 6. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L25-L65` → after: `L139-L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L139-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/321.js#L139-L175) · [Before (L25-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/321.js#L25-L65)

```diff
-         it = St.winners.slice(0, (0, dt.C)(St)),
-         Wt = St.winners.length - it.length,
-         ft = (0, kt.useMemo)((() => it.map((tt => ({
-           cosmetics: (0, dt.i)(tt, Ut.byId),
-           size: 1.15,
-           YF: null,
-           animation: Lt.g
-         })))), [St.report]),
-         Kt = (0, kt.useMemo)((() => ({
-           figures: ft,
-           shown: ft.map((() => !0))
-         })), [ft]);
-       return (0, Yt.e)(Mt, gt.e, Kt), (0, nt.jsxs)("div", {
-         className: "PostMatchWinners",
-         style: {
-           "--figures": it.length,
- ... (25 more removed lines; see GitHub link above)
+         uZ = fZ.map((ZZ => Object.entries((0, sZ.m)(ZZ.cosmetics)))),
+         qZ = JSON.stringify(uZ),
+         zZ = (0, aZ.useMemo)((() => {
+           const ZZ = uZ.map(((ZZ, fZ) => ({
+             cosmetics: ZZ,
+             size: 0 === fZ ? rZ.h : rZ.i,
+             WH: null,
+             animation: pZ.g,
+             lift: rZ.d
+           })));
+           return {
+             figures: ZZ,
+             shown: ZZ.map((() => !0)),
+             onDrawn: () => {
+               var ZZ, fZ;
+               CZ.current = !0, null === (ZZ = vZ.current) || void 0 === ZZ || ZZ.drawn(), null === (fZ = IZ.current) || void 0 === fZ || fZ.call(IZ, !0)
+ ... (21 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L69` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/321.js#L179) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/321.js#L69)

```diff
-   42248: (tt, rt, Bt) => {
+   42698: (ZZ, fZ, QZ) => {
```

#### 8. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L73-L74` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L183-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/321.js#L183-L184) · [Before (L73-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/321.js#L73-L74)

```diff
-     var kt = Bt(69),
-       St = Bt(5898);
+     var aZ = QZ(74),
+       sZ = QZ(6141);
```

#### 9. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L81` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/321.js#L191) · [Before (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/321.js#L81)

```diff
-         } = (0, St.d)(tt);
+         } = (0, sZ.b)(ZZ);
```

#### 10. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L94` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/321.js#L204) · [Before (L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/321.js#L94)

```diff
-   42235: (tt, rt, Bt) => {
+   42682: (ZZ, fZ, QZ) => {
```

#### 11. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L96-L97` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L206-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/321.js#L206-L207) · [Before (L96-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/321.js#L96-L97)

```diff
-       b: () => nt,
-       e: () => xt,
+       d: () => CZ,
+       f: () => IZ,
```

#### 12. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L100-L101` → after: `L210-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L210-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/321.js#L210-L211) · [Before (L100-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/321.js#L100-L101)

```diff
-     var kt = Bt(42243),
-       St = Bt(42239);
+     var aZ = QZ(42695),
+       sZ = QZ(42688);
```

#### 13. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L108-L109` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L218-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/321.js#L218-L219) · [Before (L108-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/321.js#L108-L109)

```diff
-           lk: "catmull-rom-spline",
-           point: [Bt, kt, St + (.5 === tt ? rt : 0)]
+           hG: "catmull-rom-spline",
+           point: [QZ, aZ, sZ + (.5 === ZZ ? fZ : 0)]
```

#### 14. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L116` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/321.js#L226) · [Before (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/321.js#L116)

```diff
-         uk: 3200,
+         KG: 3200,
```

#### 15. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L118` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/321.js#L228) · [Before (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/321.js#L118)

```diff
-         Ak: {
+         uG: {
```

#### 16. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L123` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/321.js#L233) · [Before (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/321.js#L123)

```diff
-                 lk: "catmull-rom-spline",
+                 hG: "catmull-rom-spline",
```

#### 17. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L132` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/321.js#L242) · [Before (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/321.js#L132)

```diff
-                 lk: "catmull-rom-spline",
+                 hG: "catmull-rom-spline",
```

#### 18. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L147` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/321.js#L257) · [Before (L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/321.js#L147)

```diff
-       Yt = (0, St.d)((0, kt.d)(Lt), "mobIdle"),
+       rZ = (0, sZ.c)((0, aZ.e)(yZ), "mobIdle"),
```

#### 19. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L150-L151` → after: `L260-L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L260-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/321.js#L260-L261) · [Before (L150-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/321.js#L150-L151)

```diff
-       xt = (0, St.d)((0, kt.d)(Dt), "gunReady"),
-       nt = (0, St.d)((0, kt.d)(dt), "gunAimed")
+       IZ = (0, sZ.c)((0, aZ.e)(NZ), "gunReady"),
+       CZ = (0, sZ.c)((0, aZ.e)(gZ), "gunAimed")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/322.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/322.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c)

#### 1. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L4` → after: `L4-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L4-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/322.js#L4-L94) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/322.js#L4)

```diff
-   42239: (tt, rt, Bt) => {
+   55088: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       PostMatchWinners: () => KZ
+     });
+     var aZ = QZ(74),
+       sZ = QZ(1360),
+       GZ = QZ.n(sZ),
+       pZ = QZ(39895),
+       yZ = QZ(42682),
+       rZ = QZ(42698),
+       NZ = QZ(2696),
+       gZ = QZ(10630),
+       IZ = QZ(10621),
+       CZ = QZ(1395);
+     const KZ = (0, aZ.memo)((function(ZZ) {
+       var fZ, QZ;
+ ... (75 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L7` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L97-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/322.js#L97-L98) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/322.js#L7)

```diff
-       e: () => Nt
+       f: () => IZ,
+       g: () => rZ
```

#### 3. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L9` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L100-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/322.js#L100-L101) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/322.js#L9)

```diff
-     const kt = new WeakMap;
+     var aZ = QZ(42695),
+       sZ = QZ(42688);
```

#### 4. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L12` → after: `L104-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L104-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/322.js#L104-L111) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/322.js#L12)

```diff
-       return kt.set(tt, rt), tt
+       let [QZ, aZ, sZ] = ZZ;
+       return [0, .5, 1].map((ZZ => ({
+         timeFraction: ZZ,
+         rotation: {
+           hG: "catmull-rom-spline",
+           point: [QZ, aZ, sZ + (.5 === ZZ ? fZ : 0)]
+         }
+       })))
```

#### 5. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L15-L47` → after: `L114-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L114-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/322.js#L114-L142) · [Before (L15-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/322.js#L15-L47)

```diff
-     function Nt(tt) {
-       var rt;
-       return null !== (rt = kt.get(tt)) && void 0 !== rt ? rt : null
-     }
-   },
-   42243: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       d: () => Lt
-     });
-     let kt = function(tt) {
-         return tt[tt.Linear = 0] = "Linear", tt[tt.CatmullRomSpline = 1] = "CatmullRomSpline", tt
-       }({}),
-       St = function(tt) {
-         return tt[tt.NoLoop = 0] = "NoLoop", tt[tt.LoopOnLastFrame = 1] = "LoopOnLastFrame", tt[tt.HoldOnLastFrame = 2] = "HoldOnLastFrame", tt
-       }({});
-     var Nt = Bt(155),
- ... (17 more removed lines; see GitHub link above)
+     function pZ(ZZ, fZ, QZ) {
+       return {
+         KG: 3200,
+         loop: !0,
+         uG: {
+           Root: {
+             timeline: [0, .5, 1].map((ZZ => ({
+               timeFraction: ZZ,
+               position: {
+                 hG: "catmull-rom-spline",
+                 point: [0, .5 === ZZ ? .18 : 0, 0]
+               }
+             })))
+           },
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((ZZ => ({
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L123-L316` → after: `L146-L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L146-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/322.js#L146-L151) · [Before (L123-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/322.js#L123-L316)

```diff
-     Yt.LERP_MODE_SCHEMA_MAPPING = {
-       linear: kt.Linear,
-       "catmull-rom-spline": kt.CatmullRomSpline
-     };
-     class Dt {
-       constructor(tt) {
-         this.animationSchema = tt
-       }
-       createAnimationScript() {
-         const {
-           animation_length: tt,
-           loop: rt,
-           bones: Bt
-         } = this.animationSchema;
-         return {
-           uk: Math.round(1e3 * tt),
- ... (178 more removed lines; see GitHub link above)
+     const yZ = pZ([0, 0, 0], [0, 0, 0], .07),
+       rZ = (0, sZ.c)((0, aZ.e)(yZ), "mobIdle"),
+       NZ = pZ([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       gZ = pZ([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       IZ = (0, sZ.c)((0, aZ.e)(NZ), "gunReady"),
+       CZ = (0, sZ.c)((0, aZ.e)(gZ), "gunAimed")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/323.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/323.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3)

#### 1. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/323.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/323.js#L4)

```diff
-   42260: (tt, rt, Bt) => {
+   42688: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/323.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/323.js#L6)

```diff
-       settleGuestBackupConflict: () => Ut
+       c: () => sZ,
+       g: () => GZ
```

#### 3. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L8-L39` → after: `L9-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L9-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/323.js#L9-L87) · [Before (L8-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/323.js#L8-L39)

```diff
-     var kt = Bt(1156),
-       St = Bt(2505),
-       Nt = Bt(1595),
-       gt = Bt(2439),
-       Lt = Bt(13),
-       Yt = Bt(2948),
-       Dt = Bt(1465),
-       dt = Bt(1100),
-       xt = Bt(1375),
-       nt = Bt(2964);
-     async function Ut() {
-       try {
-         await gt.c;
-         const rt = await xt.userContextManager.getCurrentUserContext(),
-           Bt = dt.c.heldConflict();
-         if (null === Bt) return;
- ... (16 more removed lines; see GitHub link above)
+     const aZ = new WeakMap;
+ 
+     function sZ(ZZ, fZ) {
+       return aZ.set(ZZ, fZ), ZZ
+     }
+ 
+     function GZ(ZZ) {
+       var fZ;
+       return null !== (fZ = aZ.get(ZZ)) && void 0 !== fZ ? fZ : null
+     }
+   },
+   42695: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => yZ
+     });
+     let aZ = function(ZZ) {
+ ... (63 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L41-L57` → after: `L89-L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L89-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/323.js#L89-L310) · [Before (L41-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/323.js#L41-L57)

```diff
-           if (!Mt(await xt.userContextManager.getCurrentUserContext(), tt)) return void it("held", tt);
-           const {
-             backup: kt
-           } = tt;
-           it("yielded", tt);
-           const {
-             gameAccountReleased: St
-           } = rt, Nt = await (0, nt.l)(kt, {
-             leftKeepsGameAccount: !St,
-             gameAccountReleased: St
-           });
-           if (Nt !== kt.accountId) return void console.error(`The app's guest backup gave the device ${kt.accountId}, but it signed in as ${Nt}`);
-           (0, Yt.g)(await xt.userContextManager.getCurrentUserContext(), "welcomeBack")
-         }(Bt, kt)
-       } catch (tt) {
-         console.error("Failed to settle the app's guest backup's conflict:", tt)
- ... (1 more removed lines; see GitHub link above)
+         }
+         const GZ = [];
+         for (let NZ = 0; NZ < sZ.length; NZ++) {
+           var pZ, yZ, rZ;
+           const ZZ = sZ[NZ],
+             fZ = null !== (pZ = sZ[NZ - 1]) && void 0 !== pZ ? pZ : ZZ,
+             aZ = null !== (yZ = sZ[NZ + 1]) && void 0 !== yZ ? yZ : ZZ,
+             gZ = null !== (rZ = sZ[NZ + 2]) && void 0 !== rZ ? rZ : aZ;
+           GZ.push({
+             ...ZZ,
+             ...QZ(fZ.post, fZ.timeFraction, ZZ.post, ZZ.timeFraction, aZ.pre, aZ.timeFraction, gZ.pre, gZ.timeFraction)
+           })
+         }
+         return GZ
+       }
+       createAnimationFrameWithoutPrecomputes(ZZ, fZ, QZ) {
+ ... (206 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L61-L80` → after: `L314-L316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L314-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/323.js#L314-L316) · [Before (L61-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/323.js#L61-L80)

```diff
-       let {
-         whamm: Bt,
-         type: Nt
-       } = tt;
-       return Bt === rt.pageAccountId && null !== Nt && (Nt === kt.c.ANONYMOUS || (0, St.d)(Nt)) && !(0, Lt.g)(Lt.e.get("gameState"))
-     }
- 
-     function it(tt, rt) {
-       let {
-         unread: Bt,
-         pageAccountId: kt,
-         backup: St
-       } = rt;
-       (0, Nt.logClientLineFromEveryPage)("guest_backup_conflict", {
-         outcome: tt,
-         unread: Bt ? "1" : "0",
- ... (4 more removed lines; see GitHub link above)
+       return Math.abs(GZ.d.computeShortestRotation(ZZ[0], fZ[0])) + Math.abs(GZ.d.computeShortestRotation(ZZ[1], fZ[1])) + Math.abs(GZ.d.computeShortestRotation(ZZ[2], fZ[2]))
+     }
+     const AZ = new rZ
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/324.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/324.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2)

#### 1. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/324.js#L4-L6) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/324.js#L4-L9)

```diff
-   44130: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       reportLowDroppedToClassic: () => Ut,
-       reportShaderPackCouldntRun: () => xt,
-       reportShaderPackFailedInGame: () => nt,
-       reportShaderPackSession: () => Mt
+   42716: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       settleGuestBackupConflict: () => KZ
```

#### 2. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L11-L21` → after: `L8-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L8-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/324.js#L8-L57) · [Before (L11-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/324.js#L11-L21)

```diff
-     var kt = Bt(459),
-       St = Bt(928),
-       Nt = Bt(1951),
-       gt = Bt(2362),
-       Lt = Bt(1960),
-       Yt = Bt(42292),
-       Dt = Bt(1187),
-       dt = Bt(42281);
- 
-     function xt(tt) {
-       (0, gt.reportClientError)("matchmake_failed", tt, kt.n[kt.n.SHADER_PACK])
+     var aZ = QZ(1203),
+       sZ = QZ(2559),
+       GZ = QZ(1621),
+       pZ = QZ(2497),
+       yZ = QZ(20),
+       rZ = QZ(3020),
+       NZ = QZ(1514),
+       gZ = QZ(1138),
+       IZ = QZ(1428),
+       CZ = QZ(3031);
+     async function KZ() {
+       try {
+         await pZ.b;
+         const fZ = await IZ.userContextManager.getCurrentUserContext(),
+           QZ = gZ.b.heldConflict();
+         if (null === QZ) return;
+ ... (34 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L24-L39` → after: `L60-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L60-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/324.js#L60-L65) · [Before (L24-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/324.js#L24-L39)

```diff
-     function nt() {
-       xt("shaderPack:failedToCompile"), dt.shaderPackPage.loadActivePreset().then((async tt => {
-         if (null !== tt && void 0 !== tt && tt.presetCopy) {
-           const {
-             turnOffFailedPreset: rt
-           } = await Bt.e(200).then((() => Bt(10649)));
-           await rt(tt.presetCopy)
-         } else if (null !== tt && void 0 !== tt && tt.fromTestArm) {
-           const {
-             noteShaderPackPresetV2LowFailed: tt
-           } = await Promise.resolve().then((() => Bt(6027)));
-           tt()
-         }
-       })).catch((tt => {
-         console.error("Failed to turn off the shader pack preset", tt)
-       }))
+     function vZ(ZZ, fZ) {
+       let {
+         whamm: QZ,
+         type: GZ
+       } = ZZ;
+       return QZ === fZ.pageAccountId && null !== GZ && (GZ === aZ.e.ANONYMOUS || (0, sZ.e)(GZ)) && !(0, yZ.h)(yZ.e.get("gameState"))
```

#### 4. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L42-L68` → after: `L68-L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L68-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/324.js#L68-L78) · [Before (L42-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/324.js#L42-L68)

```diff
-     function Ut() {
-       xt("shaderPack:lowDroppedToClassic"), dt.shaderPackPage.loadActivePreset().then((async tt => {
-         if (null !== tt && void 0 !== tt && tt.presetCopy) {
-           const {
-             turnOffFailedPreset: rt
-           } = await Bt.e(200).then((() => Bt(10649)));
-           await rt(tt.presetCopy)
-         } else if (null !== tt && void 0 !== tt && tt.fromTestArm) {
-           const {
-             noteShaderPackPresetV2LowDroppedOnGl: tt
-           } = await Promise.resolve().then((() => Bt(6027)));
-           tt()
-         }
-       })).catch((tt => {
-         console.error("Failed to turn off the Low WebGL2 dropped", tt)
-       }))
- ... (11 more removed lines; see GitHub link above)
+     function uZ(ZZ, fZ) {
+       let {
+         unread: QZ,
+         pageAccountId: aZ,
+         backup: sZ
+       } = fZ;
+       (0, GZ.logClientLineFromEveryPage)("guest_backup_conflict", {
+         outcome: ZZ,
+         unread: QZ ? "1" : "0",
+         page: aZ,
+         backup: sZ.accountId
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/325.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/325.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5)

#### 1. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/325.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/325.js#L4)

```diff
-   54189: (tt, rt, Bt) => {
+   44609: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L6-L138` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/325.js#L6-L9) · [Before (L6-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/325.js#L6-L138)

```diff
-       CLASSIC_MAX_PLAYERS: () => st.d,
-       DOCS_AGENT_PART_CHARS: () => Jr.b,
-       DOCS_LLMS_FULL_TXT_PATH: () => Jr.d,
-       DOCS_LLMS_TXT_PATH: () => Jr.g,
-       DOCS_LLMS_TXT_URL: () => Jr.i,
-       DOCS_SLUG_PATTERN: () => Jr.k,
-       ROOT_LLMS_TXT_PATH: () => Jr.m,
-       allGamemodeSettings: () => kt.d,
-       arcadeModeStaticConfig: () => Wt.b,
-       arenaStaticConfig: () => Yr,
-       backroomsStaticConfig: () => Lr.c,
-       battleBoxStaticConfig: () => nr,
-       bedwarsStaticConfig: () => yt.e,
-       bloxdAggregatorConfig: () => Yt.b,
-       bloxdPreprodAggregatorConfig: () => Dt.c,
-       bloxdStagingAggregatorConfig: () => dt.b,
- ... (117 more removed lines; see GitHub link above)
+       reportLowDroppedToClassic: () => KZ,
+       reportShaderPackCouldntRun: () => IZ,
+       reportShaderPackFailedInGame: () => CZ,
+       reportShaderPackSession: () => vZ
```

#### 3. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L140-L195` → after: `L11-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L11-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/325.js#L11-L82) · [Before (L140-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/325.js#L140-L195)

```diff
-     var kt = Bt(136),
-       St = Bt(1272),
-       Nt = Bt(42302),
-       gt = Bt(1286),
-       Lt = Bt(1296),
-       Yt = Bt(1283),
-       Dt = Bt(1267),
-       dt = Bt(1279),
-       xt = Bt(1260),
-       nt = Bt(1252),
-       Ut = Bt(488),
-       Mt = Bt(523),
-       it = Bt(494),
-       Wt = Bt(503),
-       ft = Bt(507),
-       Kt = Bt(514),
- ... (40 more removed lines; see GitHub link above)
+     var aZ = QZ(459),
+       sZ = QZ(904),
+       GZ = QZ(1946),
+       pZ = QZ(2379),
+       yZ = QZ(1957),
+       rZ = QZ(42741),
+       NZ = QZ(1230),
+       gZ = QZ(42725);
+ 
+     function IZ(ZZ) {
+       (0, pZ.reportClientError)("matchmake_failed", ZZ, aZ.n[aZ.n.SHADER_PACK])
+     }
+ 
+     function CZ() {
+       IZ("shaderPack:failedToCompile"), gZ.shaderPackPage.loadActivePreset().then((async ZZ => {
+         if (null !== ZZ && void 0 !== ZZ && ZZ.presetCopy) {
+ ... (56 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L197-L207` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L84-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/325.js#L84-L86) · [Before (L197-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/325.js#L197-L207)

```diff
-         type: "Arena",
-         title: "Battle Arena",
-         description: "Fight for glory in a 2v2v2v2v2v2v2v2 arena!",
-         smallPicture: "battle_arena",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
```

#### 5. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L209-L418` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L88-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/325.js#L88-L89) · [Before (L209-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/325.js#L209-L418)

```diff
-       Dr = {
-         type: "Arena",
-         title: "Goldrush",
-         description: "Who is the best miner?\nMine gold and deposit it at your spawn, but beware of others killing you",
-         smallPicture: "goldrushThumbnail",
-         largePicture: "goldrushThumbnailLarge",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-       },
-       dr = {
-         type: "Arena",
- ... (194 more removed lines; see GitHub link above)
+       rZ = "playSessionGameNameWithVariation",
+       NZ = "wasMatchmakePlayer";
```

#### 6. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L420-L421` → after: `L91-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L91-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/325.js#L91-L102) · [Before (L420-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/325.js#L420-L421)

```diff
-     function Fr(tt, rt, Bt) {
-       return `<${tt}><h2>${(0,mr.f)(rt)}</h2>${Bt}</${tt}>`
+     function gZ() {
+       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pZ.m;
+       (0, GZ.e)(ZZ, yZ)
+     }
+ 
+     function IZ() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pZ.m).setItem(NZ, !0)
+     }
+ 
+     function CZ() {
+       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pZ.m;
+       return (0, GZ.b)(ZZ, yZ)
```

#### 7. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L425-L469` → after: `L106-L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L106-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/325.js#L106-L125) · [Before (L425-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/325.js#L425-L469)

```diff
-       return tt.map((tt => `<p>${(0,mr.f)(tt)}</p>`)).join("")
-     }
- 
-     function ar(tt) {
-       return `<ul>${tt.map((tt=>`<li>${tt}</li>`)).join("")}</ul>`
-     }
- 
-     function sr(tt) {
-       return ar(tt.map(mr.f))
-     }
- 
-     function Cr(tt, rt) {
-       return ar(tt.similarGames.map((tt => {
-         var Bt, St;
-         const Nt = null !== (Bt = null === (St = yr.c[tt]) || void 0 === St ? void 0 : St.name) && void 0 !== Bt ? Bt : rt(kt.d[tt].title);
-         return `<a href="${(0,mr.f)((0,mr.w)(tt))}">${(0,mr.f)(Nt)}</a>`
- ... (29 more removed lines; see GitHub link above)
+       let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pZ.m;
+       const QZ = (0, GZ.b)(fZ, yZ),
+         gZ = function(ZZ) {
+           const fZ = ZZ.getItem(rZ);
+           return "string" !== typeof fZ ? null : fZ
+         }(fZ),
+         IZ = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pZ.m).getItem(NZ)
+         }(fZ);
+       let CZ;
+       return CZ = null !== QZ && null !== gZ && (0, GZ.c)(fZ, yZ) && function(ZZ, fZ, QZ) {
+           const sZ = (0, aZ.Lb)(ZZ),
+             GZ = (0, aZ.Lb)(fZ),
+             pZ = (0, aZ.Fb)(ZZ),
+             yZ = (0, aZ.Fb)(fZ);
+           return !(sZ !== GZ || !QZ) || sZ === GZ && pZ === yZ
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/326.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/326.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a)

#### 1. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/326.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/326.js#L4)

```diff
-   44586: (tt, rt, Bt) => {
+   54711: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L6` → after: `L6-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L6-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/326.js#L6-L138) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/326.js#L6)

```diff
-       LobbyManageView: () => wr
+       CLASSIC_MAX_PLAYERS: () => tZ.b,
+       DOCS_AGENT_PART_CHARS: () => Df.c,
+       DOCS_LLMS_FULL_TXT_PATH: () => Df.g,
+       DOCS_LLMS_TXT_PATH: () => Df.j,
+       DOCS_LLMS_TXT_URL: () => Df.k,
+       DOCS_SLUG_PATTERN: () => Df.m,
+       ROOT_LLMS_TXT_PATH: () => Df.n,
+       allGamemodeSettings: () => aZ.e,
+       arcadeModeStaticConfig: () => qZ.b,
+       arenaStaticConfig: () => yf,
+       backroomsStaticConfig: () => pf.d,
+       battleBoxStaticConfig: () => If,
+       bedwarsStaticConfig: () => XZ.c,
+       bloxdAggregatorConfig: () => rZ.d,
+       bloxdPreprodAggregatorConfig: () => NZ.b,
+       bloxdStagingAggregatorConfig: () => gZ.c,
+ ... (117 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L8-L1270` → after: `L140-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L140-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/326.js#L140-L195) · [Before (L8-L1270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/326.js#L8-L1270)

```diff
-     var kt = Bt(69),
-       St = Bt(1938),
-       Nt = Bt(42775),
-       gt = Bt(4437),
-       Lt = Bt(4446),
-       Yt = Bt(42630),
-       Dt = Bt(1313),
-       dt = Bt.n(Dt),
-       xt = Bt(1452),
-       nt = Bt(39400),
-       Ut = Bt(1815),
-       Mt = Bt(1912),
-       it = Bt(1120);
-     var Wt = Bt(2625),
-       ft = Bt(5726),
-       Kt = Bt(1902),
- ... (1247 more removed lines; see GitHub link above)
+     var aZ = QZ(143),
+       sZ = QZ(1306),
+       GZ = QZ(42753),
+       pZ = QZ(1323),
+       yZ = QZ(1343),
+       rZ = QZ(1317),
+       NZ = QZ(1299),
+       gZ = QZ(1312),
+       IZ = QZ(1291),
+       CZ = QZ(1286),
+       KZ = QZ(502),
+       vZ = QZ(526),
+       uZ = QZ(504),
+       qZ = QZ(511),
+       zZ = QZ(519),
+       hZ = QZ(522),
+ ... (40 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1272-L1287` → after: `L197-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L197-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/326.js#L197-L207) · [Before (L1272-L1287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/326.js#L1272-L1287)

```diff
-         players: {
-           icon: "user-group",
-           title: "lobbyManage:players"
-         },
-         joining: {
-           icon: "door-open",
-           title: "lobbyManage:joining"
-         },
-         rules: {
-           icon: "list",
-           title: "lobbyManage:rules"
-         },
-         leaderboard: {
-           icon: "trophy",
-           title: "lobbyManage:leaderboard"
-         }
+         type: "Arena",
+         title: "Battle Arena",
+         description: "Fight for glory in a 2v2v2v2v2v2v2v2 arena!",
+         smallPicture: "battle_arena",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 5. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1289-L1761` → after: `L209-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L209-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/326.js#L209-L249) · [Before (L1289-L1761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/326.js#L1289-L1761)

```diff
-       fr = 5,
-       Kr = (0, kt.memo)((function(tt) {
-         let {
-           page: rt,
-           manage: Bt,
-           leaderboard: St,
-           focusRequest: Nt,
-           onFocused: gt,
-           ruleRowsShown: Lt
-         } = tt;
-         return "leaderboard" === rt ? (0, mt.jsx)(kt.Suspense, {
-           fallback: (0, mt.jsx)("div", {
-             className: "LobbyManageLoading",
-             children: (0, mt.jsx)(Mt.c, {})
-           }),
-           children: St
- ... (457 more removed lines; see GitHub link above)
+       rf = {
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
+       },
+       Nf = {
+         type: "Arena",
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1763-L1764` → after: `L251-L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L251-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/326.js#L251-L267) · [Before (L1763-L1764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/326.js#L1763-L1764)

```diff
-         Xt = () => {
-           null !== nt.current && Zt(nt.current)
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+       },
+       If = {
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

#### 7. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1766-L1778` → after: `L269-L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L269-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/326.js#L269-L323) · [Before (L1766-L1778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/326.js#L1766-L1778)

```diff
-         Qt = () => {
-           const tt = Bt.current,
-             kt = tt.getBoundingClientRect().top,
-             St = rt.map((tt => {
-               var rt, Bt;
-               return (null !== (rt = null === (Bt = Dt.current.get(tt)) || void 0 === Bt ? void 0 : Bt.getBoundingClientRect().top) && void 0 !== rt ? rt : 1 / 0) - kt
-             })),
-             Nt = null === Lt && tt.scrollTop + tt.clientHeight >= tt.scrollHeight - 1;
-           it(rt[function(tt, rt) {
-             if (rt) return tt.length - 1;
-             const Bt = tt.findLastIndex((tt => tt <= 1));
-             return Math.max(0, Bt)
-           }(St, Nt)])
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: ""
+       },
+       Cf = {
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

#### 8. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1780-L1799` → after: `L325-L362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L325-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/326.js#L325-L362) · [Before (L1780-L1799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/326.js#L1780-L1799)

```diff
-         wt = () => {
-           null !== nt.current && (Kt(null), Qt())
-         };
-       (0, kt.useLayoutEffect)((() => {
-         null === nt.current || rt.includes(nt.current) || wt()
-       })), (0, kt.useLayoutEffect)((() => {
-         const tt = nt.current;
-         null !== tt && (null === Lt || rt.indexOf(Lt) < rt.indexOf(tt)) && Zt(tt)
-       }), [gt]), (0, kt.useEffect)((() => {
-         const tt = new ResizeObserver(Xt);
-         return tt.observe(Bt.current), tt.observe(St.current), () => {
-           tt.disconnect()
-         }
-       }), []);
-       const ht = (0, kt.useRef)(new Map);
-       return {
- ... (4 more removed lines; see GitHub link above)
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+       },
+       qf = {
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
+       zf = {
+ ... (22 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1801-L1806` → after: `L364-L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L364-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/326.js#L364-L407) · [Before (L1801-L1806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/326.js#L1801-L1806)

```diff
-         placeHeld: Xt,
-         sectionRef: tt => {
-           let rt = ht.current.get(tt);
-           return void 0 === rt && (rt = rt => {
-             rt ? Dt.current.set(tt, rt) : Dt.current.delete(tt)
-           }, ht.current.set(tt, rt)), rt
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+       },
+       of = {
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
+       nf = {
+ ... (28 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1808-L1862` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/326.js#L409) · [Before (L1808-L1862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/326.js#L1808-L1862)

```diff
-         scrollerProps: {
-           onScroll: () => {
-             null === nt.current ? Qt() : Math.abs(Bt.current.scrollTop - Ut.current) > 1 && wt()
-           },
-           onClick: tt => {
-             var rt;
-             null !== (rt = Nt.current) && void 0 !== rt && rt.contains(tt.target) || wt()
-           },
-           onFocus: tt => {
-             var rt;
-             const Bt = null === nt.current ? null : Dt.current.get(nt.current);
-             !Bt || Bt.contains(tt.target) || null !== (rt = Nt.current) && void 0 !== rt && rt.contains(tt.target) || wt()
-           }
-         }
-       }
-     }
- ... (39 more removed lines; see GitHub link above)
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 11. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1864-L1915` → after: `L411-L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L411-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/326.js#L411-L418) · [Before (L1864-L1915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/326.js#L1864-L1915)

```diff
-       return (0, dt.jsxs)("div", {
-         className: "PlayerNameField",
-         onKeyDown: tt => {
-           tt.target === nt.current && "Escape" !== tt.key && tt.stopPropagation()
-         },
-         children: [(0, dt.jsxs)("div", {
-           className: Nt()("AddFriendBodyOverlay", `AddFriendBodyOverlay${it}`),
-           children: ["Loading" === it && (0, dt.jsx)(Yt.c, {}), "Success" === it && (0, dt.jsx)(Dt.b, {
-             name: "check"
-           }), "Error" === it && ft]
-         }), (0, dt.jsxs)("div", {
-           className: "PlayerSearch",
-           children: [(0, dt.jsx)(gt.e, {
-             className: "PlayerSearchInput",
-             domRef: nt,
-             maxLength: 32,
- ... (36 more removed lines; see GitHub link above)
+     var bf = QZ(2027),
+       Af = QZ(2044),
+       Wf = QZ(6932),
+       Sf = QZ(6940),
+       Lf = QZ(2036),
+       ef = QZ(5600),
+       Mf = QZ(2003),
+       Xf = QZ(2062);
```

#### 12. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1917-L1968` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L420-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/326.js#L420-L421) · [Before (L1917-L1968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/326.js#L1917-L1968)

```diff
-     function xt(tt) {
-       let {
-         visibility: rt,
-         onPick: Bt
-       } = tt;
-       const {
-         t: St
-       } = (0, gt.B)(), xt = (0, kt.useRef)([]);
-       return (0, Yt.jsx)("div", {
-         className: "WorldSocialTiles",
-         role: "group",
-         "aria-label": St("worldSocial:whoCanJoin"),
-         children: dt.map(((tt, kt) => {
-           const gt = tt === rt;
-           return (0, Yt.jsxs)("button", {
-             ref: tt => {
- ... (36 more removed lines; see GitHub link above)
+     function df(ZZ, fZ, QZ) {
+       return `<${ZZ}><h2>${(0,Mf.e)(fZ)}</h2>${QZ}</${ZZ}>`
```

#### 13. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1981-L2017` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/326.js#L425) · [Before (L1981-L2017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/326.js#L1981-L2017)

```diff
-       let {
-         kn: rt,
-         children: Bt,
-         ...Lt
-       } = tt;
-       const {
-         t: Yt
-       } = (0, kt.B)();
-       return (0, gt.jsx)("div", {
-         className: "WhitelistTickRow",
-         onClick: () => {
-           rt.onChange(!rt.on)
-         },
-         children: (0, gt.jsx)(St.d, {
-           ...Lt,
-           opensProfileCard: !1,
- ... (21 more removed lines; see GitHub link above)
+       return ZZ.map((ZZ => `<p>${(0,Mf.e)(ZZ)}</p>`)).join("")
```

#### 14. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L2041-L2125` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/326.js#L429) · [Before (L2041-L2125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/326.js#L2041-L2125)

```diff
-       let {
-         worldCode: rt,
-         message: Bt,
-         discordInvite: St,
-         pending: Kt
-       } = tt;
-       const {
-         t: Zt
-       } = (0, gt.B)(), {
-         isTouchScreen: Xt
-       } = (0, Dt.j)(["isTouchScreen"]), [Qt] = (0, kt.useState)(Xt), wt = Yt.featureFlags.canUseInviteLinks || (0, xt.e)(), ht = (0, Ut.k)(wt && null === Bt), [Ot, jt] = (0, xt.l)(), Pt = (0, kt.useRef)(null);
-       if (null !== Bt) return (0, ft.jsxs)("div", {
-         className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
-         children: [(0, ft.jsx)(it.b, {
-           name: "lock"
-         }), (0, ft.jsx)("span", {
- ... (69 more removed lines; see GitHub link above)
+       return `<ul>${ZZ.map((ZZ=>`<li>${ZZ}</li>`)).join("")}</ul>`
```

#### 15. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L2143-L2154` → after: `L432-L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L432-L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/326.js#L432-L433) · [Before (L2143-L2154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/326.js#L2143-L2154)

```diff
-     function xt(tt, rt) {
-       var Bt;
-       return {
-         isError: !1,
-         name: tt,
-         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
-         cosmetics: null !== rt && void 0 !== rt ? rt : {},
-         nameColour: null !== (Bt = null === rt || void 0 === rt ? void 0 : rt.nameColour) && void 0 !== Bt ? Bt : kt.c,
-         location: {
-           status: "offline"
-         }
-       }
+     function Hf(ZZ) {
+       return tf(ZZ.map(Mf.e))
```

#### 16. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L2157-L2200` → after: `L436-L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L436-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/326.js#L436-L441) · [Before (L2157-L2200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/326.js#L2157-L2200)

```diff
-     function nt(tt) {
-       let {
-         player: rt,
-         isFriend: Bt = !1,
-         status: kt,
-         showLocation: Yt = void 0 === kt,
-         kn: xt,
-         onSendFriendRequest: nt,
-         actions: Ut,
-         zIndex: Mt
-       } = tt;
-       const {
-         t: it
-       } = (0, St.B)();
-       let Wt = kt;
-       null !== xt && void 0 !== xt && xt.on && (Wt = (0, dt.jsxs)(dt.Fragment, {
- ... (28 more removed lines; see GitHub link above)
+     function Pf(ZZ, fZ) {
+       return tf(ZZ.similarGames.map((ZZ => {
+         var QZ, sZ;
+         const GZ = null !== (QZ = null === (sZ = Xf.b[ZZ]) || void 0 === sZ ? void 0 : sZ.name) && void 0 !== QZ ? QZ : fZ(aZ.e[ZZ].title);
+         return `<a href="${(0,Mf.e)((0,Mf.x)(ZZ))}">${(0,Mf.e)(GZ)}</a>`
+       })))
```

#### 17. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L2202-L2230` → after: `L443-L455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L443-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/326.js#L443-L455) · [Before (L2202-L2230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/326.js#L2202-L2230)

```diff
- 
-     function Ut(tt) {
-       let {
-         row: rt,
-         kn: Bt,
-         canInvite: kt,
-         pending: Nt,
-         invited: gt,
-         onInvite: Lt,
-         zIndex: Dt
-       } = tt;
-       const {
-         t: xt
-       } = (0, St.B)(), Ut = "online" === rt.place ? Yt.g : Yt.j;
-       return (0, dt.jsx)(nt, {
-         player: rt.friend,
- ... (13 more removed lines; see GitHub link above)
+     async function Uf(ZZ, fZ) {
+       const QZ = (0, Mf.z)(ZZ);
+       if (!QZ) return null;
+       const aZ = await (0, Xf.e)(QZ),
+         sZ = (0, Xf.c)(aZ),
+         GZ = aZ.faq.map((ZZ => {
+           let {
+             question: fZ,
+             answer: QZ
+           } = ZZ;
+           return `<h3>${(0,Mf.e)(fZ)}</h3><p>${(0,Mf.e)(QZ)}</p>`
+         })).join("");
+       return `<main style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"><article>${[`<header><h1>${(0,Mf.e)(aZ.name)}</h1><p>${(0,Mf.e)(aZ.description)}</p></header>`,df("section",sZ.whatIs,Ef(aZ.whatIs)),df("section",sZ.howToPlay,Ef(aZ.howToPlay)) … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L2233` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/326.js#L461) · [Before (L2233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/326.js#L2233)

```diff
-   42511: (tt, rt, Bt) => {
+   42753: (ZZ, fZ, QZ) => {
```

#### 19. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L2235-L2237` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/326.js#L463) · [Before (L2235-L2237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/326.js#L2235-L2237)

```diff
-       e: () => dt,
-       i: () => Yt,
-       l: () => Ut
+       b: () => sZ
```

#### 20. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L2239-L2243` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/326.js#L465) · [Before (L2239-L2243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/326.js#L2239-L2243)

```diff
-     var kt = Bt(69),
-       St = Bt(3063),
-       Nt = Bt(2600),
-       gt = Bt(1375),
-       Lt = Bt(2153);
+     var aZ = QZ(143);
```

#### 21. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L2264-L2459` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/326.js#L469) · [Before (L2264-L2459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/326.js#L2264-L2459)

```diff
-       return null !== (tt = null === (rt = gt.userContextManager.peekCurrentUserContextOwner()) || void 0 === rt ? void 0 : rt.whamm) && void 0 !== tt ? tt : null
-     }
- 
-     function Ut(tt) {
-       const [rt] = (0, kt.useState)((() => function(tt) {
-         var rt;
-         const Bt = null !== (rt = Dt.get(tt)) && void 0 !== rt ? rt : null;
-         return null !== Bt && void 0 !== Bt && Bt.answer && "error" in Bt.answer ? null : Bt
-       }(tt))), [Bt] = (0, kt.useState)((() => function(tt, rt) {
-         if (null !== rt && void 0 !== rt && rt.answer && "settings" in rt.answer) return {
-           settings: rt.answer.settings,
-           cached: !1
-         };
-         const Bt = function(tt) {
-           var rt;
-           if (!tt) return null;
- ... (180 more removed lines; see GitHub link above)
+       return null !== (fZ = null === (QZ = (0, aZ.r)(ZZ)) || void 0 === QZ ? void 0 : QZ.defaultListedVariation) && void 0 !== fZ ? fZ : ZZ
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/327.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/327.js` (59 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042)

#### 1. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L4)

```diff
-   43354: (tt, rt, Bt) => {
+   43806: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8-L30` → after: `L8-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L8-L30) · [Before (L8-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L8-L30)

```diff
-     Bt(9790);
-     var kt = Bt(69),
-       St = Bt(43360),
-       Nt = Bt(43608),
-       gt = Bt(43720),
-       Lt = Bt(43741),
-       Yt = Bt(43746),
-       Dt = Bt(43822),
-       dt = Bt(43824),
-       xt = Bt(43826),
-       nt = Bt(43864),
-       Ut = (Bt(43869), Bt(778)),
-       Mt = Bt(931),
-       it = Bt(1452),
-       Wt = Bt(13),
-       ft = Bt(5898),
- ... (7 more removed lines; see GitHub link above)
+     QZ(10049);
+     var aZ = QZ(74),
+       sZ = QZ(43811),
+       GZ = QZ(44100),
+       pZ = QZ(44194),
+       yZ = QZ(44229),
+       rZ = QZ(44238),
+       NZ = QZ(44310),
+       gZ = QZ(44319),
+       IZ = QZ(44325),
+       CZ = QZ(44362),
+       KZ = (QZ(44371), QZ(746)),
+       vZ = QZ(913),
+       uZ = QZ(1509),
+       qZ = QZ(20),
+       zZ = QZ(6141),
+ ... (7 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L84) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L84)

```diff
-       } = (0, it.B)(), {
+       } = (0, uZ.J)(), {
```

#### 4. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L86` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L86) · [Before (L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L86)

```diff
-       } = (0, Wt.j)(["clientEscMenuOptions"]), Dr = (0, kt.useRef)(null), dr = (0, kt.useRef)(null), xr = (0, kt.useRef)(null), nr = (0, ft.d)(Dr), [Ur, Mr] = (0, kt.useState)(!1), [ir, Wr] = (0, kt.useState)(!1), [fr, Kr] = (0, kt.useState)(!0), Zr = (0, kt.useRef)(!1), [Xr, Qr] … [truncated]
+       } = (0, qZ.p)(["clientEscMenuOptions"]), rf = (0, aZ.useRef)(null), Nf = (0, aZ.useRef)(null), gf = (0, aZ.useRef)(null), If = (0, zZ.b)(rf), [Cf, Kf] = (0, aZ.useState)(!1), [vf, uf] = (0, aZ.useState)(!1), [qf, zf] = (0, aZ.useState)(!0), hf = (0, aZ.useRef)(!1), [of, nf] … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L119) · [Before (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L119)

```diff
-         ur = null !== cr && void 0 !== cr ? cr : Tr,
+         Vf = null !== Lf && void 0 !== Lf ? Lf : kf,
```

#### 6. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L136) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L136)

```diff
-               return null !== (St = null === (Nt = rt.frequencies[tt + mr[0]]) || void 0 === Nt || null === (gt = Nt[Bt + mr[1]]) || void 0 === gt ? void 0 : gt[kt + mr[2]]) && void 0 !== St ? St : 0
+               return null !== (sZ = null === (GZ = fZ.frequencies[ZZ + Mf[0]]) || void 0 === GZ || null === (pZ = GZ[QZ + Mf[1]]) || void 0 === pZ ? void 0 : pZ[aZ + Mf[2]]) && void 0 !== sZ ? sZ : 0
```

#### 7. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L167) · [Before (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L167)

```diff
-             }(ur.position, rr(ur), pr, ((rt, kt, St) => (0, Xt.v)(tt(rt, kt, St), Bt, pt)));
+             }(Vf.position, Zf(Vf), Ef, ((fZ, aZ, sZ) => (0, nZ.A)(ZZ(fZ, aZ, sZ), QZ, EZ)));
```

#### 8. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L177) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L177)

```diff
-         } = (0, Qt.i)({
+         } = (0, JZ.d)({
```

#### 9. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L180` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L180) · [Before (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L180)

```diff
-           bC: tt => {
+           Nk: ZZ => {
```

#### 10. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L188) · [Before (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L188)

```diff
-             }(null !== rt && void 0 !== rt ? rt : Jr.current.fittedView, tt)))
+             }(null !== fZ && void 0 !== fZ ? fZ : Df.current.fittedView, ZZ)))
```

#### 11. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L198` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L198) · [Before (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L198)

```diff
-             const Bt = new St.b(tt, !0, {
+             const QZ = new sZ.d(ZZ, !0, {
```

#### 12. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L201-L204` → after: `L201-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L201-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L201-L204) · [Before (L201-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L201-L204)

```diff
-               kt = new Nt.c(Bt),
-               [Ut, Mt, it] = Xt.W;
-             kt.clearColor = new Dt.d(Ut / 255, Mt / 255, it / 255, 1);
-             const Wt = new gt.e("Heatmap3DCamera", dt.d.Zero(), kt);
+               aZ = new GZ.b(QZ),
+               [KZ, vZ, uZ] = nZ.T;
+             aZ.clearColor = new NZ.e(KZ / 255, vZ / 255, uZ / 255, 1);
+             const qZ = new pZ.e("Heatmap3DCamera", gZ.c.Zero(), aZ);
```

#### 13. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L206-L210` → after: `L206-L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L206-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L206-L210) · [Before (L206-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L206-L210)

```diff
-             const ft = new Lt.b("Heatmap3DLight", new dt.d(.4, 1, -.6), kt);
-             ft.diffuse = Dt.b.White(), ft.groundColor = Dt.b.Black(), ft.specular = Dt.b.Black();
-             const Kt = new Yt.e("Heatmap3DCellMaterial", kt);
-             Kt.diffuseColor = new Dt.b(.4, .4, .4), Kt.emissiveColor = new Dt.b(.62, .62, .62), Kt.specularColor = Dt.b.Black();
-             const Zt = (0, xt.e)("Heatmap3DCells", {
+             const zZ = new yZ.e("Heatmap3DLight", new gZ.c(.4, 1, -.6), aZ);
+             zZ.diffuse = NZ.c.White(), zZ.groundColor = NZ.c.Black(), zZ.specular = NZ.c.Black();
+             const hZ = new rZ.d("Heatmap3DCellMaterial", aZ);
+             hZ.diffuseColor = new NZ.c(.4, .4, .4), hZ.emissiveColor = new NZ.c(.62, .62, .62), hZ.specularColor = NZ.c.Black();
+             const oZ = (0, IZ.c)("Heatmap3DCells", {
```

#### 14. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L213-L214` → after: `L213-L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L213-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L213-L214) · [Before (L213-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L213-L214)

```diff
-             Zt.material = Kt, Zt.GV = !1, Zt.rT = !0, Zt.isVisible = !1;
-             const Qt = (0, xt.e)("Heatmap3DTranslucentCells", {
+             oZ.material = hZ, oZ.pD = !1, oZ.rD = !0, oZ.isVisible = !1;
+             const JZ = (0, IZ.c)("Heatmap3DTranslucentCells", {
```

#### 15. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L217-L220` → after: `L217-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L217-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L217-L220) · [Before (L217-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L217-L220)

```diff
-             Qt.material = Kt, Qt.hasVertexAlpha = !0, Qt.GV = !1, Qt.rT = !0, Qt.isVisible = !1;
-             const wt = new Yt.e("Heatmap3DSchematicMaterial", kt);
-             wt.diffuseColor = new Dt.b(.6, .6, .6), wt.emissiveColor = new Dt.b(.4, .4, .4), wt.specularColor = Dt.b.Black();
-             const ht = (0, xt.e)("Heatmap3DSchematicBlocks", {
+             JZ.material = hZ, JZ.hasVertexAlpha = !0, JZ.pD = !1, JZ.rD = !0, JZ.isVisible = !1;
+             const cZ = new rZ.d("Heatmap3DSchematicMaterial", aZ);
+             cZ.diffuseColor = new NZ.c(.6, .6, .6), cZ.emissiveColor = new NZ.c(.4, .4, .4), cZ.specularColor = NZ.c.Black();
+             const bZ = (0, IZ.c)("Heatmap3DSchematicBlocks", {
```

#### 16. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L223-L224` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L223-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L223-L224) · [Before (L223-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L223-L224)

```diff
-             ht.material = wt, ht.GV = !1, ht.rT = !0, ht.isVisible = !1;
-             const Ot = (0, nt.c)("Heatmap3DTarget", {
+             bZ.material = cZ, bZ.pD = !1, bZ.rD = !0, bZ.isVisible = !1;
+             const AZ = (0, CZ.b)("Heatmap3DTarget", {
```

#### 17. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L227` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L227) · [Before (L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L227)

```diff
-             return Ot.color = new Dt.b(.06, .14, .23), Ot.renderingGroupId = 1, Ot.GV = !1, Ot.isVisible = !1, {
+             return AZ.color = new NZ.c(.06, .14, .23), AZ.renderingGroupId = 1, AZ.pD = !1, AZ.isVisible = !1, {
```

#### 18. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L229` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L229) · [Before (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L229)

```diff
-               KB: kt,
+               ip: aZ,
```

#### 19. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L234` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L234) · [Before (L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L234)

```diff
-                 Qp: new Float32Array(0),
+                 RP: new Float32Array(0),
```

#### 20. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L253` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L253) · [Before (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L253)

```diff
-           tt.fov !== rt.targetFieldOfView && (tt.fov += (rt.targetFieldOfView - tt.fov) * (tt.fov > rt.targetFieldOfView ? .3 : .2), Math.abs(rt.targetFieldOfView - tt.fov) < 5e-4 && (tt.fov = rt.targetFieldOfView), rt.needsRender = !0), rt.needsRender && (rt.KB.render(), rt.need … [truncated]
+           ZZ.fov !== fZ.targetFieldOfView && (ZZ.fov += (fZ.targetFieldOfView - ZZ.fov) * (ZZ.fov > fZ.targetFieldOfView ? .3 : .2), Math.abs(fZ.targetFieldOfView - ZZ.fov) < 5e-4 && (ZZ.fov = fZ.targetFieldOfView), fZ.needsRender = !0), fZ.needsRender && (fZ.ip.render(), fZ.need … [truncated]
```

#### 21. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L269` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L269) · [Before (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L269)

```diff
-             const kt = Jr.current.mouseSensitivity * ht.g;
+             const aZ = Df.current.mouseSensitivity * bZ.d;
```

#### 22. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L277` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L277) · [Before (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L277)

```diff
-             }(null !== tt && void 0 !== tt ? tt : Jr.current.fittedView, rt.movementX * kt, rt.movementY * kt)))
+             }(null !== ZZ && void 0 !== ZZ ? ZZ : Df.current.fittedView, fZ.movementX * aZ, fZ.movementY * aZ)))
```

#### 23. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L280` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L280) · [Before (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L280)

```diff
-           document.removeEventListener("pointerlockchange", rt), document.removeEventListener("pointerlockerror", Bt), document.removeEventListener("pointermove", kt), document.pointerLockElement === tt && (0, wt.d)()
+           document.removeEventListener("pointerlockchange", fZ), document.removeEventListener("pointerlockerror", QZ), document.removeEventListener("pointermove", aZ), document.pointerLockElement === ZZ && (0, cZ.c)()
```

#### 24. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L287` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L287) · [Before (L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L287)

```diff
-         null !== tt && (tt.targetFieldOfView = sr * (hr ? Pt : 1))
+         null !== ZZ && (ZZ.targetFieldOfView = Hf * (bf ? SZ : 1))
```

#### 25. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L297) · [Before (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L297)

```diff
-               Dt = (0, Xt.v)(tt, Bt, kt);
+               NZ = (0, nZ.A)(ZZ, QZ, aZ);
```

#### 26. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L299-L300` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L299-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L299-L300) · [Before (L299-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L299-L300)

```diff
-             const [dt, xt, nt] = (0, Xt.n)((0, Xt.K)(tt, Bt)), Ut = Dt >= 1;
-             (Ut ? St : gt).push(rt.positions[3 * Yt] + .5, rt.positions[3 * Yt + 1] + .5, rt.positions[3 * Yt + 2] + .5), (Ut ? Nt : Lt).push(dt / 255, xt / 255, nt / 255, Dt)
+             const [gZ, IZ, CZ] = (0, nZ.s)((0, nZ.L)(ZZ, QZ)), KZ = NZ >= 1;
+             (KZ ? sZ : pZ).push(fZ.positions[3 * rZ] + .5, fZ.positions[3 * rZ + 1] + .5, fZ.positions[3 * rZ + 2] + .5), (KZ ? GZ : yZ).push(gZ / 255, IZ / 255, CZ / 255, NZ)
```

#### 27. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L303` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L303) · [Before (L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L303)

```diff
-             Qp: Float32Array.from(gt),
+             RP: Float32Array.from(pZ),
```

#### 28. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L341` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L341) · [Before (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L341)

```diff
-           const St = (st + 1) * Mt.h.vx * Math.sqrt(3);
+           const sZ = (tZ + 1) * vZ.h.IC * Math.sqrt(3);
```

#### 29. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L358-L359` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L358-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L358-L359) · [Before (L358-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L358-L359)

```diff
-             width: `${nr.width}px`,
-             height: `${nr.height}px`
+             width: `${If.width}px`,
+             height: `${If.height}px`
```

#### 30. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L378` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L378) · [Before (L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L378)

```diff
-               null !== tt && document.pointerLockElement === tt ? (0, wt.d)() : null === tt || void 0 === tt || tt.blur()
+               null !== ZZ && document.pointerLockElement === ZZ ? (0, cZ.c)() : null === ZZ || void 0 === ZZ || ZZ.blur()
```

#### 31. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L381` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L381) · [Before (L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L381)

```diff
-             return wr && void 0 !== rt ? (tt.preventDefault(), void zt(rt)) : wr && (0, Qt.e)("replayPlayPause", tt.code) && !(0, Qt.e)("Zoom", tt.code) ? (tt.preventDefault(), void(tt.repeat || ot())) : wr && tt.code === mt ? (tt.preventDefault(), void lt()) : wr && tt.code ===  … [truncated]
+             return Jf && void 0 !== fZ ? (ZZ.preventDefault(), void YZ(fZ)) : Jf && (0, JZ.b)("replayPlayPause", ZZ.code) && !(0, JZ.b)("Zoom", ZZ.code) ? (ZZ.preventDefault(), void(ZZ.repeat || FZ())) : Jf && ZZ.code === MZ ? (ZZ.preventDefault(), void OZ()) : Jf && ZZ.code ===  … [truncated]
```

#### 32. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L407` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L407) · [Before (L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L407)

```diff
-                 pitch: rt[1] < 0 ? Tt : -Tt
+                 pitch: fZ[1] < 0 ? PZ : -PZ
```

#### 33. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L417` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L417) · [Before (L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L417)

```diff
-             }(null !== Bt && void 0 !== Bt ? Bt : Jr.current.fittedView, Nr(Vr), tt, rt)))
+             }(null !== QZ && void 0 !== QZ ? QZ : Df.current.fittedView, sf(Uf), ZZ, fZ)))
```

#### 34. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L425` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L425) · [Before (L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L425)

```diff
-             }(null !== tt && void 0 !== tt ? tt : Jr.current.fittedView, Nr(Vr))))
+             }(null !== ZZ && void 0 !== ZZ ? ZZ : Df.current.fittedView, sf(Uf))))
```

#### 35. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L433` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L433) · [Before (L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L433)

```diff
-             count: (0, Ut.J)(Ar.value)
+             count: (0, KZ.M)(Yf.value)
```

#### 36. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L437` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L437) · [Before (L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L437)

```diff
-           children: [qt, (0, Ot.jsx)(Kt.X, {
+           children: [DZ, (0, AZ.jsx)(hZ.U, {
```

#### 37. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L442` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L442) · [Before (L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L442)

```diff
-             children: (0, Ot.jsx)(Zt.b, {
+             children: (0, AZ.jsx)(oZ.d, {
```

#### 38. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L460) · [Before (L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L460)

```diff
-       } = (0, it.B)(), Yt = (0, kt.useRef)(null), Dt = rr({
+       } = (0, uZ.J)(), rZ = (0, aZ.useRef)(null), NZ = Zf({
```

#### 39. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L489` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L489) · [Before (L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L489)

```diff
-             side: null === St ? null : null !== (rt = null === (Bt = Ut[Number(St)]) || void 0 === Bt ? void 0 : Bt.direction) && void 0 !== rt ? rt : null,
+             side: null === sZ ? null : null !== (fZ = null === (QZ = KZ[Number(sZ)]) || void 0 === QZ ? void 0 : QZ.direction) && void 0 !== fZ ? fZ : null,
```

#### 40. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L524` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L524) · [Before (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L524)

```diff
-               r: Bt ? lt : lt - 1,
+               r: QZ ? OZ : OZ - 1,
```

#### 41. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L530` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L530) · [Before (L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L530)

```diff
-                 children: `${Lt("View from")} ${Bt?"+":"\u2212"}${tt.name}`
+                 children: `${yZ("View from")} ${QZ?"+":"\u2212"}${ZZ.name}`
```

#### 42. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L543` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L543) · [Before (L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L543)

```diff
-           }, `${Bt?"+":"-"}${tt.name}`)
+           }, `${QZ?"+":"-"}${ZZ.name}`)
```

#### 43. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L567` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L567) · [Before (L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L567)

```diff
-         Lt = [0, 2].map((tt => Math.floor((gt[tt] + St[tt]) / Mt.h.vx))),
+         yZ = [0, 2].map((ZZ => Math.floor((pZ[ZZ] + sZ[ZZ]) / vZ.h.IC))),
```

#### 44. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L574` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L574) · [Before (L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L574)

```diff
-         for (let kt = Lt[rt] - st; kt <= Lt[rt] + st + 1; kt++) Bt.push(kt * Mt.h.vx - St[tt]);
+         for (let aZ = yZ[fZ] - tZ; aZ <= yZ[fZ] + tZ + 1; aZ++) QZ.push(aZ * vZ.h.IC - sZ[ZZ]);
```

#### 45. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L577-L579` → after: `L577-L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L577-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L577-L579) · [Before (L577-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L577-L579)

```diff
-       for (const Dt of it) ft.push([new dt.d(Ut[0], Wt, Dt), new dt.d(Ut[Ut.length - 1], Wt, Dt)]);
-       for (const Dt of Ut) ft.push([new dt.d(Dt, Wt, it[0]), new dt.d(Dt, Wt, it[it.length - 1])]);
-       const Kt = (0, nt.c)("Heatmap3DChunkGrid", {
+       for (const NZ of uZ) zZ.push([new gZ.c(KZ[0], qZ, NZ), new gZ.c(KZ[KZ.length - 1], qZ, NZ)]);
+       for (const NZ of KZ) zZ.push([new gZ.c(NZ, qZ, uZ[0]), new gZ.c(NZ, qZ, uZ[uZ.length - 1])]);
+       const hZ = (0, CZ.b)("Heatmap3DChunkGrid", {
```

#### 46. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L581-L582` → after: `L581-L582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L581-L582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L581-L582) · [Before (L581-L582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L581-L582)

```diff
-       }, tt.KB);
-       Kt.color = new Dt.b(.45, .6, .78), Kt.GV = !1, Kt.isVisible = xt, tt.chunkGrid = Kt, tt.chunkGridCentre = Lt, tt.needsRender = !0
+       }, ZZ.ip);
+       hZ.color = new NZ.c(.45, .6, .78), hZ.pD = !1, hZ.isVisible = IZ, ZZ.chunkGrid = hZ, ZZ.chunkGridCentre = yZ, ZZ.needsRender = !0
```

#### 47. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L586` → after: `L586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L586) · [Before (L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L586)

```diff
-       tt.fT("matrix", function(tt, rt) {
+       ZZ.zD("matrix", function(ZZ, fZ) {
```

#### 48. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L593` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L593) · [Before (L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L593)

```diff
-       }(rt, kt), 16, !0), tt.fT("color", Bt, 4, !0), tt.isVisible = kt > 0
+       }(fZ, aZ), 16, !0), ZZ.zD("color", QZ, 4, !0), ZZ.isVisible = aZ > 0
```

#### 49. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L606-L608` → after: `L606-L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L606-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L606-L608) · [Before (L606-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L606-L608)

```diff
-         const tt = Bt.Qp[3 * Dt] - kt[0],
-           rt = Bt.Qp[3 * Dt + 1] - kt[1],
-           St = Bt.Qp[3 * Dt + 2] - kt[2];
+         const ZZ = QZ.RP[3 * NZ] - aZ[0],
+           fZ = QZ.RP[3 * NZ + 1] - aZ[1],
+           sZ = QZ.RP[3 * NZ + 2] - aZ[2];
```

#### 50. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L615` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L615) · [Before (L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L615)

```diff
-         Lt.set(Bt.Qp.subarray(3 * tt, 3 * tt + 3), 3 * rt), Yt.set(Bt.colours.subarray(4 * tt, 4 * tt + 4), 4 * rt)
+         yZ.set(QZ.RP.subarray(3 * ZZ, 3 * ZZ + 3), 3 * fZ), rZ.set(QZ.colours.subarray(4 * ZZ, 4 * ZZ + 4), 4 * fZ)
```

#### 51. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L620` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L620) · [Before (L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L620)

```diff
-       const Bt = (Bt, kt, St) => new dt.d(0 === Bt ? tt[0] : rt[0], 0 === kt ? tt[1] : rt[1], 0 === St ? tt[2] : rt[2]),
+       const QZ = (QZ, aZ, sZ) => new gZ.c(0 === QZ ? ZZ[0] : fZ[0], 0 === aZ ? ZZ[1] : fZ[1], 0 === sZ ? ZZ[2] : fZ[2]),
```

#### 52. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L699` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L699) · [Before (L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L699)

```diff
-   42481: (tt, rt, Bt) => {
+   42924: (ZZ, fZ, QZ) => {
```

#### 53. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L701-L704` → after: `L701-L703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L701-L703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L701-L703) · [Before (L701-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L701-L704)

```diff
-       B: () => Dt,
-       F: () => Yt,
-       G: () => dt,
-       e: () => kt,
+       A: () => gZ,
+       c: () => aZ,
+       d: () => sZ,
```

#### 54. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L707-L709` → after: `L707-L709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L707-L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L707-L709) · [Before (L707-L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L707-L709)

```diff
-       n: () => xt,
-       r: () => Lt,
-       t: () => Mt,
+       o: () => vZ,
+       s: () => uZ,
+       u: () => NZ,
```

#### 55. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L729` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L729) · [Before (L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L729)

```diff
-       return rt < Nt ? rt : 0
+       return fZ < GZ ? fZ : 0
```

#### 56. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L758` → after: `L758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L758) · [Before (L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L758)

```diff
-   43872: (tt, rt, Bt) => {
+   44373: (ZZ, fZ, QZ) => {
```

#### 57. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L760` → after: `L760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L760) · [Before (L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L760)

```diff
-       d: () => gt
+       c: () => pZ
```

#### 58. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L762-L763` → after: `L762-L763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L762-L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L762-L763) · [Before (L762-L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L762-L763)

```diff
-     var kt = Bt(4381),
-       St = Bt(4383);
+     var aZ = QZ(4543),
+       sZ = QZ(4548);
```

#### 59. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L771` → after: `L771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/327.js#L771) · [Before (L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/327.js#L771)

```diff
-       (0, St.t)(kt.g.PointerLock, kt.h.Releasing, 0, 0, 0), tt()
+       (0, sZ.s)(aZ.l.PointerLock, aZ.n.Releasing, 0, 0, 0), ZZ()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/328.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/328.js` (155 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81)

#### 1. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L4)

```diff
-   42693: (tt, rt, Bt) => {
+   44519: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L7) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L7)

```diff
-       i: () => Xt
+       g: () => sZ
```

#### 3. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L9-L20` → after: `L9-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L9-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L9-L28) · [Before (L9-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L9-L20)

```diff
-     var kt = Bt(3885),
-       St = Bt(1895),
-       Nt = Bt(69),
-       gt = Bt(42701),
-       Lt = Bt(3850),
-       Yt = Bt(1582),
-       Dt = Bt(2571),
-       dt = Bt(2532),
-       xt = Bt(1902),
-       nt = Bt(1452),
-       Ut = Bt(42705),
-       Mt = Bt(1313),
+     const aZ = "The world isn't loaded, so no blocks can be seen.",
+       sZ = "The world isn't loaded, so nothing in it can be seen."
+   },
+   43167: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => cZ,
+       g: () => JZ
+     });
+     var aZ = QZ(4022),
+       sZ = QZ(1900),
+       GZ = QZ(74),
+       pZ = QZ(43174),
+       yZ = QZ(3993),
+       rZ = QZ(1608),
+       NZ = QZ(2637),
+       gZ = QZ(2593),
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L22-L25` → after: `L30-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L30-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L30-L34) · [Before (L22-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L22-L25)

```diff
-       Wt = Bt(1745),
-       ft = Bt(1815),
-       Kt = Bt(1559),
-       Zt = Bt(1338);
+       qZ = QZ(1743),
+       zZ = QZ(20),
+       hZ = QZ(1829),
+       oZ = QZ(1590),
+       nZ = QZ(1395);
```

#### 5. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L31` → after: `L40-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L40-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L40-L42) · [Before (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L31)

```diff
-       } = (0, nt.B)(), [rt, Bt] = (0, Nt.useState)(!1), [Mt, Qt] = (0, Nt.useState)(null), [ht, Ot] = (0, Nt.useState)(1), [jt, Pt] = (0, Nt.useState)(!1), [ct, bt] = (0, Nt.useState)(!1), mt = (0, Nt.useRef)(0), yt = (0, Nt.useRef)(!1), Ft = (0, Nt.useRef)(!1), pt = (0, Nt.useRe … [truncated]
+       } = (0, CZ.J)(), {
+         hideAds: fZ
+       } = (0, zZ.p)(["hideAds"]), [QZ, vZ] = (0, GZ.useState)(!1), [cZ, AZ] = (0, GZ.useState)(null), [WZ, SZ] = (0, GZ.useState)(1), [LZ, eZ] = (0, GZ.useState)(!1), [MZ, XZ] = (0, GZ.useState)(!1), dZ = MZ || fZ, EZ = (0, GZ.useRef)(0), tZ = (0, GZ.useRef)(!1), iZ = (0, GZ.useR … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L34-L35` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L45-L46) · [Before (L34-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L34-L35)

```diff
-         const tt = null !== Mt && void 0 !== Mt ? Mt : "Rested Speed";
-         Dt.gameBridge.send("wakeUp", ct ? tt : null), st.current = null, Bt(!1), Qt(null), Ot(1), Pt(!1), bt(!1)
+         const ZZ = MZ ? "Rested Speed" : null;
+         NZ.gameBridge.send("wakeUp", dZ ? null !== cZ && void 0 !== cZ ? cZ : ZZ : null), PZ.current = null, vZ(!1), AZ(null), SZ(1), eZ(!1), XZ(!1)
```

#### 7. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L41-L42` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L52-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L52-L53) · [Before (L41-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L41-L42)

```diff
-       return (0, St.e)("PlayerPhysicsTypeUpdate", (tt => {
-         tt !== st.current && (st.current = tt, tt === gt.n.SLEEPING ? (Ft.current || (mt.current = Dt.gameBridge.lookup("cameraZoom", null), Ft.current = !0), yt.current = !0, Dt.gameBridge.send("setCameraZoom", 3), Bt(!0), Ot(function() {
+       return (0, sZ.i)("PlayerPhysicsTypeUpdate", (ZZ => {
+         ZZ !== PZ.current && (PZ.current = ZZ, ZZ === pZ.q.SLEEPING ? (iZ.current || (EZ.current = NZ.gameBridge.lookup("cameraZoom", null), iZ.current = !0), tZ.current = !0, NZ.gameBridge.send("setCameraZoom", 3), vZ(!0), SZ(function() {
```

#### 8. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L44-L46` → after: `L55-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L55-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L55-L57) · [Before (L44-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L44-L46)

```diff
-             if (Ut.c.leafBeds.includes(tt)) return console.log(`Found leaf bed: ${tt}`), 1;
-             if (Ut.c.woolBeds.includes(tt)) return console.log(`Found woold bed: ${tt}`), 2;
-             if (Ut.c.strongBeds.includes(tt)) return console.log(`Found strong bed ${tt}`), 3
+             if (KZ.e.leafBeds.includes(ZZ)) return console.log(`Found leaf bed: ${ZZ}`), 1;
+             if (KZ.e.woolBeds.includes(ZZ)) return console.log(`Found woold bed: ${ZZ}`), 2;
+             if (KZ.e.strongBeds.includes(ZZ)) return console.log(`Found strong bed ${ZZ}`), 3
```

#### 9. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L51` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L62) · [Before (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L51)

```diff
-         (0, Yt.z)(Xt)
+         (0, rZ.r)(JZ)
```

#### 10. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L53-L54` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L64-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L64-L65) · [Before (L53-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L53-L54)

```diff
-         rt ? (0, Yt.A)(Xt) : ((0, Yt.z)(Xt), yt.current && (Dt.gameBridge.send("setCameraZoom", mt.current), yt.current = !1))
-       }), [rt]), (0, Kt.z)("overlay", pt, Vt, rt), (0, Zt.jsx)(kt.c, {
+         QZ ? (0, rZ.u)(JZ) : ((0, rZ.r)(JZ), tZ.current && (NZ.gameBridge.send("setCameraZoom", EZ.current), tZ.current = !1))
+       }), [QZ]), (0, oZ.p)("overlay", HZ, kZ, QZ), (0, nZ.jsx)(aZ.c, {
```

#### 11. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L68` → after: `L79-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L79-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L79-L82) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L68)

```diff
-             children: [(0, Zt.jsx)("div", {
+             children: [fZ && (0, nZ.jsx)("div", {
+               className: "SleepingOverlayChoosePerk",
+               children: ZZ("classicGame:chooseARestedPerk")
+             }), (0, nZ.jsx)("div", {
```

#### 12. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L70` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L84) · [Before (L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L70)

```diff
-               children: Lt.k.map((rt => (0, Zt.jsxs)(wt, {
+               children: yZ.j.map((QZ => (0, nZ.jsxs)(bZ, {
```

#### 13. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L72` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L86) · [Before (L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L72)

```diff
-                 kx: Mt,
+                 Hy: cZ,
```

#### 14. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L80` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L95) · [Before (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L80)

```diff
-                   }), Lt.h[rt].shortName]
+                   }), yZ.g[QZ].shortName]
```

#### 15. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L83-L84` → after: `L98-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L98-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L98-L99) · [Before (L83-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L83-L84)

```diff
-                   children: tt(Lt.h[rt].description, {
-                     time: Lt.h[rt].effectLevelDurations[ht] / 6e4
+                   children: ZZ(yZ.g[QZ].description, {
+                     time: yZ.g[QZ].effectLevelDurations[WZ] / 6e4
```

#### 16. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L92` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L107) · [Before (L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L92)

```diff
-               }), (0, Zt.jsxs)(xt.g, {
+               }), (0, nZ.jsxs)(IZ.d, {
```

#### 17. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L95` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L110) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L95)

```diff
-                   ct ? Ct() : (Pt(!0), (0, Wt.kb)((() => {
+                   dZ ? UZ() : (eZ(!0), (0, qZ.ab)((() => {
```

#### 18. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L101` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L116) · [Before (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L101)

```diff
-                   children: [(0, Zt.jsx)(ft.b, {
+                   children: [(0, nZ.jsx)(hZ.d, {
```

#### 19. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L145-L146` → after: `L160-L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L160-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L160-L162) · [Before (L145-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L145-L146)

```diff
-         kx: kt,
-         setChosenRestedEffect: St
+         Hy: aZ,
+         setChosenRestedEffect: sZ,
+         canClear: GZ
```

#### 20. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L148` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L164) · [Before (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L148)

```diff
-       return Bt === kt ? (0, Zt.jsx)(xt.l, {
+       return QZ === aZ ? (0, nZ.jsx)(IZ.k, {
```

#### 21. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L150` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L166) · [Before (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L150)

```diff
-           tt.stopPropagation()
+           GZ && sZ(null), ZZ.stopPropagation()
```

#### 22. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L153` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L169) · [Before (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L153)

```diff
-       }) : (0, Zt.jsx)(xt.j, {
+       }) : (0, nZ.jsx)(IZ.g, {
```

#### 23. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L161` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L177) · [Before (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L161)

```diff
-   43974: (tt, rt, Bt) => {
+   44451: (ZZ, fZ, QZ) => {
```

#### 24. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L165-L172` → after: `L181-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L181-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L181-L188) · [Before (L165-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L165-L172)

```diff
-     var kt = Bt(13290);
-     var St = Bt(19),
-       Nt = Bt(13172),
-       gt = Bt(13185),
-       Lt = Bt(12521),
-       Yt = Bt(12548),
-       Dt = Bt(12525),
-       dt = Bt(12495);
+     var aZ = QZ(13510);
+     var sZ = QZ(23),
+       GZ = QZ(13416),
+       pZ = QZ(13428),
+       yZ = QZ(12800),
+       rZ = QZ(12829),
+       NZ = QZ(12812),
+       gZ = QZ(12772);
```

#### 25. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L178` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L194) · [Before (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L178)

```diff
-         const kt = (0, dt.n)(tt, rt.lookDeadzone);
+         const aZ = (0, gZ.j)(ZZ, fZ.lookDeadzone);
```

#### 26. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L197` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L213) · [Before (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L197)

```diff
-             const St = (0, dt.k)((0, dt.n)(tt, rt.lookDeadzone), rt.lookCurve),
+             const sZ = (0, gZ.g)((0, gZ.j)(ZZ, fZ.lookDeadzone), fZ.lookCurve),
```

#### 27. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L218-L225` → after: `L234-L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L234-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L234-L241) · [Before (L218-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L218-L225)

```diff
-     var Mt = Bt(1582),
-       it = Bt(6732),
-       Wt = Bt(42693),
-       ft = Bt(2304),
-       Kt = Bt(1446),
-       Zt = Bt(12557),
-       Xt = Bt(13059),
-       Qt = Bt(13202);
+     var vZ = QZ(1608),
+       uZ = QZ(7055),
+       qZ = QZ(43167),
+       zZ = QZ(2319),
+       hZ = QZ(1506),
+       oZ = QZ(12845),
+       nZ = QZ(13322),
+       JZ = QZ(13441);
```

#### 28. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L228-L229` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L244-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L244-L245) · [Before (L228-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L228-L229)

```diff
-         quickChatWheel: Xt.b,
-         actionWheel: Qt.l
+         quickChatWheel: nZ.d,
+         actionWheel: JZ.o
```

#### 29. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L233` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L249) · [Before (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L233)

```diff
-       jt = tt => (0, Mt.v)().includes(tt),
+       WZ = ZZ => (0, vZ.p)().includes(ZZ),
```

#### 30. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L235-L236` → after: `L251-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L251-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L251-L252) · [Before (L235-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L235-L236)

```diff
-         isOpen: Nt.k,
-         openButton: () => (0, Lt.g)("emoteWheel"),
+         isOpen: GZ.j,
+         openButton: () => (0, yZ.h)("emoteWheel"),
```

#### 31. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L238` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L254) · [Before (L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L238)

```diff
-           St.g.Fx("emoteWheelPadAim", tt)
+           sZ.l.jI("emoteWheelPadAim", ZZ)
```

#### 32. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L241` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L257) · [Before (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L241)

```diff
-           St.g.Fx("requestEmoteWheelPadCommit", tt)
+           sZ.l.jI("requestEmoteWheelPadCommit", ZZ)
```

#### 33. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L244` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L260) · [Before (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L244)

```diff
-           St.g.Fx("requestEmoteWheelClose")
+           sZ.l.jI("requestEmoteWheelClose")
```

#### 34. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L247-L248` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L263-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L263-L264) · [Before (L247-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L247-L248)

```diff
-         isOpen: Xt.b,
-         openButton: () => (0, Lt.g)("chat"),
+         isOpen: nZ.d,
+         openButton: () => (0, yZ.h)("chat"),
```

#### 35. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L250` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L266) · [Before (L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L250)

```diff
-           St.g.Fx(Xt.f, tt)
+           sZ.l.jI(nZ.h, ZZ)
```

#### 36. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L253` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L269) · [Before (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L253)

```diff
-           St.g.Fx(Xt.k, tt)
+           sZ.l.jI(nZ.n, ZZ)
```

#### 37. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L256` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L272) · [Before (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L256)

```diff
-           St.g.Fx(Xt.h)
+           sZ.l.jI(nZ.l)
```

#### 38. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L260-L261` → after: `L276-L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L276-L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L276-L277) · [Before (L260-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L260-L261)

```diff
-         isOpen: Qt.l,
-         openButton: () => (0, Lt.g)("actionButton"),
+         isOpen: JZ.o,
+         openButton: () => (0, yZ.h)("actionButton"),
```

#### 39. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L263` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L279) · [Before (L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L263)

```diff
-           St.g.Fx(Qt.c, tt)
+           sZ.l.jI(JZ.b, ZZ)
```

#### 40. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L266` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/328.js#L282) · [Before (L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/328.js#L266)

```diff
-           St.g.Fx(Qt.g, tt)
+           sZ.l.jI(JZ.e, ZZ)
```
