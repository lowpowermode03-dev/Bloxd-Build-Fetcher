# Changed — Bundle Modifications Report (Part 020 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `20 / 182` (**296** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 019](part-019.md) · [Part 021 →](part-021.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/293.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/293.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663)

#### 8. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L104-L126` → after: `L115-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L115-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/293.js#L115-L117) · [Before (L104-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/293.js#L104-L126)

```diff
-     function Dm(mm, Hm) {
-       mm instanceof Promise ? mm.then(Hm).catch((mm => {
-         console.error("Couldn't open the preview", mm)
-       })) : Hm(mm)
-     }
-     class Bm {
-       constructor(mm) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, Dm(mm, (mm => {
-           this.closed ? mm.close() : (this.opened = mm, null !== this.size && mm.resize(this.size.width, this.size.height), null !== this.view && mm.show(this.view))
-         }))
-       }
-       show(mm) {
-         var Hm;
-         this.view = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.show(mm)
-       }
-       resize(mm, Hm) {
- ... (7 more removed lines; see GitHub link above)
+     function Bm(mm) {
+       const xm = Pm(mm);
+       return null !== xm ? xm : Zm(Jm, mm, (() => {
```

#### 9. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L128-L129` → after: `L119-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L119-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/293.js#L119-L136) · [Before (L128-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/293.js#L128-L129)

```diff
-         this.closed = !0, null === (mm = this.opened) || void 0 === mm || mm.close(), this.opened = null
-       }
+         return null !== (xm = (0, ym.G)(Em(mm))) && void 0 !== xm ? xm : void 0
+       }))
+     }
+ 
+     function pm(mm) {
+       return km(mm)
+     }
+ 
+     function lm(mm) {
+       return om(mm)
+     }
+ 
+     function Mm(mm) {
+       return Sm(mm)
+     }
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L131-L138` → after: `L138-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L138-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/293.js#L138-L196) · [Before (L131-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/293.js#L131-L138)

```diff
-     class Pm {
-       constructor(mm) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(mm).then((mm => mm.ready)), Dm(mm, (mm => {
-           if (this.closed) mm.close();
-           else {
-             this.opened = mm, null !== this.size && mm.resize(...this.size);
-             for (const [Hm, Um] of this.cosmetics) mm.setCosmetic(Hm, Um);
-             null !== this.armour && mm.setArmour(this.armour), this.still && mm.setStill(!0), this.sceneShown && mm.showScene(!0), this.parked && mm.setParked(!0)
+ 
+     function Wm(mm) {
+       return rm(mm)
+     }
+ 
+     function jm(mm) {
+       return dm(mm)
+     }
+ 
+     function qm(mm) {
+       return sm(mm)
+     }
+ 
+     function zm(mm) {
+       return 0 !== fm(mm)
+     }
+ ... (43 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L140-L145` → after: `L198-L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L198-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/293.js#L198-L200) · [Before (L140-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/293.js#L140-L145)

```diff
-         }))
-       }
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
+           return Qx
+         }();
+       return mm.some((mm => Qm.has(xm[mm]))) ? mm.sort(((mm, am) => {
```

#### 12. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L147-L218` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L202-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/293.js#L202-L203) · [Before (L147-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/293.js#L147-L218)

```diff
-         return null !== (mm = null === (Hm = this.opened) || void 0 === Hm ? void 0 : Hm.isReady()) && void 0 !== mm && mm
-       }
-       setCosmetic(mm, Hm) {
-         var Um;
-         this.cosmetics.set(mm, Hm), null === (Um = this.opened) || void 0 === Um || Um.setCosmetic(mm, Hm)
-       }
-       setNametag(mm) {
-         var Hm;
-         null === (Hm = this.opened) || void 0 === Hm || Hm.setNametag(mm)
-       }
-       playEmote(mm) {
-         var Hm;
-         null === (Hm = this.opened) || void 0 === Hm || Hm.playEmote(mm)
-       }
-       setArmour(mm) {
-         var Hm;
- ... (56 more removed lines; see GitHub link above)
+         return (null !== (Xm = Qm.get(xm[mm])) && void 0 !== Xm ? Xm : 0) - (null !== (Om = Qm.get(xm[am])) && void 0 !== Om ? Om : 0)
+       })) : mm
```

#### 13. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L220-L254` → after: `L205-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L205-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/293.js#L205-L207) · [Before (L220-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/293.js#L220-L254)

```diff
-     const Lm = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
-       }
-       setHost(mm) {
-         this.host = mm
-       }
-       setDefaultHost(mm) {
-         this.makeDefault = mm
-       }
-       hostNow() {
-         return this.current()
-       }
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
- ... (19 more removed lines; see GitHub link above)
+ 
+     function Xx(mm) {
+       return wm(mm)
```

#### 14. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L256-L286` → after: `L209-L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L209-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/293.js#L209-L212) · [Before (L256-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/293.js#L256-L286)

```diff
-   },
-   40125: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => dm.e,
-       e: () => Am,
-       h: () => dm.h
-     });
-     var dm = Um(40132);
-     class xm {
-       constructor() {
-         this.client = "wasm"
-       }
-       open(mm) {
-         return Um.e(234).then((() => Um(13842))).then((mm => mm.loadWasmPreviews())).then((() => {
-           const Hm = dm.h.hostNow();
-           if (Hm === this) throw new Error("the wasm client's previews set no host");
- ... (15 more removed lines; see GitHub link above)
+ 
+     function Ox(mm, xm) {
+       var Qm;
+       return 0 !== ((null !== (Qm = Im(mm)) && void 0 !== Qm ? Qm : 0) & xm)
```

#### 15. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L290` → after: `L216-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L216-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/293.js#L216-L252) · [Before (L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/293.js#L290)

```diff
-       return dm.h.openMobLineup(mm)
+       return Ox(mm, ym.b.OnlyInSearch)
+     }
+ 
+     function gx(mm) {
+       return Ox(mm, ym.b.OnlyInCategory)
+     }
+ 
+     function Yx(mm) {
+       return Ox(mm, ym.b.DevOnly)
+     }
+ 
+     function vx(mm) {
+       return !Ox(mm, ym.b.HiddenByDefault) && void 0
+     }
+ 
+     function cx(mm, xm, Qm, am) {
+ ... (21 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/294.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/294.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b)

#### 1. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L4-L38` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/294.js#L4) · [Before (L4-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/294.js#L4-L38)

```diff
-   68754: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       MobPreview: () => hm
-     });
-     var dm = Um(50),
-       xm = Um(1319),
-       Am = Um.n(xm),
-       Dm = Um(42991),
-       Bm = Um(40125),
-       Pm = Um(42969),
-       Lm = Um(1361);
- 
-     function Fm(mm) {
-       return Bm.h.openMob(mm)
-     }
-     const hm = (0, dm.memo)((function(mm) {
- ... (19 more removed lines; see GitHub link above)
+   41972: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L40-L65` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/294.js#L6) · [Before (L40-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/294.js#L40-L65)

```diff
-       b: () => Am
-     });
-     var dm = Um(50),
-       xm = Um(6308);
- 
-     function Am(mm, Hm, Um) {
-       const Am = (0, dm.useRef)(null),
-         {
-           width: Dm,
-           height: Bm
-         } = (0, xm.e)(mm);
-       (0, dm.useEffect)((() => {
-         const Um = Hm(mm.current);
-         return Am.current = Um, () => {
-           Um.close(), Am.current = null
-         }
- ... (10 more removed lines; see GitHub link above)
+       e: () => km,
```

#### 3. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L69-L70` → after: `L10-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L10-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/294.js#L10-L69) · [Before (L69-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/294.js#L69-L70)

```diff
-     var dm = Um(42983),
-       xm = Um(42975);
+     var am = Qm(41957),
+       Xm = Qm(7114),
+       Om = Qm(41980),
+       nm = Qm(7117);
+     const gm = new(Qm(41985).b)(new URL(Qm.p + Qm.u(43), Qm.b), {
+       name: "figurePictureWorker",
+       type: "module"
+     });
+     var Ym = Qm(1123),
+       cm = Qm(89);
+     const Km = 3e4,
+       ym = 1e4;
+     let em = null,
+       Fm = !1,
+       bm = 0;
+     const Vm = new Map;
+ ... (44 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L73-L83` → after: `L72-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L72-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/294.js#L72-L81) · [Before (L73-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/294.js#L73-L83)

```diff
-       let [Um, dm, xm] = mm;
-       return [0, .5, 1].map((mm => ({
-         timeFraction: mm,
-         rotation: {
-           ud: "catmull-rom-spline",
-           point: [Um, dm, xm + (.5 === mm ? Hm : 0)]
-         }
-       })))
-     }
- 
-     function Dm(mm, Hm, Um) {
+       try {
+         performance.measure(mm, {
+           start: xm,
+           end: performance.now()
+         })
+       } catch {}
+     }
+ 
+     function km(mm) {
+       const xm = Math.min(mm.width, Math.round(mm.height * Xm.c));
```

#### 5. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L85-L93` → after: `L83-L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L83-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/294.js#L83-L153) · [Before (L85-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/294.js#L85-L93)

```diff
-         Cd: 3200,
-         loop: !0,
-         od: {
-           Root: {
-             timeline: [0, .5, 1].map((mm => ({
-               timeFraction: mm,
-               position: {
-                 ud: "catmull-rom-spline",
-                 point: [0, .5 === mm ? .18 : 0, 0]
+         canvas: mm,
+         x: Math.round((mm.width - xm) / 2),
+         width: xm,
+         y: 0,
+         height: mm.height
+       }
+     }
+ 
+     function om(mm, xm, Qm, Xm) {
+       let Om = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : am.c;
+       return new Promise((am => {
+         let gm = !1;
+         const Km = Xm => {
+           Om((() => {
+             if (!xm() || !mm.isConnected) return void am();
+             const Om = km(mm),
+ ... (55 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L95-L120` → after: `L155-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L155-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/294.js#L155-L219) · [Before (L95-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/294.js#L95-L120)

```diff
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((mm => ({
-               timeFraction: mm,
-               rotation: {
-                 ud: "catmull-rom-spline",
-                 point: [0, .25 === mm ? .12 : .75 === mm ? -.12 : 0, 0]
-               }
-             })))
-           },
-           ArmLeftMesh: {
-             timeline: Am(mm, Um)
-           },
-           ArmRightMesh: {
-             timeline: Am(Hm, -Um)
- ... (10 more removed lines; see GitHub link above)
+               const xm = await async function(mm, xm, Qm, am) {
+                 let Xm = null;
+                 if (!Fm) try {
+                   Xm = await tm()
+                 } catch (Km) {
+                   Pm(`did not start (${String(Km)})`)
+                 }
+                 if (null === Xm || Fm) return mm.close(), "failed";
+                 const Om = ++bm,
+                   nm = new Promise((mm => {
+                     Vm.set(Om, mm)
+                   })),
+                   gm = {
+                     type: "picture",
+                     id: Om,
+                     bitmap: mm,
+ ... (49 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L122` → after: `L221-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L221-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/294.js#L221-L231) · [Before (L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/294.js#L122)

```diff
-   40132: (mm, Hm, Um) => {
+   41980: (mm, xm, Qm) => {
+     function am(mm) {
+       for (let xm = 3; xm < mm.length; xm += 4)
+         if (0 !== mm[xm]) return !0;
+       return !1
+     }
+     Qm.d(xm, {
+       c: () => am
+     })
+   },
+   39837: (mm, xm, Qm) => {
```

#### 8. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L125` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/294.js#L234) · [Before (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/294.js#L125)

```diff
-       h: () => Lm
+       i: () => cm
```

#### 9. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L127-L128` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L236-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/294.js#L236-L237) · [Before (L127-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/294.js#L127-L128)

```diff
-     var dm = Um(2061),
-       xm = Um(3784);
+     var am = Qm(2059),
+       Xm = Qm(3804);
```

#### 10. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L134` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/294.js#L243) · [Before (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/294.js#L134)

```diff
-         yaw: xm.c.store.yaw + (null !== (Hm = dm.c[mm].previewYaw) && void 0 !== Hm ? Hm : 0)
+         yaw: Xm.c.store.yaw + (null !== (xm = am.d[mm].previewYaw) && void 0 !== xm ? xm : 0)
```

#### 11. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L291` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/294.js#L400) · [Before (L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/294.js#L291)

```diff
-   40125: (mm, Hm, Um) => {
+   39832: (mm, xm, Qm) => {
```

#### 12. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L294-L295` → after: `L403-L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L403-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/294.js#L403-L404) · [Before (L294-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/294.js#L294-L295)

```diff
-       e: () => Am,
-       h: () => dm.h
+       d: () => Om,
+       f: () => am.i
```

#### 13. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L297` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/294.js#L406) · [Before (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/294.js#L297)

```diff
-     var dm = Um(40132);
+     var am = Qm(39837);
```

#### 14. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L303-L304` → after: `L412-L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L412-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/294.js#L412-L413) · [Before (L303-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/294.js#L303-L304)

```diff
-         return Um.e(234).then((() => Um(13842))).then((mm => mm.loadWasmPreviews())).then((() => {
-           const Hm = dm.h.hostNow();
+         return Qm.e(235).then((() => Qm(13729))).then((mm => mm.loadWasmPreviews())).then((() => {
+           const xm = am.i.hostNow();
```

#### 15. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L324-L326` → after: `L433-L642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L433-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/294.js#L433-L642) · [Before (L324-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/294.js#L324-L326)

```diff
-       return dm.h.openMobLineup(mm)
-     }
-     dm.h.setDefaultHost((() => new xm))
+       return am.i.openMobLineup(mm)
+     }
+     am.i.setDefaultHost((() => new Xm))
+   },
+   41957: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       A: () => rm,
+       E: () => Zm,
+       G: () => om,
+       c: () => fm,
+       g: () => tm,
+       i: () => Gm,
+       m: () => Sm,
+       n: () => Am,
+       o: () => km,
+       s: () => Jm,
+ ... (194 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/295.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/295.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617)

#### 1. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L4-L17` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/295.js#L4-L9) · [Before (L4-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/295.js#L4-L17)

```diff
-   42933: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       default: () => PH
-     });
-     var dm = Um(50),
-       xm = Um(2008);
-     const Am = "newPlayerDeal",
-       Dm = 36e5,
-       Bm = [4, 12, 20, 20, 30];
-     const Pm = 12 * Dm;
- 
-     function Lm(mm) {
-       return mm - Pm
-     }
+   42559: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Om
+     });
+     var am = Qm(54),
+       Xm = Qm(6397);
```

#### 2. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L20-L81` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L12-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/295.js#L12-L16) · [Before (L20-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/295.js#L20-L81)

```diff
-       const dm = Lm(Um);
-       return Hm >= dm && Hm < Um && (null === mm.lastShownAt || mm.lastShownAt < dm)
-     }
- 
-     function hm(mm, Hm) {
-       const {
-         arrival: Um,
-         now: dm,
-         endsAt: xm,
-         playedOnDevice: Am
-       } = Hm;
-       return !(dm >= xm || !Am) && (!(!Fm(mm, dm, xm) && 0 !== mm.shownCount && null !== mm.lastShownAt) || "open" === Um && dm - mm.lastShownAt >= (Pm = mm.shownCount, Bm[Math.min(Math.max(Pm, 1), Bm.length) - 1] * Dm));
-       var Pm
-     }
-     var bm = Um(483),
-       am = Um(1972),
- ... (46 more removed lines; see GitHub link above)
+       const Om = (0, am.useRef)(null),
+         {
+           width: nm,
+           height: gm
+         } = (0, Xm.d)(mm);
```

#### 3. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L83-L258` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L18-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/295.js#L18-L20) · [Before (L83-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/295.js#L83-L258)

```diff
-         hm && Um(!1)
-       }), [hm, Um]);
-       const bm = null !== Dm && void 0 !== Dm ? Dm : Hm;
-       return (0, ym.j)(bm, Lm), (0, dm.useLayoutEffect)((() => {
-         xm.current = performance.now()
-       }), [xm]), (0, Em.jsxs)("div", {
-         className: "NewPlayerDealPopup",
-         children: [(0, Em.jsx)(em.b, {
-           children: Am("newPlayerDeal:title")
-         }), (0, Em.jsx)("div", {
-           className: "NewPlayerDealPopupSub",
-           children: Am("newPlayerDeal:samePrice")
-         }), (0, Em.jsx)(rm.c, {
-           className: "NewPlayerDealClockBig",
-           endsAt: bm.endsAt,
-           children: (0, Em.jsx)("span", {
- ... (160 more removed lines; see GitHub link above)
+         const Qm = xm(mm.current);
+         return Om.current = Qm, () => {
+           Qm.close(), Om.current = null
```

#### 4. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L260-L395` → after: `L22-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L22-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/295.js#L22-L26) · [Before (L260-L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/295.js#L260-L395)

```diff
-       }), [am, Cm]);
-       const nm = null !== (Bm = null === mm || void 0 === mm ? void 0 : mm.endsAt) && void 0 !== Bm ? Bm : null;
-       (0, dm.useEffect)((() => {
-         if (!am || null === nm) return;
-         const mm = Lm(nm) - Date.now();
-         if (mm <= 0 || mm > sm.b) return;
-         const Hm = setTimeout((() => {
-           Cm(!1)
-         }), mm);
-         return () => {
-           clearTimeout(Hm)
-         }
-       }), [am, nm, Cm]);
-       const om = null !== mm && null !== Am && null === Dm;
-       (0, dm.useEffect)((() => {
-         if (null === Mm || !om || jm.current >= Mm.seq) return;
- ... (120 more removed lines; see GitHub link above)
+       }), [mm, xm]), (0, am.useEffect)((() => {
+         nm <= 0 || gm <= 0 || Om.current.resize(nm, gm)
+       }), [nm, gm]), (0, am.useEffect)((() => {
+         Om.current.show(Qm)
+       }), [Qm])
```

#### 5. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L398-L552` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/295.js#L29) · [Before (L398-L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/295.js#L398-L552)

```diff
-   40190: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => Rm,
-       d: () => Im
-     });
-     Um(40192);
-     var dm = Um(50),
-       xm = Um(1319),
-       Am = Um.n(xm),
-       Dm = Um(1471),
-       Bm = Um(1544),
-       Pm = Um(1946),
-       Lm = Um(5346),
-       Fm = Um(1844),
-       hm = Um(4911),
-       bm = Um(5708),
- ... (139 more removed lines; see GitHub link above)
+   42546: (mm, xm, Qm) => {
```

#### 6. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L555-L578` → after: `L32-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L32-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/295.js#L32-L36) · [Before (L555-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/295.js#L555-L578)

```diff
-       h: () => Zm,
-       j: () => Xm
-     });
-     Um(40192);
-     var dm = Um(5421),
-       xm = Um(1972),
-       Am = Um(5409),
-       Dm = Um(5475),
-       Bm = Um(5552),
-       Pm = Um(5537),
-       Lm = Um(5447),
-       Fm = Um(1471),
-       hm = Um(1814),
-       bm = Um(1376),
-       am = Um(1946),
-       km = Um(1844),
- ... (8 more removed lines; see GitHub link above)
+       f: () => ym,
+       h: () => Ym
+     });
+     var am = Qm(42556),
+       Xm = Qm(42552);
```

#### 7. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L581-L586` → after: `L39-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L39-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/295.js#L39-L102) · [Before (L581-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/295.js#L581-L586)

```diff
-       return (null === mm || !(0, Nm.l)(mm)) && ((0, xm.reportAnalyticsClick)({
-         id: "store.purchase_done",
-         value: `self:${Hm.pack.packageId}`
-       }), null !== mm && (0, Nm.r)(mm), (0, Im.r)() || tm(Hm.pack.gems), !0)
-     }
-     const qm = "newPlayerDeal";
+       let [Qm, am, Xm] = mm;
+       return [0, .5, 1].map((mm => ({
+         timeFraction: mm,
+         rotation: {
+           Bm: "catmull-rom-spline",
+           point: [Qm, am, Xm + (.5 === mm ? xm : 0)]
+         }
+       })))
+     }
+ 
+     function nm(mm, xm, Qm) {
+       return {
+         Um: 3200,
+         loop: !0,
+         wm: {
+           Root: {
+ ... (48 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L589-L598` → after: `L105-L286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L105-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/295.js#L105-L286) · [Before (L589-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/295.js#L589-L598)

```diff
-       const Um = mm.packs[Hm];
-       return void 0 === Um ? null : {
-         pkg: Um.package,
-         hostInput: (0, Pm.b)(qm, null)
-       }
-     }
- 
-     function Xm(mm, Hm) {
-       const Um = null === (0, sm.k)() && !Hm;
-       (0, Pm.i)(Um ? cm(mm, 0) : null), (0, Pm.i)(Um ? cm(mm, 1) : null)
+       mm instanceof Promise ? mm.then(xm).catch((mm => {
+         console.error("Couldn't open the preview", mm)
+       })) : xm(mm)
+     }
+     class gm {
+       constructor(mm) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, nm(mm, (mm => {
+           this.closed ? mm.close() : (this.opened = mm, null !== this.size && mm.resize(this.size.width, this.size.height), null !== this.view && mm.show(this.view))
+         }))
+       }
+       show(mm) {
+         var xm;
+         this.view = mm, null === (xm = this.opened) || void 0 === xm || xm.show(mm)
+       }
+       resize(mm, xm) {
+         var Qm;
+ ... (166 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L602-L608` → after: `L290-L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L290-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/295.js#L290-L347) · [Before (L602-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/295.js#L602-L608)

```diff
-       hm.NotificationProvider.showCustomPopup({
-         body: Hm => (0, Mm.jsx)(jm, {
-           gems: mm,
-           close: Hm
-         }),
-         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
-         disableExitButton: !0
+       return am.i.openMobLineup(mm)
+     }
+     am.i.setDefaultHost((() => new Xm))
+   },
+   68530: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       FrontlineMvpLineup: () => Km
+     });
+     var am = Qm(54),
+       Xm = Qm(1349),
+       Om = Qm.n(Xm),
+       nm = Qm(39832),
+       gm = Qm(42546),
+       Ym = Qm(42559),
+       cm = Qm(1375);
+     const Km = (0, am.memo)((function(mm) {
+ ... (42 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L610-L699` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L349-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/295.js#L349-L350) · [Before (L610-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/295.js#L610-L699)

```diff
-     }
- 
-     function jm(mm) {
-       let {
-         gems: Hm,
-         close: Um
-       } = mm;
-       const {
-         t: dm
-       } = (0, Fm.I)();
-       return (0, Mm.jsxs)("div", {
-         className: "NewPlayerDealAdded",
-         children: [(0, Mm.jsxs)("div", {
-           className: "NewPlayerDealAddedHead",
-           children: [(0, Mm.jsx)(km.d, {
-             name: "circle-check"
- ... (74 more removed lines; see GitHub link above)
+     }))
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/296.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/296.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486)

#### 1. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L4` → after: `L4-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L4-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/296.js#L4-L38) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/296.js#L4)

```diff
-   40201: (mm, Hm, Um) => {
+   68536: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       MobPreview: () => ym
+     });
+     var am = Qm(54),
+       Xm = Qm(1349),
+       Om = Qm.n(Xm),
+       nm = Qm(42559),
+       gm = Qm(39832),
+       Ym = Qm(42546),
+       cm = Qm(1375);
+ 
+     function Km(mm) {
+       return gm.f.openMob(mm)
+     }
+     const ym = (0, am.memo)((function(mm) {
+ ... (19 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L8` → after: `L42-L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L42-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/296.js#L42-L326) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/296.js#L8)

```diff
-     const dm = 10
+     var am = Qm(54),
+       Xm = Qm(6397);
+ 
+     function Om(mm, xm, Qm) {
+       const Om = (0, am.useRef)(null),
+         {
+           width: nm,
+           height: gm
+         } = (0, Xm.d)(mm);
+       (0, am.useEffect)((() => {
+         const Qm = xm(mm.current);
+         return Om.current = Qm, () => {
+           Qm.close(), Om.current = null
+         }
+       }), [mm, xm]), (0, am.useEffect)((() => {
+         nm <= 0 || gm <= 0 || Om.current.resize(nm, gm)
+ ... (269 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/297.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/297.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3)

#### 1. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/297.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/297.js#L2)

```diff
- export const ids = [296, 297, 320];
+ export const ids = [297];
```

#### 2. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/297.js#L4-L6) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/297.js#L4-L8)

```diff
-   42849: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => lm,
-       e: () => am,
-       h: () => Rm
+   42510: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => Yx
```

#### 3. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L10-L18` → after: `L8-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/297.js#L8-L64) · [Before (L10-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/297.js#L10-L18)

```diff
-     var dm = Um(1319),
-       xm = Um.n(dm),
-       Am = Um(5127),
-       Dm = Um(42873),
-       Bm = Um(42894),
-       Pm = Um(1471),
-       Lm = Um(42858),
-       Fm = Um(42888),
-       hm = Um(1361);
+     var am = Qm(54),
+       Xm = Qm(2014);
+     const Om = "newPlayerDeal",
+       nm = 36e5,
+       gm = [4, 12, 20, 20, 30];
+     const Ym = 12 * nm;
+ 
+     function cm(mm) {
+       return mm - Ym
+     }
+ 
+     function Km(mm, xm, Qm) {
+       const am = cm(Qm);
+       return xm >= am && xm < Qm && (null === mm.lastShownAt || mm.lastShownAt < am)
+     }
+ 
+ ... (41 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L22-L46` → after: `L68-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L68-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/297.js#L68-L70) · [Before (L22-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/297.js#L22-L46)

```diff
-         achievementKey: Hm,
-         unlockedAt: Um
-       } = mm;
-       const {
-         t: dm,
-         selectedLanguage: xm
-       } = (0, Pm.I)(), Bm = (0, Am.m)(Hm), bm = Dm.i.getDefinition(Hm);
-       if (!Bm || !bm) return null;
-       const am = null === Um ? bm.title : `${bm.title}\n${dm("achievements:unlockedOn",{date:(0,Fm.d)(xm.code,Um)})}`;
-       return (0, hm.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: am,
-         children: (0, hm.jsx)(Lm.d, {
-           scope: Bm.scope,
-           id: Bm.name,
-           locked: !1
- ... (9 more removed lines; see GitHub link above)
+         shownView: xm,
+         close: Qm,
+         shownAt: Xm
```

#### 5. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L50-L59` → after: `L74-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L74-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/297.js#L74-L248) · [Before (L50-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/297.js#L50-L59)

```diff
-       } = (0, Pm.I)(), Am = null === Um.achKey ? null : Dm.i.getDefinition(Um.achKey);
-       if (null !== Um.achKey && !Am) return null;
-       const Bm = null !== Um.achKey ? (0, hm.jsx)(bm, {
-         achievementKey: Um.achKey,
-         unlockedAt: Um.achUnlockedAt
-       }) : (0, hm.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: xm("achievements:secretTitle"),
-         children: (0, hm.jsx)(km, {
-           scope: Um.achScope
+       } = (0, Nm.A)(), nm = (0, hm.Q)(), {
+         purchaseUnderWay: gm,
+         notice: Ym,
+         needsLogin: cm,
+         buyPack: Km
+       } = (0, Mm.f)("popup", (() => {
+         Qm(!1)
+       })), ym = null === nm;
+       (0, am.useEffect)((() => {
+         ym && Qm(!1)
+       }), [ym, Qm]);
+       const em = null !== nm && void 0 !== nm ? nm : xm;
+       return (0, Mm.j)(em, cm), (0, am.useLayoutEffect)((() => {
+         Xm.current = performance.now()
+       }), [Xm]), (0, im.jsxs)("div", {
+         className: "NewPlayerDealPopup",
+ ... (159 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L61-L66` → after: `L250-L420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L250-L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/297.js#L250-L420) · [Before (L61-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/297.js#L61-L66)

```diff
-       });
-       return dm ? (0, hm.jsx)("button", {
-         type: "button",
-         className: "RecentAchievementButton",
-         "aria-label": null !== (Hm = null === Am || void 0 === Am ? void 0 : Am.title) && void 0 !== Hm ? Hm : xm("achievements:secretTitle"),
-         onClick: dm,
+       }), []);
+       (0, am.useEffect)((() => {
+         if (!Fm) return void Zm(null);
+         Gm(!0);
+         const mm = () => {
+           "visible" === document.visibilityState && Gm(!0)
+         };
+         return document.addEventListener("visibilitychange", mm), () => {
+           document.removeEventListener("visibilitychange", mm)
+         }
+       }), [Fm, Gm]);
+       const fm = null !== (gm = null === mm || void 0 === mm ? void 0 : mm.endsAt) && void 0 !== gm ? gm : null;
+       (0, am.useEffect)((() => {
+         if (!Fm || null === fm) return;
+         const mm = cm(fm) - Date.now();
+         if (mm <= 0 || mm > tm.c) return;
+ ... (155 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L68` → after: `L422-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L422-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/297.js#L422-L432) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/297.js#L68)

```diff
-       }) : Bm
+       } = mm;
+       return (0, bm.jsxs)(gm.e, {
+         level: 2,
+         as: "span",
+         className: Om()("NewPlayerDealClock", Qm),
+         children: [(0, bm.jsx)(Km.d, {
+           name: "hourglass"
+         }), (0, bm.jsx)(cm.h, {
+           toTime: xm
+         }), am]
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L73-L159` → after: `L437-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L437-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/297.js#L437-L442) · [Before (L73-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/297.js#L73-L159)

```diff
-         scope: Hm
-       } = mm;
-       return (0, hm.jsx)(Lm.d, {
-         scope: Hm,
-         id: "",
-         locked: !1,
-         hidden: !0
-       })
-     }
- 
-     function Rm(mm) {
-       return Dm.i.getKnownKeys(mm)
-     }
- 
-     function lm(mm) {
-       let {
- ... (71 more removed lines; see GitHub link above)
+         offered: xm,
+         needsLogin: Qm,
+         busy: am,
+         highlight: Xm,
+         lit: cm,
+         onBuy: Km
```

#### 9. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L162-L178` → after: `L445-L479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L445-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/297.js#L445-L479) · [Before (L162-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/297.js#L162-L178)

```diff
-         t: Pm,
-         selectedLanguage: Lm
-       } = (0, xm.I)();
-       if (!dm.e && 0 === Um.achShowcase.length) return null;
-       const hm = (0, dm.o)(null !== (Hm = Um.achXp) && void 0 !== Hm ? Hm : 0);
-       return (0, Fm.jsxs)("div", {
-         className: "ProfileCardAchievements",
-         children: [dm.e && (0, Fm.jsxs)("span", {
-           className: "ProfileCardAchievementsLevel SmallTextBold",
-           title: (0, Bm.W)(Pm, Lm.code, hm),
-           style: {
-             color: (0, dm.m)(hm.level)
-           },
-           children: [(0, Fm.jsx)(Am.d, {
-             name: "trophy"
-           }), Pm("achievements:accountLevel", {
- ... (1 more removed lines; see GitHub link above)
+         t: Vm
+       } = (0, nm.A)(), {
+         pack: Dm
+       } = xm, um = (0, em.e)(xm.package), Pm = Vm("newPlayerDeal:split", {
+         usual: Dm.usualGems.toLocaleString(),
+         bonus: (Dm.gems - Dm.usualGems).toLocaleString()
+       });
+       return (0, bm.jsxs)(gm.e, {
+         level: 2,
+         className: Om()("NewPlayerDealPack", {
+           NewPlayerDealPackHighlight: Xm
+         }),
+         children: [(0, bm.jsxs)("div", {
+           className: "NewPlayerDealPackArt",
+           children: [cm && (0, bm.jsxs)("span", {
+             className: "NewPlayerDealPackLight",
+ ... (19 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L180-L182` → after: `L481-L505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L481-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/297.js#L481-L505) · [Before (L180-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/297.js#L180-L182)

```diff
-         }), (0, Fm.jsx)(Dm.b, {
-           showcase: Um.achShowcase,
-           compact: !0
+         }), (0, bm.jsxs)("div", {
+           className: "NewPlayerDealPackText",
+           children: [(0, bm.jsx)(ym.j, {
+             className: "NewPlayerDealPackAmount",
+             amount: Dm.gems
+           }), cm && (0, bm.jsx)(gm.e, {
+             level: 2,
+             as: "span",
+             className: "NewPlayerDealSplit",
+             children: Pm
+           }), !cm && (0, bm.jsx)("span", {
+             className: "NewPlayerDealSplit",
+             children: Pm
+           })]
+         }), (0, bm.jsx)(Ym.l, {
+           className: "NewPlayerDealBuy",
+ ... (9 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L187-L192` → after: `L552-L556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L552-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/297.js#L552-L556) · [Before (L187-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/297.js#L187-L192)

```diff
-   42899: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       getPlayerAchievementsRequest: () => Mm,
-       invalidatePlayerAchievements: () => Rm,
-       prefetchPlayerAchievements: () => Km,
-       usePlayerAchievements: () => Qm
+   39903: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => rm,
+       f: () => sm,
+       j: () => Tm
```

#### 12. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L194-L221` → after: `L558-L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L558-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/297.js#L558-L578) · [Before (L194-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/297.js#L194-L221)

```diff
-     var dm = Um(50),
-       xm = Um(2238),
-       Am = Um.n(xm),
-       Dm = Um(454),
-       Bm = Um(469),
-       Pm = Um(2483),
-       Lm = Um(1988),
-       Fm = Um(2255),
-       hm = Um(2251),
-       bm = Um(1376);
-     const am = new(Am())({
-         ttl: 6e4,
-         max: 100
-       }),
-       km = new Set;
- 
- ... (12 more removed lines; see GitHub link above)
+     Qm(39894);
+     var am = Qm(5591),
+       Xm = Qm(1969),
+       Om = Qm(5586),
+       nm = Qm(5674),
+       gm = Qm(5755),
+       Ym = Qm(5739),
+       cm = Qm(5624),
+       Km = Qm(1469),
+       ym = Qm(1805),
+       em = Qm(1394),
+       Fm = Qm(1934),
+       bm = Qm(1835),
+       Vm = Qm(4998),
+       Dm = Qm(5522),
+       um = Qm(5689),
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L224-L234` → after: `L581-L694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L581-L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/297.js#L581-L694) · [Before (L224-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/297.js#L224-L234)

```diff
-       const Um = lm(Hm),
-         dm = am.get(Um);
-       if ((null === dm || void 0 === dm ? void 0 : dm.userContext) === mm) return dm.response;
-       const xm = async function(mm, Hm) {
-         try {
-           return await mm()
-         } catch (dm) {
-           var Um;
-           if (!(dm instanceof Dm.b) || 429 !== dm.httpCode) throw dm;
-           if (await (0, Bm.P)((0, Fm.h)(Math.max(sm, null !== (Um = dm.retryAfterMs) && void 0 !== Um ? Um : 0))), !Hm()) throw Nm.add(dm), dm;
-           return mm()
+       return (null === mm || !(0, Pm.n)(mm)) && ((0, Xm.reportAnalyticsClick)({
+         id: "store.purchase_done",
+         value: `self:${xm.pack.packageId}`
+       }), null !== mm && (0, Pm.t)(mm), (0, um.s)() || rm(xm.pack.gems), !0)
+     }
+     const om = "newPlayerDeal";
+ 
+     function Sm(mm, xm) {
+       const Qm = mm.packs[xm];
+       return void 0 === Qm ? null : {
+         pkg: Qm.package,
+         hostInput: (0, Ym.e)(om, null)
+       }
+     }
+ 
+     function Tm(mm, xm) {
+ ... (98 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L327-L503` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/297.js#L699) · [Before (L327-L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/297.js#L327-L503)

```diff
-   42906: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => bm,
-       f: () => Pm,
-       i: () => hm,
-       j: () => Lm,
-       n: () => Dm,
-       q: () => Bm
-     });
-     var dm = Um(42873),
-       xm = Um(5132),
-       Am = Um(5127);
- 
-     function Dm(mm) {
-       return mm.achRecent.length > 0 || mm.achSets.some((mm => mm.achUnlocked > 0))
-     }
- ... (161 more removed lines; see GitHub link above)
+   39894: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/298.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/298.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89)

#### 1. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/298.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/298.js#L2)

```diff
- export const ids = [296, 298];
+ export const ids = [298];
```

#### 2. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L4-L262` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/298.js#L4) · [Before (L4-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/298.js#L4-L262)

```diff
-   45196: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       GameAchievementsPanel: () => Cm,
-       default: () => Zm
-     });
-     Um(42846);
-     var dm = Um(50),
-       xm = Um(1319),
-       Am = Um.n(xm),
-       Dm = Um(1299),
-       Bm = Um(42873),
-       Pm = Um(45215),
-       Lm = Um(1471),
-       Fm = Um(45204),
-       hm = Um(1544),
-       bm = Um(1946),
- ... (243 more removed lines; see GitHub link above)
+   39912: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L264` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/298.js#L6) · [Before (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/298.js#L264)

```diff
-       b: () => dm
+       c: () => am
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/299.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/299.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8)

#### 1. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/299.js#L2)

```diff
- export const ids = [296, 299];
+ export const ids = [298, 299, 322];
```

#### 2. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/299.js#L4)

```diff
-   45369: (mm, Hm, Um) => {
+   42408: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6-L11` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L6-L10) · [Before (L6-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/299.js#L6-L11)

```diff
-       c: () => Rm,
-       f: () => am
-     });
-     Um(45264);
-     var dm = Um(50),
-       xm = Um(1319),
+       d: () => Dm,
+       h: () => Fm,
+       l: () => Vm
+     });
+     var am = Qm(1349),
```

#### 4. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13-L30` → after: `L12-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L12-L18) · [Before (L13-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/299.js#L13-L30)

```diff
-       Dm = Um(1471),
-       Bm = Um(1544),
-       Pm = Um(42858),
-       Lm = Um(45258),
-       Fm = Um(42888),
-       hm = Um(45374),
-       bm = Um(1361);
- 
-     function am() {
-       const {
-         t: mm
-       } = (0, Dm.I)();
-       return (0, bm.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: mm("achievements:unverifiedHint"),
-         children: mm("achievements:unverified")
- ... (2 more removed lines; see GitHub link above)
+       Om = Qm(5261),
+       nm = Qm(42432),
+       gm = Qm(42465),
+       Ym = Qm(1469),
+       cm = Qm(42416),
+       Km = Qm(42456),
+       ym = Qm(1375);
```

#### 5. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L34` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L22-L23) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/299.js#L34)

```diff
-         snapshot: Hm
+         achievementKey: xm,
+         unlockedAt: Qm
```

#### 6. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L39-L66` → after: `L28-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L28-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L28-L38) · [Before (L39-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/299.js#L39-L66)

```diff
-       } = (0, Dm.I)(), xm = dm.code, Bm = (0, hm.f)(Hm);
-       return (0, bm.jsxs)("div", {
-         className: "AchievementCreatorGames",
-         children: [(0, bm.jsx)("p", {
-           className: "AchievementCreatorGamesNotice",
-           children: 0 === Bm.length ? Um("achievements:creatorGamesEmpty") : Um((0, Fm.Y)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
-         }), Bm.map((mm => (0, bm.jsxs)("section", {
-           className: Am()("AchievementCreatorGame", {
-             Current: mm.current
-           }),
-           children: [(0, bm.jsxs)("div", {
-             className: "AchievementCreatorGameHeading",
-             children: [(0, bm.jsx)("span", {
-               className: "AchievementCreatorGameName",
-               children: mm.name
-             }), (0, bm.jsx)(am, {}), (0, bm.jsx)("span", {
- ... (12 more removed lines; see GitHub link above)
+       } = (0, Ym.A)(), gm = (0, Om.m)(xm), em = nm.f.getDefinition(xm);
+       if (!gm || !em) return null;
+       const Fm = null === Qm ? em.title : `${em.title}\n${am("achievements:unlockedOn",{date:(0,Km.e)(Xm.code,Qm)})}`;
+       return (0, ym.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: Fm,
+         children: (0, ym.jsx)(cm.e, {
+           scope: gm.scope,
+           id: gm.name,
+           locked: !1
+         })
```

#### 7. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L69` → after: `L41-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L41-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L41-L43) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/299.js#L69)

```diff
-     const Rm = (0, dm.memo)((function(mm) {
+ 
+     function Fm(mm) {
+       var xm;
```

#### 8. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L71` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L45-L46) · [Before (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/299.js#L71)

```diff
-         snapshot: Hm
+         unlock: Qm,
+         onPick: am
```

#### 9. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L75-L83` → after: `L50-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L50-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L50-L79) · [Before (L75-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/299.js#L75-L83)

```diff
-       } = (0, Dm.I)();
-       return 0 === (0, hm.f)(Hm).length ? null : (0, bm.jsxs)("section", {
-         className: "AchievementCreatorGamesSection",
-         children: [(0, bm.jsx)("h3", {
-           className: "AchievementCreatorGamesSectionTitle",
-           children: Um("achievements:creatorGames")
-         }), (0, bm.jsx)(km, {
-           snapshot: Hm
-         })]
+       } = (0, Ym.A)(), Om = null === Qm.achKey ? null : nm.f.getDefinition(Qm.achKey);
+       if (null !== Qm.achKey && !Om) return null;
+       const gm = null !== Qm.achKey ? (0, ym.jsx)(em, {
+         achievementKey: Qm.achKey,
+         unlockedAt: Qm.achUnlockedAt
+       }) : (0, ym.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: Xm("achievements:secretTitle"),
+         children: (0, ym.jsx)(bm, {
+           scope: Qm.achScope
+         })
+       });
+       return am ? (0, ym.jsx)("button", {
+         type: "button",
+         className: "RecentAchievementButton",
+         "aria-label": null !== (xm = null === Om || void 0 === Om ? void 0 : Om.title) && void 0 !== xm ? xm : Xm("achievements:secretTitle"),
+ ... (14 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L85-L87` → after: `L81-L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L81-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L81-L157) · [Before (L85-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/299.js#L85-L87)

```diff
-     }));
- 
-     function lm(mm) {
+     }
+ 
+     function Vm(mm) {
+       return nm.f.getKnownKeys(mm)
+     }
+ 
+     function Dm(mm) {
+       let {
+         showcase: xm,
+         compact: Qm = !1,
+         showsEmptySlots: am = !1,
+         onPick: Om
+       } = mm;
+       const Ym = Vm(xm);
+       return (0, ym.jsx)("div", {
+         className: Xm()("AchievementShowcaseBanner", {
+ ... (61 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L94-L123` → after: `L164-L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L164-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L164-L178) · [Before (L94-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/299.js#L94-L123)

```diff
-       } = (0, Dm.I)(), xm = null === Hm.unlockedAt;
-       return (0, bm.jsxs)(Bm.d, {
-         level: 2,
-         surface: xm ? "panel" : "card",
-         className: Am()("AchievementRow", {
-           Locked: xm
-         }),
-         children: [(0, bm.jsx)(Pm.d, {
-           className: "AchievementRowIcon",
-           scope: Hm.scope,
-           id: Hm.id,
-           locked: xm
-         }), (0, bm.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, bm.jsx)("span", {
-             className: "AchievementRowTitle",
- ... (14 more removed lines; see GitHub link above)
+       } = (0, Xm.A)();
+       if (!am.b && 0 === Qm.achShowcase.length) return null;
+       const ym = (0, am.n)(null !== (xm = Qm.achXp) && void 0 !== xm ? xm : 0);
+       return (0, Km.jsxs)("div", {
+         className: "ProfileCardAchievements",
+         children: [am.b && (0, Km.jsxs)("span", {
+           className: "ProfileCardAchievementsLevel SmallTextBold",
+           title: (0, gm.V)(Ym, cm.code, ym),
+           style: {
+             color: (0, am.j)(ym.level)
+           },
+           children: [(0, Km.jsx)(Om.d, {
+             name: "trophy"
+           }), Ym("achievements:accountLevel", {
+             level: ym.level.toLocaleString(cm.code)
```

#### 12. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L129-L147` → after: `L187-L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L187-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L187-L270) · [Before (L129-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/299.js#L129-L147)

```diff
-   45273: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => Pm,
-       e: () => Bm
-     });
-     var dm = Um(5132),
-       xm = Um(1471),
-       Am = Um(42888),
-       Dm = Um(1361);
- 
-     function Bm(mm) {
-       return `AchievementDifficulty-${mm}`
-     }
- 
-     function Pm(mm) {
-       let {
- ... (3 more removed lines; see GitHub link above)
+   42472: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       getPlayerAchievementsRequest: () => Am,
+       invalidatePlayerAchievements: () => Vm,
+       prefetchPlayerAchievements: () => Zm,
+       usePlayerAchievements: () => km
+     });
+     var am = Qm(54),
+       Xm = Qm(2229),
+       Om = Qm.n(Xm),
+       nm = Qm(433),
+       gm = Qm(447),
+       Ym = Qm(2469),
+       cm = Qm(1994),
+       Km = Qm(2244),
+       ym = Qm(2238),
+ ... (68 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L149-L202` → after: `L272-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L272-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L272-L308) · [Before (L149-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/299.js#L149-L202)

```diff
-         t: Pm
-       } = (0, xm.I)(), Lm = dm.e.indexOf(Hm) + 1;
-       return (0, Dm.jsxs)("span", {
-         className: `AchievementDifficultyPips ${Bm(Hm)}`,
-         children: [(0, Dm.jsx)("span", {
-           className: "AchievementDifficultyPipRow",
-           "aria-hidden": !0,
-           children: dm.e.map(((mm, Hm) => (0, Dm.jsx)("span", {
-             className: Hm < Lm ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
-           }, mm)))
-         }), (0, Dm.jsx)("span", {
-           className: Um ? "AchievementDifficultyLabel" : "VisuallyHidden",
-           children: (0, Am.o)(Pm, Hm)
-         })]
-       })
-     }
- ... (38 more removed lines; see GitHub link above)
+         userContext: xm,
+         isUserContextUpdating: Qm
+       } = (0, em.d)(), Xm = null === mm || void 0 === mm ? void 0 : mm.playerUrlId, Om = null === mm || void 0 === mm ? void 0 : mm.playerLowerCaseName, nm = null === mm || void 0 === mm ? void 0 : mm.achScope, gm = null === mm || void 0 === mm ? void 0 : mm.achAll, Ym = mm && Dm … [truncated]
+         key: null,
+         userContext: null,
+         state: {
+           status: "loading"
+         }
+       }), [ym, Fm] = (0, am.useState)(0);
+       return (0, am.useEffect)((() => {
+         const mm = () => {
+           Fm((mm => mm + 1))
+         };
+         return bm.add(mm), () => {
+           bm.delete(mm)
+         }
+ ... (21 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L205-L209` → after: `L311-L324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L311-L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L311-L324) · [Before (L205-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/299.js#L205-L209)

```diff
-         }), (0, Dm.jsx)("span", {
-           className: "AchievementProgressLabel",
-           children: Lm
-         })]
-       })
+         })).catch((Qm => {
+           console.error("Failed to load player achievements", Qm), mm && Km({
+             key: Ym,
+             userContext: xm,
+             state: {
+               status: "failed"
+             }
+           })
+         })), () => {
+           mm = !1
+         }
+       }), [Ym, Qm, xm, ym]), cm.key === Ym ? cm.state : {
+         status: "loading"
+       }
```

#### 15. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L212-L265` → after: `L327-L342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L327-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L327-L342) · [Before (L212-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/299.js#L212-L265)

```diff
-   55359: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       default: () => Vm
-     });
-     var dm = Um(50),
-       xm = Um(483),
-       Am = Um(14),
-       Dm = Um(1321),
-       Bm = Um(1336),
-       Pm = Um(45238),
-       Lm = Um(2202),
-       Fm = Um(45247);
- 
-     function hm(mm) {
-       switch (mm.kind) {
-         case "unlock":
- ... (38 more removed lines; see GitHub link above)
+   42480: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => em,
+       g: () => Ym,
+       j: () => ym,
+       n: () => cm,
+       o: () => nm,
+       q: () => gm
+     });
+     var am = Qm(42432),
+       Xm = Qm(5268),
+       Om = Qm(5261);
+ 
+     function nm(mm) {
+       return mm.achRecent.length > 0 || mm.achSets.some((mm => mm.achUnlocked > 0))
+     }
```

#### 16. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L269-L290` → after: `L346-L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L346-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L346-L356) · [Before (L269-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/299.js#L269-L290)

```diff
-       const dm = null !== (Um = (0, lm.c)(Hm.companions, mm)) && void 0 !== Um ? Um : null,
-         xm = (0, Zm.b)(Hm, mm);
-       if (xm) {
-         const {
-           scope: Hm,
-           id: Um,
-           title: Am,
-           description: Dm,
-           gameName: Bm
-         } = xm;
-         return {
-           key: mm,
-           scope: Hm,
-           id: Um,
-           title: Am,
-           description: Dm,
- ... (6 more removed lines; see GitHub link above)
+       return xm || (null !== (Qm = mm.achXp) && void 0 !== Qm ? Qm : 0) > 0 || nm(mm)
+     }
+ 
+     function Ym(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : am.f;
+       const nm = [],
+         gm = [];
+       let Ym = 0;
+       for (const am of mm) {
+         const mm = Qm.getDefinition(am);
+         mm && Qm.givesClaimAt(am, xm) && (Qm.isClaimableIn(am, []) ? (nm.push(am), Ym += (0, Xm.X)(mm)) : gm.push((0, Om.m)(am).scope))
```

#### 17. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L292-L333` → after: `L358-L364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L358-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L358-L364) · [Before (L292-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/299.js#L292-L333)

```diff
-       const Am = (0, Im.m)(mm),
-         Dm = Nm.i.getDefinition(mm);
-       return Am && Dm ? {
-         key: mm,
-         scope: Am.scope,
-         id: Am.name,
-         title: Dm.title,
-         description: Dm.description,
-         difficulty: (0, sm.K)(Dm),
-         claimXp: (0, sm.Z)(Dm),
-         reward: Nm.i.getReward(mm),
-         creatorGameName: null,
-         companion: dm
-       } : (console.warn(`No achievement ${mm} to announce`), null)
-     }
- 
- ... (26 more removed lines; see GitHub link above)
+       if (0 === nm.length && 0 === gm.length) return null;
+       const cm = new Set(gm);
+       return {
+         keys: nm,
+         xp: Ym,
+         inGames: gm.length,
+         inGameScope: 1 === cm.size ? [...cm][0] : null
```

#### 18. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L335-L352` → after: `L366-L438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L366-L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L366-L438) · [Before (L335-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/299.js#L335-L352)

```diff
-       const Bm = function(mm, Hm, Um, dm) {
-           const xm = Um.filter((mm => dm.unclaimed.includes(mm.key)));
-           let Am = 0;
-           for (const Lm of xm) Am += Lm.claimXp;
-           const Dm = mm => dm.rewardScopes.includes(mm.scope),
-             [Bm] = xm;
-           if (1 === xm.length && Bm.reward && !Dm(Bm)) return (0, jm.M)(mm, Hm, Am, [Bm.reward], Bm.scope);
-           const Pm = (0, Fm.j)(xm.map((mm => Dm(mm) ? mm.reward : null)));
-           return (0, jm.M)(mm, Hm, Am, Pm, null)
-         }(mm, Hm, dm, xm),
-         Pm = Am && null !== Bm ? mm("achievements:toastToClaim", {
-           what: Bm
-         }) : Bm;
-       if ("backfill" === Um.kind) return {
-         name: (0, jm.H)(mm, Hm, Um.backfill.scope, Um.backfill.keys),
-         happened: null,
- ... (2 more removed lines; see GitHub link above)
+     }
+ 
+     function cm(mm) {
+       return mm.achSets.filter((mm => mm.achScope !== Xm._ && mm.achUnlocked > 0)).sort(((mm, xm) => xm.achUnlocked - mm.achUnlocked || xm.achUnlocked / xm.achTotal - mm.achUnlocked / mm.achTotal))
+     }
+     const Km = 4;
+ 
+     function ym(mm) {
+       return mm > Km + 1 ? Km : mm
+     }
+ 
+     function em(mm) {
+       return mm.achRecent.filter((xm => null === xm.achKey || !mm.achShowcase.includes(xm.achKey)))
+     }
+   },
+   42005: (mm, xm, Qm) => {
+ ... (57 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L354-L644` → after: `L440-L450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L440-L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L440-L450) · [Before (L354-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/299.js#L354-L644)

```diff
-       if ("unlock" === Um.kind || 1 === dm.length) {
-         const [Hm] = dm;
-         if (null !== Hm.creatorGameName) return {
-           name: Hm.title,
-           happened: (0, nm.jsxs)(nm.Fragment, {
-             children: [(0, nm.jsx)(cm.f, {}), Jm([mm("achievements:toastCreator"), Hm.creatorGameName])]
-           }),
-           gains: null,
-           description: Hm.description
-         };
-         const Um = null === Hm.companion ? mm("achievements:toastUnlocked") : mm("achievements:toastUnlockedWith", {
-           name: Hm.companion
-         });
-         return {
-           name: Hm.title,
-           happened: (0, nm.jsxs)(nm.Fragment, {
- ... (275 more removed lines; see GitHub link above)
+ 
+     function bm(mm) {
+       return Fm[function(mm) {
+         var xm;
+         return (null !== (xm = em.findLast((xm => {
+           let [, Qm] = xm;
+           return mm >= Qm
+         }))) && void 0 !== xm ? xm : em[0])[0]
+       }(mm)]
+     }
+     const Vm = "trophy"
```

#### 20. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L646-L731` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L452) · [Before (L646-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/299.js#L646-L731)

```diff
-   45229: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => hm,
-       f: () => Lm,
-       i: () => am
-     });
-     var dm = Um(50),
-       xm = Um(45238);
- 
-     function Am(mm) {
-       let {
-         achRarities: Hm
-       } = mm;
-       return new Map(Object.entries(Hm).map((mm => {
-         let [Hm, {
-           achPercent: Um,
- ... (70 more removed lines; see GitHub link above)
+   42465: (mm, xm, Qm) => {
```

#### 21. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L734-L743` → after: `L455-L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L455-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L455-L485) · [Before (L734-L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/299.js#L734-L743)

```diff
-       e: () => Dm,
-       h: () => Am
-     });
-     const dm = 5e3;
-     let xm = null;
- 
-     function Am(mm) {
-       xm = {
-         key: mm,
-         atMs: performance.now()
+       g: () => gm,
+       j: () => em,
+       l: () => cm,
+       p: () => Fm
+     });
+     var am = Qm(123),
+       Xm = Qm(5261),
+       Om = Qm(5268),
+       nm = Qm(5256);
+     const gm = 3,
+       Ym = 64,
+       cm = 20,
+       Km = 64,
+       ym = 1;
+     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
+ 
+ ... (15 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L747-L752` → after: `L489-L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L489-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L489-L495) · [Before (L747-L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/299.js#L747-L752)

```diff
-     function Dm() {
-       return xm && performance.now() - xm.atMs < dm ? xm.key : null
-     }
- 
-     function Bm() {
-       xm = null
+     function Fm(mm) {
+       const xm = new Set(mm.filter((mm => {
+           var xm;
+           return "string" === typeof mm && (null === (xm = (0, Xm.m)(mm)) || void 0 === xm ? void 0 : xm.scope) === Om._
+         }))),
+         Qm = nm.f.filter((mm => xm.has(mm)));
+       return [...new Set([...Qm, ...xm])].slice(0, Km)
```

#### 23. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L755` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L498) · [Before (L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/299.js#L755)

```diff
-   45374: (mm, Hm, Um) => {
+   39912: (mm, xm, Qm) => {
```

#### 24. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L757-L828` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L500) · [Before (L757-L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/299.js#L757-L828)

```diff
-       b: () => Dm,
-       f: () => Am
-     });
-     var dm = Um(5127);
- 
-     function xm(mm, Hm) {
-       let Um = 0;
-       for (const Am in mm.unlocks) {
-         var xm;
-         (null === (xm = (0, dm.m)(Am)) || void 0 === xm ? void 0 : xm.scope) === Hm && Um++
-       }
-       return Um
-     }
- 
-     function Am(mm) {
-       const {
- ... (56 more removed lines; see GitHub link above)
+       c: () => am
```

#### 25. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L831-L832` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/299.js#L503) · [Before (L831-L832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/299.js#L831-L832)

```diff
-   },
-   45264: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/300.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/300.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008)

#### 1. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/300.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/300.js#L2)

```diff
- export const ids = [300];
+ export const ids = [298, 300];
```

#### 2. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L4` → after: `L4-L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/300.js#L4-L262) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/300.js#L4)

```diff
-   40289: (mm, Hm, Um) => {
+   44805: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       GameAchievementsPanel: () => Gm,
+       default: () => sm
+     });
+     Qm(42402);
+     var am = Qm(54),
+       Xm = Qm(1349),
+       Om = Qm.n(Xm),
+       nm = Qm(1319),
+       gm = Qm(42432),
+       Ym = Qm(44819),
+       cm = Qm(1469),
+       Km = Qm(44807),
+       ym = Qm(1523),
+       em = Qm(1934),
+ ... (243 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6-L7` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/300.js#L264) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/300.js#L6-L7)

```diff
-       d: () => xm,
-       f: () => Am
+       c: () => am
```

#### 4. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9-L458` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/300.js#L266) · [Before (L9-L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/300.js#L9-L458)

```diff
-     var dm = Um(6866);
- 
-     function xm() {
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const mm = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const Hm = new BroadcastChannel(dm.h);
-         Hm.postMessage({
-           stored: mm
-         }), Hm.close()
-       } catch {
-         return null
-       }
-       return mm
-     }
- 
- ... (434 more removed lines; see GitHub link above)
+     const am = 10
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/301.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/301.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad)

#### 1. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/301.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/301.js#L2)

```diff
- export const ids = [301];
+ export const ids = [298, 301];
```

#### 2. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4` → after: `L4-L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/301.js#L4-L212) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/301.js#L4)

```diff
-   40295: (mm, Hm, Um) => {
+   44960: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Vm,
+       g: () => Fm
+     });
+     Qm(44855);
+     var am = Qm(54),
+       Xm = Qm(1349),
+       Om = Qm.n(Xm),
+       nm = Qm(1469),
+       gm = Qm(1523),
+       Ym = Qm(42416),
+       cm = Qm(44851),
+       Km = Qm(42456),
+       ym = Qm(44964),
+       em = Qm(1375);
+ ... (193 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L6-L9` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/301.js#L214) · [Before (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/301.js#L6-L9)

```diff
-       packDisplayName: () => Rm,
-       packModelMessage: () => lm,
-       packModelSummary: () => Nm,
-       refusedPackModels: () => Im
+       default: () => Lm
```

#### 4. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L11-L21` → after: `L216-L841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L216-L841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/301.js#L216-L841) · [Before (L11-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/301.js#L11-L21)

```diff
-     var dm = Um(6797),
-       xm = Um(6801);
-     const Am = "DRACO",
-       Dm = 0,
-       Bm = 1,
-       Pm = 0,
-       Lm = 1,
-       Fm = 32768;
- 
-     function hm(mm) {
-       const Hm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
+     var am = Qm(39962),
+       Xm = Qm(54),
+       Om = Qm(454),
+       nm = Qm(16),
+       gm = Qm(1351),
+       Ym = Qm(1361),
+       cm = Qm(44834),
+       Km = Qm(123),
+       ym = Qm(2196),
+       em = Qm(44843);
+ 
+     function Fm(mm) {
+       switch (mm.kind) {
+         case "unlock":
+           return [mm.event.key];
+         case "moreUnlocks":
+ ... (610 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L23-L36` → after: `L843-L872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L843-L872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/301.js#L843-L872) · [Before (L23-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/301.js#L23-L36)

```diff
-       const dm = () => {
-           if (Um >= mm.byteLength) throw new RangeError("past the stream");
-           return mm[Um++]
-         },
-         xm = () => {
-           if (Um + 4 > mm.byteLength) throw new RangeError("past the stream");
-           const dm = Hm.getUint32(Um, !0);
-           return Um += 4, dm
-         },
-         hm = () => {
-           let mm = 0;
-           for (let Hm = 0; Hm < 35; Hm += 7) {
-             const Um = dm();
-             if (mm += (127 & Um) * 2 ** Hm, 0 === (128 & Um)) return mm
+       for (const Om in mm.unlocks) {
+         var Xm;
+         (null === (Xm = (0, am.m)(Om)) || void 0 === Xm ? void 0 : Xm.scope) === xm && Qm++
+       }
+       return Qm
+     }
+ 
+     function Om(mm) {
+       const {
+         creatorSet: xm
+       } = mm, Qm = [];
+       if (xm) {
+         const {
+           scope: Om,
+           name: nm
+         } = xm.game, gm = xm.achievements.map((xm => {
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L38-L152` → after: `L874-L891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L874-L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/301.js#L874-L891) · [Before (L38-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/301.js#L38-L152)

```diff
-           throw new RangeError("varint too long")
-         };
-       try {
-         for (let mm = 0; mm < Am.length; mm++)
-           if (dm() !== Am.charCodeAt(mm)) return null;
-         const Hm = dm(),
-           bm = dm(),
-           am = dm(),
-           km = dm(),
-           Rm = dm() | dm() << 8;
-         if (2 !== Hm) return null;
-         0 !== (Rm & Fm) && function(mm, Hm, Um) {
-           const dm = () => {
-               Hm(Um())
-             },
-             xm = () => {
- ... (99 more removed lines; see GitHub link above)
+         }));
+         Qm.push({
+           scope: Om,
+           name: nm,
+           current: !0,
+           unlocked: Xm(mm, Om),
+           total: gm.length,
+           achievements: [...gm.filter((mm => null !== mm.unlockedAt)), ...gm.filter((mm => null === mm.unlockedAt))]
+         })
+       }
+       for (const am of mm.creatorGames) am.scope !== (null === xm || void 0 === xm ? void 0 : xm.game.scope) && Qm.push({
+         scope: am.scope,
+         name: am.name,
+         current: !1,
+         unlocked: Xm(mm, am.scope),
+         total: null,
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L157-L163` → after: `L896-L911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L896-L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/301.js#L896-L911) · [Before (L157-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/301.js#L157-L163)

```diff
-       const Um = Object.keys(Hm);
-       if (0 === Um.length) return null;
-       if (1 === Um.length) return lm(mm, Um[0], Hm[Um[0]]);
-       const dm = Um.map((mm => `"${mm}" ${Hm[mm]}`)).join("; ");
-       return `Texture pack "${mm}": ${Um.length} models were not loaded (${dm}). The default models are used instead.`
-     }
-   }
+       const Qm = (0, am.m)(xm);
+       if (!Qm || !(0, am.j)(Qm.scope)) return null;
+       const [Xm] = Om(mm), nm = null !== Xm && void 0 !== Xm && Xm.current && Xm.scope === Qm.scope ? Xm.achievements.find((mm => mm.key === xm)) : void 0;
+       return nm ? {
+         ...nm,
+         gameName: Xm.name
+       } : null
+     }
+   },
+   39912: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am
+     });
+     const am = 10
+   },
+   44855: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/302.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/302.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a)

#### 1. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L4-L10) · [Before (L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L5)

```diff
-   43530: (mm, Hm, Um) => {
+   39995: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Xm,
+       g: () => Om
+     });
+     var am = Qm(6928);
+ 
```

#### 2. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7` → after: `L12-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L12-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L12-L22) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L7)

```diff
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const mm = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
+       try {
+         const xm = new BroadcastChannel(am.i);
+         xm.postMessage({
+           stored: mm
+         }), xm.close()
+       } catch {
+         return null
+       }
+       return mm
```

#### 3. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L11` → after: `L26-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L26-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L26-L47) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L11)

```diff
-       return mm instanceof Uint8Array && (!dm() || !Buffer.isBuffer(mm))
+       const xm = "object" === typeof mm && null !== mm ? mm.stored : null;
+       return "string" === typeof xm ? xm : null
+     }
+   },
+   39993: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => nm,
+       g: () => Xm,
+       j: () => Om
+     });
+     var am = Qm(6928);
+     async function Xm(mm, xm, Qm) {
+       let Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
+       const Om = nm(await mm.getItem(am.d, xm));
+       if (null === Om || Xm()) return null;
+       const gm = await mm.getItem(am.f, xm);
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L15` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L51-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L51-L53) · [Before (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L15)

```diff
-       return mm instanceof ArrayBuffer
+       return (0, am.q)() ? Promise.resolve(null) : Xm(mm, !1, (mm => {
+         console.error("Error removing temporary texture pack: ", mm)
+       }), am.q)
```

#### 5. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L19-L37` → after: `L57-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L57-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L57-L59) · [Before (L19-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L19-L37)

```diff
-       return !!dm() && Buffer.isBuffer(mm)
-     }
-     var Bm = Um(43533).c,
-       Pm = Um(43541).c,
-       Lm = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
-     Hm.e = function(mm) {
-       if (!xm(mm) && !Am(mm) && !Dm(mm)) throw new TypeError(Lm);
-       var Hm = !1,
-         Um = !1;
-       xm(mm) ? Hm = !0 : Am(mm) && (Um = !0, mm = new Uint8Array(mm));
-       var dm, Bm, Fm, hm = new Pm(mm),
-         bm = hm.maxCompressedLength();
-       if (Hm ? (dm = new Uint8Array(bm), Fm = hm.compressToBuffer(dm)) : Um ? (dm = new ArrayBuffer(bm), Bm = new Uint8Array(dm), Fm = hm.compressToBuffer(Bm)) : (dm = Buffer.alloc(bm), Fm = hm.compressToBuffer(dm)), !dm.slice) {
-         var am = new Uint8Array(Array.prototype.slice.call(dm, 0, Fm));
-         if (Hm) return am;
-         if (Um) return am.buffer;
- ... (3 more removed lines; see GitHub link above)
+       if ("object" !== typeof mm || null === mm) return null;
+       const xm = mm.metaData;
+       return "object" !== typeof xm || null === xm || "string" !== typeof xm.id ? null : mm
```

#### 6. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L40-L48` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L62-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L62-L64) · [Before (L40-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L40-L48)

```diff
-   43541: (mm, Hm) => {
-     var Um = new Array(15);
- 
-     function dm(mm, Hm) {
-       return 506832829 * mm >>> Hm
-     }
- 
-     function xm(mm, Hm) {
-       return mm[Hm] + (mm[Hm + 1] << 8) + (mm[Hm + 2] << 16) + (mm[Hm + 3] << 24)
+   55936: (mm, xm, Qm) => {
+     function am(mm) {
+       return null === mm.gameSource ? "player" : "customGame"
```

#### 7. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L51-L52` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L74-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L74-L75) · [Before (L51-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L51-L52)

```diff
-     function Am(mm, Hm, Um) {
-       return mm[Hm] === mm[Um] && mm[Hm + 1] === mm[Um + 1] && mm[Hm + 2] === mm[Um + 2] && mm[Hm + 3] === mm[Um + 3]
+     function Om(mm) {
+       return "" === mm || "string" === typeof mm && Xm.test(mm)
```

#### 8. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L55-L61` → after: `L78-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L78-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L78-L89) · [Before (L55-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L55-L61)

```diff
-     function Dm(mm, Hm, Um, dm, xm) {
-       return Um <= 60 ? (dm[xm] = Um - 1 << 2, xm += 1) : Um < 256 ? (dm[xm] = 240, dm[xm + 1] = Um - 1, xm += 2) : (dm[xm] = 244, dm[xm + 1] = Um - 1 & 255, dm[xm + 2] = Um - 1 >>> 8, xm += 3),
-         function(mm, Hm, Um, dm, xm) {
-           var Am;
-           for (Am = 0; Am < xm; Am++) Um[dm + Am] = mm[Hm + Am]
-         }(mm, Hm, dm, xm, Um), xm + Um
-     }
+     function nm(mm) {
+       return "object" === typeof mm && null !== mm && ("earth" === mm.type || Object.entries(mm).every((mm => {
+         let [xm, Qm] = mm;
+         return "type" === xm || Om(Qm)
+       })))
+     }
+     const gm = /(?:src|image|image-set|cross-fade)\(/i,
+       Ym = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
+       cm = /url\(/gi,
+       Km = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
+       ym = new Set([...Km.map((mm => new URL(mm).origin)), "https://fonts.gstatic.com"]),
+       em = new Set(["https://i.imgur.com/MEcjBFQ.png"]);
```

#### 9. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L63-L64` → after: `L91-L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L91-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L91-L110) · [Before (L63-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L63-L64)

```diff
-     function Bm(mm, Hm, Um, dm) {
-       return dm < 12 && Um < 2048 ? (mm[Hm] = 1 + (dm - 4 << 2) + (Um >>> 8 << 5), mm[Hm + 1] = 255 & Um, Hm + 2) : (mm[Hm] = 2 + (dm - 1 << 2), mm[Hm + 1] = 255 & Um, mm[Hm + 2] = Um >>> 8, Hm + 3)
+     function Fm(mm) {
+       var xm, Qm;
+       if (mm.includes("\\") || gm.test(mm)) return !0;
+       const am = [...mm.matchAll(Ym)];
+       return am.length !== (null !== (xm = null === (Qm = mm.match(cm)) || void 0 === Qm ? void 0 : Qm.length) && void 0 !== xm ? xm : 0) || !am.every((mm => {
+         var xm, Qm, am;
+         let {
+           groups: Xm
+         } = mm;
+         return function(mm) {
+           try {
+             return Km.every((xm => {
+               const Qm = new URL(mm, xm);
+               return "data:" === Qm.protocol || ym.has(Qm.origin) || em.has(Qm.href)
+             }))
+           } catch {
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L67-L69` → after: `L113-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L113-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L113-L117) · [Before (L67-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L67-L69)

```diff
-     function Pm(mm, Hm, Um, dm) {
-       for (; dm >= 68;) Hm = Bm(mm, Hm, Um, 64), dm -= 64;
-       return dm > 64 && (Hm = Bm(mm, Hm, Um, 60), dm -= 60), Bm(mm, Hm, Um, dm)
+     function bm(mm) {
+       var xm, Qm, am, Xm, gm, Ym, cm;
+       const Km = [...Object.values(null !== (xm = mm.textureOverrides) && void 0 !== xm ? xm : {}), ...Object.values(null !== (Qm = mm.modelOverrides) && void 0 !== Qm ? Qm : {})],
+         ym = [...Object.values(null !== (am = null === (Xm = mm.customCss) || void 0 === Xm ? void 0 : Xm.fontFaces) && void 0 !== am ? am : {}), ...Object.values(null !== (gm = null === (Ym = mm.customCss) || void 0 === Ym ? void 0 : Ym.classStyles) && void 0 !== gm ? gm : {})]. … [truncated]
+       return !Km.every(Om) || !Object.values(null !== (cm = mm.skyBoxes) && void 0 !== cm ? cm : {}).every(nm) || ym.some((mm => "string" === typeof mm && Fm(mm)))
```

#### 11. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L72-L103` → after: `L120-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L120-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L120-L135) · [Before (L72-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L72-L103)

```diff
-     function Lm(mm, Hm, Bm, Lm, Fm) {
-       for (var hm = 1; 1 << hm <= Bm && hm <= 14;) hm += 1;
-       var bm = 32 - (hm -= 1);
-       "undefined" === typeof Um[hm] && (Um[hm] = new Uint16Array(1 << hm));
-       var am, km = Um[hm];
-       for (am = 0; am < km.length; am++) km[am] = 0;
-       var Rm, lm, Im, Nm, sm, pm, Mm, Km, Qm, qm, cm = Hm + Bm,
-         Xm = Hm,
-         tm = Hm,
-         jm = !0;
-       if (Bm >= 15)
-         for (Rm = cm - 15, Im = dm(xm(mm, Hm += 1), bm); jm;) {
-           pm = 32, Nm = Hm;
-           do {
-             if (lm = Im, Mm = pm >>> 5, pm += 1, Nm = (Hm = Nm) + Mm, Hm > Rm) {
-               jm = !1;
- ... (16 more removed lines; see GitHub link above)
+     function Vm(mm, xm) {
+       if (null === mm || "player" === xm || !bm(mm)) return mm;
+       const Qm = {
+         ...mm
+       };
+       return mm.textureOverrides && (Qm.textureOverrides = um(mm.textureOverrides, Om, "texture")), mm.modelOverrides && (Qm.modelOverrides = um(mm.modelOverrides, Om, "model")), mm.skyBoxes && (Qm.skyBoxes = um(mm.skyBoxes, nm, "sky")), mm.customCss && (Qm.customCss = function(m … [truncated]
+         const xm = mm => um(mm, (mm => "string" === typeof mm && !Fm(mm)), "CSS"),
+           {
+             fontFaces: Qm,
+             classStyles: am
+           } = Dm(mm) ? mm : {},
+           Xm = {};
+         for (const [Om, nm] of Object.entries(Dm(am) ? am : {})) Xm[Om] = xm(nm);
+         return {
+           fontFaces: (Array.isArray(Qm) ? Qm : []).map(xm),
+           classStyles: Xm
```

#### 12. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L105` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L137) · [Before (L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L105)

```diff
-       return tm < cm && (Fm = Dm(mm, tm, cm - tm, Lm, Fm)), Fm
+       }(mm.customCss)), Qm
```

#### 13. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L109-L138` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L141) · [Before (L109-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L109-L138)

```diff
-       this.array = mm
-     }
-     Fm.prototype.maxCompressedLength = function() {
-       var mm = this.array.length;
-       return 32 + mm + Math.floor(mm / 6)
-     }, Fm.prototype.compressToBuffer = function(mm) {
-       var Hm, Um = this.array,
-         dm = Um.length,
-         xm = 0,
-         Am = 0;
-       for (Am = function(mm, Hm, Um) {
-           do {
-             Hm[Um] = 127 & mm, (mm >>>= 7) > 0 && (Hm[Um] += 128), Um += 1
-           } while (mm > 0);
-           return Um
-         }(dm, mm, Am); xm < dm;) Am = Lm(Um, xm, Hm = Math.min(dm - xm, 65536), mm, Am), xm += Hm;
- ... (14 more removed lines; see GitHub link above)
+       return "object" === typeof mm && null !== mm && !Array.isArray(mm)
```

#### 14. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L141-L198` → after: `L144-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L144-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L144-L155) · [Before (L141-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L141-L198)

```diff
-     function Am(mm) {
-       this.array = mm, this.pos = 0
-     }
-     Am.prototype.readUncompressedLength = function() {
-       for (var mm, Hm, Um = 0, dm = 0; dm < 32 && this.pos < this.array.length;) {
-         if (mm = this.array[this.pos], this.pos += 1, (Hm = 127 & mm) << dm >>> dm !== Hm) return -1;
-         if (Um |= Hm << dm, mm < 128) return Um;
-         dm += 7
-       }
-       return -1
-     }, Am.prototype.uncompressToBuffer = function(mm) {
-       for (var Hm, Am, Dm, Bm, Pm = this.array, Lm = Pm.length, Fm = this.pos, hm = 0; Fm < Pm.length;)
-         if (Hm = Pm[Fm], Fm += 1, 0 === (3 & Hm)) {
-           if ((Am = 1 + (Hm >>> 2)) > 60) {
-             if (Fm + 3 >= Lm) return !1;
-             Dm = Am - 60, Am = 1 + ((Am = Pm[Fm] + (Pm[Fm + 1] << 8) + (Pm[Fm + 2] << 16) + (Pm[Fm + 3] << 24)) & Um[Dm]), Fm += Dm
- ... (42 more removed lines; see GitHub link above)
+     function um(mm, xm, Qm) {
+       const am = Object.entries(Dm(mm) ? mm : {}),
+         Xm = am.filter((mm => {
+           let [, Qm] = mm;
+           return !xm(Qm)
+         }));
+       if (Xm.length > 0) {
+         const mm = Xm.map((mm => {
+           let [xm] = mm;
+           return xm
+         }));
+         console.warn(`Ignoring a custom game texture pack's ${Qm} files that name another site: ${mm.join(", ")}`)
```

#### 15. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L202-L304` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L163) · [Before (L202-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L202-L304)

```diff
-   43686: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Am,
-       g: () => xm,
-       i: () => Lm,
-       l: () => am,
-       m: () => Dm,
-       n: () => km
-     });
-     var dm = Um(43689);
-     const xm = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
-       Am = [-1, 1, 2, 3, 4, 5, 6, 8],
-       Dm = mm => {
-         if (!mm || mm.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
-         const Hm = new dm.c(mm),
-           Um = Bm(Hm),
- ... (87 more removed lines; see GitHub link above)
+   55940: (mm, xm, Qm) => {
```

#### 16. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L306` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L165-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L165-L167) · [Before (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L306)

```diff
-       c: () => dm
+       d: () => bm,
+       h: () => tm,
+       j: () => Pm
```

#### 17. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L310-L313` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L185) · [Before (L310-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L310-L313)

```diff
-         this.bytes = mm, this.pos = 0
-       }
-       seekToByte(mm) {
-         this.pos = 8 * mm
+         this.host = mm, this.ready = void 0, this.state = Fm, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKeys = new Set, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.pick … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L315-L320` → after: `L187-L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L187-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L187-L190) · [Before (L315-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L315-L320)

```diff
-       readBit() {
-         const mm = Math.floor(this.pos / 8),
-           Hm = this.bytes[mm] ?? 0,
-           Um = 7 - (7 & this.pos),
-           dm = (Hm & 1 << Um) >> Um;
-         return this.pos++, dm
+       readyWithin(mm) {
+         return Promise.race([this.ready, new Promise((xm => {
+           setTimeout(xm, mm)
+         }))])
```

#### 19. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L322-L326` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L192-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L192-L193) · [Before (L322-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L322-L326)

```diff
-       readBits(mm) {
-         if (1 === mm) return this.readBit();
-         let Hm = 0;
-         for (let Um = 0; Um < mm; Um++) Hm <<= 1, Hm |= this.readBit();
-         return Hm
+       current() {
+         return this.state
```

#### 20. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L328-L334` → after: `L195-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L195-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L195-L198) · [Before (L328-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L328-L334)

```diff
-       writeBits(mm, Hm) {
-         const Um = this.pos + mm;
-         for (let dm = this.pos; dm < Um; dm++) {
-           const mm = Math.floor(dm / 8);
-           let xm = this.bytes[mm];
-           const Am = 7 - (7 & dm);
-           xm &= ~(1 << Am), xm |= (Hm & 1 << Um - dm - 1) >> Um - dm - 1 << Am, this.bytes[mm] = xm
+       playerState() {
+         return {
+           pack: this.playerPack,
+           gameSource: null
```

#### 21. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L338-L342` → after: `L201-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L201-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L201-L204) · [Before (L338-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L338-L342)

```diff
-       copyBits(mm, Hm) {
-         let Um = 0;
-         for (; Um < mm - 7; Um += 8) this.writeBits(8, Hm.readBits(8));
-         const dm = mm - Um;
-         dm > 0 && this.writeBits(dm, Hm.readBits(dm))
+       onPlayerPackChange(mm) {
+         return this.ownListeners.add(mm), () => {
+           this.ownListeners.delete(mm)
+         }
```

#### 22. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L344-L348` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L206-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L206-L207) · [Before (L344-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L344-L348)

```diff
-       readAlignedByte() {
-         if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
-         const mm = this.pos / 8,
-           Hm = this.bytes[mm] ?? 0;
-         return this.pos += 8, Hm
+       isUsingCustomGameTexturePack(mm) {
+         return (0, ym.d)(this.state, mm)
```

#### 23. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L350-L351` → after: `L209-L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L209-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L209-L210) · [Before (L350-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L350-L351)

```diff
-       skipBits(mm) {
-         this.pos += mm
+       setGamePackConfirm(mm) {
+         this.confirmGamePack = mm
```

#### 24. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L353-L354` → after: `L212-L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L212-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L212-L217) · [Before (L353-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L353-L354)

```diff
-       getBitsLeft() {
-         return 8 * this.bytes.length - this.pos
+       subscribe(mm) {
+         return this.listeners.set(mm, null), this.ready.then((() => {
+           this.deliver(mm)
+         })), () => {
+           this.listeners.delete(mm)
+         }
```

#### 25. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L356-L358` → after: `L219-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L219-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L219-L226) · [Before (L356-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L356-L358)

```diff
-       clone() {
-         const mm = new dm(this.bytes);
-         return mm.pos = this.pos, mm
+       async setPlayerPack(mm) {
+         const xm = Dm(mm) ? null : mm;
+         this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(xm), this.change({
+           pack: xm,
+           gameSource: null
+         }, !1);
+         const Qm = await this.storePlayerPack(xm);
+         return Qm && this.announce(), Qm
```

#### 26. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L360-L427` → after: `L228-L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L228-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L228-L241) · [Before (L360-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L360-L427)

```diff
-     }
-   },
-   43696: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => mH,
-       d: () => Pm,
-       g: () => HH,
-       k: () => wm,
-       o: () => Lm,
-       p: () => Em,
-       s: () => RH,
-       v: () => Im,
-       x: () => Nm,
-       A: () => Ym,
-       D: () => Mm,
-       F: () => Tm,
- ... (52 more removed lines; see GitHub link above)
+       async packForGame(mm, xm, Qm) {
+         let Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0,
+           Om = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         await this.readyWithin(Math.max(0, (null !== Qm && void 0 !== Qm ? Qm : performance.now() + Km.d) - performance.now()));
+         const nm = ++this.picks,
+           gm = () => this.UF || this.picks !== nm || !Xm(),
+           Ym = () => {
+             this.UF || this.picks !== nm || Xm() || this.usePlayerPack()
+           },
+           ym = (0, am.g)(mm) ? (0, am.p)(mm) : null;
+         if (null === ym) return void this.usePlayerPack();
+         let Fm = null,
+           bm = null;
+         const Dm = function(mm) {
```

#### 27. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L429-L467` → after: `L243-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L243-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L243-L252) · [Before (L429-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L429-L467)

```diff
-           1 === Hm ? mm = dm.getUint8(Um) : 2 === Hm ? mm = dm.getUint16(Um, !1) : 3 === Hm ? mm = (0, xm.sb)(dm, Um, !1) : ((0, xm.H)(4 === Hm), mm = dm.getUint32(Um, !1)), Um += Hm, yield {
-             offset: Um,
-             length: mm
-           }, Um += mm
-         }
-       },
-       km = mm => 31 & mm,
-       Rm = mm => {
-         const Hm = [],
-           Um = mm.length;
-         for (let dm = 0; dm < Um; dm++) dm + 2 < Um && 0 === mm[dm] && 0 === mm[dm + 1] && 3 === mm[dm + 2] ? (Hm.push(0, 0), dm += 2) : Hm.push(mm[dm]);
-         return new Uint8Array(Hm)
-       },
-       lm = new Uint8Array([0, 0, 0, 1]),
-       Im = mm => {
-         const Hm = mm.reduce(((mm, Hm) => mm + lm.byteLength + Hm.byteLength), 0),
- ... (23 more removed lines; see GitHub link above)
+           const Qm = new Promise(((Qm, am) => {
+             xm = setTimeout((() => {
+               am(new Error(`no answer in ${mm} ms`))
+             }), mm)
+           }));
+           return Qm.catch((() => {})), {
+             passed: Qm,
+             clear: () => {
+               clearTimeout(xm)
+             }
```

#### 28. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L469-L473` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L254) · [Before (L469-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L469-L473)

```diff
-           Am += Hm, dm.set(Dm, Am), Am += Dm.byteLength
-         }
-         return dm
-       },
-       sm = mm => {
+         }(2e4);
```

#### 29. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L475-L501` → after: `L256-L259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L256-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L256-L259) · [Before (L475-L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L475-L501)

```diff
-           const Hm = [],
-             Um = [],
-             dm = [];
-           for (const xm of bm(mm)) {
-             const Am = mm.subarray(xm.offset, xm.offset + xm.length),
-               Dm = km(Am[0]);
-             Dm === Pm.SPS ? Hm.push(Am) : Dm === Pm.PPS ? Um.push(Am) : Dm === Pm.SPS_EXT && dm.push(Am)
-           }
-           if (0 === Hm.length) return null;
-           if (0 === Um.length) return null;
-           const Am = Hm[0],
-             Dm = Qm(Am);
-           (0, xm.H)(null !== Dm);
-           const Bm = 100 === Dm.profileIdc || 110 === Dm.profileIdc || 122 === Dm.profileIdc || 144 === Dm.profileIdc;
-           return {
-             configurationVersion: 1,
- ... (11 more removed lines; see GitHub link above)
+           const mm = await Promise.race([xm.packKey(ym), Dm.passed]);
+           if (null !== mm && this.onGamePack && this.state.gameSource === mm) return void Ym();
+           if (null !== mm && this.skippedKeys.has(mm) && !Om) return void(this.UF || this.picks !== nm || this.usePlayerPack());
+           Fm = null === mm ? null : await Promise.race([Vm(ym, mm, xm), Dm.passed])
```

#### 30. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L503-L525` → after: `L261-L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L261-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L261-L263) · [Before (L503-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L503-L525)

```diff
-           return Am.b._error("Error building AVC Decoder Configuration Record:", Hm), null
-         }
-       },
-       pm = mm => {
-         const Hm = [];
-         Hm.push(mm.configurationVersion), Hm.push(mm.avcProfileIndication), Hm.push(mm.profileCompatibility), Hm.push(mm.avcLevelIndication), Hm.push(252 | 3 & mm.lengthSizeMinusOne), Hm.push(224 | 31 & mm.sequenceParameterSets.length);
-         for (const Um of mm.sequenceParameterSets) {
-           const mm = Um.byteLength;
-           Hm.push(mm >> 8), Hm.push(255 & mm);
-           for (let dm = 0; dm < mm; dm++) Hm.push(Um[dm])
-         }
-         Hm.push(mm.pictureParameterSets.length);
-         for (const Um of mm.pictureParameterSets) {
-           const mm = Um.byteLength;
-           Hm.push(mm >> 8), Hm.push(255 & mm);
-           for (let dm = 0; dm < mm; dm++) Hm.push(Um[dm])
- ... (7 more removed lines; see GitHub link above)
+           const mm = !this.UF && this.picks === nm && this.holdsOtherGamePack(ym);
+           this.host.warn(`the texture pack of ${ym} didn't load: ${mm?"the player's own shows":"the pack in play stays"}`, tm), mm && this.usePlayerPack(), Ym(), bm = {
+             error: tm
```

#### 31. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L527-L530` → after: `L265-L286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L265-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L265-L286) · [Before (L527-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L527-L530)

```diff
-         }
-         return new Uint8Array(Hm)
-       },
-       Mm = mm => {
+         } finally {
+           Dm.clear()
+         }
+         if (null !== bm) return void(gm() || this.isUsingCustomGameTexturePack(ym) || !await this.retryAfterFailure(ym, bm.error) || gm() || await this.packForGame(mm, xm, void 0, Xm, Om));
+         if (gm()) return void Ym();
+         null !== Fm && (0, cm.f)(Fm.pack) && (this.host.warn(`the texture pack of ${ym} names files on other sites: the player's own shows`, null), Fm = null);
+         const um = null !== Fm && null !== this.playerPack && (0, em.e)(Fm.pack, this.playerPack),
+           Pm = null === Fm || um || await this.confirmed(Fm.pack, ym) ? null : Fm.key;
+         gm() ? Ym() : (null !== Pm && (this.skippedKeys.add(Pm), Fm = null), null === Fm ? this.usePlayerPack() : (this.skippedKeys.delete(Fm.key), this.onGamePack = !0, this.change({
+           pack: Fm.pack,
+           gameSource: Fm.key
+         }, !0)))
+       }
+       endGamePack() {
+         this.picks++, this.usePlayerPack()
+       }
+ ... (6 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L532-L577` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L288) · [Before (L532-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L532-L577)

```diff
-           const Hm = (0, xm.dd)(mm);
-           let Um = 0;
-           const dm = Hm.getUint8(Um++),
-             Am = Hm.getUint8(Um++),
-             Dm = Hm.getUint8(Um++),
-             Bm = Hm.getUint8(Um++),
-             Pm = 3 & Hm.getUint8(Um++),
-             Lm = 31 & Hm.getUint8(Um++),
-             Fm = [];
-           for (let xm = 0; xm < Lm; xm++) {
-             const dm = Hm.getUint16(Um, !1);
-             Um += 2, Fm.push(mm.subarray(Um, Um + dm)), Um += dm
-           }
-           const hm = Hm.getUint8(Um++),
-             bm = [];
-           for (let xm = 0; xm < hm; xm++) {
- ... (30 more removed lines; see GitHub link above)
+           return await Qm(mm, xm)
```

#### 33. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L579-L645` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L290) · [Before (L579-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L579-L645)

```diff
-           return Am.b._error("Error deserializing AVC Decoder Configuration Record:", Hm), null
-         }
-       },
-       Km = {
-         1: {
-           num: 1,
-           den: 1
-         },
-         2: {
-           num: 12,
-           den: 11
-         },
-         3: {
-           num: 10,
-           den: 11
-         },
- ... (51 more removed lines; see GitHub link above)
+           return this.host.warn(`the texture pack prompt of ${xm} failed: the pack is skipped`, am), !1
```

#### 34. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L647-L648` → after: `L292-L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L292-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L292-L296) · [Before (L647-L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L647-L648)

```diff
-       },
-       Qm = mm => {
+       }
+       async retryAfterFailure(mm, xm) {
+         var Qm;
+         const am = null === (Qm = this.confirmGamePack) || void 0 === Qm ? void 0 : Qm.failed;
+         if (void 0 === am) return !1;
```

#### 35. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L650-L776` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L298) · [Before (L650-L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L650-L776)

```diff
-           const Hm = Rm(mm),
-             Um = new Fm.c(Hm);
-           Um.skipBits(1), Um.skipBits(2);
-           if (7 !== Um.readBits(5)) return null;
-           const Am = Um.readAlignedByte(),
-             Dm = Um.readAlignedByte(),
-             Bm = Um.readAlignedByte();
-           (0, xm.vc)(Um);
-           let Pm = 1,
-             Lm = 0,
-             hm = 0,
-             bm = 0;
-           if (100 === Am || 110 === Am || 122 === Am || 244 === Am || 44 === Am || 83 === Am || 86 === Am || 118 === Am || 128 === Am) {
-             Pm = (0, xm.vc)(Um), 3 === Pm && (bm = Um.readBits(1)), Lm = (0, xm.vc)(Um), hm = (0, xm.vc)(Um), Um.skipBits(1);
-             if (Um.readBits(1))
-               for (let mm = 0; mm < (3 !== Pm ? 8 : 12); mm++) {
- ... (111 more removed lines; see GitHub link above)
+           return await am(mm, xm)
```

#### 36. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L778-L790` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L300) · [Before (L778-L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L778-L790)

```diff
-           return Am.b._error("Error parsing AVC SPS:", Hm), null
-         }
-       },
-       qm = mm => {
-         const Hm = (0, xm.vc)(mm);
-         mm.skipBits(4), mm.skipBits(4);
-         for (let Um = 0; Um <= Hm; Um++)(0, xm.vc)(mm), (0, xm.vc)(mm), mm.skipBits(1);
-         mm.skipBits(5), mm.skipBits(5), mm.skipBits(5), mm.skipBits(5)
-       },
-       cm = (mm, Hm) => {
-         if (Hm.description) {
-           const Um = 3 & (0, xm.fd)(Hm.description)[21];
-           return am(mm, Um + 1)
+           return this.host.warn(`the texture pack failure prompt of ${mm} failed: the pack is skipped`, xm), !1
```

#### 37. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L792-L795` → after: `L302-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L302-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L302-L308) · [Before (L792-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L792-L795)

```diff
-         return bm(mm)
-       },
-       Xm = mm => mm >> 1 & 63,
-       tm = mm => {
+       }
+       async readPlayerPack() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (null !== mm && this.ownAnnouncements.delete(mm)) return;
+         await this.ready;
+         const xm = this.ownChanges;
+         let Qm;
```

#### 38. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L797-L937` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L310) · [Before (L797-L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L797-L937)

```diff
-           const Hm = [],
-             Um = [],
-             dm = [],
-             Dm = [];
-           for (const xm of bm(mm)) {
-             const Am = mm.subarray(xm.offset, xm.offset + xm.length),
-               Bm = Xm(Am[0]);
-             Bm === Lm.VPS_NUT ? Hm.push(Am) : Bm === Lm.SPS_NUT ? Um.push(Am) : Bm === Lm.PPS_NUT ? dm.push(Am) : Bm !== Lm.PREFIX_SEI_NUT && Bm !== Lm.SUFFIX_SEI_NUT || Dm.push(Am)
-           }
-           if (0 === Um.length || 0 === dm.length) return null;
-           const Bm = (mm => {
-             try {
-               const Hm = new Fm.c(Rm(mm));
-               Hm.skipBits(16), Hm.readBits(4);
-               const Um = Hm.readBits(3),
-                 dm = Hm.readBits(1),
- ... (125 more removed lines; see GitHub link above)
+           Qm = await this.host.store.getItem(nm.b, !0)
```

#### 39. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L939-L1061` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L312) · [Before (L939-L1061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L939-L1061)

```diff
-           return Am.b._error("Error building HEVC Decoder Configuration Record:", Hm), null
-         }
-       },
-       jm = (mm, Hm) => {
-         const Um = mm.readBits(2),
-           dm = mm.readBits(1),
-           xm = mm.readBits(5);
-         let Am = 0;
-         for (let Fm = 0; Fm < 32; Fm++) Am = Am << 1 | mm.readBits(1);
-         const Dm = new Uint8Array(6);
-         for (let Fm = 0; Fm < 6; Fm++) Dm[Fm] = mm.readBits(8);
-         const Bm = mm.readBits(8),
-           Pm = [],
-           Lm = [];
-         for (let Fm = 0; Fm < Hm; Fm++) Pm.push(mm.readBits(1)), Lm.push(mm.readBits(1));
-         if (Hm > 0)
- ... (107 more removed lines; see GitHub link above)
+           return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", Xm)
```

#### 40. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1063-L1065` → after: `L314-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L314-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L314-L366) · [Before (L1063-L1065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L1063-L1065)

```diff
-         return new Uint8Array(Hm)
-       },
-       Tm = mm => {
+         if (this.UF || this.ownChanges !== xm) return;
+         const am = um(Qm);
+         (0, em.g)(am, this.playerPack) || (this.ownChanges++, this.setOwn(am), this.onGamePack || this.change({
+           pack: am,
+           gameSource: null
+         }, !1))
+       }
+       joinedWithout() {
+         this.picks++
+       }
+       dispose() {
+         this.UF = !0, this.listeners.clear()
+       }
+       async readStored() {
+         const {
+           store: mm,
+ ... (37 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1067-L1129` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L368) · [Before (L1067-L1129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L1067-L1129)

```diff
-           const Hm = (0, xm.dd)(mm);
-           let Um = 0;
-           const dm = Hm.getUint8(Um++),
-             Am = Hm.getUint8(Um++),
-             Dm = Am >> 6 & 3,
-             Bm = Am >> 5 & 1,
-             Pm = 31 & Am,
-             Lm = Hm.getUint32(Um, !1);
-           Um += 4;
-           const Fm = mm.subarray(Um, Um + 6);
-           Um += 6;
-           const hm = Hm.getUint8(Um++),
-             bm = (15 & Hm.getUint8(Um++)) << 8 | Hm.getUint8(Um++),
-             am = 3 & Hm.getUint8(Um++),
-             km = 3 & Hm.getUint8(Um++),
-             Rm = 7 & Hm.getUint8(Um++),
- ... (47 more removed lines; see GitHub link above)
+           am = um(await this.host.fetchLatest(xm))
```

#### 42. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1131-L1350` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L370) · [Before (L1131-L1350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L1131-L1350)

```diff
-           return Am.b._error("Error deserializing HEVC Decoder Configuration Record:", Hm), null
-         }
-       };
-     var em;
-     ! function(mm) {
-       mm[mm.audAllowed = 0] = "audAllowed", mm[mm.beforeFirstVcl = 1] = "beforeFirstVcl", mm[mm.afterFirstVcl = 2] = "afterFirstVcl", mm[mm.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", mm[mm.noMoreDataAllowed = 4] = "noMoreDataAllowed"
-     }(em || (em = {}));
-     const Sm = {
-         1: {
-           colourPrimaries: 5,
-           transferCharacteristics: 6,
-           matrixCoefficients: 5
-         },
-         2: {
-           colourPrimaries: 1,
-           transferCharacteristics: 1,
- ... (204 more removed lines; see GitHub link above)
+           return void this.host.warn(`texture pack ${xm} didn't update to version ${Qm}`, Om)
```

#### 43. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1352-L1359` → after: `L372-L386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L372-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L372-L386) · [Before (L1352-L1359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L1352-L1359)

```diff
-       },
-       Wm = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
-       Om = mm => {
-         const Hm = mm[0] >> 3,
-           Um = 3 & mm[0];
-         let dm;
-         return dm = 0 === Um ? 1 : 1 === Um || 2 === Um ? 2 : 63 & mm[1], {
-           durationInSamples: Wm[Hm] * dm
+         null === am || this.UF || this.playerPack !== mm || (this.ownChanges++, this.setOwn(am), this.onGamePack || this.change({
+           pack: am,
+           gameSource: null
+         }, !1), await this.storePlayerPack(am) && this.announce())
+       }
+       announce() {
+         const mm = (0, gm.e)();
+         null !== mm && this.ownAnnouncements.add(mm)
+       }
+       setOwn(mm) {
+         this.playerPack = mm;
+         for (const Qm of [...this.ownListeners]) try {
+           Qm()
+         } catch (xm) {
+           this.host.warn("a texture pack listener threw", xm)
```

#### 44. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1361-L1389` → after: `L388-L399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L388-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L388-L399) · [Before (L1361-L1389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L1361-L1389)

```diff
-       },
-       fm = mm => {
-         if (mm.length < 7) throw new Error("Setup header is too short.");
-         if (5 !== mm[0]) throw new Error("Wrong packet type in Setup header.");
-         if ("vorbis" !== String.fromCharCode(...mm.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
-         const Hm = mm.length,
-           Um = new Uint8Array(Hm);
-         for (let Fm = 0; Fm < Hm; Fm++) Um[Fm] = mm[Hm - 1 - Fm];
-         const dm = new Fm.c(Um);
-         let xm = 0;
-         for (; dm.getBitsLeft() > 97;)
-           if (1 === dm.readBits(1)) {
-             xm = dm.pos;
-             break
-           } if (0 === xm) throw new Error("Invalid Setup header: framing bit not found.");
-         let Am = 0,
- ... (13 more removed lines; see GitHub link above)
+       }
+       usePlayerPack() {
+         this.onGamePack && this.change({
+           pack: this.playerPack,
+           gameSource: null
+         }, !1)
+       }
+       async storePlayerPack(mm) {
+         try {
+           return null === mm ? (await this.host.store.removeItem(nm.b), !0) : await this.host.store.setItem(nm.b, mm)
+         } catch (xm) {
+           return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", xm), !1
```

#### 45. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1391-L1398` → after: `L401-L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L401-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L401-L405) · [Before (L1391-L1398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L1391-L1398)

```diff
-         if (!Dm) throw new Error("Invalid Setup header: mode header not found.");
-         if (Bm > 63) throw new Error(`Unsupported mode count: ${Bm}.`);
-         const Pm = Bm;
-         dm.pos = 0, dm.skipBits(xm);
-         const Lm = Array(Pm).fill(0);
-         for (let Fm = Pm - 1; Fm >= 0; Fm--) dm.skipBits(40), Lm[Fm] = dm.readBits(1);
-         return {
-           modeBlockflags: Lm
+       }
+       change(mm, xm) {
+         if (!this.UF) {
+           this.changes++, this.onGamePack = xm, this.state = mm;
+           for (const mm of [...this.listeners.keys()]) this.deliver(mm)
```

#### 46. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1400-L1477` → after: `L407-L414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L407-L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L407-L414) · [Before (L1400-L1477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L1400-L1477)

```diff
-       },
-       Gm = (mm, Hm, Um) => {
-         switch (mm) {
-           case "avc":
-             for (const mm of ((mm, Hm) => {
-                 if (Hm.description) {
-                   const Um = 3 & (0, xm.fd)(Hm.description)[4];
-                   return am(mm, Um + 1)
-                 }
-                 return bm(mm)
-               })(Um, Hm)) {
-               const Hm = Um[mm.offset],
-                 dm = km(Hm);
-               if (dm >= Pm.NON_IDR_SLICE && dm <= Pm.SLICE_DPC) return "delta";
-               if (dm === Pm.IDR) return "key";
-               if (dm === Pm.SEI && !(0, xm.Cb)()) {
- ... (62 more removed lines; see GitHub link above)
+       }
+       deliver(mm) {
+         if (!this.UF && this.listeners.has(mm) && this.listeners.get(mm) !== this.state) {
+           this.listeners.set(mm, this.state);
+           try {
+             mm(this.state)
+           } catch (xm) {
+             this.host.warn("a texture pack listener threw", xm)
```

#### 47. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1485-L2897` → after: `L425-L431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L425-L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L425-L431) · [Before (L1485-L2897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L1485-L2897)

```diff
-     var wm;
-     ! function(mm) {
-       mm[mm.STREAMINFO = 0] = "STREAMINFO", mm[mm.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", mm[mm.PICTURE = 6] = "PICTURE"
-     }(wm || (wm = {}));
-     const Ym = (mm, Hm, Um) => {
-         const dm = [mm],
-           Am = xm.$c.encode(hm.b);
-         let Dm = new Uint8Array(4 + Am.length),
-           Bm = new DataView(Dm.buffer);
-         Bm.setUint32(0, Am.length, !0), Dm.set(Am, 4), dm.push(Dm);
-         const Pm = [],
-           Lm = (mm, Hm) => {
-             const Um = `${mm}=${Hm}`,
-               Am = xm.$c.encode(Um);
-             Dm = new Uint8Array(4 + Am.length), Bm = new DataView(Dm.buffer), Bm.setUint32(0, Am.length, !0), Dm.set(Am, 4), dm.push(Dm), Pm.push(mm)
-           };
- ... (1397 more removed lines; see GitHub link above)
+       const Xm = await Qm.packKey(mm);
+       if (null === Xm) return null;
+       const Om = (0, Ym.c)(await Qm.fetchPack(Xm));
+       if (null === Om) throw new Error(`no texture pack at ${Xm}`);
+       return {
+         pack: Om,
+         key: Xm
```

#### 48. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2900-L2952` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L434) · [Before (L2900-L2952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L2900-L2952)

```diff
-     const Dm = mm => {
-         if (!mm || "object" !== typeof mm) throw new TypeError("tags must be an object.");
-         if (void 0 !== mm.title && "string" !== typeof mm.title) throw new TypeError("tags.title, when provided, must be a string.");
-         if (void 0 !== mm.description && "string" !== typeof mm.description) throw new TypeError("tags.description, when provided, must be a string.");
-         if (void 0 !== mm.artist && "string" !== typeof mm.artist) throw new TypeError("tags.artist, when provided, must be a string.");
-         if (void 0 !== mm.album && "string" !== typeof mm.album) throw new TypeError("tags.album, when provided, must be a string.");
-         if (void 0 !== mm.albumArtist && "string" !== typeof mm.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
-         if (void 0 !== mm.trackNumber && (!Number.isInteger(mm.trackNumber) || mm.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
-         if (void 0 !== mm.tracksTotal && (!Number.isInteger(mm.tracksTotal) || mm.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
-         if (void 0 !== mm.discNumber && (!Number.isInteger(mm.discNumber) || mm.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
-         if (void 0 !== mm.discsTotal && (!Number.isInteger(mm.discsTotal) || mm.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
-         if (void 0 !== mm.genre && "string" !== typeof mm.genre) throw new TypeError("tags.genre, when provided, must be a string.");
-         if (void 0 !== mm.date && (!(mm.date instanceof Date) || Number.isNaN(mm.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
-         if (void 0 !== mm.beatsPerMinute && (!Number.isInteger(mm.beatsPerMinute) || mm.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
-         if (void 0 !== mm.lyrics && "string" !== typeof mm.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
-         if (void 0 !== mm.images) {
- ... (37 more removed lines; see GitHub link above)
+ 
```

#### 49. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2954-L3597` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L436) · [Before (L2954-L3597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L2954-L3597)

```diff
-       if (!mm) throw new Error("Assertion failed.")
-     }
-     Um.d(Hm, {
-       $b: () => fm,
-       $c: () => tm,
-       A: () => wm,
-       Ac: () => Tm,
-       B: () => XH,
-       Bb: () => zm,
-       Cb: () => aH,
-       D: () => vH,
-       Db: () => RH,
-       Dc: () => hm,
-       Eb: () => hH,
-       Ec: () => im,
-       G: () => gm,
- ... (628 more removed lines; see GitHub link above)
+       return null === mm || mm.metaData.id === Xm.e
```

#### 50. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3599-L3632` → after: `L438-L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L438-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L438-L441) · [Before (L3599-L3632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L3599-L3632)

```diff
-     const Lm = (mm, Hm) => {
-         if (mm.filePos < mm.start || mm.filePos + Hm > mm.end) throw new RangeError(`Tried reading [${mm.filePos}, ${mm.filePos+Hm}), but slice is [${mm.start}, ${mm.end}). This is likely an internal error, please report it alongside the file that caused it.`)
-       },
-       Fm = (mm, Hm) => {
-         Lm(mm, Hm);
-         const Um = mm.bytes.subarray(mm.bufferPos, mm.bufferPos + Hm);
-         return mm.bufferPos += Hm, Um
-       };
-     var hm, bm;
-     ! function(mm) {
-       mm[mm.Unsynchronisation = 128] = "Unsynchronisation", mm[mm.ExtendedHeader = 64] = "ExtendedHeader", mm[mm.ExperimentalIndicator = 32] = "ExperimentalIndicator", mm[mm.Footer = 16] = "Footer"
-     }(hm || (hm = {})),
-     function(mm) {
-       mm[mm.ISO_8859_1 = 0] = "ISO_8859_1", mm[mm.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", mm[mm.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", mm[mm.UTF_8 = 3] = "UTF_8"
-     }(bm || (bm = {}));
-     var am = Um(43676);
- ... (18 more removed lines; see GitHub link above)
+ 
+     function um(mm) {
+       const xm = (0, Ym.c)(mm);
+       return Dm(xm) ? null : xm
```

#### 51. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3634-L3684` → after: `L443-L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L443-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L443-L449) · [Before (L3634-L3684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L3634-L3684)

```diff
-     var Rm = Um(43696),
-       lm = Um(43689);
-     var Im = Um(43711),
-       Nm = Um(43707);
-     class sm {
-       constructor(mm) {
-         this.writer = mm, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
-       }
-       writeU32(mm) {
-         this.helperView.setUint32(0, mm, !1), this.writer.write(this.helper.subarray(0, 4))
-       }
-       writeU64(mm) {
-         this.helperView.setUint32(0, Math.floor(mm / 2 ** 32), !1), this.helperView.setUint32(4, mm, !1), this.writer.write(this.helper.subarray(0, 8))
-       }
-       writeAscii(mm) {
-         for (let Hm = 0; Hm < mm.length; Hm++) this.helperView.setUint8(Hm % 8, mm.charCodeAt(Hm)), Hm % 8 === 7 && this.writer.write(this.helper);
- ... (35 more removed lines; see GitHub link above)
+     async function Pm(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Om.c;
+       if (null === mm.pack) return null;
+       const {
+         packAssets: am
+       } = await Qm.e(63).then((() => Qm(66814)));
+       return am(mm, xm)
```

#### 52. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3686-L8303` → after: `L451-L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L451-L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/302.js#L451-L458) · [Before (L3686-L8303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/302.js#L3686-L8303)

```diff
-     const pm = new Uint8Array(8),
-       Mm = new DataView(pm.buffer),
-       Km = mm => [(mm % 256 + 256) % 256],
-       Qm = mm => (Mm.setUint16(0, mm, !1), [pm[0], pm[1]]),
-       qm = mm => (Mm.setInt16(0, mm, !1), [pm[0], pm[1]]),
-       cm = mm => (Mm.setUint32(0, mm, !1), [pm[1], pm[2], pm[3]]),
-       Xm = mm => (Mm.setUint32(0, mm, !1), [pm[0], pm[1], pm[2], pm[3]]),
-       tm = mm => (Mm.setInt32(0, mm, !1), [pm[0], pm[1], pm[2], pm[3]]),
-       jm = mm => (Mm.setUint32(0, Math.floor(mm / 2 ** 32), !1), Mm.setUint32(4, mm, !1), [pm[0], pm[1], pm[2], pm[3], pm[4], pm[5], pm[6], pm[7]]),
-       Zm = mm => (Mm.setInt32(0, Math.floor(mm / 2 ** 32), !1), Mm.setUint32(4, mm, !1), [pm[0], pm[1], pm[2], pm[3], pm[4], pm[5], pm[6], pm[7]]),
-       Cm = mm => (Mm.setInt16(0, 256 * mm, !1), [pm[0], pm[1]]),
-       nm = mm => (Mm.setInt32(0, 65536 * mm, !1), [pm[0], pm[1], pm[2], pm[3]]),
-       om = mm => (Mm.setInt32(0, 2 ** 30 * mm, !1), [pm[0], pm[1], pm[2], pm[3]]),
-       zm = (mm, Hm) => {
-         const Um = [];
-         let dm = mm;
- ... (4602 more removed lines; see GitHub link above)
+ 
+     function tm(mm) {
+       const xm = (0, nm.t)();
+       return null === xm ? () => {} : (xm.onmessage = xm => {
+         mm.readPlayerPack((0, gm.g)(xm.data))
+       }, () => {
+         xm.close()
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/303.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/303.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a)

#### 1. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/303.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/303.js#L4)

```diff
-   44658: (mm, Hm, Um) => {
+   39997: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/303.js#L6-L9) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/303.js#L6)

```diff
-       default: () => Am
+       packDisplayName: () => Vm,
+       packModelMessage: () => Dm,
+       packModelSummary: () => Pm,
+       refusedPackModels: () => um
```

#### 3. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8-L9` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L11-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/303.js#L11-L18) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/303.js#L8-L9)

```diff
-     var dm = Um(42325),
-       xm = Um.n(dm);
+     var am = Qm(6857),
+       Xm = Qm(6863);
+     const Om = "DRACO",
+       nm = 0,
+       gm = 1,
+       Ym = 0,
+       cm = 1,
+       Km = 32768;
```

#### 4. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L11-L17` → after: `L20-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L20-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/303.js#L20-L39) · [Before (L11-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/303.js#L11-L17)

```diff
-     function Am() {
-       return xm()('/*! For license information please see replayMoments.worker.74e1ce41.worker.js.LICENSE.txt */\n(()=>{var mm={9:(mm,Hm,Um)=>{var dm=Um(18),xm=Um(35);mm.exports={Protocol:dm.Service,assemble:dm.assembleProtocol},xm.copyOwnProperties(dm,mm.exports)},18:(mm,Hm,Um)= … [truncated]
-     }
-   },
-   42325: mm => {
-     mm.exports = function(mm, Hm, Um, dm) {
-       var xm = self || window;
+     function ym(mm) {
+       const xm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
+       let Qm = 0;
+       const am = () => {
+           if (Qm >= mm.byteLength) throw new RangeError("past the stream");
+           return mm[Qm++]
+         },
+         Xm = () => {
+           if (Qm + 4 > mm.byteLength) throw new RangeError("past the stream");
+           const am = xm.getUint32(Qm, !0);
+           return Qm += 4, am
+         },
+         ym = () => {
+           let mm = 0;
+           for (let xm = 0; xm < 35; xm += 7) {
+             const Qm = am();
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L19-L24` → after: `L41-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L41-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/303.js#L41-L81) · [Before (L19-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/303.js#L19-L24)

```diff
-         try {
-           var Am;
-           try {
-             Am = new xm.Blob([mm])
-           } catch (Lm) {
-             (Am = new(xm.BlobBuilder || xm.WebKitBlobBuilder || xm.MozBlobBuilder || xm.MSBlobBuilder)).append(mm), Am = Am.getBlob()
+         for (let mm = 0; mm < Om.length; mm++)
+           if (am() !== Om.charCodeAt(mm)) return null;
+         const xm = am(),
+           em = am(),
+           Fm = am(),
+           bm = am(),
+           Vm = am() | am() << 8;
+         if (2 !== xm) return null;
+         0 !== (Vm & Km) && function(mm, xm, Qm) {
+           const am = () => {
+               xm(Qm())
+             },
+             Xm = () => {
+               let Qm = 1,
+                 Xm = !0;
+               for (; Qm > 0;) {
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L33-L35` → after: `L84-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L84-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/303.js#L84-L93) · [Before (L33-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/303.js#L33-L35)

```diff
-       } catch (Lm) {
-         if (!dm) throw Error("Inline worker is not supported");
-         return new xm[Hm](dm, Um)
+         if (bm !== cm) return null;
+         am(), em < 2 && ym();
+         const um = ym();
+         return {
+           faces: ym(),
+           vertices: um,
+           minor: em
+         }
+       } catch {
+         return null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/304.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/304.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc)

#### 1. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L4-L12` → after: `L5-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L5-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/304.js#L5-L8) · [Before (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/304.js#L4-L12)

```diff
-   42327: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       CAPPED_COUNTS_VISIT_CAP: () => Am,
-       reportCappedWasmFailure: () => Pm,
-       reportUncappedWasmFailure: () => Bm,
-       reportWasmCrash: () => xm,
-       reportWasmFailure: () => Dm
-     });
-     var dm = Um(2483);
+   43182: (mm, xm, Qm) => {
+     function am() {
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L15` → after: `L11-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L11-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/304.js#L11-L60) · [Before (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/304.js#L15)

```diff
-       (0, dm.reportClientError)("wasm_load", mm.message, mm.code)
+       return mm instanceof Uint8Array && (!am() || !Buffer.isBuffer(mm))
+     }
+ 
+     function Om(mm) {
+       return mm instanceof ArrayBuffer
+     }
+ 
+     function nm(mm) {
+       return !!am() && Buffer.isBuffer(mm)
+     }
+     var gm = Qm(43188).d,
+       Ym = Qm(43196).c,
+       cm = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
+     xm.c = function(mm) {
+       if (!Xm(mm) && !Om(mm) && !nm(mm)) throw new TypeError(cm);
+       var xm = !1,
+ ... (34 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L20-L22` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/304.js#L64) · [Before (L20-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/304.js#L20-L22)

```diff
-       (0, dm.reportClientError)(mm, Hm, Um, !1, dm.MAX_ERRORS_PER_VISIT, {
-         context: xm
-       })
+       return am < 12 && Qm < 2048 ? (mm[xm] = 1 + (am - 4 << 2) + (Qm >>> 8 << 5), mm[xm + 1] = 255 & Qm, xm + 2) : (mm[xm] = 2 + (am - 1 << 2), mm[xm + 1] = 255 & Qm, mm[xm + 2] = Qm >>> 8, xm + 3)
```

#### 4. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L26-L28` → after: `L68-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L68-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/304.js#L68-L133) · [Before (L26-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/304.js#L26-L28)

```diff
-       (0, dm.reportClientError)(mm, Hm, Um, !1, 1 / 0, {
-         context: xm
-       })
+       for (; am >= 68;) xm = gm(mm, xm, Qm, 64), am -= 64;
+       return am > 64 && (xm = gm(mm, xm, Qm, 60), am -= 60), gm(mm, xm, Qm, am)
+     }
+ 
+     function cm(mm, xm, gm, cm, Km) {
+       for (var ym = 1; 1 << ym <= gm && ym <= 14;) ym += 1;
+       var em = 32 - (ym -= 1);
+       "undefined" === typeof Qm[ym] && (Qm[ym] = new Uint16Array(1 << ym));
+       var Fm, bm = Qm[ym];
+       for (Fm = 0; Fm < bm.length; Fm++) bm[Fm] = 0;
+       var Vm, Dm, um, Pm, tm, Jm, Am, Zm, km, om, Sm = xm + gm,
+         Tm = xm,
+         rm = xm,
+         dm = !0;
+       if (gm >= 15)
+         for (Vm = Sm - 15, um = am(Xm(mm, xm += 1), em); dm;) {
+ ... (50 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L32-L34` → after: `L137-L8303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L137-L8303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/304.js#L137-L8303) · [Before (L32-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/304.js#L32-L34)

```diff
-       (0, dm.reportClientError)(mm, Hm, Um, !1, Am, {
-         context: xm
-       })
+       var Xm;
+       for (Xm = 0; Xm < am; Xm++) mm[xm + Xm] = mm[xm - Qm + Xm]
+     }
+ 
+     function Om(mm) {
+       this.array = mm, this.pos = 0
+     }
+     Om.prototype.readUncompressedLength = function() {
+       for (var mm, xm, Qm = 0, am = 0; am < 32 && this.pos < this.array.length;) {
+         if (mm = this.array[this.pos], this.pos += 1, (xm = 127 & mm) << am >>> am !== xm) return -1;
+         if (Qm |= xm << am, mm < 128) return Qm;
+         am += 7
+       }
+       return -1
+     }, Om.prototype.uncompressToBuffer = function(mm) {
+       for (var xm, Om, nm, gm, Ym = this.array, cm = Ym.length, Km = this.pos, ym = 0; Km < Ym.length;)
+ ... (8151 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/305.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/305.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e)

#### 1. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/305.js#L4-L6) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/305.js#L4-L8)

```diff
-   42335: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => dm,
-       e: () => xm,
-       h: () => Am
+   44297: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => Om
```

#### 2. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L10-L226` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/305.js#L8-L9) · [Before (L10-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/305.js#L10-L226)

```diff
-     const dm = 1024,
-       xm = 1024 * dm;
- 
-     function Am(mm) {
-       return (mm / xm).toFixed(1)
-     }
-   },
-   42589: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Zm,
-       f: () => fm,
-       h: () => Om,
-       l: () => Wm,
-       n: () => em,
-       r: () => Vm,
-       t: () => ym
- ... (201 more removed lines; see GitHub link above)
+     var am = Qm(41921),
+       Xm = Qm.n(am);
```

#### 3. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L229-L234` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/305.js#L12) · [Before (L229-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/305.js#L229-L234)

```diff
-       var mm;
-       return (null !== (mm = zm) && void 0 !== mm ? mm : Tm()).basis
-     }
- 
-     function fm(mm, Hm) {
-       return mm.setChunkCap(Hm.chunkCap)
+       return Xm()('/*! For license information please see replayMoments.worker.b242b5b4.worker.js.LICENSE.txt */\n(()=>{var mm={12:(mm,xm,Qm)=>{var am=Qm(19),Xm=Qm(43);mm.exports={Protocol:am.Service,assemble:am.assembleProtocol},Xm.copyOwnProperties(am,mm.exports)},19:(mm,xm,Qm) … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L237-L307` → after: `L15-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L15-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/305.js#L15-L31) · [Before (L237-L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/305.js#L237-L307)

```diff
-   42602: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => hm,
-       d: () => Dm,
-       g: () => Fm,
-       i: () => Lm
-     });
-     var dm = Um(42335);
-     const xm = 216 * dm.e,
-       Am = 92 * dm.b,
-       Dm = 64 * dm.e,
-       Bm = 136 * dm.e,
-       Pm = 16 * dm.e;
- 
-     function Lm() {
-       var mm, Hm;
- ... (55 more removed lines; see GitHub link above)
+   41921: mm => {
+     mm.exports = function(mm, xm, Qm, am) {
+       var Xm = self || window;
+       try {
+         try {
+           var Om;
+           try {
+             Om = new Xm.Blob([mm])
+           } catch (cm) {
+             (Om = new(Xm.BlobBuilder || Xm.WebKitBlobBuilder || Xm.MozBlobBuilder || Xm.MSBlobBuilder)).append(mm), Om = Om.getBlob()
+           }
+           var nm = Xm.URL || Xm.webkitURL,
+             gm = nm.createObjectURL(Om),
+             Ym = new Xm[xm](gm, Qm);
+           return nm.revokeObjectURL(gm), Ym
+         } catch (cm) {
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/306.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/306.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2)

#### 1. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L4-L8` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/306.js#L4-L10) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/306.js#L4-L8)

```diff
-   42335: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => dm,
-       e: () => xm,
-       h: () => Am
+   41923: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       CAPPED_COUNTS_VISIT_CAP: () => Om,
+       reportCappedWasmFailure: () => Ym,
+       reportUncappedWasmFailure: () => gm,
+       reportWasmCrash: () => Xm,
+       reportWasmFailure: () => nm
```

#### 2. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L10-L11` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/306.js#L12) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/306.js#L10-L11)

```diff
-     const dm = 1024,
-       xm = 1024 * dm;
+     var am = Qm(2469);
```

#### 3. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L14` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/306.js#L15) · [Before (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/306.js#L14)

```diff
-       return (mm / xm).toFixed(1)
+       (0, am.reportClientError)("wasm_load", mm.message, mm.code)
```

#### 4. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L16-L29` → after: `L17-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L17-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/306.js#L17-L22) · [Before (L16-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/306.js#L16-L29)

```diff
-   },
-   42680: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => dm,
-       d: () => Fm,
-       g: () => Dm,
-       j: () => xm,
-       l: () => Bm,
-       m: () => Lm
-     });
-     class dm extends Error {
-       constructor() {
-         super(...arguments), this.name = "CoreCorruption"
-       }
+     const Om = am.MAX_ERRORS_PER_VISIT - 4;
+ 
+     function nm(mm, xm, Qm, Xm) {
+       (0, am.reportClientError)(mm, xm, Qm, !1, am.MAX_ERRORS_PER_VISIT, {
+         context: Xm
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L32-L39` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L25-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/306.js#L25-L28) · [Before (L32-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/306.js#L32-L39)

```diff
-     function xm(mm) {
-       return mm instanceof RangeError && /call stack/i.test(mm.message) || mm instanceof Error && "InternalError" === mm.name && /recursion/i.test(mm.message)
-     }
-     const Am = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
- 
-     function Dm(mm) {
-       var Hm;
-       return mm instanceof WebAssembly.RuntimeError || mm instanceof dm || xm(mm) && Am.test(null !== (Hm = mm.stack) && void 0 !== Hm ? Hm : "")
+     function gm(mm, xm, Qm, Xm) {
+       (0, am.reportClientError)(mm, xm, Qm, !1, 1 / 0, {
+         context: Xm
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L42-L141` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L31-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/306.js#L31-L34) · [Before (L42-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/306.js#L42-L141)

```diff
-     function Bm(mm, Hm) {
-       if (Dm(mm)) throw mm;
-       console.error(Hm, mm)
-     }
- 
-     function Pm(mm, Hm, Um, xm, Am) {
-       if (Hm % xm !== 0 || Hm + Um > mm.byteLength) throw new dm(`${Am}: ${Um} bytes at ${Hm}, ${xm}-aligned, outside ${mm.byteLength} bytes of memory`)
-     }
- 
-     function Lm(mm, Hm, Um, dm, xm) {
-       return 0 === Um ? null : (Pm(Hm, Um, dm * mm.BYTES_PER_ELEMENT, mm.BYTES_PER_ELEMENT, xm), new mm(Hm, Um, dm))
-     }
- 
-     function Fm(mm, Hm, Um, dm, xm) {
-       return 0 === Hm ? null : (Pm(mm, Hm, Um, dm, xm), new DataView(mm, Hm, Um))
-     }
- ... (84 more removed lines; see GitHub link above)
+     function Ym(mm, xm, Qm, Xm) {
+       (0, am.reportClientError)(mm, xm, Qm, !1, Om, {
+         context: Xm
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/307.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/307.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a)

#### 1. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/307.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/307.js#L4)

```diff
-   45175: (mm, Hm, Um) => {
+   41929: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L7` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L7-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/307.js#L7-L8) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/307.js#L7)

```diff
-       f: () => Dm
+       h: () => Xm,
+       l: () => Om
```

#### 3. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L9-L17` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L10-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/307.js#L10-L14) · [Before (L9-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/307.js#L9-L17)

```diff
-     var dm = Um(2714);
-     let xm = !1;
- 
-     function Am() {
-       xm = !0
-     }
- 
-     function Dm() {
-       xm && (xm = !1, (0, dm.d)())
+     const am = 1024,
+       Xm = 1024 * am;
+ 
+     function Om(mm) {
+       return (mm / Xm).toFixed(1)
```

#### 4. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L20-L44` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/307.js#L17) · [Before (L20-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/307.js#L20-L44)

```diff
-   43050: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => Am,
-       f: () => Dm,
-       g: () => Bm
-     });
-     let dm = !1;
-     const xm = [];
- 
-     function Am() {
-       return dm
-     }
- 
-     function Dm(mm) {
-       if (dm === mm) return !1;
-       dm = mm;
- ... (9 more removed lines; see GitHub link above)
+   42204: (mm, xm, Qm) => {
```

#### 5. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L47-L48` → after: `L20-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L20-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/307.js#L20-L25) · [Before (L47-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/307.js#L47-L48)

```diff
-       i: () => Am,
-       k: () => Bm
+       g: () => qm,
+       j: () => jm,
+       m: () => Wm,
+       o: () => Im,
+       p: () => im,
+       s: () => lm
```

#### 6. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L50-L100` → after: `L27-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L27-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/307.js#L27-L50) · [Before (L50-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/307.js#L50-L100)

```diff
-     var dm = Um(44727),
-       xm = Um(42722);
-     new Set(Object.keys({
-       glCalls: !0,
-       glDraws: !0,
-       glBufferBinds: !0,
-       glRangeBinds: !0,
-       glAttributes: !0,
-       glUniforms: !0,
-       glBufferWrites: !0,
-       glBufferBytes: !0,
-       glTextureUploads: !0,
-       glTextureBytes: !0,
-       glPrograms: !0,
-       glTextureBinds: !0
-     }));
- ... (35 more removed lines; see GitHub link above)
+     var am = Qm(898),
+       Xm = Qm(89),
+       Om = Qm(822),
+       nm = Qm(950),
+       gm = Qm(6602),
+       Ym = Qm(7523),
+       cm = Qm(1186),
+       Km = Qm(1610),
+       ym = Qm(7526),
+       em = Qm(3265),
+       Fm = Qm(7528),
+       bm = Qm(42212),
+       Vm = Qm(42219),
+       Dm = Qm(42221);
+     const um = 1048576,
+       Pm = 1024 * um,
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L102-L110` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L52-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/307.js#L52-L53) · [Before (L102-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/307.js#L102-L110)

```diff
-         terrainOpaque: Hm,
-         terrainTransparent: Um,
-         earthSky: dm,
-         skyMeshes: xm,
-         regular: Am,
-         thin: Dm,
-         line: Bm,
-         text: Pm,
-         particles: Lm
+         os: Qm,
+         deviceMemory: am
```

#### 8. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L112-L148` → after: `L55-L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L55-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/307.js#L55-L233) · [Before (L112-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/307.js#L112-L148)

```diff
-       return Hm + Um + dm + xm + Am + Dm + Bm + Pm + Lm
-     }
- 
-     function Bm() {
-       const mm = (0, xm.h)();
-       return !0 === (null === mm || void 0 === mm ? void 0 : mm.isCoreRunning) ? function(mm) {
-         const Hm = Am(mm);
-         if (null === Hm) return [];
-         const {
-           terrainOpaque: Um,
-           terrainTransparent: dm,
-           terrainPack: xm,
-           earthSky: Bm,
-           skyMeshes: Pm,
-           regular: Lm,
-           thin: Fm,
- ... (21 more removed lines; see GitHub link above)
+       if (mm.oldIosLowMem) return {
+         footprintBytes: om,
+         basis: "ios-old",
+         namesLimit: !0
+       };
+       if ("ios" === Qm) switch ((0, nm.e)(mm)) {
+         case "ipad_m":
+           return {
+             footprintBytes: rm(bm.e, xm), basis: "ipad-m", namesLimit: !1
+           };
+         case "ipad":
+           return {
+             footprintBytes: km, basis: "ipad", namesLimit: !0
+           };
+         case "iphone_6gb":
+           return {
+ ... (163 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L151-L395` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/307.js#L236) · [Before (L151-L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/307.js#L151-L395)

```diff
-   45136: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => km,
-       c: () => bm,
-       f: () => am
-     });
-     var dm = Um(2719),
-       xm = Um(13597),
-       Am = Um(1597),
-       Dm = Um(44753),
-       Bm = Um(45144),
-       Pm = Um(44758),
-       Lm = Um(44779);
-     const Fm = new Am.d;
-     let hm = !1;
- 
- ... (229 more removed lines; see GitHub link above)
+   42219: (mm, xm, Qm) => {
```

#### 10. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L399` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/307.js#L240) · [Before (L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/307.js#L399)

```diff
-       h: () => om,
+       g: () => Km,
```

#### 11. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L402-L470` → after: `L243-L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L243-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/307.js#L243-L298) · [Before (L402-L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/307.js#L402-L470)

```diff
-     var dm = Um(1533),
-       xm = Um(456),
-       Am = Um(92),
-       Dm = Um(8576),
-       Bm = Um(44727),
-       Pm = Um(44747),
-       Lm = Um(42722),
-       Fm = Um(45153),
-       hm = Um(45144),
-       bm = Um(45128),
-       am = Um(44758),
-       km = Um(44779);
- 
-     function Rm(mm) {
-       let {
-         deadEId: Hm,
- ... (53 more removed lines; see GitHub link above)
+     var am = Qm(41929);
+     const Xm = 216 * am.h,
+       Om = 92 * am.d,
+       nm = 64 * am.h,
+       gm = 136 * am.h,
+       Ym = 16 * am.h;
+ 
+     function cm() {
+       var mm, xm;
+       return null !== (mm = null === (xm = performance.memory) || void 0 === xm ? void 0 : xm.iD) && void 0 !== mm ? mm : null
+     }
+ 
+     function Km(mm) {
+       return "floor" === mm ? gm : nm
+     }
+     class ym {
+ ... (40 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L472-L477` → after: `L300-L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L300-L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/307.js#L300-L306) · [Before (L472-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/307.js#L472-L477)

```diff
-           id: null,
-           shownName: mm,
-           lifeformType: null === mm && null !== lm && void 0 !== lm ? lm : null,
-           colour: Rm || null,
-           local: !1,
-           realName: null
+           ...null === mm ? {} : {
+             footprintMiB: Number((0, am.l)(mm.totalBytes)),
+             footprintJsMiB: Number((0, am.l)(mm.jsHeapBytes)),
+             gpuMiB: Number((0, am.l)(mm.gpuBytes)),
+             storedChunks: mm.storedChunks
+           },
+           footprintBudgetMiB: null === xm ? -1 : Number((0, am.l)(xm))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/308.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/308.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e)

#### 1. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4-L8` → after: `L4-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/308.js#L4-L39) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/308.js#L4-L8)

```diff
-   42403: (mm, Hm, Um) => {
-     function dm(mm, Hm, Um) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(mm, Hm).getContext("2d", Um);
-       const dm = document.createElement("canvas");
-       return dm.width = mm, dm.height = Hm, dm.getContext("2d", Um)
+   41929: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => am,
+       h: () => Xm,
+       l: () => Om
+     });
+     const am = 1024,
+       Xm = 1024 * am;
+ 
+     function Om(mm) {
+       return (mm / Xm).toFixed(1)
+     }
+   },
+   42277: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => am,
+ ... (20 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L12` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L43-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/308.js#L43-L44) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/308.js#L12)

```diff
-       return mm.getContext("2d", Hm)
+       if (nm(mm)) throw mm;
+       console.error(xm, mm)
```

#### 3. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L28-L32` → after: `L47-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L47-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/308.js#L47-L56) · [Before (L28-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/308.js#L28-L32)

```diff
-     function Bm(mm, Hm, Um) {
-       const Bm = mm + dm,
-         Pm = Hm + Am,
-         Lm = Um + dm;
-       return Bm < 0 || Bm >= xm || Lm < 0 || Lm >= xm || Pm < 0 || Pm >= Dm ? -1 : (Bm * xm + Lm) * Dm + Pm
+     function Ym(mm, xm, Qm, Xm, Om) {
+       if (xm % Xm !== 0 || xm + Qm > mm.byteLength) throw new am(`${Om}: ${Qm} bytes at ${xm}, ${Xm}-aligned, outside ${mm.byteLength} bytes of memory`)
+     }
+ 
+     function cm(mm, xm, Qm, am, Xm) {
+       return 0 === Qm ? null : (Ym(xm, Qm, am * mm.BYTES_PER_ELEMENT, mm.BYTES_PER_ELEMENT, Xm), new mm(xm, Qm, am))
+     }
+ 
+     function Km(mm, xm, Qm, am, Xm) {
+       return 0 === xm ? null : (Ym(mm, xm, Qm, am, Xm), new DataView(mm, xm, Qm))
```

#### 4. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L35` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/308.js#L59) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/308.js#L35)

```diff
-   42682: (mm, Hm, Um) => {
+   42310: (mm, xm, Qm) => {
```

#### 5. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L37` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/308.js#L61) · [Before (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/308.js#L37)

```diff
-       d: () => dm,
+       b: () => am,
```

#### 6. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L39-L41` → after: `L63-L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L63-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/308.js#L63-L66) · [Before (L39-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/308.js#L39-L41)

```diff
-       j: () => xm,
-       n: () => Am,
-       p: () => Fm,
+       g: () => Vm,
+       h: () => Dm,
+       l: () => em,
+       m: () => Fm,
```

#### 7. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L43-L44` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L68-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/308.js#L68-L69) · [Before (L43-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/308.js#L43-L44)

```diff
-       s: () => Pm,
-       v: () => Bm
+       t: () => ym,
+       x: () => bm
```

#### 8. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L46-L178` → after: `L71-L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L71-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/308.js#L71-L75) · [Before (L46-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/308.js#L46-L178)

```diff
-     Um(6413);
-     Um(42685);
- 
-     function dm(mm) {}
- 
-     function xm(mm) {}
- 
-     function Am(mm) {}
- 
-     function Dm(mm) {}
- 
-     function Bm(mm) {}
- 
-     function Pm(mm, Hm, Um) {}
- 
-     function Lm(mm) {}
- ... (117 more removed lines; see GitHub link above)
+     class am extends Error {
+       constructor(mm) {
+         super(`the join's code did not load: ${mm instanceof Error?mm.message:String(mm)}`, {
+           cause: mm
+         }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === mm || void 0 === mm ? void 0 : mm.request
```

#### 9. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L181-L238` → after: `L78-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L78-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/308.js#L78-L82) · [Before (L181-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/308.js#L181-L238)

```diff
-     const Bm = new Am.b(0);
- 
-     function Pm(mm) {
-       if (0 === mm) return Bm;
-       const Hm = new Am.b(dm.jc);
-       for (let Um = 0; Um < dm.jc; Um++) Hm[Um] = mm >>> 8 * Um & 255;
-       return Hm
-     }
-     class Lm {
-       constructor(mm, Hm) {
-         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Dm(Hm, {
-           ptr: () => mm.wa(),
-           capacity: () => mm.h_(),
-           reserve: Hm => mm.R0(Hm)
-         }), this.net = new Dm(Hm, {
-           ptr: () => mm.v_(),
- ... (42 more removed lines; see GitHub link above)
+     let Xm = null,
+       Om = null,
+       nm = null;
+     const gm = [];
+     let Ym = null;
```

#### 10. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L970-L972` → after: `L86-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L86-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/308.js#L86-L88) · [Before (L970-L972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/308.js#L970-L972)

```diff
-         return mm()
-       } finally {
-         xm = null
+         mm(xm)
+       } catch (Qm) {
+         console.error("[bloxd-wasm-client] the game chunk's listener failed", Qm)
```

#### 11. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L977-L980` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/308.js#L93) · [Before (L977-L980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/308.js#L977-L980)

```diff
-       const mm = xm;
-       if (null === mm) return (0, dm.e)();
-       const Hm = (0, dm.e)(!mm.scanned);
-       return mm.scanned = !0, Hm
+       return Ym
```

#### 12. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1004` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/308.js#L97) · [Before (L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/308.js#L1004)

```diff
-       return null !== mm && void 0 !== mm && mm.sunShadow ? "all" : null !== mm && void 0 !== mm && mm.airShadow ? "air" : "none"
+       null === Ym ? gm.push(mm) : cm(mm, Ym)
```

#### 13. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1007-L1020` → after: `L100-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L100-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/308.js#L100-L114) · [Before (L1007-L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/308.js#L1007-L1020)

```diff
-     function Dm(mm, Hm) {
-       if (void 0 === mm.builtIn) return function(mm, Hm) {
-         const Um = mm.filter((mm => (0, dm.t)([mm], Hm))),
-           xm = mm => Um.some((Hm => Hm[mm]));
-         return {
-           sceneDepth: xm("sceneDepth"),
-           sunShadow: xm("sunShadow"),
-           airShadow: xm("airShadow")
-         }
-       }(mm.variants, Hm);
-       return {
-         sceneDepth: (0, xm.i)(Hm) && xm.d[mm.builtIn].sceneDepth,
-         sunShadow: !1,
-         airShadow: !1
+     function em(mm) {
+       return Xm ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(140), Qm.e(228), Qm.e(107), Qm.e(267), Qm.e(310), Qm.e(167), Qm.e(293), Qm.e(137), Qm.e(314), Qm.e(349), Qm.e(350), Qm.e(112), Qm.e(114), Qm.e(292), Qm.e(171), Qm.e(271), Qm.e(60), Qm.e(128), Qm.e(351), Qm.e(337), Qm.e(3 … [truncated]
+         xm.loadAudio(mm), Ym = xm;
+         for (const mm of gm.splice(0)) cm(mm, xm);
+         return xm
+       })).catch((mm => {
+         throw Xm = null, mm
+       })), Xm
+     }
+     async function Fm(mm, xm) {
+       try {
+         const Qm = await em(mm);
+         await Qm.loadClientGame(xm)
+       } catch (Qm) {
+         throw new am(Qm)
```

#### 14. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1025-L1062` → after: `L119-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L119-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/308.js#L119-L121) · [Before (L1025-L1062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/308.js#L1025-L1062)

```diff
-       return Hm && function(mm) {
-         return Pm.test(mm)
-       }(mm) ? `${mm}_spot` : mm
-     }
-     const Pm = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);
- 
-     function Lm(mm) {
-       if (void 0 === mm.builtIn) return "compiled";
-       const Hm = mm.plantless ? "builtin_plantless" : "builtin",
-         Um = (0, xm.g)(mm.builtIn);
-       return 0 === Um ? Hm : `${Hm}_levers${Um}`
-     }
-   },
-   42338: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => Bm,
- ... (22 more removed lines; see GitHub link above)
+       Om = {
+         running: mm,
+         shell: xm
```

#### 15. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1067-L1078` → after: `L125-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L125-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/308.js#L125-L141) · [Before (L1067-L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/308.js#L1067-L1078)

```diff
-     function Lm(mm) {
-       let Hm = "[object Object]";
-       try {
-         Hm = String(mm)
-       } catch {}
-       if ("[object Object]" !== Hm) return Hm;
-       try {
-         var Um, dm;
-         return null !== (Um = null === (dm = JSON.stringify(mm)) || void 0 === dm ? void 0 : dm.slice(0, Pm)) && void 0 !== Um ? Um : Hm
-       } catch {
-         return Hm
-       }
+     function Vm() {
+       return nm
+     }
+     async function Dm(mm) {
+       const xm = Om;
+       if ((null === xm || void 0 === xm ? void 0 : xm.running) !== mm) throw new Error("the core's session has ended");
+       const Qm = await em(xm.shell.audio).catch((mm => {
+         throw new am(mm)
+       }));
+       if (null !== nm) return nm;
+       if (Om !== xm || mm.isStopped) throw new Error("the core stopped while the game code loaded");
+       if (nm = Qm.startGameHost(mm, xm.shell), null === nm) throw new Error("the core's shared tables didn't read, so the game can't start");
+       return nm
+     }
+ 
+     function um() {
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/309.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/309.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868)

#### 1. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L4-L16` → after: `L4-L670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L4-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/309.js#L4-L670) · [Before (L4-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/309.js#L4-L16)

```diff
-   42346: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       ITEM_FILES_WITHOUT_SPRITE: () => Bm,
-       ITEM_SPRITES: () => Am,
-       ITEM_SPRITES_WITHOUT_FILE: () => Dm,
-       ITEM_SPRITE_RUNS: () => xm,
-       MAX_SPRITE_ITEM_ID: () => dm
-     });
-     const dm = 14758,
-       xm = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       Am = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       Dm = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       Bm = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+   44782: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Om,
+       e: () => nm
+     });
+     var am = Qm(2705);
+     let Xm = !1;
+ 
+     function Om() {
+       Xm = !0
+     }
+ 
+     function nm() {
+       Xm && (Xm = !1, (0, am.e)())
+     }
+   },
+ ... (651 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/310.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/310.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d)

#### 1. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4-L6` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/310.js#L4-L21) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/310.js#L4-L6)

```diff
-   42384: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       rasterNametag: () => Dm
+   42e3: (mm, xm, Qm) => {
+     function am(mm, xm, Qm) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(mm, xm).getContext("2d", Qm);
+       const am = document.createElement("canvas");
+       return am.width = mm, am.height = xm, am.getContext("2d", Qm)
+     }
+ 
+     function Xm(mm, xm) {
+       return mm.getContext("2d", xm)
+     }
+     Qm.d(xm, {
+       e: () => Xm,
+       h: () => am
+     })
+   },
+   42281: (mm, xm, Qm) => {
+ ... (2 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L8-L34` → after: `L23-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L23-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/310.js#L23-L32) · [Before (L8-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/310.js#L8-L34)

```diff
-     var dm = Um(42386),
-       xm = Um(42394),
-       Am = Um(42476);
-     async function Dm(mm) {
-       var Hm;
-       await Am.l.load();
-       const Um = {
-           name: mm.name,
-           info: null,
-           colour: null !== (Hm = mm.nameColour) && void 0 !== Hm ? Hm : "default",
-           ranks: mm.ranks,
-           effects: [],
-           health: null,
-           EB: null,
-           hideNameSeed: null,
-           player: !mm.isYou && void 0 === mm.relation
- ... (11 more removed lines; see GitHub link above)
+     const am = 1 << 20,
+       Xm = 1 << 21,
+       Om = 1024,
+       nm = 2048;
+ 
+     function gm(mm, xm, Qm) {
+       const gm = mm + am,
+         Ym = xm + Om,
+         cm = Qm + am;
+       return gm < 0 || gm >= Xm || cm < 0 || cm >= Xm || Ym < 0 || Ym >= nm ? -1 : (gm * Xm + cm) * nm + Ym
```

#### 3. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L37-L43` → after: `L35-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L35-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/310.js#L35-L44) · [Before (L37-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/310.js#L37-L43)

```diff
-   42350: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       holdPreviewsLow: () => Am.h,
-       openLiveFigure: () => Xm,
-       pageRenderBackend: () => pm.T,
-       rasterNametag: () => sm.rasterNametag,
-       yoursOnly: () => Mm
+   42279: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => am,
+       g: () => nm,
+       h: () => Xm,
+       i: () => Om,
+       k: () => Km,
+       n: () => cm,
+       q: () => Ym,
+       r: () => gm
```

#### 4. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L45-L55` → after: `L46-L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L46-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/310.js#L46-L242) · [Before (L45-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/310.js#L45-L55)

```diff
-     var dm = Um(3784),
-       xm = Um(40125),
-       Am = Um(42356),
-       Dm = Um(42364),
-       Bm = Um(6256),
-       Pm = Um(7091);
-     var Lm = Um(42369),
-       Fm = Um(42375);
-     const hm = 16,
-       bm = 40;
-     let am = null;
+     Qm(6485);
+     Qm(42281);
+ 
+     function am(mm) {}
+ 
+     function Xm(mm) {}
+ 
+     function Om(mm) {}
+ 
+     function nm(mm) {}
+ 
+     function gm(mm) {}
+ 
+     function Ym(mm, xm, Qm) {}
+ 
+     function cm(mm) {}
+ ... (181 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L58-L143` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L245-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/310.js#L245-L246) · [Before (L58-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/310.js#L58-L143)

```diff
-       let {
-         canvas: Um,
-         x: dm,
-         width: xm
-       } = mm;
-       if (0 === xm || 0 === Um.height) return null;
-       if (am ??= document.createElement("canvas").getContext("2d", {
-           willReadFrequently: !0
-         }), null === am) return null;
-       const Am = am.canvas;
-       Am.height = Math.min(Um.height, Hm), Am.width = Math.max(1, Math.round(xm * Am.height / Um.height));
-       const Dm = am;
-       return Dm.imageSmoothingQuality = "high", Dm.drawImage(Um, dm, 0, xm, Um.height, 0, 0, Am.width, Am.height), {
-         cols: Am.width,
-         rows: Am.height,
-         pixels: Dm.getImageData(0, 0, Am.width, Am.height).data
- ... (70 more removed lines; see GitHub link above)
+       mm.forEachWorkerOut(((Qm, Xm, Om) => {
+         if ((0, am.re)(Qm)) try {
```

#### 6. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L145-L177` → after: `L248-L597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L248-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/310.js#L248-L597) · [Before (L145-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/310.js#L145-L177)

```diff
-           mm.setCosmetic(Dm, null !== (dm = Hm.cosmetics[Dm]) && void 0 !== dm ? dm : (0, lm.b)(Dm))
-         }
-         const xm = Promise.all(Rm.q.map((Hm => mm.untilDrawn(Hm)))).then((() => {
-             var Hm;
-             return null === (Hm = mm.untilShown) || void 0 === Hm ? void 0 : Hm.call(mm)
-           })).then((() => !0)),
-           Am = new Promise((mm => {
-             setTimeout((() => {
-               Um((() => {
-                 mm(!1)
-               }))
-             }), Nm)
-           }));
-         return Promise.race([xm, Am])
-       }(am, Hm, Am.e))).then((async mm => {
-         if (!sm && am.isReady() && (tm = mm, await Zm() && mm)) return (0, Lm.g)(am.dev.canvas(), (() => !sm && am.isReady()), Pm, Im, jm(!1))
- ... (17 more removed lines; see GitHub link above)
+           null === (nm = xm.worldgen) || void 0 === nm || nm.take(Qm, Om)
+         } catch (Ym) {
+           mm.crash(Tm, Ym)
+         } else try {
+           var gm;
+           null === (gm = xm.mesh) || void 0 === gm || gm.take(Qm, Xm, Om)
+         } catch (Ym) {
+           mm.crash(wm, Ym)
+         }
+       }))
+     }
+     const Em = 1048576;
+ 
+     function Bm(mm, xm) {
+       let Qm = !1;
+       const am = () => {
+ ... (334 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L179-L205` → after: `L599-L633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L599-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/310.js#L599-L633) · [Before (L179-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/310.js#L179-L205)

```diff
-           null === (mm = Xm) || void 0 === mm || mm();
-           const Hm = mm => {
-             Xm = (0, Am.e)((() => {
-               Xm = null;
-               const Um = am.dev.canvas(),
-                 dm = !sm && am.isReady() && Um.isConnected ? function(mm) {
-                   const Hm = km({
-                     canvas: mm,
-                     x: 0,
-                     width: mm.width
-                   }, bm);
-                   if (null === Hm || !(0, Fm.d)(Hm.pixels)) return null;
-                   const Um = new Uint8Array(Hm.cols * Hm.rows);
-                   for (let dm = 0; dm < Um.length; dm++) Um[dm] = 0 !== Hm.pixels[4 * dm + 3] ? 1 : 0;
-                   return {
-                     cols: Hm.cols,
- ... (11 more removed lines; see GitHub link above)
+           null === (Xm = am.mR) || void 0 === Xm || Xm.call(am, mm, xm, Qm)
+         }))
+       }
+       noteFirstView() {
+         this.firstViewShown = !0
+       }
+       get joinWarming() {
+         return this.joinAwaited && !this.firstViewShown
+       }
+       firstViewTerrainCodes() {
+         return this.callCore(Lm, null, (mm => {
+           var xm, Qm;
+           return null !== (xm = null === (Qm = mm.gR) || void 0 === Qm ? void 0 : Qm.call(mm)) && void 0 !== xm ? xm : null
+         }))
+       }
+       takeJoinWarmCounts() {
+ ... (19 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L207` → after: `L635-L661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L635-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/310.js#L635-L661) · [Before (L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/310.js#L207)

```diff
-           sm = !0, null === (mm = Xm) || void 0 === mm || mm(), am.close()
+           null === (nm = Om.P_) || void 0 === nm || nm.call(Om, mm, xm, Qm, am, Xm)
+         }))
+       }
+       takeSunShadowWarnings() {
+         return this.callCore(zm, [], (mm => {
+           var xm, Qm;
+           return null !== (xm = null === (Qm = mm.h_) || void 0 === Qm ? void 0 : Qm.call(mm)) && void 0 !== xm ? xm : []
+         }))
+       }
+       sunShadowsHeld() {
+         return this.callCore(zm, null, (mm => {
+           var xm, Qm;
+           return null !== (xm = null === (Qm = mm.r_) || void 0 === Qm ? void 0 : Qm.call(mm)) && void 0 !== xm ? xm : null
+         }))
+       }
+       shaderPackSpotFrames() {
+ ... (11 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L212` → after: `L903-L1003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L903-L1003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/310.js#L903-L1003) · [Before (L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/310.js#L212)

```diff
-   42364: (mm, Hm, Um) => {
+   42283: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Km,
+       c: () => ym
+     });
+     var am = Qm(1588),
+       Xm = Qm(6548),
+       Om = Qm(42288);
+     const nm = ["warm_cut", "warm_compiling", "warm_done", "warm_uncounted"];
+     let gm = null,
+       Ym = null,
+       cm = !1;
+ 
+     function Km(mm, xm) {
+       mm !== Om.e.Joined ? (gm ??= xm, cm ||= null !== Ym) : Ym = xm
+     }
+ ... (85 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L216` → after: `L1006-L1008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1006-L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/310.js#L1006-L1008) · [Before (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/310.js#L216)

```diff
-       i: () => Dm
+       f: () => nm,
+       i: () => gm,
+       m: () => Om
```

#### 11. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L218-L220` → after: `L1010-L1011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1010-L1011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/310.js#L1010-L1011) · [Before (L218-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/310.js#L218-L220)

```diff
-     const dm = 4e5,
-       xm = 16e5,
-       Am = 2;
+     var am = Qm(6538),
+       Xm = Qm(6531);
```

#### 12. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L222-L225` → after: `L1013-L1088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1013-L1088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/310.js#L1013-L1088) · [Before (L222-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/310.js#L222-L225)

```diff
-     function Dm(mm, Hm, Um) {
-       let [xm, Dm] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [mm, Hm], Bm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : dm, Pm = Math.min(Number.isFinite(Um) && Um > 0 ? Um : 1, Am);
-       const Lm = Math.max(0, xm, mm) * Math.max(0, Dm, Hm) * Pm * Pm;
-       return Lm > Bm && (Pm *= Math.sqrt(Bm / Lm)), [Math.max(1, Math.floor(Math.max(0, mm) * Pm)), Math.max(1, Math.floor(Math.max(0, Hm) * Pm))]
+     function Om(mm) {
+       return null !== mm && void 0 !== mm && mm.sunShadow ? "all" : null !== mm && void 0 !== mm && mm.airShadow ? "air" : "none"
+     }
+ 
+     function nm(mm, xm) {
+       if (void 0 === mm.builtIn) return function(mm, xm) {
+         const Qm = mm.filter((mm => (0, am.p)([mm], xm))),
+           Xm = mm => Qm.some((xm => xm[mm]));
+         return {
+           sceneDepth: Xm("sceneDepth"),
+           sunShadow: Xm("sunShadow"),
+           airShadow: Xm("airShadow")
+         }
+       }(mm.variants, xm);
+       return {
+         sceneDepth: (0, Xm.j)(xm) && Xm.d[mm.builtIn].sceneDepth,
+ ... (60 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/311.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/311.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab)

#### 1. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L4-L1064` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L4-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/311.js#L4-L16) · [Before (L4-L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/311.js#L4-L1064)

```diff
-   45100: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => hm
-     });
-     var dm = Um(1607),
-       xm = Um(1207);
-     const Am = "canvas gave no texture",
-       Dm = 8,
-       Bm = 5,
-       Pm = "canvasTextureLines",
-       Lm = /^(game|preview) (missing|back|long) (none|threw|stuck) (\d+) (\d+)$/;
- 
-     function Fm(mm) {
-       try {
-         var Hm;
-         const Um = Number(null !== (Hm = sessionStorage.getItem(Pm)) && void 0 !== Hm ? Hm : 0);
- ... (1045 more removed lines; see GitHub link above)
+   41952: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       ITEM_FILES_WITHOUT_SPRITE: () => gm,
+       ITEM_SPRITES: () => Om,
+       ITEM_SPRITES_WITHOUT_FILE: () => nm,
+       ITEM_SPRITE_RUNS: () => Xm,
+       MAX_SPRITE_ITEM_ID: () => am
+     });
+     const am = 14758,
+       Xm = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       Om = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       nm = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       gm = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/312.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/312.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986)

#### 1. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4-L10` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/312.js#L4-L6) · [Before (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/312.js#L4-L10)

```diff
-   45031: (mm, Hm, Um) => {
-     function dm(mm) {
-       return `hidden ${mm.changes} changes, ${Math.round(mm.hiddenMs)} ms`
-     }
-     Um.d(Hm, {
-       e: () => xm,
-       f: () => dm
+   41988: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       rasterNametag: () => nm
```

#### 2. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L12-L14` → after: `L8-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L8-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/312.js#L8-L33) · [Before (L12-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/312.js#L12-L14)

```diff
-     class xm {
-       constructor() {
-         this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
+     var am = Qm(41993),
+       Xm = Qm(41997),
+       Om = Qm(42078);
+     async function nm(mm) {
+       var xm;
+       await Om.l.load();
+       const Qm = {
+           name: mm.name,
+           info: null,
+           colour: null !== (xm = mm.nameColour) && void 0 !== xm ? xm : "default",
+           ranks: mm.ranks,
+           effects: [],
+           health: null,
+           Ig: null,
+           hideNameSeed: null,
+           player: !mm.isYou && void 0 === mm.relation
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L16-L17` → after: `L35-L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L35-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/312.js#L35-L73) · [Before (L16-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/312.js#L16-L17)

```diff
-       changed(mm) {
-         this.changes++, document.hidden ? this.hiddenSinceMs = mm : this.hiddenSinceMs >= 0 && (this.hiddenMs += mm - this.hiddenSinceMs, this.hiddenSinceMs = -1)
+     }
+   },
+   41954: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       holdPreviewsLow: () => Om.g,
+       openLiveFigure: () => Tm,
+       pageRenderBackend: () => Jm.F,
+       rasterNametag: () => tm.rasterNametag,
+       yoursOnly: () => Am
+     });
+     var am = Qm(3804),
+       Xm = Qm(39832),
+       Om = Qm(41957),
+       nm = Qm(41964),
+       gm = Qm(6352),
+       Ym = Qm(7114);
+ ... (23 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L19-L22` → after: `L75-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L75-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/312.js#L75-L207) · [Before (L19-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/312.js#L19-L22)

```diff
-       totals(mm) {
-         return {
-           changes: this.changes,
-           hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? mm - this.hiddenSinceMs : 0)
+     }
+     var Vm = Qm(729),
+       Dm = Qm(5470);
+     const um = 30,
+       Pm = 1e4;
+     var tm = Qm(41988),
+       Jm = Qm(42129);
+     const Am = !1,
+       Zm = (km = {
+         joinedAt: Om.E,
+         playable: Om.G
+       }, {
+         minGapMs: () => {
+           const mm = km.joinedAt();
+           return null !== mm && om() - mm >= 1500 && !km.playable() ? 1e3 : 250
+         },
+ ... (117 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L27-L30` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/312.js#L212) · [Before (L27-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/312.js#L27-L30)

```diff
-   45036: (mm, Hm, Um) => {
-     function dm(mm) {
-       return "string" === typeof mm ? mm : mm.key
-     }
+   41964: (mm, xm, Qm) => {
```

#### 6. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L33` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L215-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/312.js#L215-L216) · [Before (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/312.js#L33)

```diff
-       e: () => dm
+       g: () => Xm,
+       i: () => nm
```

#### 7. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L35-L287` → after: `L218-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L218-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/312.js#L218-L220) · [Before (L35-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/312.js#L35-L287)

```diff
-     class xm {
-       constructor(mm, Hm) {
-         this.layout = Hm, this.layers = new Map;
-         const Um = mm.split("\n"),
-           dm = Hm.imagesPerAtlas.reduce(((mm, Hm) => mm + Hm), 0);
-         Um.length === dm && Hm.blockAtlasUrls.length === Hm.imagesPerAtlas.length ? Um.forEach(((mm, Hm) => {
-           this.layers.set(mm, Hm)
-         })) : console.warn(`[blockIcon] icons draw from texture files: ${Um.length} texture names for the built atlas's ${dm} layers`)
-       }
-       cell(mm, Hm) {
-         const Um = this.layers.get(mm);
-         if (void 0 === Um) return null;
-         const {
-           blockAtlasUrls: dm,
-           imagesPerAtlas: xm,
-           blockAtlasWidth: Am
- ... (237 more removed lines; see GitHub link above)
+     const am = 4e5,
+       Xm = 16e5,
+       Om = 2;
```

#### 8. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L290-L649` → after: `L223-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L223-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/312.js#L223-L225) · [Before (L290-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/312.js#L290-L649)

```diff
-       let dm = mm.get(Hm);
-       return void 0 === dm && (dm = Um(), dm.catch((() => {
-         mm.get(Hm) === dm && mm.delete(Hm)
-       })), mm.set(Hm, dm)), dm
-     }
-     async function Sm(mm, Hm, Um) {
-       try {
-         const dm = await createImageBitmap(Hm);
-         Tm(mm, Um(dm), [dm])
-       } catch (dm) {
-         nm(`could not take an image (${String(dm)})`)
-       }
-     }
- 
-     function rm(mm, Hm) {
-       const Um = (0, Lm.e)(Hm);
- ... (344 more removed lines; see GitHub link above)
+       let [Xm, nm] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [mm, xm], gm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : am, Ym = Math.min(Number.isFinite(Qm) && Qm > 0 ? Qm : 1, Om);
+       const cm = Math.max(0, Xm, mm) * Math.max(0, nm, xm) * Ym * Ym;
+       return cm > gm && (Ym *= Math.sqrt(gm / cm)), [Math.max(1, Math.floor(Math.max(0, mm) * Ym)), Math.max(1, Math.floor(Math.max(0, xm) * Ym))]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/313.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/313.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333)

#### 1. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/313.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/313.js#L4-L6)

```diff
-   42384: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       rasterNametag: () => Dm
+   44721: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => ym
```

#### 2. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L8-L11` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/313.js#L8-L26) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/313.js#L8-L11)

```diff
-     var dm = Um(42386),
-       xm = Um(42394),
-       Am = Um(42476);
-     async function Dm(mm) {
+     var am = Qm(1595),
+       Xm = Qm(1210);
+     const Om = "canvas gave no texture",
+       nm = 8,
+       gm = 5,
+       Ym = "canvasTextureLines",
+       cm = /^(game|preview) (missing|back|long) (none|threw|stuck) (\d+) (\d+)$/;
+ 
+     function Km(mm) {
+       try {
+         var xm;
+         const Qm = Number(null !== (xm = sessionStorage.getItem(Ym)) && void 0 !== xm ? xm : 0);
+         return Qm < ("preview" === mm ? gm : nm) && (sessionStorage.setItem(Ym, String(Qm + 1)), !0)
+       } catch {
+         return !1
+       }
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L13-L31` → after: `L28-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L28-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/313.js#L28-L68) · [Before (L13-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/313.js#L13-L31)

```diff
-       await Am.l.load();
-       const Um = {
-           name: mm.name,
-           info: null,
-           colour: null !== (Hm = mm.nameColour) && void 0 !== Hm ? Hm : "default",
-           ranks: mm.ranks,
-           effects: [],
-           health: null,
-           EB: null,
-           hideNameSeed: null,
-           player: !mm.isYou && void 0 === mm.relation
-         },
-         Dm = document.createElement("canvas");
-       Dm.getContext("2d", {
-         willReadFrequently: !0
-       });
- ... (3 more removed lines; see GitHub link above)
+       let Qm = null === mm || void 0 === mm || null === (xm = mm.Yq) || void 0 === xm ? void 0 : xm.call(mm);
+       for (; void 0 !== Qm;) {
+         var nm, gm;
+         const [, xm, Ym, ym, em, Fm] = null !== (nm = cm.exec(Qm)) && void 0 !== nm ? nm : [];
+         void 0 !== xm && Km(xm) && (0, am.logClientLineFromEveryPage)(Om, {
+           ...(0, Xm.b)(),
+           canvas: xm,
+           what: Ym,
+           why: ym,
+           frames: em,
+           ms: Fm
+         }), Qm = null === mm || void 0 === mm || null === (gm = mm.Yq) || void 0 === gm ? void 0 : gm.call(mm)
+       }
+     }
+   },
+   44709: (mm, xm, Qm) => {
+ ... (25 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L34-L46` → after: `L71-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L71-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/313.js#L71-L197) · [Before (L34-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/313.js#L34-L46)

```diff
-       }
-     }
-   },
-   42403: (mm, Hm, Um) => {
-     function dm(mm, Hm, Um) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(mm, Hm).getContext("2d", Um);
-       const dm = document.createElement("canvas");
-       return dm.width = mm, dm.height = Hm, dm.getContext("2d", Um)
-     }
- 
-     function xm(mm, Hm) {
-       return mm.getContext("2d", Hm)
-     }
+       } = mm, Xm = 32 - Math.clz32(Math.max(Qm, am)), nm = Array.from({
+         length: Xm
+       }, ((mm, xm) => [Math.max(Qm >> xm, 1), Math.max(am >> xm, 1)])), gm = new Uint8Array(nm.reduce(((mm, xm) => {
+         let [Qm, am] = xm;
+         return mm + Qm * am * 4
+       }), 0));
+       let Ym = mm.pixels,
+         cm = nm[0],
+         Km = 0;
+       for (const [ym, em] of nm.entries()) {
+         const mm = gm.subarray(Km, Km + em[0] * em[1] * 4);
+         0 !== ym || xm ? Om(Ym, cm, mm, em, xm) : mm.set(Ym), Ym = mm, cm = em, Km += mm.length
+       }
+       return {
+         width: Qm,
+         height: am,
+ ... (111 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/314.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/314.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65)

#### 1. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L4` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L4-L7) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L4)

```diff
-   45255: (mm, Hm, Um) => {
+   44652: (mm, xm, Qm) => {
+     function am(mm) {
+       return `hidden ${mm.changes} changes, ${Math.round(mm.hiddenMs)} ms`
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L6` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L9-L10) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L6)

```diff
-       d: () => Bm
+       e: () => Xm,
+       g: () => am
```

#### 3. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L8-L26` → after: `L12-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L12-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L12-L23) · [Before (L8-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L8-L26)

```diff
-     var dm = Um(42880),
-       xm = Um(2723),
-       Am = Um(5212);
-     const Dm = 1e3;
- 
-     function Bm(mm) {
-       let Hm;
-       const Um = () => {
-           clearTimeout(Hm);
-           const mm = (0, Am.L)(),
-             Um = (0, dm.j)(mm);
-           null !== Um && (Hm = setTimeout(Bm, Math.min(Um - mm + Dm, xm.b)))
-         },
-         Bm = () => {
-           mm(), Um()
-         },
- ... (3 more removed lines; see GitHub link above)
+     class Xm {
+       constructor() {
+         this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
+       }
+       changed(mm) {
+         this.changes++, document.hidden ? this.hiddenSinceMs = mm : this.hiddenSinceMs >= 0 && (this.hiddenMs += mm - this.hiddenSinceMs, this.hiddenSinceMs = -1)
+       }
+       totals(mm) {
+         return {
+           changes: this.changes,
+           hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? mm - this.hiddenSinceMs : 0)
+         }
```

#### 4. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L30` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L27) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L30)

```diff
-   45247: (mm, Hm, Um) => {
+   44661: (mm, xm, Qm) => {
```

#### 5. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L32-L34` → after: `L29-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L29-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L29-L35) · [Before (L32-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L32-L34)

```diff
-       d: () => Am,
-       h: () => Dm,
-       j: () => xm
+       b: () => bm,
+       e: () => Fm,
+       i: () => Km,
+       l: () => ym,
+       m: () => Ym,
+       q: () => cm,
+       s: () => gm
```

#### 6. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L36` → after: `L37-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L37-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L37-L50) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L36)

```diff
-     var dm = Um(42411);
+     var am = Qm(2338),
+       Xm = Qm(23);
+     const Om = {
+       pageDraws: 0,
+       modelPageDraws: 0,
+       textureMs: 0,
+       rasterMs: 0,
+       encodeMs: 0,
+       modelMs: 0,
+       maxMs: 0,
+       workerDraws: 0,
+       workerAskedMs: -1,
+       workerStartedMs: -1
+     };
```

#### 7. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L38-L42` → after: `L52-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L52-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L52-L63) · [Before (L38-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L38-L42)

```diff
-     function xm(mm) {
-       const Hm = new Map;
-       for (const dm of mm) {
-         var Um;
-         if (dm) Hm.set(dm.currency, (null !== (Um = Hm.get(dm.currency)) && void 0 !== Um ? Um : 0) + dm.amount)
+     function nm() {
+       return (0, am.o)("frame")
+     }
+ 
+     function gm(mm, xm) {
+       if (!nm()) return xm();
+       const Qm = performance.now();
+       try {
+         return xm()
+       } finally {
+         const xm = performance.now() - Qm;
+         Om[mm] += xm, Om.maxMs = Math.max(Om.maxMs, xm)
```

#### 8. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L54-L74` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L68) · [Before (L54-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L54-L74)

```diff
-       let Hm = 0;
-       for (const Um of mm.achClaims) Hm += Um.achXp;
-       return {
-         keys: mm.achClaims.map((mm => {
-           let {
-             achKey: Hm
-           } = mm;
-           return Hm
-         })),
-         xp: Hm,
-         rewards: xm(mm.achClaims.map((mm => {
-           let {
-             achReward: Hm
-           } = mm;
-           return Hm && {
-             currency: Hm.achCurrency,
- ... (5 more removed lines; see GitHub link above)
+       nm() && (mm ? Om.modelPageDraws++ : Om.pageDraws++)
```

#### 9. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L77-L78` → after: `L71-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L71-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L71-L88) · [Before (L77-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L77-L78)

```diff
-     function Dm(mm, Hm) {
-       const Um = [mm.newLevel, Hm.newLevel].filter((mm => null !== mm));
+     function cm() {
+       nm() && Om.workerDraws++
+     }
+ 
+     function Km() {
+       nm() && Om.workerAskedMs < 0 && (Om.workerAskedMs = performance.now())
+     }
+ 
+     function ym() {
+       nm() && Om.workerStartedMs < 0 && (Om.workerStartedMs = performance.now())
+     }
+     let em = null;
+ 
+     function Fm() {
+       return em
+     }
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L80-L83` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L90) · [Before (L80-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L80-L83)

```diff
-         keys: [...mm.keys, ...Hm.keys],
-         xp: mm.xp + Hm.xp,
-         rewards: xm([...mm.rewards, ...Hm.rewards]),
-         newLevel: 0 === Um.length ? null : Math.max(...Um)
+         ...Om
```

#### 11. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L87` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L100) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L87)

```diff
-   45204: (mm, Hm, Um) => {
+   44642: (mm, xm, Qm) => {
```

#### 12. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L89` → after: `L102-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L102-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L102-L109) · [Before (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L89)

```diff
-       d: () => lm
+       e: () => jm,
+       i: () => qm,
+       l: () => Nm,
+       n: () => hm,
+       q: () => Wm,
+       u: () => sm,
+       w: () => Gm,
+       A: () => Um
```

#### 13. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L91-L300` → after: `L111-L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L111-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L111-L150) · [Before (L91-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L91-L300)

```diff
-     var dm = Um(5127),
-       xm = Um(5132),
-       Am = Um(42873),
-       Dm = Um(42894),
-       Bm = Um(45209),
-       Pm = Um(40201),
-       Lm = Um(42880),
-       Fm = Um(42411),
-       hm = Um(45223),
-       bm = Um(5124);
-     class am {
-       constructor(mm, Hm) {
-         let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
-           dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Bm.b)(Hm, "all");
-         this.record = mm, this.Hb = Hm, this.isScopeUnlockable = Um, this.releaseNow = dm
-       }
- ... (194 more removed lines; see GitHub link above)
+     var am = Qm(798),
+       Xm = Qm(89);
+     const Om = new(Qm(41985).b)(new URL(Qm.p + Qm.u(2), Qm.b), {
+       name: "blockIconWorker",
+       type: "module"
+     });
+     var nm = Qm(44644),
+       gm = Qm(1123),
+       Ym = Qm(3139),
+       cm = Qm(44659),
+       Km = Qm(44661);
+     const ym = 1e4,
+       em = 3e4,
+       Fm = 2e3,
+       bm = 1e4;
+     let Vm = null,
+ ... (24 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L306-L323` → after: `L154-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L154-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L154-L158) · [Before (L306-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L306-L323)

```diff
-       let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Am.i,
-         Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, km.L)();
-       const dm = {
-           ...(0, Dm.j)(),
-           unlocks: {
-             ...mm.unlocks
-           },
-           claims: {
-             ...mm.claims
-           },
-           counters: {
-             ...mm.counters
-           }
-         },
-         xm = (0, Bm.b)(Hm, mm.releasedScopes),
-         Pm = new am(dm, Hm, void 0, xm),
- ... (2 more removed lines; see GitHub link above)
+       let xm = dm.get(mm);
+       if (void 0 === xm) {
+         xm = (0, gm.m)(sm(mm), bm, "the block atlas sheet timed out"), dm.set(mm, xm);
+         const Qm = () => {
+           dm.delete(mm)
```

#### 15. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L325-L389` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L160) · [Before (L325-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L325-L389)

```diff
-       for (const [Am, Dm] of Object.entries(Pm.getShownDerivedCounters())) Am !== Rm && (Lm[Am] = Dm);
-       const Fm = Pm.getClaimableKeys(Um);
-       return {
-         hasRecord: mm.hasRecord,
-         releasedScopes: mm.releasedScopes,
-         shown: xm.shown,
-         scopes: [...mm.scopes],
-         rewardScopes: [...mm.rewardScopes],
-         unlocks: mm.unlocks,
-         claims: mm.claims,
-         counters: Lm,
-         xp: Pm.getXp(),
-         level: Pm.getLevel(),
-         unclaimed: Fm,
-         claimable: Fm.filter((Um => Hm.isClaimableIn(Um, mm.rewardScopes))),
-         showcase: xm.shown.getKnownKeys(mm.showcase),
- ... (49 more removed lines; see GitHub link above)
+         xm.then(Qm, Qm)
```

#### 16. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L392-L502` → after: `L164-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L164-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L164-L169) · [Before (L392-L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L392-L502)

```diff
-     class Nm {
-       constructor(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Am.i;
-         this.sender = mm, this.Hb = Hm, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new Im, this.backfills = new Im, this.claimed = new Im, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(sm())
-       }
-       getSnapshot() {
-         return this.snapshot
-       }
-       subscribe(mm) {
-         return this.listeners.add(mm), this.stopWatchingClaimXp ??= (0, bm.d)((() => {
-           this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
-         })), () => {
-           var Hm;
-           (this.listeners.delete(mm), 0 === this.listeners.size) && (null === (Hm = this.stopWatchingClaimXp) || void 0 === Hm || Hm.call(this), this.stopWatchingClaimXp = null)
-         }
-       }
- ... (95 more removed lines; see GitHub link above)
+ 
+     function fm(mm) {
+       var xm, Qm;
+       tm || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${mm}`), tm = !0, null === (xm = Vm) || void 0 === xm || xm.terminate(), Vm = null, Dm = null, Sm.clear(), rm.clear(), Tm.clear();
+       for (const {
+           answer: am
```

#### 17. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L504-L619` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L171-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L171-L172) · [Before (L504-L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L504-L619)

```diff
-       }
-       applySnapshot(mm) {
-         var Hm;
-         const Um = mm.achCreatorSet;
-         for (const dm of this.announced) Object.hasOwn(mm.achUnlocks, dm) || this.announced.delete(dm);
-         this.snapshot = this.buildSnapshot({
-           hasRecord: !0,
-           releasedScopes: null !== (Hm = mm.achReleasedScopes) && void 0 !== Hm ? Hm : [],
-           scopes: mm.achScopes,
-           rewardScopes: mm.achRewardScopes,
-           unlocks: pm(mm.achUnlocks),
-           claims: pm(mm.achClaims),
-           counters: pm(mm.achCounters),
-           companions: pm(mm.achCompanions),
-           showcase: mm.achShowcase,
-           creatorGames: mm.achCreatorGames.map((mm => {
- ... (100 more removed lines; see GitHub link above)
+         of km.values()) am(null);
+       km.clear(), null === (Qm = om) || void 0 === Qm || Qm()
```

#### 18. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L623-L635` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L176) · [Before (L623-L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L623-L635)

```diff
-       return {
-         hasRecord: !1,
-         releasedScopes: Fm.c.releasedSets,
-         scopes: [],
-         rewardScopes: [],
-         unlocks: (0, dm.f)(),
-         claims: (0, dm.f)(),
-         counters: (0, dm.f)(),
-         showcase: [],
-         creatorGames: [],
-         creatorSet: null,
-         companions: (0, dm.f)()
-       }
+       return null !== Dm
```

#### 19. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L638-L651` → after: `L179-L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L179-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L179-L184) · [Before (L638-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L638-L651)

```diff
-     function pm(mm) {
-       const Hm = (0, dm.f)();
-       for (const Um in mm) Hm[Um] = mm[Um];
-       return Hm
-     }
-     const Mm = new Nm(new class {
-       constructor() {
-         this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, lm.d.subscribe("connectedGameChanged", (() => {
-           (0, Rm.b)().websocketUrl !== this.queuedFor && this.dropQueued()
-         }))
-       }
-       send(mm) {
-         if (null === (0, Rm.b)().websocketUrl) return !1;
-         0 === this.queued.length && (this.queuedFor = (0, Rm.b)().websocketUrl), this.queued.push(mm);
+     function Um() {
+       return (0, Km.i)(), um ??= async function() {
+         if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
+         if ("page" === am.e.ios_icon_worker_v1 && (0, Xm.isWebKit)()) return;
+         const mm = performance.now();
+         Am = mm;
```

#### 20. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L653` → after: `L186-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L186-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L186-L188) · [Before (L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L653)

```diff
-           this.flush()
+           Vm = await async function() {
+             return await Om.ready(), Om.start()
+           }()
```

#### 21. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L655` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L190) · [Before (L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L655)

```diff
-           return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", Hm), !1
+           return void fm(`did not start (${String(cm)})`)
```

#### 22. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L657-L674` → after: `L192-L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L192-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L192-L205) · [Before (L657-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L657-L674)

```diff
-         return !0
-       }
-       dropQueued() {
-         this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
-       }
-       flush() {
-         const mm = Date.now();
-         for (; this.sentAtMs.length > 0 && mm - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
-         for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
-           const Hm = this.queued.shift();
-           km.gameBridge.send("achievementRequest", Hm), this.sentAtMs.push(mm)
-         }
-         this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
-           this.timer = null;
-           try {
-             this.flush()
- ... (2 more removed lines; see GitHub link above)
+         let xm = () => {};
+         const Qm = new Promise((mm => {
+           xm = mm
+         }));
+         Vm.onmessage = Qm => {
+           let {
+             data: am
+           } = Qm;
+           if ("started" === am.type) Dm = Vm, Zm = performance.now() - mm, (0, Km.l)(), xm();
+           else if ("failed" === am.type) fm(`failed a draw (${am.message})`);
+           else {
+             var Xm;
+             const mm = km.get(am.id);
+             mm && (mm.icon && ((0, nm.h)(am.id), (0, Km.q)()), mm.answer(am), km.delete(am.id)), null === (Xm = om) || void 0 === Xm || Xm()
```

#### 23. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L676-L689` → after: `L207-L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L207-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L207-L215) · [Before (L676-L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L676-L689)

```diff
-         }), this.sentAtMs[0] + 1e4 - mm))
-       }
-     })
-   },
-   45215: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => Fm,
-       d: () => Pm,
-       h: () => Lm
-     });
-     var dm = Um(42875),
-       xm = Um(5138),
-       Am = Um(5127),
-       Dm = Um(5132);
+         }, Vm.onerror = mm => {
+           mm.preventDefault(), fm(`stopped (${mm.message||"its script did not load or run"})`), xm()
+         };
+         const Ym = `did not start in ${em/1e3} s`;
+         await (0, gm.m)(Qm, em, Ym).catch((() => {
+           fm(Ym)
+         }))
+       }(), um
+     }
```

#### 24. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L691-L692` → after: `L217-L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L217-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L217-L230) · [Before (L691-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L691-L692)

```diff
-     function Bm(mm) {
-       return (0, xm.g)() || dm.i.includes(mm)
+     function Nm() {
+       return tm ? {
+         worker: "stopped",
+         workerStartMs: Zm
+       } : null !== Dm ? {
+         worker: "started",
+         workerStartMs: Zm
+       } : null !== Am ? {
+         worker: "starting",
+         workerStartMs: performance.now() - Am
+       } : {
+         worker: "none",
+         workerStartMs: Zm
+       }
```

#### 25. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L695-L697` → after: `L233-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L233-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L233-L243) · [Before (L695-L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L695-L697)

```diff
-     function Pm(mm, Hm) {
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
-       return (0, xm.g)() || (0, dm.f)(mm, Hm, Um)
+     function wm() {
+       if (null !== om || 0 === km.size) return;
+       const mm = new Promise((mm => {
+           om = mm
+         })),
+         xm = `did not answer in ${ym/1e3} s`;
+       (0, gm.m)(mm, ym, xm).then((() => {
+         om = null, wm()
+       }), (() => {
+         om = null, fm(xm)
+       }))
```

#### 26. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L701` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L247-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L247-L248) · [Before (L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L701)

```diff
-       return Hm === Dm.cb || (0, Am.j)(Hm) || ("all" === mm || mm.includes(Hm)) && Bm(Hm)
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+       mm.postMessage(xm, Qm)
```

#### 27. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L734-L735` → after: `L251-L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L251-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L251-L255) · [Before (L734-L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L734-L735)

```diff
-     function Lm(mm) {
-       return mm < Dm ? Pm[mm + 1] - Pm[mm] : Am
+     function Em(mm, xm, Qm) {
+       let am = mm.get(xm);
+       return void 0 === am && (am = Qm(), am.catch((() => {
+         mm.get(xm) === am && mm.delete(xm)
+       })), mm.set(xm, am)), am
```

#### 28. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L737-L739` → after: `L257-L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L257-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L257-L263) · [Before (L737-L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L737-L739)

```diff
- 
-     function Fm(mm) {
-       return mm <= Dm ? Pm[Math.max(mm, 1)] : Pm[Dm] + (mm - Dm) * Am
+     async function Bm(mm, xm, Qm) {
+       try {
+         const am = await createImageBitmap(xm);
+         Im(mm, Qm(am), [am])
+       } catch (am) {
+         fm(`could not take an image (${String(am)})`)
+       }
```

#### 29. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L742-L750` → after: `L266-L309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L266-L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L266-L309) · [Before (L742-L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L742-L750)

```diff
-     function hm(mm) {
-       let Hm;
-       if (mm >= Pm[Dm]) Hm = Dm + Math.floor((mm - Pm[Dm]) / Am);
-       else
-         for (Hm = 1; Pm[Hm + 1] <= mm;) Hm++;
-       return {
-         level: Hm,
-         xpIntoLevel: mm - Fm(Hm),
-         xpForNextLevel: Lm(Hm)
+     function pm(mm, xm) {
+       const Qm = (0, cm.e)(xm);
+       return Em(Sm, Qm, (async () => {
+         if ("string" !== typeof xm) try {
+           return void await
+           function(mm, xm) {
+             let {
+               sheetUrl: Qm,
+               key: am,
+               top: Xm,
+               size: Om
+             } = xm, nm = rm.get(Qm);
+             if (void 0 === nm) {
+               const xm = [];
+               nm = {
+                 cells: xm,
+ ... (28 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L753-L772` → after: `L312-L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L312-L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L312-L319) · [Before (L753-L772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L753-L772)

```diff
-     const bm = [
-         ["plain", 1],
-         ["bronze", 10],
-         ["silver", 20],
-         ["gold", 30],
-         ["diamond", 40],
-         ["emerald", 60],
-         ["amethyst", 80],
-         ["ruby", 100]
-       ],
-       am = {
-         plain: "#959eab",
-         bronze: "#e3965a",
-         silver: "#aac6ea",
-         gold: "#f5d142",
-         diamond: "#66e6f5",
- ... (4 more removed lines; see GitHub link above)
+     async function Mm(mm, xm) {
+       Um();
+       const Qm = Dm;
+       if (null === Qm) return null;
+       if (await mm(Qm), Dm !== Qm) return null;
+       const am = await im(Qm, xm);
+       return "drawn" === (null === am || void 0 === am ? void 0 : am.type) ? am.url : null
+     }
```

#### 31. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L774-L775` → after: `L321-L337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L321-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L321-L337) · [Before (L774-L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L774-L775)

```diff
-     function km(mm) {
-       return am[function(mm) {
+     function im(mm, xm, Qm) {
+       const am = ++Jm;
+       return new Promise((Xm => {
+         const Om = xm(am);
+         km.set(am, {
+           icon: "draw" === Om.type || "drawModel" === Om.type,
+           answer: Xm
+         }), Im(mm, Om, Qm), wm()
+       }))
+     }
+     async function Wm(mm, xm, Qm) {
+       let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+       const Xm = Um();
+       if (tm) return "no_worker";
+       if (Pm > 0) return "late";
+       let Om = !1;
+ ... (1 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L777-L781` → after: `L339-L368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L339-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L339-L368) · [Before (L777-L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L777-L781)

```diff
-         return (null !== (Hm = bm.findLast((Hm => {
-           let [, Um] = Hm;
-           return mm >= Um
-         }))) && void 0 !== Hm ? Hm : bm[0])[0]
-       }(mm)]
+         if (null === Dm && await Xm, null === Dm || Om) return "no_worker";
+         const Ym = mm.slice();
+         if ((0, nm.i)(), null !== am) {
+           const mm = [...km.values()].filter((mm => {
+             let {
+               icon: xm
+             } = mm;
+             return xm
+           })).length;
+           am.markSent(Jm, mm, km.size - mm)
+         }
+         const cm = await im(Dm, (mm => ({
+           type: "levels",
+           id: mm,
+           png: Ym,
+           flipY: xm,
+ ... (14 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L804-L819` → after: `L371-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L371-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L371-L389) · [Before (L804-L819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L804-L819)

```diff
-     function bm() {
-       return {
-         unlocks: (0, dm.f)(),
-         claims: (0, dm.f)(),
-         counters: (0, dm.f)(),
-         modesPlayed: [],
-         showcase: [],
-         showcaseChosenAt: 0,
-         creatorGames: [],
-         seeds: (0, dm.f)(),
-         companions: (0, dm.f)(),
-         announcedOutOfGame: [],
-         allowanceFullAt: (0, dm.f)(),
-         schema: hm,
-         unknownFields: (0, dm.f)()
-       }
+     function jm(mm, xm, Qm) {
+       return Mm((xm => Promise.all([mm.top, mm.left, mm.right].map((mm => pm(xm, mm))))), (am => {
+         const {
+           top: Xm,
+           left: Om,
+           right: nm,
+           itemType: gm
+         } = mm;
+         return {
+           type: "draw",
+           id: am,
+           top: (0, cm.e)(Xm),
+           left: (0, cm.e)(Om),
+           right: (0, cm.e)(nm),
+           itemType: gm,
+           size: xm,
+ ... (3 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L822-L828` → after: `L392-L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L392-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L392-L412) · [Before (L822-L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L822-L828)

```diff
-     function am(mm) {
-       const Hm = new Set(mm.filter((mm => {
-           var Hm;
-           return "string" === typeof mm && (null === (Hm = (0, xm.m)(mm)) || void 0 === Hm ? void 0 : Hm.scope) === Am.cb
-         }))),
-         Um = Dm.f.filter((mm => Hm.has(mm)));
-       return [...new Set([...Um, ...Hm])].slice(0, Fm)
+     function qm(mm, xm, Qm, am) {
+       return Mm((Qm => function(mm, xm, Qm) {
+         return Em(Tm, xm, (async () => {
+           const {
+             texture: am,
+             ...Xm
+           } = await Qm();
+           await Bm(mm, await sm(am), (mm => ({
+             type: "model",
+             name: xm,
+             bitmap: mm,
+             geometry: Xm
+           })))
+         }))
+       }(Qm, mm, xm)), (xm => ({
+         type: "drawModel",
+ ... (5 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L831` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L415) · [Before (L831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L831)

```diff
-   45209: (mm, Hm, Um) => {
+   44644: (mm, xm, Qm) => {
```

#### 36. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L833` → after: `L417-L419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L417-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L417-L419) · [Before (L833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L833)

```diff
-       b: () => Rm
+       d: () => Fm,
+       h: () => Km,
+       i: () => ym
```

#### 37. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L835-L839` → after: `L421-L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L421-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L421-L425) · [Before (L835-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L835-L839)

```diff
-     var dm = Um(135),
-       xm = Um(45215),
-       Am = Um(5127),
-       Dm = Um(42873),
-       Bm = Um(5132);
+     var am = Qm(1680),
+       Xm = Qm(44652);
+     const Om = -1,
+       nm = new Set;
+     let gm = null;
```

#### 38. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L842` → after: `L428-L436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L428-L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L428-L436) · [Before (L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L842)

```diff
-       return (0, Bm._)(mm, Number.POSITIVE_INFINITY)
+       let {
+         startTime: xm,
+         duration: Qm
+       } = mm;
+       for (const am of nm) am.addLongTask(xm, xm + Qm)
+     }
+ 
+     function cm() {
+       for (const mm of nm) mm.noteVisibility()
```

#### 39. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L846` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L440) · [Before (L846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L846)

```diff
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pm(mm)).reduce(((Hm, Um) => Hm + (0, Bm.Z)(mm.achievements[Um])), 0)
+       for (const xm of nm) xm.addIconAnswered(mm)
```

#### 40. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L849-L853` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L443-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L443-L444) · [Before (L849-L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L849-L853)

```diff
-     function Fm(mm, Hm, Um) {
-       return Pm(mm).filter((dm => {
-         const xm = mm.achievements[dm].progress;
-         return (null === xm || void 0 === xm ? void 0 : xm.counter) === Hm && xm.target > Um
-       }))
+     function ym() {
+       for (const mm of nm) mm.addPictureSent()
```

#### 41. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L856-L863` → after: `L447-L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L447-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L447-L449) · [Before (L856-L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L856-L863)

```diff
-     function hm(mm) {
-       const Hm = Hm => (0, xm.d)(mm.scope, Hm),
-         Um = Hm => (0, xm.d)(mm.scope, Hm, "counter");
-       return Object.keys(mm.achievements).every(Hm) && Object.keys(mm.counters).every(Um) ? mm : {
-         ...mm,
-         achievements: (0, dm.i)(mm.achievements, Hm),
-         counters: (0, dm.i)(mm.counters, Um)
-       }
+     function em() {
+       var mm;
+       nm.clear(), document.removeEventListener("visibilitychange", cm), null === (mm = gm) || void 0 === mm || mm.disconnect(), gm = null
```

#### 42. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L866-L876` → after: `L452-L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L452-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L452-L498) · [Before (L866-L876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L866-L876)

```diff
-       constructor(mm, Hm) {
-         this.shown = void 0, this.scopes = void 0, this.isScopeShown = mm => (0, Am.j)(mm) || null !== this.shown.getAchievementSet(mm), this.isKeyShown = mm => {
-           var Hm;
-           const Um = null === (Hm = (0, Am.m)(mm)) || void 0 === Hm ? void 0 : Hm.scope;
-           return void 0 !== Um && ((0, Am.j)(Um) || null !== this.shown.getDefinition(mm))
-         }, this.isCounterShown = mm => {
-           const Hm = (0, Am.m)(mm);
-           if (!Hm) return !1;
-           if ((0, Am.j)(Hm.scope)) return !0;
-           const Um = this.shown.getAchievementSet(Hm.scope);
-           return null !== Um && Object.hasOwn(Um.counters, Hm.name)
+       constructor() {
+         this.hidden = new Xm.e, this.askedMs = performance.now(), this.stallMs = 0, this.sent = null, 0 === nm.size && (document.addEventListener("visibilitychange", cm), gm = (0, am.f)("longtask", Ym)), nm.add(this)
+       }
+       markSent(mm, xm, Qm) {
+         this.sent = {
+           atMs: performance.now(),
+           lastId: mm,
+           iconsAhead: xm,
+           iconsAheadLeft: xm,
+           iconsAheadMs: Om,
+           iconsDrawn: 0,
+           otherPictures: Qm
+         }
+       }
+       markUnsent() {
+         this.sent = null
+ ... (31 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L878-L911` → after: `L500-L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L500-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L500-L528) · [Before (L878-L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L878-L911)

```diff
-         const Um = mm.sets.filter((Um => Um !== mm.globalSet && (0, xm.h)(Hm, Um.scope))).map(hm),
-           dm = function(mm, Hm) {
-             const Um = Hm.reduce(((mm, Hm) => mm + Pm(Hm).length), 0),
-               dm = Hm.filter((mm => Pm(mm).length > 0)).length,
-               xm = [...Fm(mm, "achievements_unlocked", Um), ...Fm(mm, "games_mastered", dm)],
-               Am = Pm(mm).flatMap((Hm => {
-                 const Um = mm.achievements[Hm].progress;
-                 return "achievement_xp" === (null === Um || void 0 === Um ? void 0 : Um.counter) ? [{
-                   id: Hm,
-                   target: Um.target
-                 }] : []
-               })).sort(((mm, Hm) => mm.target - Hm.target)),
-               Dm = Pm(mm).filter((mm => !xm.includes(mm) && !Am.some((Hm => Hm.id === mm))));
-             let hm = Lm(mm, Dm) + Hm.reduce(((mm, Hm) => mm + Lm(Hm)), 0),
-               bm = 0;
-             for (; bm < Am.length && Am[bm].target <= hm;) hm += (0, Bm.Z)(mm.achievements[Am[bm].id]), bm++;
- ... (18 more removed lines; see GitHub link above)
+         for (const [Om, gm] of Object.entries(nm)) cm[Om] = String(Math.round(gm));
+         return cm
+       }
+       sentNumbers(mm) {
+         if (null === this.sent) return {
+           sentAfterMs: Om,
+           iconsAhead: Om,
+           iconsAheadMs: Om,
+           iconsDrawn: Om,
+           otherPictures: Om
+         };
+         const {
+           atMs: xm,
+           iconsAhead: Qm,
+           iconsAheadLeft: am,
+           iconsAheadMs: Xm,
+ ... (13 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L925` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L532) · [Before (L925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L925)

```diff
-   45223: (mm, Hm, Um) => {
+   41985: (mm, xm, Qm) => {
```

#### 45. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L929-L948` → after: `L536-L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L536-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L536-L611) · [Before (L929-L948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/314.js#L929-L948)

```diff
-     var dm = Um(5127),
-       xm = Um(5132);
- 
-     function Am(mm, Hm) {
-       var Um, Am;
-       const Dm = (0, dm.m)(Hm),
-         Bm = Dm && mm.getAchievementSet(Dm.scope),
-         Pm = null === (Um = mm.getDefinition(Hm)) || void 0 === Um || null === (Am = Um.progress) || void 0 === Am ? void 0 : Am.counter;
-       return Bm && void 0 !== Pm ? (0, xm.X)(Bm, Pm).map((mm => (0, dm.h)(Bm.scope, mm))) : []
-     }
- 
-     function Dm(mm, Hm, Um) {
-       const dm = mm.indexOf(Hm);
-       return dm >= 0 && dm < mm.indexOf(Um) ? Um : Hm
-     }
- 
- ... (4 more removed lines; see GitHub link above)
+     const am = {
+       wait: function(mm) {
+         return new Promise((xm => {
+           setTimeout(xm, mm)
+         }))
+       },
+       stallMs: 2e4
+     };
+     class Xm {
+       constructor(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+           Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : am;
+         this.url = mm, this.options = xm, this.timing = Qm, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = mm
+       }
+       ready() {
+         if (null === this.fetched) {
+ ... (60 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/315.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/315.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b)

#### 1. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L4-L6` → after: `L4-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L4-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/315.js#L4-L41) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/315.js#L4-L6)

```diff
-   42488: (mm, Hm, Um) => {
-     function dm() {
-       return Um(42496)
+   41988: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       rasterNametag: () => nm
+     });
+     var am = Qm(41993),
+       Xm = Qm(41997),
+       Om = Qm(42078);
+     async function nm(mm) {
+       var xm;
+       await Om.l.load();
+       const Qm = {
+           name: mm.name,
+           info: null,
+           colour: null !== (xm = mm.nameColour) && void 0 !== xm ? xm : "default",
+           ranks: mm.ranks,
+           effects: [],
+ ... (22 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L9-L14` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L44-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/315.js#L44-L45) · [Before (L9-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/315.js#L9-L14)

```diff
-     function xm() {
-       return Um(42504)
-     }
- 
-     function Am(mm) {
-       return ["pl", "ru", "tr", "uk", "vi"].includes(mm)
+     function Xm(mm, xm) {
+       return mm.getContext("2d", xm)
```

#### 3. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L18-L19` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/315.js#L49) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/315.js#L18-L19)

```diff
-       h: () => dm,
-       l: () => xm
+       h: () => am
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/316.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/316.js` (77 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064)

#### 1. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L4)

```diff
-   42680: (mm, Hm, Um) => {
+   44848: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L6-L11` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L6) · [Before (L6-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L6-L11)

```diff
-       b: () => dm,
-       d: () => Fm,
-       g: () => Dm,
-       j: () => xm,
-       l: () => Bm,
-       m: () => Lm
+       d: () => gm
```

#### 3. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L13-L15` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L8-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L8-L26) · [Before (L13-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L13-L15)

```diff
-     class dm extends Error {
-       constructor() {
-         super(...arguments), this.name = "CoreCorruption"
+     var am = Qm(42447),
+       Xm = Qm(2720),
+       Om = Qm(5355);
+     const nm = 1e3;
+ 
+     function gm(mm) {
+       let xm;
+       const Qm = () => {
+           clearTimeout(xm);
+           const mm = (0, Om.v)(),
+             Qm = (0, am.h)(mm);
+           null !== Qm && (xm = setTimeout(gm, Math.min(Qm - mm + nm, Xm.c)))
+         },
+         gm = () => {
+           mm(), Qm()
+         },
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L20` → after: `L39-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L39-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L39-L50) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L20)

```diff
-       return mm instanceof RangeError && /call stack/i.test(mm.message) || mm instanceof Error && "InternalError" === mm.name && /recursion/i.test(mm.message)
+       const xm = new Map;
+       for (const am of mm) {
+         var Qm;
+         if (am) xm.set(am.currency, (null !== (Qm = xm.get(am.currency)) && void 0 !== Qm ? Qm : 0) + am.amount)
+       }
+       return [...xm].map((mm => {
+         let [xm, Qm] = mm;
+         return {
+           currency: xm,
+           amount: Qm
+         }
+       }))
```

#### 5. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L25-L26` → after: `L54-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L54-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L54-L74) · [Before (L25-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L25-L26)

```diff
-       var Hm;
-       return mm instanceof WebAssembly.RuntimeError || mm instanceof dm || xm(mm) && Am.test(null !== (Hm = mm.stack) && void 0 !== Hm ? Hm : "")
+       let xm = 0;
+       for (const Qm of mm.achClaims) xm += Qm.achXp;
+       return {
+         keys: mm.achClaims.map((mm => {
+           let {
+             achKey: xm
+           } = mm;
+           return xm
+         })),
+         xp: xm,
+         rewards: Xm(mm.achClaims.map((mm => {
+           let {
+             achReward: xm
+           } = mm;
+           return xm && {
+             currency: xm.achCurrency,
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L30-L43` → after: `L78-L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L78-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L78-L84) · [Before (L30-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L30-L43)

```diff
-       if (Dm(mm)) throw mm;
-       console.error(Hm, mm)
-     }
- 
-     function Pm(mm, Hm, Um, xm, Am) {
-       if (Hm % xm !== 0 || Hm + Um > mm.byteLength) throw new dm(`${Am}: ${Um} bytes at ${Hm}, ${xm}-aligned, outside ${mm.byteLength} bytes of memory`)
-     }
- 
-     function Lm(mm, Hm, Um, dm, xm) {
-       return 0 === Um ? null : (Pm(Hm, Um, dm * mm.BYTES_PER_ELEMENT, mm.BYTES_PER_ELEMENT, xm), new mm(Hm, Um, dm))
-     }
- 
-     function Fm(mm, Hm, Um, dm, xm) {
-       return 0 === Hm ? null : (Pm(mm, Hm, Um, dm, xm), new DataView(mm, Hm, Um))
+       const Qm = [mm.newLevel, xm.newLevel].filter((mm => null !== mm));
+       return {
+         keys: [...mm.keys, ...xm.keys],
+         xp: mm.xp + xm.xp,
+         rewards: Xm([...mm.rewards, ...xm.rewards]),
+         newLevel: 0 === Qm.length ? null : Math.max(...Qm)
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L46` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L87) · [Before (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L46)

```diff
-   42528: (mm, Hm, Um) => {
+   44807: (mm, xm, Qm) => {
```

#### 8. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L48-L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L89) · [Before (L48-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L48-L89)

```diff
-       e: () => MU,
-       h: () => aH,
-       k: () => cU,
-       n: () => jH,
-       p: () => rH,
-       s: () => SH,
-       w: () => aU,
-       x: () => vH,
-       z: () => cH,
-       C: () => sU,
-       D: () => LU,
-       G: () => FU,
-       I: () => IU,
-       M: () => RU,
-       Q: () => qU,
-       U: () => EH,
- ... (26 more removed lines; see GitHub link above)
+       c: () => Dm
```

#### 9. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L91-L354` → after: `L91-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L91-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L91-L133) · [Before (L91-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L91-L354)

```diff
-     var dm = Um(831),
-       xm = Um(483),
-       Am = Um(934),
-       Dm = Um(936),
-       Bm = Um(14),
-       Pm = Um(2342),
-       Lm = Um(1612),
-       Fm = Um(7607),
-       hm = Um(996),
-       bm = Um(992),
-       am = Um(6409),
-       km = Um(92),
-       Rm = Um(825),
-       lm = Um(843),
-       Im = Um(986),
-       Nm = Um(25),
- ... (248 more removed lines; see GitHub link above)
+     var am = Qm(5261),
+       Xm = Qm(5268),
+       Om = Qm(42432),
+       nm = Qm(42465),
+       gm = Qm(44811),
+       Ym = Qm(39912),
+       cm = Qm(42447),
+       Km = Qm(42005),
+       ym = Qm(44826),
+       em = Qm(5256);
+     class Fm {
+       constructor(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
+           am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, gm.e)(xm, "all");
+         this.record = mm, this.Xy = xm, this.isScopeUnlockable = Qm, this.releaseNow = am
+       }
+ ... (27 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L356` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L135) · [Before (L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L356)

```diff
-         null === (Dm = dm) || void 0 === Dm || Dm.destroy()
+         return mm === Xm._ && Xm.x.includes(xm) ? this.getDerivedCounters()[xm] : null !== (Qm = this.record.counters[(0, am.h)(mm, xm)]) && void 0 !== Qm ? Qm : 0
```

#### 11. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L358-L365` → after: `L137-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L137-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L137-L149) · [Before (L358-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L358-L365)

```diff
-     }
-     const UH = "oldIntelDrawCheck";
- 
-     function dH() {
-       try {
-         return new URLSearchParams(window.location.search).has(UH)
-       } catch {
-         return !1
+       getDerivedCounters() {
+         const {
+           shown: mm
+         } = this.release;
+         let xm = 0;
+         for (const am in this.record.unlocks) !am.startsWith(`${Xm._}/`) && mm.getDefinition(am) && xm++;
+         const Qm = mm.sets.filter((xm => xm !== mm.globalSet && this.isSetMastered(xm))).length;
+         return {
+           modes_played: this.record.modesPlayed.length,
+           achievements_unlocked: xm,
+           achievement_xp: this.getAchievementXp(),
+           games_mastered: Qm
+         }
```

#### 12. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L367-L396` → after: `L151-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L151-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L151-L158) · [Before (L367-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L367-L396)

```diff
-     }
-     async function xH(mm, Hm) {
-       const Um = navigator.gpu,
-         dm = void 0 === Um ? "error" : await HH(Um, Hm);
-       return mm && (0, jm.E)(dm, Hm), (0, jm.g)(dm), console.info(`Old Intel draw check: ${dm}.`), dm
-     }
-     var AH = Um(42572);
-     const DH = "bloxd-webgpuOffAfterLoss",
-       BH = "context:webgl",
-       PH = "probe:threw";
- 
-     function LH(mm) {
-       return mm.includes("Web page caused context loss and was blocked")
-     }
- 
-     function FH(mm) {
- ... (14 more removed lines; see GitHub link above)
+       getShownDerivedCounters() {
+         const mm = this.getDerivedCounters(),
+           xm = {};
+         for (const Qm of Xm.x) {
+           const Om = (0, am.h)(Xm._, Qm);
+           this.release.isCounterShown(Om) && (xm[Om] = mm[Qm])
+         }
+         return xm
```

#### 13. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L398-L418` → after: `L160-L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L160-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L160-L168) · [Before (L398-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L398-L418)

```diff
-       return Hm
-     }
- 
-     function bH(mm) {
-       let Hm;
-       try {
-         Hm = mm.getContext("webgl", {
-           powerPreference: Zm.d
-         })
-       } catch {
-         Hm = null
-       }
-       if (null === Hm) return null;
-       let Um = null;
-       try {
-         const mm = Hm.getParameter(Hm.MAX_TEXTURE_SIZE);
- ... (5 more removed lines; see GitHub link above)
+       getAchievementXp() {
+         let mm = 0;
+         for (const xm in this.record.claims) {
+           const Qm = this.Xy.getDefinition(xm);
+           Qm && this.isUnlocked(xm) && (mm += (0, Xm.X)(Qm))
+         }
+         return mm
+       }
+       getPlayXp() {
```

#### 14. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L420-L474` → after: `L170-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L170-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L170-L193) · [Before (L420-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L420-L474)

```diff
-         null === (dm = Hm.getExtension("WEBGL_lose_context")) || void 0 === dm || dm.loseContext()
-       } catch {}
-       return Um
-     }
-     const aH = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
-       kH = "mali_valhall",
-       RH = "mali_bifrost",
-       lH = "adreno_6",
-       IH = new Map([
-         ["intel_gen11", "gen11_low_webgl2"],
-         ["intel_xe_lp", "n100_webgl2"]
-       ]);
-     const NH = new Set(["nvidia_pre_turing"]),
-       sH = new Set(["intel_gen7_8"]),
-       pH = new Set(["intel_gen11"]);
- 
- ... (39 more removed lines; see GitHub link above)
+         return Math.floor(null !== (mm = this.record.counters[am.d]) && void 0 !== mm ? mm : 0) * Ym.c
+       }
+       getXp() {
+         return this.getPlayXp() + this.getAchievementXp()
+       }
+       getLevel() {
+         return (0, Km.n)(this.getXp())
+       }
+       isSetMastered(mm) {
+         const xm = (0, Xm.Y)(mm);
+         return (0, Xm.Y)(mm, Number.POSITIVE_INFINITY).length > 0 && xm.length > 0 && xm.every((xm => this.isUnlocked((0, am.h)(mm.scope, xm))))
+       }
+       applyIncrement(mm, xm, Qm, am) {
+         const Xm = this.addToSum(mm, xm, Qm);
+         return Xm ? this.unlockReachedTargets(Xm, xm, am) : []
+       }
+ ... (8 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L476-L528` → after: `L195-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L195-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L195-L238) · [Before (L476-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L476-L528)

```diff
-         let Um = !1,
-           xm = null;
-         const Bm = function(mm, Hm, Um) {
-           const dm = Hm.architecture.toLowerCase(),
-             xm = mm => "" === dm || mm.includes(dm);
-           if ("windows" !== mm || "amd" !== (0, km.normaliseGpuVendor)(Hm.vendor) || ![...Mm.d.values()].some(xm)) return !1;
-           const Dm = Um(),
-             Bm = null === Dm ? void 0 : (0, Am.l)(Dm.renderer),
-             Pm = void 0 === Bm ? void 0 : Mm.d.get(Bm);
-           return void 0 !== Pm && xm(Pm)
-         }(null !== (Hm = (0, km.pageOperatingSystem)()) && void 0 !== Hm ? Hm : "other", mm, (() => {
-           var mm;
-           return Um = !0, xm = null !== (mm = (0, Zm.o)()) && void 0 !== mm ? mm : (0, Zm.C)(), xm
-         }));
-         if ((0, Mm.s)(Bm, Um ? function(mm, Hm, Um) {
-             const dm = null === Um ? "unknown" : (0, Mm.h)(Um.renderer);
- ... (37 more removed lines; see GitHub link above)
+         return this.raiseCounter(null !== (Xm = this.getStoredCounterSet(mm, xm, "sum")) && void 0 !== Xm ? Xm : this.getStoredCounterSet(mm, xm, "max"), mm, xm, Qm, am)
+       }
+       raiseCounter(mm, xm, Qm, Xm, Om) {
+         var nm;
+         if (!mm || !(Number.isSafeInteger(Xm) && Xm >= 0)) return console.warn(`Ignored achievement counter ${xm}/${Qm} raised to ${Xm}`), [];
+         const gm = (0, am.h)(xm, Qm);
+         return Xm <= (null !== (nm = this.record.counters[gm]) && void 0 !== nm ? nm : 0) ? [] : (this.record.counters[gm] = Xm, this.unlockReachedTargets(mm, Qm, Om))
+       }
+       unlock(mm, xm, Qm) {
+         return this.unlockWithoutMeta(mm, xm, Qm) ? [(0, am.h)(mm, xm), ...this.evaluateDerivedUnlocks(Qm)] : []
+       }
+       unlockWithoutMeta(mm, xm, Qm) {
+         const Om = (0, am.h)(mm, xm),
+           nm = this.Xy.getDefinition(Om);
+         return !nm || nm.progress || (0, Xm.cb)(nm, 1e3 * Qm) ? (console.warn(`Ignored direct unlock of achievement ${Om}`), !1) : !(this.isUnlocked(Om) || !this.isScopeUnlockable(mm)) && (this.record.unlocks[Om] = Qm, !0)
+       }
+ ... (28 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L530-L551` → after: `L240-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L240-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L240-L252) · [Before (L530-L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L530-L551)

```diff
-           try {
-             var xm;
-             null === (xm = Hm.getExtension("WEBGL_lose_context")) || void 0 === xm || xm.loseContext()
-           } catch {}
-           return dm
-         }(document.createElement("canvas")),
-         webgl1First: () => JH((() => qH((0, km.getOperatingSystem)(), Zm.C))),
-         offAfterLoss: mm => JH((() => mm ? (0, sm.K)() : Bm.d.isWebGpuOffAfterLoss())),
-         fewWasmMemories: tm.c,
-         firefox148: Xm.e,
-         winOldChromium: () => qm.m,
-         oldIntelDriver: mm => JH((() => (0, pm.c)(mm))),
-         intelGen9: mm => JH((() => (0, pm.o)(mm))),
-         storeIntelGen9Verdict: mm => {
-           Nm.f.setItem(pm.F, mm)
-         },
- ... (6 more removed lines; see GitHub link above)
+         }))
+       }
+       claimWithoutMeta(mm, xm) {
+         const Qm = (0, am.m)(mm);
+         return !!(Qm && this.isClaimable(mm, 1e3 * xm) && this.isScopeUnlockable(Qm.scope)) && (this.record.claims[mm] = xm, !0)
+       }
+       getClaimSteps(mm) {
+         const xm = mm.map((mm => this.Xy.getDefinition(mm))),
+           Qm = xm.map((mm => mm ? (0, Xm.X)(mm) : 0));
+         let am = this.getXp();
+         for (const Xm of Qm) am -= Xm;
+         let Om = (0, Km.n)(am).level;
+         return mm.map(((mm, Xm) => {
```

#### 17. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L553-L604` → after: `L254-L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L254-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L254-L263) · [Before (L553-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L553-L604)

```diff
-           const Um = (0, Dm.i)(mm.vendor, mm.architecture);
-           return MH(null !== (Hm = (0, km.pageOperatingSystem)()) && void 0 !== Hm ? Hm : "other", Um) || "vega_webgl2" === tH(mm)
-         },
-         storeWebGlDefaultFamilyVerdict: mm => {
-           Nm.f.setItem(pm.O, mm);
-           const Hm = JH((() => {
-             const Hm = (0, km.pageOperatingSystem)();
-             if ("chrome_os" !== Hm && "windows" !== Hm) return !1;
-             const Um = Nm.f.getItem(pm.C);
-             if ("windows" === Hm && !Qm.c.has(Um)) return !1;
-             const dm = (0, Zm.k)();
-             return (0, Qm.e)({
-               gpuClass: (0, Am.j)(),
-               webGpuSettingOn: !0 === Nm.f.getItem(xm.Uc),
-               classVerdict: Um,
-               classVerdictOnWebGl: (0, qm.c)(Um),
- ... (36 more removed lines; see GitHub link above)
+           am += Qm[Xm];
+           const gm = (0, Km.n)(am).level,
+             Ym = xm[Xm],
+             ym = {
+               key: mm,
+               xp: Ym ? (0, cm.f)(Ym, 1e3 * (null !== (nm = this.record.claims[mm]) && void 0 !== nm ? nm : 0)) : 0,
+               newLevel: gm > Om ? gm : null
+             };
+           return Om = gm, ym
+         }))
```

#### 18. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L606-L640` → after: `L265-L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L265-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L265-L268) · [Before (L606-L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L606-L640)

```diff
-     }
- 
-     function ZH() {
-       var mm, Hm;
-       return null !== (mm = null === (Hm = oH(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === Hm ? void 0 : Hm.asked) && void 0 !== mm ? mm : null
-     }
-     let CH = null;
- 
-     function nH() {
-       return CH
-     }
- 
-     function oH() {
-       let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       if ((0, Pm.q)("render") && "webgl1" === (0, Pm.n)("renderer")) return {
-         asked: "webgl1",
- ... (19 more removed lines; see GitHub link above)
+       setShowcase(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+         const Qm = mm.length <= nm.g && new Set(mm).size === mm.length && mm.every((mm => this.isUnlocked(mm) && null !== this.Xy.getDefinition(mm) && this.release.isKeyShown(mm)));
+         return Qm && (this.record.showcase = [...mm], this.record.showcaseChosenAt = Math.max(xm, this.record.showcaseChosenAt + 1)), Qm
```

#### 19. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L642-L649` → after: `L270-L272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L270-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L270-L272) · [Before (L642-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L642-L649)

```diff
-       return null
-     }
- 
-     function zH(mm) {
-       try {
-         return mm()
-       } catch {
-         return null
+       unlockStoredTargets(mm, xm) {
+         const Qm = this.Xy.getAchievementSet(mm);
+         return Qm ? Object.keys(Qm.counters).flatMap((mm => "derived" === (0, Xm.B)(Qm, mm) ? [] : this.unlockReachedTargets(Qm, mm, xm))) : []
```

#### 20. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L651-L657` → after: `L274-L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L274-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L274-L299) · [Before (L651-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L651-L657)

```diff
-     }
- 
-     function JH(mm) {
-       try {
-         return mm()
-       } catch {
-         return !1
+       getStoredCounterSet(mm, xm, Qm) {
+         const am = this.Xy.getAchievementSet(mm);
+         return am && Object.hasOwn(am.counters, xm) && (0, Xm.B)(am, xm) === Qm ? am : null
+       }
+       addToSum(mm, xm, Qm) {
+         var Xm;
+         const Om = this.getStoredCounterSet(mm, xm, "sum");
+         if (!Om || ! function(mm) {
+             return Number.isSafeInteger(mm) && mm > 0
+           }(Qm)) return console.warn(`Ignored achievement increment of ${mm}/${xm} by ${Qm}`), null;
+         const nm = (0, am.h)(mm, xm);
+         return this.record.counters[nm] = (null !== (Xm = this.record.counters[nm]) && void 0 !== Xm ? Xm : 0) + Qm, Om
+       }
+       unlockReachedTargets(mm, xm, Qm) {
+         const Xm = this.unlockTargetsAt(mm, xm, this.record.counters[(0, am.h)(mm.scope, xm)], Qm);
+         return Xm.length > 0 ? [...Xm, ...this.evaluateDerivedUnlocks(Qm)] : []
+ ... (10 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L662-L733` → after: `L306-L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L306-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L306-L311) · [Before (L662-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L662-L733)

```diff
-       return "lite" === mm ? "webgpu" : "webgl2" === mm || "babylon" === mm ? "webgl" : null
-     }
- 
-     function TH(mm) {
-       return "none" === mm || "compatibility_mode" === mm
-     }
-     async function eH() {
-       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jH();
-       const Hm = await async function(mm) {
-         var Hm, Um, dm, xm, Am, Bm, Pm, Lm, Fm, hm;
-         const bm = gH(mm),
-           {
-             source: am
-           } = bm,
-           km = !bm.asked,
-           Rm = "gpu" in bm && bm.heldBack;
- ... (56 more removed lines; see GitHub link above)
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Om.f,
+         Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, bm.v)();
+       const am = {
+           ...(0, nm.j)(),
+           unlocks: {
+             ...mm.unlocks
```

#### 22. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L735-L737` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L313-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L313-L314) · [Before (L735-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L735-L737)

```diff
-           Tm = {
-             backend: "webgpu",
-             ...um
+           claims: {
+             ...mm.claims
```

#### 23. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L739-L745` → after: `L316-L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L316-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L316-L345) · [Before (L739-L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L739-L745)

```diff
-           em = !om || "check" !== tm && "passed" !== tm ? null : null === (Pm = null === (Lm = mm.drawsIndirect) || void 0 === Lm ? void 0 : Lm.call(mm, Tm, !0)) || void 0 === Pm || Pm,
-           Sm = "passed" === tm && !0 === em && !0 === (null === (Fm = mm.oldIntelPassDirect) || void 0 === Fm ? void 0 : Fm.call(mm)),
-           rm = om && ("check" === tm || Sm);
-         if (om && (rm || !0 === (null === (hm = mm.drawCheckAsked) || void 0 === hm ? void 0 : hm.call(mm)))) {
-           var gm, ym, Em, Vm;
-           const Hm = null === (gm = rm ? em : null === (ym = mm.drawsIndirect) || void 0 === ym ? void 0 : ym.call(mm, Tm, !1)) || void 0 === gm || gm;
-           if ("pass" !== (null !== (Em = await (null === (Vm = mm.oldIntelDrawCheck) || void 0 === Vm ? void 0 : Vm.call(mm, rm, Hm))) && void 0 !== Em ? Em : "error")) return Im("old_intel_selftest", Mm)
+           counters: {
+             ...mm.counters
+           }
+         },
+         Xm = (0, gm.e)(xm, mm.releasedScopes),
+         Ym = new Fm(am, xm, void 0, Xm),
+         cm = {
+           ...mm.counters
+         };
+       for (const [Om, nm] of Object.entries(Ym.getShownDerivedCounters())) Om !== Vm && (cm[Om] = nm);
+       const Km = Ym.getClaimableKeys(Qm);
+       return {
+         hasRecord: mm.hasRecord,
+         releasedScopes: mm.releasedScopes,
+         shown: Xm.shown,
+         scopes: [...mm.scopes],
+ ... (14 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L771-L827` → after: `L349-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L349-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L349-L380) · [Before (L771-L827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L771-L827)

```diff
- 
-     function SH(mm, Hm, Um) {
-       let {
-         intelGen9: dm,
-         webGlArm: xm,
-         webGlDefaultFamily: Am
-       } = Hm;
-       return "default" !== mm ? null : dm && Um.intelGen9OnWebGl() ? "intel_gen9" : null !== xm && Um.gpuClassOnWebGl(xm) ? "gpu_class_webgl" : Am ? "gpu_wasm_arm" : null
-     }
- 
-     function rH(mm, Hm) {
-       let {
-         source: Um
-       } = Hm;
-       return "pack" === Um || "claim" === Um ? void 0 : (0, rm.j)(Um, mm.defaultCompatibility)
-     }
- ... (41 more removed lines; see GitHub link above)
+   },
+   44834: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       AchievementClientState: () => Pm,
+       achievementClientState: () => Am
+     });
+     var am = Qm(123),
+       Xm = Qm(23),
+       Om = Qm(42432),
+       nm = Qm(42916),
+       gm = Qm(42465),
+       Ym = Qm(5261),
+       cm = Qm(44826),
+       Km = Qm(44819),
+       ym = Qm(44843),
+       em = Qm(44848),
+ ... (16 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L829-L839` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L382-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L382-L383) · [Before (L829-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L829-L839)

```diff
-     }
-     let yH = !1;
-     async function EH(mm) {
-       let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jH();
-       if (null === mm) return null;
-       const Um = await eH(Hm);
-       yH = !("missing" in Um) && "webgpu" === Um.backend && "claim" === Um.source, (0, Km.h)(!("missing" in Um) && "webgpu" === Um.backend);
-       const dm = (0, Zm.o)();
-       return "missing" in Um || "webgpu" === Um.backend ? (0, Mm.y)() : null !== dm && (0, Mm.q)(dm.renderer), "missing" in Um ? Um : {
-         ...Um,
-         load: mm[Um.backend]
+       emit(mm) {
+         0 === this.listeners.size ? this.held.push(mm) : this.tell(mm)
```

#### 26. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L841-L864` → after: `L385-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L385-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L385-L389) · [Before (L841-L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L841-L864)

```diff
-     }
- 
-     function VH(mm, Hm, Um) {
-       var dm;
-       return "webgpu" === mm.backend && (null !== (dm = PU(mm, Hm, "indirectDraws", "off", "on")) && void 0 !== dm ? dm : WH(mm, Um))
-     }
- 
-     function WH(mm, Hm) {
-       return "vega_webgpu_no_indirect" === mm.vegaArm || (!(null === mm.adapter || !(0, pm.v)(mm.adapter, Hm) || "gen9_no_indirect" !== Rm.d.intel_gen9_indirect_v1) || (!(null === mm.adapter || !(0, pm.r)(mm.adapter, Hm)) || null))
-     }
-     async function OH(mm, Hm) {
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jH().gpu,
-         dm = arguments.length > 3 ? arguments[3] : void 0;
-       const xm = VH(mm, Hm, dm);
-       if (null !== xm) return xm;
-       if (null === Um) return !1;
- ... (8 more removed lines; see GitHub link above)
+       dropHeld() {
+         this.held = []
+       }
+       tell(mm) {
+         for (const xm of this.listeners) xm(mm)
```

#### 27. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L867-L917` → after: `L392-L395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L392-L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L392-L395) · [Before (L867-L917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L867-L917)

```diff
- 
-     function fH(mm, Hm, Um) {
-       let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, km.pageOperatingSystem)();
-       if ("webgpu" !== mm.backend) return !1;
-       const xm = PU(mm, Hm, "terrainFetch", "texture", "storage");
-       return null !== xm ? xm : null !== mm.adapter && ((0, pm.k)(mm.adapter, Um) || (0, pm.g)(mm.adapter, dm))
-     }
- 
-     function GH(mm, Hm) {
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, km.pageOperatingSystem)();
-       if ("webgpu" !== mm.backend) return !1;
-       const dm = PU(mm, Hm, "terrainSlots", "offset", "instance");
-       return null !== dm ? dm : null !== mm.adapter && null !== Um && (0, pm.e)(mm.adapter, Um)
-     }
- 
-     function wH(mm, Hm) {
- ... (35 more removed lines; see GitHub link above)
+     class Pm {
+       constructor(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Om.f;
+         this.sender = mm, this.Xy = xm, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new um, this.backfills = new um, this.claimed = new um, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(tm())
```

#### 28. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L919-L920` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L397-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L397-L398) · [Before (L919-L920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L919-L920)

```diff
-       if ("webgpu" === mm.backend) {
-         return (!0 === PU(mm, Hm, "gpuWorkDoneTrim", "on", "off") ? Sm.l : 0) | ("vega_webgpu_pacing" === mm.vegaArm ? Sm.r : 0)
+       getSnapshot() {
+         return this.snapshot
```

#### 29. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L922-L978` → after: `L400-L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L400-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L400-L405) · [Before (L922-L978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L922-L978)

```diff
-       return 0
-     }
- 
-     function xU(mm, Hm) {
-       if ("webgl1" !== mm.backend) return 0;
-       const Um = PU(mm, Hm, "slowLinks", "on", "off");
-       return null === Um ? 0 : Um ? Sm.w : Sm.u
-     }
- 
-     function AU(mm, Hm) {
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, km.pageOperatingSystem)();
-       if ("webgl" !== mm.backend) return 0;
-       const dm = PU(mm, Hm, "vaoPool", "1", "0");
-       if (!(null !== dm && void 0 !== dm ? dm : "ios" === Um)) return 0;
-       const xm = !0 === PU(mm, Hm, "vaoPoolSize", "256", "64");
-       return Sm.y | (xm ? Sm.x : 0)
- ... (41 more removed lines; see GitHub link above)
+       subscribe(mm) {
+         return this.listeners.add(mm), this.stopWatchingClaimXp ??= (0, em.d)((() => {
+           this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
+         })), () => {
+           var xm;
+           (this.listeners.delete(mm), 0 === this.listeners.size) && (null === (xm = this.stopWatchingClaimXp) || void 0 === xm || xm.call(this), this.stopWatchingClaimXp = null)
```

#### 30. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L996-L1045` → after: `L408-L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L408-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L408-L409) · [Before (L996-L1045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L996-L1045)

```diff
-     }
- 
-     function RU(mm) {
-       return !!IU(mm) || mm instanceof Error && !(mm instanceof WebAssembly.RuntimeError) && mm.message.startsWith(`${nm.I.RenderSurfaceUnusable}:`)
-     }
-     const lU = /^GPU(?:CommandEncoder\.(?:beginRenderPass|beginComputePass|finish)|RenderBundleEncoder\.finish|Texture\.createView): Unable to /;
- 
-     function IU(mm) {
-       const Hm = mm instanceof Jm.d ? mm.trap : mm,
-         {
-           name: Um,
-           message: dm
-         } = null !== Hm && void 0 !== Hm ? Hm : {};
-       return "InvalidStateError" === Um && "string" === typeof dm && (dm.startsWith("GPUDevice.") || lU.test(dm))
-     }
- 
- ... (34 more removed lines; see GitHub link above)
+       onUnlock(mm) {
+         return this.unlocks.subscribe(mm)
```

#### 31. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1047-L1054` → after: `L411-L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L411-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L411-L412) · [Before (L1047-L1054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1047-L1054)

```diff
-     }
-     async function cU(mm, Hm, Um, dm, xm, Am) {
-       if ("function" !== typeof mm.kmm) throw new Error("this core has no set_renderer");
-       const Dm = await qU(Hm, MU, Um, xm, dm, Am);
-       try {
-         mm.kmm(Dm)
-       } catch (Bm) {
-         throw vU(Dm), Bm
+       onBackfill(mm) {
+         return this.backfills.subscribe(mm)
```

#### 32. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1056-L1080` → after: `L414-L415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L414-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L414-L415) · [Before (L1056-L1080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1056-L1080)

```diff
-     }
- 
-     function vU(mm) {
-       try {
-         mm.free()
-       } catch {}
-     }
-   },
-   42722: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => dm,
-       d: () => Im,
-       h: () => Rm,
-       l: () => lm,
-       n: () => bm,
-       q: () => am,
- ... (9 more removed lines; see GitHub link above)
+       onClaimed(mm) {
+         return this.claimed.subscribe(mm)
```

#### 33. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1082-L1093` → after: `L417-L419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L417-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L417-L419) · [Before (L1082-L1093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1082-L1093)

```diff
-     }
-     let xm = null,
-       Am = null,
-       Dm = null;
-     const Bm = [];
-     let Pm = null;
- 
-     function Lm(mm, Hm) {
-       try {
-         mm(Hm)
-       } catch (Um) {
-         console.error("[bloxd-wasm-client] the game chunk's listener failed", Um)
+       setRequestSender(mm) {
+         const xm = this.sender;
+         return this.sender = mm, xm
```

#### 34. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1095-L1108` → after: `L421-L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L421-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L421-L444) · [Before (L1095-L1108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1095-L1108)

```diff
-     }
- 
-     function Fm() {
-       return Pm
-     }
- 
-     function hm(mm) {
-       null === Pm ? Bm.push(mm) : Lm(mm, Pm)
-     }
- 
-     function bm(mm) {
-       return xm ??= Promise.all([Um.e(102), Um.e(139), Um.e(227), Um.e(106), Um.e(265), Um.e(308), Um.e(166), Um.e(291), Um.e(136), Um.e(347), Um.e(348), Um.e(312), Um.e(111), Um.e(113), Um.e(290), Um.e(170), Um.e(269), Um.e(60), Um.e(127), Um.e(349), Um.e(335), Um.e(322), Um.e(3 … [truncated]
-         Hm.loadAudio(mm), Pm = Hm;
-         for (const mm of Bm.splice(0)) Lm(mm, Hm);
+       applyServerMessage(mm) {
+         const xm = (0, nm.h)(mm);
+         xm && this.apply(xm)
+       }
+       setShowcase(mm) {
+         return mm.length <= gm.g && new Set(mm).size === mm.length && mm.every((mm => Object.hasOwn(this.snapshot.unlocks, mm) && null !== this.snapshot.shown.getDefinition(mm))) && this.sendShown({
+           achKind: "setShowcase",
+           achKeys: [...mm]
+         }, {
+           ...this.snapshot,
+           showcase: [...mm]
+         })
+       }
+       claim(mm) {
+         const xm = [...new Set(mm)].filter((mm => this.snapshot.claimable.includes(mm)));
+         let Qm = !1;
+ ... (8 more added lines; see GitHub link above)
```
