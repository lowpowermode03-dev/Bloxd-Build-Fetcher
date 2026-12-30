# Changed — Bundle Modifications Report (Part 019 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `19 / 182` (**297** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/281.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/281.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696)

#### 37. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L531-L535` → after: `L1090-L1095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1090-L1095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L1090-L1095) · [Before (L531-L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/281.js#L531-L535)

```diff
-     }
-     const Im = new class {
-       constructor() {
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Pm.l.subscribe("appManagerUpdated|soundVolume", (mm => {
-           for (const Hm of Object.values(this.stereoSounds)) Hm.setGlobalVolume(mm)
+       failedSince(mm) {
+         return [...this.unsaved.values()].some((xm => xm > mm))
+       }
+       whenSaved() {
+         return null === this.timer ? this.inFlight : new Promise((mm => {
+           this.heldWaiters.push(mm)
```

#### 38. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L538-L563` → after: `L1098-L1106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1098-L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L1098-L1106) · [Before (L538-L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/281.js#L538-L563)

```diff
-       play(mm, Hm) {
-         const Um = this.loadSound(this.stereoSounds, mm).play();
-         return Um.setRelativeVolume(Hm), Um
-       }
-       preload(mm) {
-         const Hm = (0, dm.m)(mm) ? [mm] : (0, dm.y)(mm);
-         if (0 === Hm.length) throw new Error(`Invalid sound name ${mm} (no sound has it or starts with it)`);
-         for (const Um of Hm) this.loadSound(this.stereoSounds, Um)
-       }
-       preloadAtIdle(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bm.g;
-         const Um = mm.filter((mm => !this.idlePreloads.has(mm)));
-         for (const xm of Um) this.idlePreloads.add(xm);
-         const dm = this.idlePreloadGeneration;
-         (0, hm.e)(Um, {
-           ...Hm,
- ... (10 more removed lines; see GitHub link above)
+     };
+ 
+     function nm() {
+       const mm = Om.sendCount;
+       return {
+         whenSaved: async () => {
+           const xm = await Om.whenSaved();
+           return Om.failedSince(mm) ? "failed" : xm ? "saved" : "unsaved"
+         }
```

#### 39. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L565` → after: `L1108-L1149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1108-L1149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L1108-L1149) · [Before (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/281.js#L565)

```diff
-       loadSound(mm, Hm) {
+     }
+ 
+     function gm(mm, xm) {
+       for (const [Qm, am] of xm) mm.setPlayerCosmetics(Qm, am);
+       if (null === am.gameBridge.latest("connectedGame").websocketUrl) Om.save(mm, xm);
+       else
+         for (const [Qm, Xm] of xm) am.gameBridge.send("updateMyCosmetic", {
+           CQ: Qm,
+           RQ: Xm
+         })
+     }
+   },
+   39722: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Vm,
+       d: () => ym,
+ ... (26 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L567-L571` → after: `L1151-L1172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1151-L1172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L1151-L1172) · [Before (L567-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/281.js#L567-L571)

```diff
-         if (Um) return Um;
-         const xm = this.makeSound(mm, Hm);
-         for (const Dm of null !== (Am = (0, dm.q)(Hm)) && void 0 !== Am ? Am : []) {
-           var Am;
-           mm[Dm] || this.makeSound(mm, Dm)
+         void 0 !== Xm && xm(am, Xm) && (Qm[am] = Xm)
+       }
+       return Qm
+     }
+ 
+     function bm(mm, xm) {
+       return null === Km || (0, nm.C)(mm) !== Xm.r.CUSTOMISATION || Km.account !== xm ? null : Km
+     }
+ 
+     function Vm(mm) {
+       const xm = bm(Om.e.get("menuStack"), mm.whamm);
+       if (null === xm) return null;
+       const Qm = function(mm, xm, Qm, am, Xm) {
+         const Om = {},
+           nm = {};
+         let gm = !1,
+ ... (6 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L575-L578` → after: `L1256-L1268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1256-L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L1256-L1268) · [Before (L575-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/281.js#L575-L578)

```diff
-       makeSound(mm, Hm) {
-         (0, am.i)(Hm);
-         const Um = new lm(Hm, Lm.d.get("soundVolume"));
-         return mm[Hm] = Um, Um
+ 
+       function tm(mm, xm, Qm) {
+         let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : nm;
+         const gm = Km.current,
+           Ym = gm.scrollTop,
+           cm = mm();
+         gm.scrollTop = cm, ym.current = xm ? cm : gm.scrollTop;
+         const em = gm.scrollTop === Ym ? am + 1 : 0;
+         if (Xm <= 1 || em > Om && (!xm || Math.abs(gm.scrollTop - cm) < 1)) return Vm.current = null, void Qm();
+         Vm.current = requestAnimationFrame((() => {
+           tm(mm, xm, Qm, em, Xm - 1)
+         }))
```

#### 42. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L580-L581` → after: `L1270-L1282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1270-L1282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L1270-L1282) · [Before (L580-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/281.js#L580-L581)

```diff
-       freeSoundsAfterGame() {
-         (0, km.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+ 
+       function Jm() {
+         if (null !== Vm.current) return;
+         const xm = Km.current;
+         ym.current = xm.scrollTop;
+         const am = xm.getBoundingClientRect().top,
+           Om = xm.scrollTop + xm.clientHeight >= xm.scrollHeight - 2;
+         let nm = mm[0];
+         for (const Qm of mm) {
+           const mm = Fm.current.get(Qm);
+           mm && (Om || mm.getBoundingClientRect().top <= am + Xm) && (nm = Qm)
+         }
+         nm !== bm.current && (bm.current = nm, Qm(nm))
```

#### 43. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L583-L584` → after: `L1284-L1327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R1284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L1284-L1327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/281.js#L1284-L1327) · [Before (L583-L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/281.js#L583-L584)

```diff
-       freeSounds() {
-         for (const [mm, Hm] of Object.entries(this.stereoSounds)) !Fm.c.has((0, dm.i)(mm)) && Hm.loaded() && (Hm.unloadOnceIdle(), delete this.stereoSounds[mm])
+       return (0, am.useEffect)((() => {
+         if (gm) return;
+         const mm = new Map;
+         for (const [Qm, am] of Fm.current) mm.set(am, Qm);
+         const xm = new IntersectionObserver((xm => {
+           const Qm = xm.filter((mm => mm.isIntersecting));
+           Qm.length > 0 && um((xm => {
+             const am = new Set(xm);
+             for (const Xm of Qm) am.add(mm.get(Xm.target));
+             return am
+           }))
+         }), {
+           root: Km.current,
+           rootMargin: "100% 0px"
+         });
+         for (const Qm of mm.keys()) xm.observe(Qm);
+ ... (28 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/282.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/282.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8)

#### 1. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L4-L8) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/282.js#L4-L7)

```diff
-   39760: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       soundManager: () => Im,
-       soundVolumes: () => Rm
+   39926: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Jm,
+       g: () => Am,
+       j: () => tm
```

#### 2. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L9-L20` → after: `L10-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L10-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L10-L145) · [Before (L9-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/282.js#L9-L20)

```diff
-     var dm = Um(14223),
-       xm = Um(8652),
-       Am = Um(14212),
-       Dm = Um(39766),
-       Bm = Um(39786),
-       Pm = Um(17),
-       Lm = Um(14),
-       Fm = Um(39775),
-       hm = Um(14225),
-       bm = Um(14233),
-       am = Um(14215),
-       km = Um(39778);
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(2062),
+       nm = Qm(414),
+       gm = Qm(4953),
+       Ym = Qm(1469),
+       cm = Qm(2798),
+       Km = Qm(1934),
+       ym = Qm(2895),
+       em = Qm(4068),
+       Fm = Qm(4131),
+       bm = Qm(5557),
+       Vm = Qm(4841),
+       Dm = Qm(5799),
+       um = Qm(6176),
+       Pm = Qm(1375);
+ ... (120 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L22-L26` → after: `L147-L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L147-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L147-L151) · [Before (L22-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/282.js#L22-L26)

```diff
-       gunHeadshot: .96,
-       bulletShellBounce: .18,
-       firstPersonReload: .24,
-       thirdPersonReload: .08,
-       gunShot: .4
+       "Tier 1": 1,
+       "Tier 2": 2,
+       "Tier 3": 3,
+       "Tier 4": 4,
+       "Tier 5": 5
```

#### 4. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L28-L33` → after: `L153-L1191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L153-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L153-L1191) · [Before (L28-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/282.js#L28-L33)

```diff
-     class lm {
-       constructor(mm, Hm) {
-         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Bm.h, this._volumeMultiplier.setMultiplierType("globalVolume", Hm), this._howl = (0, Dm.countDecodesAs)(new xm.Howl({
-           src: [...(0, dm.u)(mm).src],
-           pool: 15
-         }), "sound")
+     var km = Qm(39737);
+     const om = 10,
+       Sm = 20,
+       Tm = 45,
+       rm = 60,
+       dm = 80,
+       sm = {
+         common: [{
+           item: "Cooked Porkchop",
+           amount: 32
+         }, {
+           item: "Steak",
+           amount: 32
+         }, {
+           item: "Block of Coal",
+           amount: 8
+ ... (1023 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L35-L41` → after: `L1193-L1222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1193-L1222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L1193-L1222) · [Before (L35-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/282.js#L35-L41)

```diff
-       play() {
-         const mm = this._howl.play(Am.e);
-         (0, Am.i)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), mm);
-         const Hm = {
-           stop: () => {
-             var Um;
-             return null === (Um = this.liveHowl()) || void 0 === Um || Um.stop(mm), Hm
+     }
+ 
+     function Fx(mm) {
+       return void 0 !== mm && !((xm = mm).endsWith("_none") || xm === Ym.f);
+       var xm
+     }
+ 
+     function bx(mm) {
+       let {
+         outfit: xm,
+         fallback: Qm
+       } = mm;
+       const {
+         userContext: Xm
+       } = (0, tm.d)(), Om = (0, am.useRef)(null), {
+         previewEmote: nm,
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L43-L45` → after: `L1224-L1225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1224-L1225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L1224-L1225) · [Before (L43-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/282.js#L43-L45)

```diff
-           fade: (Um, dm, xm) => {
-             var Am;
-             return null === (Am = this.liveHowl()) || void 0 === Am || Am.fade(Um, dm, xm, mm), Hm
+           onDrawn: () => {
+             null !== ym && Ym(ym)
```

#### 7. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L47-L49` → after: `L1227-L1333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1227-L1333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L1227-L1333) · [Before (L47-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/282.js#L47-L49)

```diff
-           rate: Um => {
-             var dm;
-             return null === (dm = this.liveHowl()) || void 0 === dm || dm.rate(Um, mm), Hm
+           onSetupFailed: () => {
+             Km(!0)
+           }
+         })
+       })
+     }
+   },
+   39924: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => em,
+       e: () => Fm
+     });
+     Qm(6185);
+     var am = Qm(54),
+       Xm = Qm(1969),
+       Om = Qm(5522),
+ ... (91 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L51-L68` → after: `L1335-L1343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1335-L1343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L1335-L1343) · [Before (L51-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/282.js#L51-L68)

```diff
-           setRelativeVolume: Um => {
-             if (Um > 1) throw new Error("Volume should be <= 1");
-             const dm = Lm.d.get("soundOnFromAd") ? Um : 0,
-               xm = this.liveHowl();
-             return xm && (0, Am.i)(xm, Math.min(1, dm * this._volumeMultiplier.getTotalMultipliedVal()), mm), Hm
-           }
-         };
-         return Hm
-       }
-       liveHowl() {
-         return this._unloaded ? null : this._howl
-       }
-       loaded() {
-         return "loaded" === this._howl.state()
-       }
-       unloadOnceIdle() {
- ... (2 more removed lines; see GitHub link above)
+           Om = this.heldWaiters;
+         this.heldWaiters = [];
+         const nm = Xm.b.updateCosmetics(mm, xm).then((() => (am(!0), !0)), (mm => (console.error("Failed to update cosmetics", mm), am(!1), !1))),
+           gm = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
+         this.sendsInFlight++, this.inFlight = Promise.all([gm, nm]).then((mm => {
+           let [xm, Qm] = mm;
+           return this.sendsInFlight--, xm && Qm
+         })), this.inFlight.then((mm => {
+           for (const xm of Om) xm(mm)
```

#### 9. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L71-L72` → after: `L1346-L1347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1346-L1347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L1346-L1347) · [Before (L71-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/282.js#L71-L72)

```diff
-       setGlobalVolume(mm) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", mm), this._howl.volume(mm)
+       get sendCount() {
+         return this.sends
```

#### 10. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L74-L78` → after: `L1349-L1354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1349-L1354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L1349-L1354) · [Before (L74-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/282.js#L74-L78)

```diff
-     }
-     const Im = new class {
-       constructor() {
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Pm.l.subscribe("appManagerUpdated|soundVolume", (mm => {
-           for (const Hm of Object.values(this.stereoSounds)) Hm.setGlobalVolume(mm)
+       failedSince(mm) {
+         return [...this.unsaved.values()].some((xm => xm > mm))
+       }
+       whenSaved() {
+         return null === this.timer ? this.inFlight : new Promise((mm => {
+           this.heldWaiters.push(mm)
```

#### 11. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L81-L83` → after: `L1357-L1365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1357-L1365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L1357-L1365) · [Before (L81-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/282.js#L81-L83)

```diff
-       play(mm, Hm) {
-         const Um = this.loadSound(this.stereoSounds, mm).play();
-         return Um.setRelativeVolume(Hm), Um
+     };
+ 
+     function nm() {
+       const mm = Om.sendCount;
+       return {
+         whenSaved: async () => {
+           const xm = await Om.whenSaved();
+           return Om.failedSince(mm) ? "failed" : xm ? "saved" : "unsaved"
+         }
```

#### 12. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L85-L88` → after: `L1367-L1467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1367-L1467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L1367-L1467) · [Before (L85-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/282.js#L85-L88)

```diff
-       preload(mm) {
-         const Hm = (0, dm.m)(mm) ? [mm] : (0, dm.y)(mm);
-         if (0 === Hm.length) throw new Error(`Invalid sound name ${mm} (no sound has it or starts with it)`);
-         for (const Um of Hm) this.loadSound(this.stereoSounds, Um)
+     }
+ 
+     function gm(mm, xm) {
+       for (const [Qm, am] of xm) mm.setPlayerCosmetics(Qm, am);
+       if (null === am.gameBridge.latest("connectedGame").websocketUrl) Om.save(mm, xm);
+       else
+         for (const [Qm, Xm] of xm) am.gameBridge.send("updateMyCosmetic", {
+           CQ: Qm,
+           RQ: Xm
+         })
+     }
+   },
+   39737: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => em,
+       f: () => nm,
+ ... (85 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L90-L104` → after: `L1469-L1540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1469-L1540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L1469-L1540) · [Before (L90-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/282.js#L90-L104)

```diff
-       preloadAtIdle(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bm.g;
-         const Um = mm.filter((mm => !this.idlePreloads.has(mm)));
-         for (const xm of Um) this.idlePreloads.add(xm);
-         const dm = this.idlePreloadGeneration;
-         (0, hm.e)(Um, {
-           ...Hm,
-           Pm: () => dm !== this.idlePreloadGeneration,
-           fetchFile: mm => {
-             this.idlePreloads.delete(mm);
-             try {
-               return this.preload(mm), Promise.resolve()
-             } catch (Hm) {
-               return Promise.reject(Hm)
-             }
+     }
+     const gm = {
+       "Wood Enchanting Table": [{
+         min: 1,
+         max: 2
+       }, {
+         min: 3,
+         max: 4
+       }, {
+         min: 5,
+         max: 6
+       }],
+       "Stone Enchanting Table": [{
+         min: 2,
+         max: 4
+       }, {
+ ... (56 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L106` → after: `L1542-L1558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1542-L1558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L1542-L1558) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/282.js#L106)

```diff
-         })
+           return 72 * xm
+         },
+         am = .3 - .78 * xm,
+         Xm = .5 - .78 * xm,
+         Om = .6 - .7 * xm,
+         nm = .8 - .6 * xm;
+       let gm = Qm(am),
+         Ym = Qm(Xm) - gm,
+         cm = Qm(Om) - Ym - gm,
+         Km = Qm(nm) - cm - Ym - gm;
+       am < .041 && (Ym /= 1 - gm, cm /= 1 - gm, Km /= 1 - gm, gm = 0), Xm < .041 && (gm /= 1 - Ym, cm /= 1 - Ym, Km /= 1 - Ym, Ym = 0), Om < .041 && (gm /= 1 - cm, Ym /= 1 - cm, Km /= 1 - cm, cm = 0), nm < .041 && (gm /= 1 - Km, Ym /= 1 - Km, cm /= 1 - Km, Km = 0);
+       return {
+         commonProb: gm,
+         uncommonProb: Ym,
+         rareProb: cm,
+         epicProb: Km,
+ ... (1 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L108-L116` → after: `L1560-L1595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1560-L1595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L1560-L1595) · [Before (L108-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/282.js#L108-L116)

```diff
-       loadSound(mm, Hm) {
-         const Um = mm[Hm];
-         if (Um) return Um;
-         const xm = this.makeSound(mm, Hm);
-         for (const Dm of null !== (Am = (0, dm.q)(Hm)) && void 0 !== Am ? Am : []) {
-           var Am;
-           mm[Dm] || this.makeSound(mm, Dm)
-         }
-         return xm
+     }
+ 
+     function ym(mm) {
+       const {
+         commonProb: xm,
+         uncommonProb: Qm,
+         rareProb: am,
+         epicProb: Xm,
+         legendaryProb: Om
+       } = Km(mm);
+       return [{
+         item: "Tier 1",
+         weight: xm
+       }, {
+         item: "Tier 2",
+         weight: Qm
+ ... (20 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L118-L130` → after: `L1597-L1600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1597-L1600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/282.js#L1597-L1600) · [Before (L118-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/282.js#L118-L130)

```diff
-       makeSound(mm, Hm) {
-         (0, am.i)(Hm);
-         const Um = new lm(Hm, Lm.d.get("soundVolume"));
-         return mm[Hm] = Um, Um
-       }
-       freeSoundsAfterGame() {
-         (0, km.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
-       }
-       freeSounds() {
-         for (const [mm, Hm] of Object.entries(this.stereoSounds)) !Fm.c.has((0, dm.i)(mm)) && Hm.loaded() && (Hm.unloadOnceIdle(), delete this.stereoSounds[mm])
-       }
-     }
-   }
+     }
+   },
+   39939: () => {},
+   39941: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/283.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/283.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e)

#### 1. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L2)

```diff
- export const ids = [282, 283];
+ export const ids = [283, 284];
```

#### 2. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L4)

```diff
-   42938: (mm, Hm, Um) => {
+   39464: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L6)

```diff
-       GiftOpening: () => BH
+       GemsBought: () => Wm
```

#### 4. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L8-L9) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L8-L9)

```diff
-     var dm = Um(50),
-       xm = Um(1319),
+     var am = Qm(54),
+       Xm = Qm(1349),
```

#### 5. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L11-L45` → after: `L11-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L11-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L11-L31) · [Before (L11-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L11-L45)

```diff
-       Dm = Um(1471),
-       Bm = Um(14),
-       Pm = Um(1972),
-       Lm = Um(3784),
-       Fm = Um(7639),
-       hm = Um(1946),
-       bm = Um(1844),
-       am = Um(4911),
-       km = Um(3772),
-       Rm = Um(3734),
-       lm = Um(1376),
-       Im = Um(6696),
-       Nm = Um(1361);
-     const sm = {
-       festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
-       sweater: "\u2744"
- ... (19 more removed lines; see GitHub link above)
+       nm = Qm(1469),
+       gm = Qm(3821),
+       Ym = Qm(39467),
+       cm = Qm(7663),
+       Km = Qm(4998),
+       ym = Qm(5896),
+       em = Qm(4073),
+       Fm = Qm(6747),
+       bm = Qm(5689),
+       Vm = Qm(3370),
+       Dm = Qm(5522),
+       um = Qm(5530),
+       Pm = Qm(1375);
+     const tm = (0, am.forwardRef)((function(mm, xm) {
+         var Qm, am;
+         let {
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L47-L97` → after: `L33-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L33-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L33-L42) · [Before (L47-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L47-L97)

```diff
-           children: [(0, Nm.jsxs)("div", {
-             className: "GiftBoxCube",
-             children: [(0, Nm.jsxs)("div", {
-               className: "GiftBoxFace GiftBoxFront",
-               children: [Pm && (0, Nm.jsx)("span", {
-                 className: "GiftBoxPrint",
-                 children: Pm
-               }), "blocks" === Hm && (0, Nm.jsxs)("svg", {
-                 className: "GiftBoxCracks",
-                 viewBox: "0 0 100 80",
-                 "aria-hidden": !0,
-                 children: [(0, Nm.jsx)("polyline", {
-                   points: "50,0 44,18 56,30 47,48 58,62 52,80"
-                 }), (0, Nm.jsx)("polyline", {
-                   points: "44,18 24,26 14,44"
-                 }), (0, Nm.jsx)("polyline", {
- ... (35 more removed lines; see GitHub link above)
+           className: "GemsBoughtWallet",
+           children: (0, Pm.jsx)(Km.j, {
+             className: "PremiumCurrencyAmountBalance",
+             amount: null === Om ? null : nm
+           })
+         })
+       })),
+       Jm = 520,
+       Am = 220,
+       Zm = 100;
```

#### 7. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L100-L109` → after: `L45-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L45-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L45-L51) · [Before (L100-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L100-L109)

```diff
-       const [Um] = Hm.cosmeticPacks;
-       return void 0 !== Um ? (0, Qm.i)(Um) : Hm.superDays > 0 ? mm("paymentHistory:superRankDays", {
-         count: Hm.superDays
-       }) : Hm.hyperDays > 0 ? mm("paymentHistory:hyperRankDays", {
-         count: Hm.hyperDays
-       }) : void 0 !== Hm.seasonPassLevel ? mm("paymentHistory:seasonPassLevel", {
-         level: Hm.seasonPassLevel
-       }) : mm("paymentHistory:premiumCurrency", {
-         count: Hm.premiumCurrency
-       })
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       try {
+         const am = Ym.soundManager.play(mm, xm);
+         1 !== Qm && am.rate(Qm)
+       } catch (am) {
+         console.warn("[gems-bought] a sound failed to play", am)
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L113-L120` → after: `L55-L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L55-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L55-L61) · [Before (L113-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L113-L120)

```diff
-       var Hm, Um;
-       const {
-         t: dm
-       } = (0, Dm.I)(), xm = (0, Km.e)(null !== (Hm = mm.message) && void 0 !== Hm ? Hm : "");
-       return null === xm ? null : dm(xm.key, {
-         name: mm.recipientName,
-         tier: null !== (Um = mm.tierLabel) && void 0 !== Um ? Um : ""
-       })
+       const xm = mm.getBoundingClientRect();
+       if (0 === xm.width || 0 === xm.height) return !1;
+       for (const Qm of document.elementsFromPoint(xm.left + xm.width / 2, xm.top + xm.height / 2))
+         if (null === Qm.closest(".GemsBoughtScreen")) {
+           if (mm.contains(Qm)) return !0;
+           if (!Tm(Qm)) return !1
+         } return !1
```

#### 9. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L124-L145` → after: `L66-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L66-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L66-L71) · [Before (L124-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L124-L145)

```diff
-       let {
-         gift: Hm,
-         shown: Um
-       } = mm;
-       const {
-         t: dm
-       } = (0, Dm.I)(), xm = cm(Hm);
-       return (0, Nm.jsxs)("div", {
-         className: Am()("GiftOpeningCard", {
-           GiftOpeningCardShown: Um
-         }),
-         children: [(0, Nm.jsx)("div", {
-           className: "GiftOpeningItem SmallTextBold",
-           children: qm(dm, Hm.items)
-         }), null !== xm && (0, Nm.jsx)("div", {
-           className: "GiftOpeningCardMessage SmallTextLight",
- ... (6 more removed lines; see GitHub link above)
+       return !(mm instanceof HTMLImageElement || mm instanceof HTMLCanvasElement || mm instanceof HTMLVideoElement || mm instanceof HTMLIFrameElement || mm instanceof SVGElement) && [null, "::before", "::after"].every((xm => function(mm) {
+         var xm;
+         if ("none" !== mm.backgroundImage) return !1;
+         const Qm = null === (xm = /rgba?\(([^)]*)\)/.exec(mm.backgroundColor)) || void 0 === xm ? void 0 : xm[1].split(/[\s,/]+/).filter(Boolean)[3];
+         return "transparent" === mm.backgroundColor || void 0 !== Qm && Number(Qm) < Sm
+       }(getComputedStyle(mm, xm))))
```

#### 10. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L150` → after: `L76-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L76-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L76-L81) · [Before (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L150)

```diff
-         gift: Hm
+         flight: xm,
+         count: Qm,
+         total: Xm,
+         endAfterMs: Om = Zm,
+         takeHeld: nm,
+         onDone: gm
```

#### 11. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L152-L155` → after: `L83-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L83-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L83-L158) · [Before (L152-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L152-L155)

```diff
-       const Um = cm(Hm);
-       return null === Um ? null : (0, Nm.jsx)("div", {
-         className: "GiftOpeningIntroMessage SmallTextLight",
-         children: `"${Um}"`
+       const Ym = (0, am.useRef)([]),
+         cm = (0, am.useRef)(gm);
+       cm.current = gm;
+       const ym = (0, am.useRef)(nm);
+       ym.current = nm;
+       const em = (0, am.useRef)(null);
+       return (0, am.useEffect)((() => {
+         if (null === xm) return;
+         const {
+           landing: mm,
+           fromX: am,
+           fromY: nm
+         } = xm, gm = mm.getBoundingClientRect(), Km = gm.left + gm.width / 2, Fm = gm.top + gm.height / 2, bm = null === em.current;
+         em.current ??= ym.current();
+         const Vm = em.current > 0 ? em.current : Xm,
+           Dm = Math.floor(Vm / Qm);
+ ... (60 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L161-L165` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L239) · [Before (L161-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L161-L165)

```diff
-         gift: Hm,
-         preview: Um,
-         analyticsValue: dm,
-         onReplay: xm,
-         onClose: Am
+         bought: Qm
```

#### 13. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L169-L642` → after: `L243-L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L243-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L243-L254) · [Before (L169-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L169-L642)

```diff
-       } = (0, Dm.I)(), {
-         gameState: Fm
-       } = (0, Bm.l)(["gameState"]), am = !Um && Hm.items.cosmeticPacks.length > 0 && !(0, Bm.e)(Fm);
-       return (0, Nm.jsxs)("div", {
-         className: "GiftOpeningButtons",
-         children: [Um && (0, Nm.jsxs)(hm.d, {
-           className: "GiftOpeningButton",
-           touchPressOn: "pointerup",
-           onClick: xm,
-           children: [(0, Nm.jsx)(bm.d, {
-             name: "rotate-right"
-           }), " ", Lm("giftOpening:replay")]
-         }), am && (0, Nm.jsx)(hm.d, {
-           className: "GiftOpeningButton",
-           padDefaultFocus: !0,
-           touchPressOn: "pointerup",
- ... (458 more removed lines; see GitHub link above)
+       } = (0, nm.A)(), [Vm, Dm] = (0, am.useState)("load"), [Jm, Am] = (0, am.useState)(null), [Zm, Sm] = (0, am.useState)(!1), [Tm] = (0, am.useState)(gm.d), Wm = (0, am.useRef)(null), jm = (0, am.useRef)(null), qm = (0, am.useRef)(Vm);
+       qm.current = Vm;
+       const zm = null !== (xm = im[Qm.tier]) && void 0 !== xm ? xm : im[0],
+         Lm = em.b[Qm.tier],
+         Cm = Qm.bonus > 0 && null !== Qm.bonusTrack,
+         [Rm, Hm] = (0, am.useState)(Tm);
+       (0, Fm.e)(Rm ? "unseen" : null), (0, am.useEffect)((() => {
+         const mm = setTimeout((() => {
+           Hm(!0)
+         }), Em + 100);
+         return () => {
+           clearTimeout(mm)
```

#### 14. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L644-L702` → after: `L256-L259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L256-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L256-L259) · [Before (L644-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L644-L702)

```diff
-         Hm.closePath(), Hm.fill()
-       }))
-     }
- 
-     function fm(mm, Hm) {
-       return Em(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, Hm, ((Hm, Um) => {
-         const dm = Hm.createRadialGradient(Um / 2, Um / 2, 0, Um / 2, Um / 2, Um / 2);
-         dm.addColorStop(0, "rgba(255,255,255,1)"), dm.addColorStop(.25, mm), dm.addColorStop(1, "rgba(0,0,0,0)"), Hm.fillStyle = dm, Hm.fillRect(0, 0, Um, Um)
-       }))
-     }
-     const Gm = {
-       classic: mm => [Vm("#e63946", mm), Vm("#ffffff", mm), Vm("#ffd166", mm), Vm("#2a9d8f", mm), Om("#ffd166", mm, 14)],
-       blocks: mm => [Wm("#6abe30", "#8a5a33", mm), Wm("#8a5a33", "#6d4426", mm), Wm("#9da3a6", "#7b8083", mm), Wm("#7ff3f0", "#3fb7c0", mm)],
-       sweater: mm => [fm("#ffffff", mm, 18), fm("#dff3ff", mm, 12), Om("#ffffff", mm, 12)],
-       festive: mm => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((Hm => function(mm, Hm) {
-         return Em(26, Hm, ((Hm, Um) => {
- ... (43 more removed lines; see GitHub link above)
+       }), []);
+       const mx = !Tm && void 0 !== Qm.heldInWallet,
+         xx = (0, am.useRef)(null),
+         [Qx, ax] = (0, am.useState)(!1);
```

#### 15. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L704-L840` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L261) · [Before (L704-L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L704-L840)

```diff
-     function im(mm) {
-       return mm[Math.floor(Math.random() * mm.length)]
-     }
-     class mH {
-       constructor(mm, Hm) {
-         var Um, dm, xm;
-         this.canvas = mm, this.options = Hm, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
-           const Hm = Math.min(mm - this.lastAt, 50);
-           this.lastAt = mm, this.spawnLingering(Hm), this.step(Hm), this.draw();
-           const Um = mm < this.embersUntil || mm < this.rainUntil;
-           this.frame = this.particles.length > 0 || Um ? requestAnimationFrame(this.Rb) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
-         }, this.context = mm.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, Hm.phone ? 1.5 : 2), this.sprites = (Um = Hm.wrap, dm = ym[Hm.tier], xm = this.scale, {
-           burst: Gm[Um](xm),
-           spark: fm(dm, xm),
-           rain: [Om("#ffc83d", xm, 16), Vm("#ffc83d", xm), Vm("#fff1b8", xm)]
-         }), this.resize()
- ... (121 more removed lines; see GitHub link above)
+       function Xx() {
```

#### 16. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L842-L864` → after: `L263-L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L263-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L263-L279) · [Before (L842-L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L842-L864)

```diff
-         this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (mm = this.context) || void 0 === mm || mm.clearRect(0, 0, this.canvas.width, this.canvas.height)
-       }
-       stop() {
-         this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
-       }
-       wake() {
-         0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.Rb), this.canvas.style.visibility = "visible")
-       }
-       step(mm) {
-         const Hm = mm / 1e3;
-         let Um = 0;
-         for (const dm of this.particles)
-           if (dm.ageMs += mm, !(dm.ageMs >= dm.lifeMs)) {
-             if ("converge" === dm.motion) {
-               const mm = dm.ageMs / dm.lifeMs,
-                 Hm = mm * mm * mm;
- ... (7 more removed lines; see GitHub link above)
+         let xm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if ("show" !== qm.current) return;
+         const Qm = mx ? function() {
+           for (const mm of um.e.getLandings(um.b))
+             if (om(mm)) return mm;
+           return null
+         }() : null;
+         if (mx && null === Qm && null === xx.current && !xm) return Sm(!0), void setTimeout((() => {
+           gx.current(!0)
+         }));
+         const am = null !== Qm && void 0 !== Qm ? Qm : mx ? xx.current : null,
+           Xm = null === (mm = Wm.current) || void 0 === mm ? void 0 : mm.getBoundingClientRect();
+         null !== am && void 0 !== Xm ? (ax(null === Qm), Am({
+           landing: am,
+           fromX: Xm.left + Xm.width / 2,
+           fromY: Xm.top + Xm.height / 2
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L894-L959` → after: `L282-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L282-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L282-L293) · [Before (L894-L959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L894-L959)

```diff
-     function BH(mm) {
-       let {
-         request: Hm
-       } = mm;
-       const {
-         t: Um
-       } = (0, Dm.I)(), {
-         userContext: xm
-       } = (0, lm.e)(), {
-         gift: sm,
-         preview: Km
-       } = Hm, {
-         isTouchScreen: Qm
-       } = (0, Bm.l)(["isTouchScreen"]), qm = function(mm) {
-         var Hm;
-         const Um = em.i.find((Hm => Hm.id === mm));
- ... (50 more removed lines; see GitHub link above)
+       function Ox() {
+         const mm = jm.current;
+         "fly" === qm.current ? (0, bm.j)(Qm) : "show" === qm.current && null !== mm && performance.now() - mm >= Nm && Xx()
+       }
+       const nx = (0, am.useRef)(Ox);
+       nx.current = Ox;
+       const gx = (0, am.useRef)(Xx);
+       gx.current = Xx, (0, am.useEffect)((() => {
+         const mm = document.activeElement;
+         mm instanceof HTMLElement && !mm.matches("input, textarea, [contenteditable]") && mm.blur();
+         const xm = mm => {
+           (wm.has(mm.key) || "Tab" === mm.key) && (mm.preventDefault(), mm.stopImmediatePropagation(), wm.has(mm.key) && !mm.repeat && nx.current())
```

#### 18. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L961-L964` → after: `L295-L312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L295-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L295-L312) · [Before (L961-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L961-L964)

```diff
-       (0, Im.g)("paused"), (0, dm.useEffect)((() => {
-         const mm = setTimeout((() => {
-           wm(!0)
-         }), DH);
+         return window.addEventListener("keydown", xm, {
+           capture: !0
+         }), () => {
+           window.removeEventListener("keydown", xm, {
+             capture: !0
+           })
+         }
+       }), []);
+       const [Yx, vx] = (0, am.useState)(!1);
+       (0, am.useEffect)((() => {
+         let mm = !0;
+         const xm = () => {
+             mm && vx(!0)
+           },
+           Qm = setTimeout(xm, Um),
+           am = Wm.current;
+ ... (2 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L966` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L314) · [Before (L966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L966)

```diff
-           clearTimeout(mm)
+           mm = !1, clearTimeout(Qm)
```

#### 20. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L969-L1004` → after: `L317-L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L317-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L317-L335) · [Before (L969-L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L969-L1004)

```diff
-         const mm = (0, AH.c)(),
-           Um = BH.canvas.current,
-           dm = Um && !mm ? new mH(Um, {
-             wrap: qm,
-             tier: cm,
-             phone: Qm
-           }) : null,
-           xm = () => {
-             null === dm || void 0 === dm || dm.resize()
-           };
-         window.addEventListener("resize", xm),
-           function(mm) {
-             for (const Hm of ["wobble", "pop", "sparkle", "sting"]) Zm.soundManager.preload(zm(Hm, mm))
-           }(cm), um("arrive");
-         const Am = new Tm({
-           box: BH.box.current,
- ... (20 more removed lines; see GitHub link above)
+         Yx && Rm && Dm((mm => "load" === mm ? "show" : mm))
+       }), [Yx, Rm]), (0, am.useEffect)((() => {
+         if ("show" === Vm) {
+           jm.current = performance.now();
+           const mm = [setTimeout((() => {
+             km(zm.sting, .7)
+           }), Im), setTimeout((() => {
+             km("exp_collect", .4)
+           }), Bm), setTimeout((() => {
+             Sm(!0)
+           }), lm), setTimeout((() => {
+             Cm && km("harp_pling", .35)
+           }), pm), setTimeout((() => {
+             mx && gx.current()
+           }), Gm), setTimeout((() => {
+             Dm("exit")
+ ... (3 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1019-L1038` → after: `L338-L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L338-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L338-L350) · [Before (L1019-L1038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L1019-L1038)

```diff
-       }), [rm]);
-       const PH = () => {
-           (0, Mm.d)(Hm)
-         },
-         LH = () => {
-           var mm;
-           Km || (0, Pm.reportAnalyticsClick)({
-             id: "gift.open_skip",
-             value: `${nm}:${Jm}`
-           }), null === (mm = im.current) || void 0 === mm || mm.skip()
-         },
-         FH = Vm || Gm,
-         hH = "arrive" === Jm || "wait" === Jm || "charge" === Jm,
-         bH = "charge" === Jm || "reveal" === Jm || "card" === Jm || "wait" === Jm && FH,
-         aH = {
-           "--gift-tier": ym[cm]
- ... (4 more removed lines; see GitHub link above)
+         if ("exit" === Vm) {
+           const mm = setTimeout((() => {
+             (0, bm.j)(Qm)
+           }), Tm ? 0 : fm);
+           return () => {
+             clearTimeout(mm)
+           }
+         }
+       }), [Vm, zm, Cm, Qm, Tm, mx]);
+       const cx = Qm.amount + Qm.bonus;
+       return (0, Pm.jsx)(cm.e, {
+         className: "GemsBoughtScreen",
+         close: Ox,
```

#### 22. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1041` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L353) · [Before (L1041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L1041)

```diff
-         globallyUniqueKey: "giftOpening",
+         globallyUniqueKey: "gemsBought",
```

#### 23. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1044-L1046` → after: `L357-L369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L357-L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L357-L369) · [Before (L1044-L1046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L1044-L1046)

```diff
-           className: Am()("GiftOpening", `GiftOpeningTier${cm}`, `GiftOpeningPhase_${Jm}`),
-           style: aH,
-           ref: BH.shake,
+           className: Om()("GemsBought", `GemsBought_${Vm}`, `GemsBought_tier${Qm.tier}`, {
+             GemsBoughtBig: zm.big,
+             GemsBoughtOwnWallet: Qx
+           }),
+           style: {
+             "--reachScale": zm.reach,
+             "--stampFrom": zm.stampFrom
+           },
+           role: "dialog",
+           "aria-modal": "true",
+           "aria-label": Xm("gemsBought:label", {
+             amount: cx.toLocaleString()
+           }),
```

#### 24. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1048-L1050` → after: `L371-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L371-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L371-L374) · [Before (L1048-L1050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L1048-L1050)

```diff
-             className: "GiftOpeningBackdrop"
-           }), (0, Nm.jsx)("div", {
-             className: "GiftOpeningRays"
+             className: "GemsBoughtBackdrop",
+             onAnimationEnd: mm => {
+               mm.target === mm.currentTarget && Hm(!0)
+             }
```

#### 25. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1052` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L376) · [Before (L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L1052)

```diff
-             className: "GiftOpeningStage",
+             className: "GemsBoughtStage",
```

#### 26. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1054-L1093` → after: `L378-L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L378-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L378-L398) · [Before (L1054-L1093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L1054-L1093)

```diff
-               className: "GiftOpeningBeam",
-               ref: BH.beam
-             }), (0, Nm.jsxs)("div", {
-               className: "GiftOpeningCharacter",
-               ref: BH.character,
-               children: [(0, Nm.jsx)(km.e, {
-                 ref: Ym,
-                 framing: "store",
-                 owner: "other",
-                 turntableFromYaw: hH ? null : Lm.c.store.yaw,
-                 onReady: () => {
-                   var mm, Hm;
-                   null === (mm = Ym.current) || void 0 === mm || mm.resetCamera(), null === (Hm = Ym.current) || void 0 === Hm || Hm.setAllCosmetics(om.cosmetics)
-                 },
-                 onDrawn: () => {
-                   Wm(!0)
- ... (24 more removed lines; see GitHub link above)
+               className: "GemsBoughtRays"
+             }), (0, Pm.jsx)("div", {
+               className: "GemsBoughtGlow"
+             }), (0, Pm.jsx)("div", {
+               className: "GemsBoughtRing"
+             }), zm.big && (0, Pm.jsx)("div", {
+               className: "GemsBoughtRing GemsBoughtRingSecond"
+             }), (0, Pm.jsx)("div", {
+               className: "GemsBoughtShards",
+               children: Mm.slice(0, zm.shards).map(((mm, xm) => {
+                 let [Qm, am] = mm;
+                 return (0, Pm.jsx)("div", {
+                   className: "GemsBoughtShard",
+                   style: {
+                     "--angle": `${Qm}deg`,
+                     "--reach": am,
+ ... (5 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1095-L1096` → after: `L400-L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L400-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L400-L407) · [Before (L1095-L1096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L1095-L1096)

```diff
-               className: "GiftOpeningRing",
-               ref: BH.ring
+               className: "GemsBoughtPileDrop",
+               children: (0, Pm.jsx)("img", {
+                 ref: Wm,
+                 className: "GemsBoughtPile",
+                 src: Lm,
+                 alt: "",
+                 draggable: !1
+               })
```

#### 28. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1098-L1105` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L409-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L409-L410) · [Before (L1098-L1105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L1098-L1105)

```diff
-           }), (0, Nm.jsx)("canvas", {
-             className: "GiftOpeningFx",
-             ref: BH.canvas
-           }), (0, Nm.jsx)("div", {
-             className: "GiftOpeningFlash",
-             ref: BH.flash
-           }), hH && (0, Nm.jsxs)("div", {
-             className: "GiftOpeningTitle",
+           }), (0, Pm.jsxs)("div", {
+             className: "GemsBoughtText",
```

#### 29. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1107-L1109` → after: `L412-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L412-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L412-L432) · [Before (L1107-L1109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L1107-L1109)

```diff
-               className: "SmallTextBold",
-               children: Um("giftOpening:sentYou", {
-                 name: sm.senderName
+               className: "GemsBoughtTitle SmallTextBold",
+               children: Xm("gemsBought:title")
+             }), (0, Pm.jsxs)("div", {
+               className: "GemsBoughtAmount",
+               children: [(0, Pm.jsx)("div", {
+                 className: "GemsBoughtAmountFlash"
+               }), (0, Pm.jsx)(Km.l, {}), (0, Pm.jsx)("span", {
+                 children: Qm.amount.toLocaleString()
+               })]
+             }), (0, Pm.jsx)("div", {
+               className: "GemsBoughtName SmallTextBold",
+               children: Xm("gemsBought:superGems")
+             }), Cm && (0, Pm.jsx)("div", {
+               className: "GemsBoughtBonus",
+               children: (0, Pm.jsx)(ym.c, {
+                 track: Qm.bonusTrack,
+ ... (5 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1112` → after: `L440-L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L440-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L440-L447) · [Before (L1112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L1112)

```diff
-               gift: sm
+               flight: Jm,
+               count: zm.walletGems,
+               total: cx,
+               endAfterMs: Qx ? hm : void 0,
+               takeHeld: () => (0, bm.G)(Qm),
+               onDone: () => {
+                 Qx ? Dm("exit") : (0, bm.j)(Qm)
+               }
```

#### 31. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1114-L1120` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L449) · [Before (L1114-L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L1114-L1120)

```diff
-           }), "wait" === Jm && FH && (0, Nm.jsx)("div", {
-             className: "GiftOpeningHint SmallTextBold",
-             children: Um("giftOpening:tapToOpen")
-           }), (0, Nm.jsx)(Xm, {
-             gift: sm,
-             shown: "card" === Jm || "done" === Jm
-           }), "done" !== Jm && (0, Nm.jsx)("button", {
+           }), (0, Pm.jsx)("button", {
```

#### 32. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1122` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L451) · [Before (L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L1122)

```diff
-             className: "GiftOpeningTap",
+             className: "GemsBoughtTap",
```

#### 33. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1125-L1143` → after: `L454-L455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L454-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L454-L455) · [Before (L1125-L1143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L1125-L1143)

```diff
-             "aria-label": Um("giftOpening:tapToOpen"),
-             onClick: () => {
-               var mm;
-               ("wait" !== Jm || FH) && (null === (mm = im.current) || void 0 === mm || mm.tap())
-             }
-           }), bH && (0, Nm.jsxs)(hm.e, {
-             className: "GiftOpeningSkip",
-             onClick: LH,
-             children: [Um("giftOpening:skip"), " ", (0, Nm.jsx)(bm.d, {
-               name: "arrow-right"
-             })]
-           }), "done" === Jm && (0, Nm.jsx)(jm, {
-             gift: sm,
-             preview: Km,
-             analyticsValue: nm,
-             onReplay: () => {
- ... (3 more removed lines; see GitHub link above)
+             "aria-label": Xm("gemsBought:tapToContinue"),
+             onClick: Ox
```

#### 34. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1149` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L461) · [Before (L1149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L1149)

```diff
-   39760: (mm, Hm, Um) => {
+   39467: (mm, xm, Qm) => {
```

#### 35. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1154-L1165` → after: `L466-L477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L466-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L466-L477) · [Before (L1154-L1165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L1154-L1165)

```diff
-     var dm = Um(14223),
-       xm = Um(8652),
-       Am = Um(14212),
-       Dm = Um(39766),
-       Bm = Um(39786),
-       Pm = Um(17),
-       Lm = Um(14),
-       Fm = Um(39775),
-       hm = Um(14225),
-       bm = Um(14233),
-       am = Um(14215),
-       km = Um(39778);
+     var am = Qm(14117),
+       Xm = Qm(8598),
+       Om = Qm(14109),
+       nm = Qm(39471),
+       gm = Qm(39491),
+       Ym = Qm(23),
+       cm = Qm(16),
+       Km = Qm(39477),
+       ym = Qm(14123),
+       em = Qm(14127),
+       Fm = Qm(14111),
+       bm = Qm(39485);
```

#### 36. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1175-L1176` → after: `L487-L488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L487-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L487-L488) · [Before (L1175-L1176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L1175-L1176)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Bm.h, this._volumeMultiplier.setMultiplierType("globalVolume", Hm), this._howl = (0, Dm.countDecodesAs)(new xm.Howl({
-           src: [...(0, dm.u)(mm).src],
+         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new gm.e, this._volumeMultiplier.setMultiplierType("globalVolume", xm), this._howl = (0, nm.countDecodesAs)(new Xm.Howl({
+           src: [...(0, am.s)(mm).src],
```

#### 37. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1180-L1202` → after: `L492-L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L492-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L492-L509) · [Before (L1180-L1202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L1180-L1202)

```diff
-       play() {
-         const mm = this._howl.play(Am.e);
-         (0, Am.i)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), mm);
-         const Hm = {
-           stop: () => {
-             var Um;
-             return null === (Um = this.liveHowl()) || void 0 === Um || Um.stop(mm), Hm
-           },
-           fade: (Um, dm, xm) => {
-             var Am;
-             return null === (Am = this.liveHowl()) || void 0 === Am || Am.fade(Um, dm, xm, mm), Hm
-           },
-           rate: Um => {
-             var dm;
-             return null === (dm = this.liveHowl()) || void 0 === dm || dm.rate(Um, mm), Hm
-           },
- ... (7 more removed lines; see GitHub link above)
+       play(mm) {
+         if (mm > 1) throw new Error("Volume should be <= 1");
+         const xm = cm.e.get("soundOnFromAd") ? mm : 0,
+           Qm = (0, Om.e)(this._howl, Math.min(1, xm * this._volumeMultiplier.getTotalMultipliedVal())),
+           am = {
+             stop: () => {
+               var mm;
+               return null === (mm = this.liveHowl()) || void 0 === mm || mm.stop(Qm), am
+             },
+             fade: (mm, xm, Xm) => {
+               var Om;
+               return null === (Om = this.liveHowl()) || void 0 === Om || Om.fade(mm, xm, Xm, Qm), am
+             },
+             rate: mm => {
+               var xm;
+               return null === (xm = this.liveHowl()) || void 0 === xm || xm.rate(mm, Qm), am
+ ... (2 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1212` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L519) · [Before (L1212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L1212)

```diff
-         (0, Am.k)(this._howl, (() => {
+         (0, Om.i)(this._howl, (() => {
```

#### 39. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1222` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L529) · [Before (L1222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L1222)

```diff
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Pm.l.subscribe("appManagerUpdated|soundVolume", (mm => {
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ym.k.subscribe("appManagerUpdated|soundVolume", (mm => {
```

#### 40. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1227-L1228` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L534) · [Before (L1227-L1228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L1227-L1228)

```diff
-         const Um = this.loadSound(this.stereoSounds, mm).play();
-         return Um.setRelativeVolume(Hm), Um
+         return this.loadSound(this.stereoSounds, mm).play(xm)
```

#### 41. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1231` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L537) · [Before (L1231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L1231)

```diff
-         const Hm = (0, dm.m)(mm) ? [mm] : (0, dm.y)(mm);
+         const xm = (0, am.n)(mm) ? [mm] : (0, am.u)(mm);
```

#### 42. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1236` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L542) · [Before (L1236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L1236)

```diff
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bm.g;
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : em.f;
```

#### 43. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1240` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L546) · [Before (L1240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L1240)

```diff
-         (0, hm.e)(Um, {
+         (0, ym.d)(Qm, {
```

#### 44. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1242` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L548) · [Before (L1242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L1242)

```diff
-           Pm: () => dm !== this.idlePreloadGeneration,
+           bQ: () => am !== this.idlePreloadGeneration,
```

#### 45. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1257` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L563) · [Before (L1257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L1257)

```diff
-         for (const Dm of null !== (Am = (0, dm.q)(Hm)) && void 0 !== Am ? Am : []) {
+         for (const nm of null !== (Om = (0, am.r)(xm)) && void 0 !== Om ? Om : []) {
```

#### 46. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1264-L1265` → after: `L570-L571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L570-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L570-L571) · [Before (L1264-L1265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L1264-L1265)

```diff
-         (0, am.i)(Hm);
-         const Um = new lm(Hm, Lm.d.get("soundVolume"));
+         (0, Fm.e)(xm);
+         const Qm = new Dm(xm, cm.e.get("soundVolume"));
```

#### 47. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1269` → after: `L575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L575) · [Before (L1269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L1269)

```diff
-         (0, km.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+         (0, bm.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 48. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1272` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/283.js#L578) · [Before (L1272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/283.js#L1272)

```diff
-         for (const [mm, Hm] of Object.entries(this.stereoSounds)) !Fm.c.has((0, dm.i)(mm)) && Hm.loaded() && (Hm.unloadOnceIdle(), delete this.stereoSounds[mm])
+         for (const [mm, xm] of Object.entries(this.stereoSounds)) !Km.d.has((0, am.h)(mm)) && xm.loaded() && (xm.unloadOnceIdle(), delete this.stereoSounds[mm])
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/284.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/284.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887)

#### 1. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/284.js#L2)

```diff
- export const ids = [282, 284];
+ export const ids = [284];
```

#### 2. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4-L1352` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L4) · [Before (L4-L1352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/284.js#L4-L1352)

```diff
-   42957: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       openTeamRace: () => tH,
-       showTeamRaceResult: () => jH
-     });
-     Um(5400), Um(40227), Um(40233);
-     var dm = Um(1319),
-       xm = Um.n(dm),
-       Am = Um(50),
-       Dm = Um(1471),
-       Bm = Um(1814),
-       Pm = Um(5846),
-       Lm = Um(39760),
-       Fm = Um(39739),
-       hm = Um(5273),
-       bm = Um(4824),
- ... (1333 more removed lines; see GitHub link above)
+   39467: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1357-L1368` → after: `L9-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L9-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L9-L20) · [Before (L1357-L1368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/284.js#L1357-L1368)

```diff
-     var dm = Um(14223),
-       xm = Um(8652),
-       Am = Um(14212),
-       Dm = Um(39766),
-       Bm = Um(39786),
-       Pm = Um(17),
-       Lm = Um(14),
-       Fm = Um(39775),
-       hm = Um(14225),
-       bm = Um(14233),
-       am = Um(14215),
-       km = Um(39778);
+     var am = Qm(14117),
+       Xm = Qm(8598),
+       Om = Qm(14109),
+       nm = Qm(39471),
+       gm = Qm(39491),
+       Ym = Qm(23),
+       cm = Qm(16),
+       Km = Qm(39477),
+       ym = Qm(14123),
+       em = Qm(14127),
+       Fm = Qm(14111),
+       bm = Qm(39485);
```

#### 4. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1378-L1379` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L30-L31) · [Before (L1378-L1379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/284.js#L1378-L1379)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Bm.h, this._volumeMultiplier.setMultiplierType("globalVolume", Hm), this._howl = (0, Dm.countDecodesAs)(new xm.Howl({
-           src: [...(0, dm.u)(mm).src],
+         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new gm.e, this._volumeMultiplier.setMultiplierType("globalVolume", xm), this._howl = (0, nm.countDecodesAs)(new Xm.Howl({
+           src: [...(0, am.s)(mm).src],
```

#### 5. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1383-L1405` → after: `L35-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L35-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L35-L52) · [Before (L1383-L1405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/284.js#L1383-L1405)

```diff
-       play() {
-         const mm = this._howl.play(Am.e);
-         (0, Am.i)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), mm);
-         const Hm = {
-           stop: () => {
-             var Um;
-             return null === (Um = this.liveHowl()) || void 0 === Um || Um.stop(mm), Hm
-           },
-           fade: (Um, dm, xm) => {
-             var Am;
-             return null === (Am = this.liveHowl()) || void 0 === Am || Am.fade(Um, dm, xm, mm), Hm
-           },
-           rate: Um => {
-             var dm;
-             return null === (dm = this.liveHowl()) || void 0 === dm || dm.rate(Um, mm), Hm
-           },
- ... (7 more removed lines; see GitHub link above)
+       play(mm) {
+         if (mm > 1) throw new Error("Volume should be <= 1");
+         const xm = cm.e.get("soundOnFromAd") ? mm : 0,
+           Qm = (0, Om.e)(this._howl, Math.min(1, xm * this._volumeMultiplier.getTotalMultipliedVal())),
+           am = {
+             stop: () => {
+               var mm;
+               return null === (mm = this.liveHowl()) || void 0 === mm || mm.stop(Qm), am
+             },
+             fade: (mm, xm, Xm) => {
+               var Om;
+               return null === (Om = this.liveHowl()) || void 0 === Om || Om.fade(mm, xm, Xm, Qm), am
+             },
+             rate: mm => {
+               var xm;
+               return null === (xm = this.liveHowl()) || void 0 === xm || xm.rate(mm, Qm), am
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1415` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L62) · [Before (L1415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/284.js#L1415)

```diff
-         (0, Am.k)(this._howl, (() => {
+         (0, Om.i)(this._howl, (() => {
```

#### 7. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1425` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L72) · [Before (L1425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/284.js#L1425)

```diff
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Pm.l.subscribe("appManagerUpdated|soundVolume", (mm => {
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ym.k.subscribe("appManagerUpdated|soundVolume", (mm => {
```

#### 8. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1430-L1431` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L77) · [Before (L1430-L1431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/284.js#L1430-L1431)

```diff
-         const Um = this.loadSound(this.stereoSounds, mm).play();
-         return Um.setRelativeVolume(Hm), Um
+         return this.loadSound(this.stereoSounds, mm).play(xm)
```

#### 9. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1434` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L80) · [Before (L1434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/284.js#L1434)

```diff
-         const Hm = (0, dm.m)(mm) ? [mm] : (0, dm.y)(mm);
+         const xm = (0, am.n)(mm) ? [mm] : (0, am.u)(mm);
```

#### 10. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1439` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L85) · [Before (L1439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/284.js#L1439)

```diff
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bm.g;
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : em.f;
```

#### 11. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1443` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L89) · [Before (L1443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/284.js#L1443)

```diff
-         (0, hm.e)(Um, {
+         (0, ym.d)(Qm, {
```

#### 12. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1445` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L91) · [Before (L1445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/284.js#L1445)

```diff
-           Pm: () => dm !== this.idlePreloadGeneration,
+           bQ: () => am !== this.idlePreloadGeneration,
```

#### 13. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1460` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L106) · [Before (L1460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/284.js#L1460)

```diff
-         for (const Dm of null !== (Am = (0, dm.q)(Hm)) && void 0 !== Am ? Am : []) {
+         for (const nm of null !== (Om = (0, am.r)(xm)) && void 0 !== Om ? Om : []) {
```

#### 14. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1467-L1468` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L113-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L113-L114) · [Before (L1467-L1468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/284.js#L1467-L1468)

```diff
-         (0, am.i)(Hm);
-         const Um = new lm(Hm, Lm.d.get("soundVolume"));
+         (0, Fm.e)(xm);
+         const Qm = new Dm(xm, cm.e.get("soundVolume"));
```

#### 15. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1472` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L118) · [Before (L1472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/284.js#L1472)

```diff
-         (0, km.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+         (0, bm.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 16. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1475` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/284.js#L121) · [Before (L1475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/284.js#L1475)

```diff
-         for (const [mm, Hm] of Object.entries(this.stereoSounds)) !Fm.c.has((0, dm.i)(mm)) && Hm.loaded() && (Hm.unloadOnceIdle(), delete this.stereoSounds[mm])
+         for (const [mm, xm] of Object.entries(this.stereoSounds)) !Km.d.has((0, am.h)(mm)) && xm.loaded() && (xm.unloadOnceIdle(), delete this.stereoSounds[mm])
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/285.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/285.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2)

#### 1. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L2)

```diff
- export const ids = [285];
+ export const ids = [284, 285];
```

#### 2. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L4-L8` → after: `L4-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L4-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L4-L27) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L4-L8)

```diff
-   39791: function(mm) {
-     var Hm;
-     "undefined" !== typeof self && self, Hm = function() {
-       return function(mm) {
-         var Hm = {};
+   42516: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       GiftOpening: () => gx
+     });
+     var am = Qm(54),
+       Xm = Qm(1349),
+       Om = Qm.n(Xm),
+       nm = Qm(1469),
+       gm = Qm(16),
+       Ym = Qm(1969),
+       cm = Qm(3804),
+       Km = Qm(7663),
+       ym = Qm(1934),
+       em = Qm(1835),
+       Fm = Qm(4998),
+       bm = Qm(3791),
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L10-L158` → after: `L29-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L29-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L29-L97) · [Before (L10-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L10-L158)

```diff
-         function Um(dm) {
-           if (Hm[dm]) return Hm[dm].exports;
-           var xm = Hm[dm] = {
-             i: dm,
-             l: !1,
-             exports: {}
-           };
-           return mm[dm].call(xm.exports, xm, xm.exports, Um), xm.l = !0, xm.exports
-         }
-         return Um.m = mm, Um.c = Hm, Um.d = function(mm, Hm, dm) {
-           Um.o(mm, Hm) || Object.defineProperty(mm, Hm, {
-             configurable: !1,
-             enumerable: !0,
-             get: dm
-           })
-         }, Um.n = function(mm) {
- ... (133 more removed lines; see GitHub link above)
+     function Jm(mm) {
+       let {
+         wrap: xm,
+         className: Qm,
+         rootRef: am,
+         bodyRef: Xm,
+         lidRef: nm,
+         seamRef: gm
+       } = mm;
+       const Ym = tm[xm];
+       return (0, Pm.jsxs)("div", {
+         className: Om()("GiftBox", `GiftBoxWrap_${xm}`, Qm),
+         ref: am,
+         children: [(0, Pm.jsx)("div", {
+           className: "GiftBoxPlinth"
+         }), (0, Pm.jsxs)("div", {
+ ... (53 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L160-L497` → after: `L99-L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L99-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L99-L110) · [Before (L160-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L160-L497)

```diff
-         function Bm(mm) {
-           var Hm = Dm.locate(mm);
-           if (!Hm) return null;
-           for (var Um = 0, dm = Hm; Um < dm.length; Um++) {
-             var Bm = dm[Um],
-               Pm = Am.extract(mm, Bm),
-               Lm = xm.decode(Pm.matrix);
-             if (Lm) return {
-               binaryData: Lm.bytes,
-               data: Lm.text,
-               chunks: Lm.chunks,
-               version: Lm.version,
-               location: {
-                 topRightCorner: Pm.mappingFunction(Bm.dimension, 0),
-                 topLeftCorner: Pm.mappingFunction(0, 0),
-                 bottomRightCorner: Pm.mappingFunction(Bm.dimension, Bm.dimension),
- ... (322 more removed lines; see GitHub link above)
+     function om(mm, xm) {
+       const [Qm] = xm.cosmeticPacks;
+       return void 0 !== Qm ? (0, km.k)(Qm) : xm.superDays > 0 ? mm("paymentHistory:superRankDays", {
+         count: xm.superDays
+       }) : xm.hyperDays > 0 ? mm("paymentHistory:hyperRankDays", {
+         count: xm.hyperDays
+       }) : void 0 !== xm.seasonPassLevel ? mm("paymentHistory:seasonPassLevel", {
+         level: xm.seasonPassLevel
+       }) : mm("paymentHistory:premiumCurrency", {
+         count: xm.premiumCurrency
+       })
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L499-L527` → after: `L112-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L112-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L112-L121) · [Before (L499-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L499-L527)

```diff
-         function hm(mm, Hm, Um) {
-           for (var xm = Fm[Um.dataMask], Am = mm.height, Dm = function(mm) {
-               var Hm = 17 + 4 * mm.versionNumber,
-                 Um = dm.BitMatrix.createEmpty(Hm, Hm);
-               Um.setRegion(0, 0, 9, 9, !0), Um.setRegion(Hm - 8, 0, 8, 9, !0), Um.setRegion(0, Hm - 8, 9, 8, !0);
-               for (var xm = 0, Am = mm.alignmentPatternCenters; xm < Am.length; xm++)
-                 for (var Dm = Am[xm], Bm = 0, Pm = mm.alignmentPatternCenters; Bm < Pm.length; Bm++) {
-                   var Lm = Pm[Bm];
-                   6 === Dm && 6 === Lm || 6 === Dm && Lm === Hm - 7 || Dm === Hm - 7 && 6 === Lm || Um.setRegion(Dm - 2, Lm - 2, 5, 5, !0)
-                 }
-               return Um.setRegion(6, 9, 1, Hm - 17, !0), Um.setRegion(9, 6, Hm - 17, 1, !0), mm.versionNumber > 6 && (Um.setRegion(Hm - 11, 0, 3, 6, !0), Um.setRegion(0, Hm - 11, 6, 3, !0)), Um
-             }(Hm), Bm = [], Lm = 0, hm = 0, bm = !0, am = Am - 1; am > 0; am -= 2) {
-             6 === am && am--;
-             for (var km = 0; km < Am; km++)
-               for (var Rm = bm ? Am - 1 - km : km, lm = 0; lm < 2; lm++) {
-                 var Im = am - lm;
- ... (13 more removed lines; see GitHub link above)
+     function Sm(mm) {
+       var xm, Qm;
+       const {
+         t: am
+       } = (0, nm.A)(), Xm = (0, Zm.h)(null !== (xm = mm.message) && void 0 !== xm ? xm : "");
+       return null === Xm ? null : am(Xm.key, {
+         name: mm.recipientName,
+         tier: null !== (Qm = mm.tierLabel) && void 0 !== Qm ? Qm : ""
+       })
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L529-L616` → after: `L123-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L123-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L123-L146) · [Before (L529-L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L529-L616)

```diff
-         function bm(mm) {
-           var Hm = function(mm) {
-             var Hm = mm.height,
-               Um = Math.floor((Hm - 17) / 4);
-             if (Um <= 6) return Dm.VERSIONS[Um - 1];
-             for (var dm = 0, xm = 5; xm >= 0; xm--)
-               for (var Am = Hm - 9; Am >= Hm - 11; Am--) dm = Pm(mm.get(Am, xm), dm);
-             var Lm = 0;
-             for (Am = 5; Am >= 0; Am--)
-               for (xm = Hm - 9; xm >= Hm - 11; xm--) Lm = Pm(mm.get(Am, xm), Lm);
-             for (var Fm, hm = 1 / 0, bm = 0, am = Dm.VERSIONS; bm < am.length; bm++) {
-               var km = am[bm];
-               if (km.infoBits === dm || km.infoBits === Lm) return km;
-               var Rm = Bm(dm, km.infoBits);
-               Rm < hm && (Fm = km, hm = Rm), (Rm = Bm(Lm, km.infoBits)) < hm && (Fm = km, hm = Rm)
-             }
- ... (72 more removed lines; see GitHub link above)
+     function Tm(mm) {
+       let {
+         gift: xm,
+         shown: Qm
+       } = mm;
+       const {
+         t: am
+       } = (0, nm.A)(), Xm = Sm(xm);
+       return (0, Pm.jsxs)("div", {
+         className: Om()("GiftOpeningCard", {
+           GiftOpeningCardShown: Qm
+         }),
+         children: [(0, Pm.jsx)("div", {
+           className: "GiftOpeningItem SmallTextBold",
+           children: om(am, xm.items)
+         }), null !== Xm && (0, Pm.jsx)("div", {
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L618-L644` → after: `L148-L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L148-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L148-L157) · [Before (L618-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L618-L644)

```diff
-         function Bm(mm, Hm) {
-           for (var Um = [], dm = "", xm = [10, 12, 14][Hm], Am = mm.readBits(xm); Am >= 3;) {
-             if ((Lm = mm.readBits(10)) >= 1e3) throw new Error("Invalid numeric value above 999");
-             var Dm = Math.floor(Lm / 100),
-               Bm = Math.floor(Lm / 10) % 10,
-               Pm = Lm % 10;
-             Um.push(48 + Dm, 48 + Bm, 48 + Pm), dm += Dm.toString() + Bm.toString() + Pm.toString(), Am -= 3
-           }
-           if (2 === Am) {
-             if ((Lm = mm.readBits(7)) >= 100) throw new Error("Invalid numeric value above 99");
-             Dm = Math.floor(Lm / 10), Bm = Lm % 10, Um.push(48 + Dm, 48 + Bm), dm += Dm.toString() + Bm.toString()
-           } else if (1 === Am) {
-             var Lm;
-             if ((Lm = mm.readBits(4)) >= 10) throw new Error("Invalid numeric value above 9");
-             Um.push(48 + Lm), dm += Lm.toString()
-           }
- ... (11 more removed lines; see GitHub link above)
+     function rm(mm) {
+       let {
+         gift: xm
+       } = mm;
+       const Qm = Sm(xm);
+       return null === Qm ? null : (0, Pm.jsx)("div", {
+         className: "GiftOpeningIntroMessage SmallTextLight",
+         children: `"${Qm}"`
+       })
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L646-L657` → after: `L159-L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L159-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L159-L217) · [Before (L646-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L646-L657)

```diff
-         function Lm(mm, Hm) {
-           for (var Um = [], dm = "", xm = [9, 11, 13][Hm], Am = mm.readBits(xm); Am >= 2;) {
-             var Dm = mm.readBits(11),
-               Bm = Math.floor(Dm / 45),
-               Lm = Dm % 45;
-             Um.push(Pm[Bm].charCodeAt(0), Pm[Lm].charCodeAt(0)), dm += Pm[Bm] + Pm[Lm], Am -= 2
-           }
-           return 1 === Am && (Bm = mm.readBits(6), Um.push(Pm[Bm].charCodeAt(0)), dm += Pm[Bm]), {
-             bytes: Um,
-             text: dm
-           }
-         }
+     function dm(mm) {
+       let {
+         gift: xm,
+         preview: Qm,
+         analyticsValue: am,
+         onReplay: Xm,
+         onClose: Om
+       } = mm;
+       const {
+         t: cm
+       } = (0, nm.A)(), {
+         gameState: Km
+       } = (0, gm.s)(["gameState"]), Fm = !Qm && xm.items.cosmeticPacks.length > 0 && !(0, gm.i)(Km);
+       return (0, Pm.jsxs)("div", {
+         className: "GiftOpeningButtons",
+         children: [Qm && (0, Pm.jsxs)(ym.f, {
+ ... (43 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L659-L673` → after: `L219-L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L219-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L219-L221) · [Before (L659-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L659-L673)

```diff
-         function Fm(mm, Hm) {
-           for (var Um = [], dm = "", xm = [8, 16, 16][Hm], Am = mm.readBits(xm), Dm = 0; Dm < Am; Dm++) {
-             var Bm = mm.readBits(8);
-             Um.push(Bm)
-           }
-           try {
-             dm += decodeURIComponent(Um.map((function(mm) {
-               return "%" + ("0" + mm.toString(16)).substr(-2)
-             })).join(""))
-           } catch (Pm) {}
-           return {
-             bytes: Um,
-             text: dm
-           }
-         }
+     function Um(mm, xm) {
+       return "sting" === mm ? Gm[xm] : fm[mm]
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L675-L8602` → after: `L223-L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L223-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L223-L256) · [Before (L675-L8602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L675-L8602)

```diff
-         function hm(mm, Hm) {
-           for (var Um = [], dm = "", xm = [8, 10, 12][Hm], Am = mm.readBits(xm), Bm = 0; Bm < Am; Bm++) {
-             var Pm = mm.readBits(13),
-               Lm = Math.floor(Pm / 192) << 8 | Pm % 192;
-             Lm += Lm < 7936 ? 33088 : 49472, Um.push(Lm >> 8, 255 & Lm), dm += String.fromCharCode(Dm.shiftJISTable[Lm])
-           }
-           return {
-             bytes: Um,
-             text: dm
-           }
-         }
-         Hm.decode = function(mm, Hm) {
-           for (var Um, Dm, Pm, bm, am = new Am.BitStream(mm), km = Hm <= 9 ? 0 : Hm <= 26 ? 1 : 2, Rm = {
-               text: "",
-               bytes: [],
-               chunks: [],
- ... (7912 more removed lines; see GitHub link above)
+     function Nm(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       try {
+         sm.soundManager.play(Um(mm, xm), hm[mm]).rate(Math.pow(2, 2 * Qm / 12))
+       } catch (am) {
+         console.warn("[gift-opening] a sound failed to play", am)
+       }
+     }
+     const wm = "cubic-bezier(0.22, 1, 0.36, 1)";
+     class Im {
+       constructor(mm, xm) {
+         this.parts = mm, this.options = xm, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
+       }
+       setPhase(mm) {
+         this.phase = mm, this.options.onPhase(mm)
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L8604-L8640` → after: `L258-L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L258-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L258-L262) · [Before (L8604-L8640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L8604-L8640)

```diff
-           infoBits: 87683,
-           versionNumber: 21,
-           alignmentPatternCenters: [6, 28, 50, 72, 94],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 4,
-               dataCodewordsPerBlock: 116
-             }, {
-               numBlocks: 4,
-               dataCodewordsPerBlock: 117
-             }]
-           }, {
-             ecCodewordsPerBlock: 26,
-             ecBlocks: [{
-               numBlocks: 17,
- ... (21 more removed lines; see GitHub link above)
+           opacity: 1
+         }] : [{
+           transform: "translateY(-140%) scale(0.9)",
+           opacity: 0,
+           easing: "cubic-bezier(0.55, 0, 1, 0.45)"
```

#### 12. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L8642-L8675` → after: `L264-L266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L264-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L264-L266) · [Before (L8642-L8675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L8642-L8675)

```diff
-           infoBits: 92361,
-           versionNumber: 22,
-           alignmentPatternCenters: [6, 26, 50, 74, 98],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 2,
-               dataCodewordsPerBlock: 111
-             }, {
-               numBlocks: 7,
-               dataCodewordsPerBlock: 112
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 17,
- ... (18 more removed lines; see GitHub link above)
+           transform: "translateY(0) scale(1.14, 0.86)",
+           opacity: 1,
+           offset: .68
```

#### 13. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L8677-L8716` → after: `L268-L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L268-L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L268-L269) · [Before (L8677-L8716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L8677-L8716)

```diff
-           infoBits: 96236,
-           versionNumber: 23,
-           alignmentPatternCenters: [6, 30, 54, 74, 102],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 4,
-               dataCodewordsPerBlock: 121
-             }, {
-               numBlocks: 5,
-               dataCodewordsPerBlock: 122
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 4,
- ... (24 more removed lines; see GitHub link above)
+           transform: "scale(0.95, 1.07)",
+           offset: .84
```

#### 14. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L8718-L9003` → after: `L271-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L271-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L271-L293) · [Before (L8718-L9003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L8718-L9003)

```diff
-           infoBits: 102084,
-           versionNumber: 24,
-           alignmentPatternCenters: [6, 28, 54, 80, 106],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 6,
-               dataCodewordsPerBlock: 117
-             }, {
-               numBlocks: 4,
-               dataCodewordsPerBlock: 118
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 6,
- ... (270 more removed lines; see GitHub link above)
+           transform: "none"
+         }];
+         this.animate(this.parts.body, Qm, {
+           duration: xm ? 200 : mm.arriveMs,
+           fill: "none"
+         }), this.at(xm ? 200 : mm.arriveMs, (() => {
+           this.setPhase("wait")
+         }))
+       }
+       tap() {
+         switch (this.phase) {
+           case "wait":
+             return void(this.options.reducedMotion ? this.openQuietly() : this.charge());
+           case "charge":
+             return this.clearTimers(), this.cancelAnimations(), void this.burst(this.options.timeline.burstAt);
+           case "reveal":
+ ... (7 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9005-L9044` → after: `L295-L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L295-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L295-L300) · [Before (L9005-L9044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L9005-L9044)

```diff
-           infoBits: 127568,
-           versionNumber: 31,
-           alignmentPatternCenters: [6, 30, 56, 82, 108, 134],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 13,
-               dataCodewordsPerBlock: 115
-             }, {
-               numBlocks: 3,
-               dataCodewordsPerBlock: 116
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 2,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 0
+         }], {
+           duration: 300
+         }), this.animate(this.parts.character, [{
+           opacity: 0,
+           transform: "scale(0.95)"
```

#### 16. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9046-L9082` → after: `L302-L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L302-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L302-L370) · [Before (L9046-L9082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L9046-L9082)

```diff
-           infoBits: 133589,
-           versionNumber: 32,
-           alignmentPatternCenters: [6, 34, 60, 86, 112, 138],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 17,
-               dataCodewordsPerBlock: 115
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 10,
-               dataCodewordsPerBlock: 46
-             }, {
-               numBlocks: 23,
- ... (21 more removed lines; see GitHub link above)
+           opacity: 1,
+           transform: "none"
+         }], {
+           duration: 300
+         }), Nm("sting", this.options.tier), this.at(300, (() => {
+           this.setPhase("done")
+         }))
+       }
+       charge() {
+         const {
+           timeline: mm,
+           tier: xm,
+           fx: Qm
+         } = this.options;
+         this.setPhase("charge");
+         const am = mm.wobbles,
+ ... (53 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9084-L9123` → after: `L372-L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L372-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L372-L407) · [Before (L9084-L9123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L9084-L9123)

```diff
-           infoBits: 136944,
-           versionNumber: 33,
-           alignmentPatternCenters: [6, 30, 58, 86, 114, 142],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 17,
-               dataCodewordsPerBlock: 115
-             }, {
-               numBlocks: 1,
-               dataCodewordsPerBlock: 116
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 14,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1
+         }], {
+           duration: Xm,
+           easing: "steps(3, end)"
+         });
+         const {
+           x: cm,
+           y: Km
+         } = this.boxCentre();
+         null === Qm || void 0 === Qm || Qm.charge(cm, Km, mm.chargeMs), this.at(Xm, (() => {
+           this.burst(Xm)
+         }))
+       }
+       boxCentre() {
+         const mm = this.parts.box.getBoundingClientRect();
+         return {
+ ... (20 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9125-L9164` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L409-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L409-L410) · [Before (L9125-L9164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L9125-L9164)

```diff
-           infoBits: 141498,
-           versionNumber: 34,
-           alignmentPatternCenters: [6, 34, 62, 90, 118, 146],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 13,
-               dataCodewordsPerBlock: 115
-             }, {
-               numBlocks: 6,
-               dataCodewordsPerBlock: 116
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 14,
- ... (24 more removed lines; see GitHub link above)
+           transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
+           offset: .55
```

#### 19. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9166-L9205` → after: `L412-L415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L412-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L412-L415) · [Before (L9166-L9205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L9166-L9205)

```diff
-           infoBits: 145311,
-           versionNumber: 35,
-           alignmentPatternCenters: [6, 30, 54, 78, 102, 126, 150],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 12,
-               dataCodewordsPerBlock: 121
-             }, {
-               numBlocks: 7,
-               dataCodewordsPerBlock: 122
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 12,
- ... (24 more removed lines; see GitHub link above)
+           transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
+         }], Om);
+         for (const cm of this.parts.lid.querySelectorAll(":scope > *")) this.animate(cm, [{
+           opacity: 1
```

#### 20. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9207-L9246` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L417-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L417-L418) · [Before (L9207-L9246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L9207-L9246)

```diff
-           infoBits: 150283,
-           versionNumber: 36,
-           alignmentPatternCenters: [6, 24, 50, 76, 102, 128, 154],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 6,
-               dataCodewordsPerBlock: 121
-             }, {
-               numBlocks: 14,
-               dataCodewordsPerBlock: 122
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 6,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1,
+           offset: .55
```

#### 21. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9248-L9287` → after: `L420-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L420-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L420-L513) · [Before (L9248-L9287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L9248-L9287)

```diff
-           infoBits: 152622,
-           versionNumber: 37,
-           alignmentPatternCenters: [6, 28, 54, 80, 106, 132, 158],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 17,
-               dataCodewordsPerBlock: 122
-             }, {
-               numBlocks: 4,
-               dataCodewordsPerBlock: 123
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 29,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 0
+         }], Om);
+         if (this.animate(this.parts.body, [{
+             transform: "scale(1.12, 0.84)"
+           }, {
+             transform: "scale(0.94, 1.1)",
+             offset: .35
+           }, {
+             transform: "none"
+           }], {
+             duration: 260,
+             easing: "cubic-bezier(0.34, 1.56, 0.64, 1)"
+           }), this.animate(this.parts.seam, [{
+             opacity: 1,
+             transform: "translate(-50%, -50%) scale(1.3)"
+           }, {
+ ... (78 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9289-L9328` → after: `L515-L517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L515-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L515-L517) · [Before (L9289-L9328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L9289-L9328)

```diff
-           infoBits: 158308,
-           versionNumber: 38,
-           alignmentPatternCenters: [6, 32, 58, 84, 110, 136, 162],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 4,
-               dataCodewordsPerBlock: 122
-             }, {
-               numBlocks: 18,
-               dataCodewordsPerBlock: 123
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 13,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1,
+           transform: "translateY(-4%) scale(1.08)",
+           offset: .6
```

#### 23. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9330-L9369` → after: `L519-L526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L519-L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L519-L526) · [Before (L9330-L9369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L9330-L9369)

```diff
-           infoBits: 161089,
-           versionNumber: 39,
-           alignmentPatternCenters: [6, 26, 54, 82, 110, 138, 166],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 20,
-               dataCodewordsPerBlock: 117
-             }, {
-               numBlocks: 4,
-               dataCodewordsPerBlock: 118
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 40,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1,
+           transform: "none"
+         }], {
+           duration: 520,
+           easing: wm
+         }), this.animate(this.parts.body, [{
+           opacity: 1,
+           transform: "none"
```

#### 24. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9371-L9416` → after: `L528-L598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L528-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L528-L598) · [Before (L9371-L9416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L9371-L9416)

```diff
-           infoBits: 167017,
-           versionNumber: 40,
-           alignmentPatternCenters: [6, 30, 58, 86, 114, 142, 170],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 19,
-               dataCodewordsPerBlock: 118
-             }, {
-               numBlocks: 6,
-               dataCodewordsPerBlock: 119
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 18,
- ... (30 more removed lines; see GitHub link above)
+           opacity: 0,
+           transform: "translateY(25%) scale(0.85)"
+         }], {
+           duration: 420,
+           delay: 120,
+           easing: "ease-in"
+         }), Nm("sting", xm), null === Qm || void 0 === Qm || Qm.linger(this.boxCentre().x, mm.buttonsAt - mm.revealAt + 1500, mm.rain)
+       }
+       skip() {
+         var mm;
+         (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (mm = this.options.fx) || void 0 === mm || mm.clear());
+         this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
+       }
+       cancelAnimations() {
+         for (const mm of this.animations) mm.cancel();
+         this.animations = []
+ ... (55 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9418-L9509` → after: `L600-L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L600-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L600-L611) · [Before (L9418-L9509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L9418-L9509)

```diff
-         function xm(mm, Hm, Um, dm) {
-           var xm = mm.x - Hm.x + Um.x - dm.x,
-             Am = mm.y - Hm.y + Um.y - dm.y;
-           if (0 === xm && 0 === Am) return {
-             a11: Hm.x - mm.x,
-             a12: Hm.y - mm.y,
-             a13: 0,
-             a21: Um.x - Hm.x,
-             a22: Um.y - Hm.y,
-             a23: 0,
-             a31: mm.x,
-             a32: mm.y,
-             a33: 1
-           };
-           var Dm = Hm.x - Um.x,
-             Bm = dm.x - Um.x,
- ... (76 more removed lines; see GitHub link above)
+     function lm(mm) {
+       const xm = pm[mm];
+       return {
+         ...xm,
+         burstAt: xm.chargeMs + xm.hitStopMs
+       }
+     }
+     const Mm = {
+       1: "#5ab8ff",
+       2: "#b673ff",
+       3: "#ffc83d"
+     };
```

#### 26. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9511-L9515` → after: `L613-L621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L613-L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L613-L621) · [Before (L9511-L9515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L9511-L9515)

```diff
-         function xm(mm) {
-           return mm.reduce((function(mm, Hm) {
-             return mm + Hm
-           }))
-         }
+     function im(mm, xm, Qm) {
+       const am = document.createElement("canvas"),
+         Xm = Math.ceil(mm * xm);
+       am.width = Xm, am.height = Xm;
+       const Om = am.getContext("2d");
+       return Om && Qm(Om, Xm), {
+         image: am
+       }
+     }
```

#### 27. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9517-L9538` → after: `L623-L627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L623-L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L623-L627) · [Before (L9517-L9538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L9517-L9538)

```diff
-         function Am(mm, Hm, Um, xm) {
-           var Am, Dm, Bm, Pm, Lm = [{
-               x: Math.floor(mm.x),
-               y: Math.floor(mm.y)
-             }],
-             Fm = Math.abs(Hm.y - mm.y) > Math.abs(Hm.x - mm.x);
-           Fm ? (Am = Math.floor(mm.y), Dm = Math.floor(mm.x), Bm = Math.floor(Hm.y), Pm = Math.floor(Hm.x)) : (Am = Math.floor(mm.x), Dm = Math.floor(mm.y), Bm = Math.floor(Hm.x), Pm = Math.floor(Hm.y));
-           for (var hm = Math.abs(Bm - Am), bm = Math.abs(Pm - Dm), am = Math.floor(-hm / 2), km = Am < Bm ? 1 : -1, Rm = Dm < Pm ? 1 : -1, lm = !0, Im = Am, Nm = Dm; Im !== Bm + km; Im += km) {
-             var sm = Fm ? Nm : Im,
-               pm = Fm ? Im : Nm;
-             if (Um.get(sm, pm) !== lm && (lm = !lm, Lm.push({
-                 x: sm,
-                 y: pm
-               }), Lm.length === xm + 1)) break;
-             if ((am += bm) > 0) {
-               if (Nm === Pm) break;
- ... (6 more removed lines; see GitHub link above)
+     function Wm(mm, xm) {
+       return im(16, xm, ((xm, Qm) => {
+         xm.fillStyle = mm, xm.fillRect(.3 * Qm, 0, .4 * Qm, Qm)
+       }))
+     }
```

#### 28. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9540-L9550` → after: `L629-L633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L629-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L629-L633) · [Before (L9540-L9550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L9540-L9550)

```diff
-         function Dm(mm, Hm, Um, dm) {
-           var xm, Dm = Hm.y - mm.y,
-             Bm = Hm.x - mm.x,
-             Pm = Am(mm, Hm, Um, Math.ceil(dm / 2)),
-             Lm = Am(mm, {
-               x: mm.x - Bm,
-               y: mm.y - Dm
-             }, Um, Math.ceil(dm / 2)),
-             Fm = Pm.shift() + Lm.shift() - 1;
-           return (xm = Lm.concat(Fm)).concat.apply(xm, Pm)
-         }
+     function jm(mm, xm, Qm) {
+       return im(14, Qm, ((Qm, am) => {
+         Qm.fillStyle = xm, Qm.fillRect(0, 0, am, am), Qm.fillStyle = mm, Qm.fillRect(0, 0, am, .35 * am)
+       }))
+     }
```

#### 29. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9552-L9560` → after: `L635-L642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L635-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L635-L642) · [Before (L9552-L9560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L9552-L9560)

```diff
-         function Bm(mm, Hm) {
-           var Um = xm(mm) / xm(Hm),
-             dm = 0;
-           return Hm.forEach((function(Hm, xm) {
-             dm += Math.pow(mm[xm] - Hm * Um, 2)
-           })), {
-             averageSize: Um,
-             error: dm
-           }
+     function qm(mm, xm) {
+       return im(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, xm, ((xm, Qm) => {
+         const am = Qm / 2;
+         xm.fillStyle = mm, xm.beginPath();
+         for (let mm = 0; mm < 10; mm++) {
+           const Qm = mm % 2 === 0 ? am : .45 * am,
+             Xm = -Math.PI / 2 + mm * Math.PI / 5;
+           xm.lineTo(am + Math.cos(Xm) * Qm, am + Math.sin(Xm) * Qm)
```

#### 30. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9563-L9591` → after: `L648-L697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L648-L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L648-L697) · [Before (L9563-L9591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L9563-L9591)

```diff
-         function Pm(mm, Hm, Um) {
-           try {
-             var dm = Dm(mm, {
-                 x: -1,
-                 y: mm.y
-               }, Um, Hm.length),
-               xm = Dm(mm, {
-                 x: mm.x,
-                 y: -1
-               }, Um, Hm.length),
-               Am = Dm(mm, {
-                 x: Math.max(0, mm.x - mm.y) - 1,
-                 y: Math.max(0, mm.y - mm.x) - 1
-               }, Um, Hm.length),
-               Pm = Dm(mm, {
-                 x: Math.min(Um.width, mm.x + mm.y) + 1,
- ... (13 more removed lines; see GitHub link above)
+     function zm(mm, xm) {
+       return im(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, xm, ((xm, Qm) => {
+         const am = xm.createRadialGradient(Qm / 2, Qm / 2, 0, Qm / 2, Qm / 2, Qm / 2);
+         am.addColorStop(0, "rgba(255,255,255,1)"), am.addColorStop(.25, mm), am.addColorStop(1, "rgba(0,0,0,0)"), xm.fillStyle = am, xm.fillRect(0, 0, Qm, Qm)
+       }))
+     }
+     const Lm = {
+       classic: mm => [Wm("#e63946", mm), Wm("#ffffff", mm), Wm("#ffd166", mm), Wm("#2a9d8f", mm), qm("#ffd166", mm, 14)],
+       blocks: mm => [jm("#6abe30", "#8a5a33", mm), jm("#8a5a33", "#6d4426", mm), jm("#9da3a6", "#7b8083", mm), jm("#7ff3f0", "#3fb7c0", mm)],
+       sweater: mm => [zm("#ffffff", mm, 18), zm("#dff3ff", mm, 12), qm("#ffffff", mm, 12)],
+       festive: mm => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((xm => function(mm, xm) {
+         return im(26, xm, ((xm, Qm) => {
+           xm.font = `${Math.round(.8*Qm)}px sans-serif`, xm.textAlign = "center", xm.textBaseline = "middle", xm.fillText(mm, Qm / 2, Qm / 2 + .05 * Qm)
+         }))
+       }(xm, mm)))
+     };
+ ... (34 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9593-L9598` → after: `L699-L758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L699-L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L699-L758) · [Before (L9593-L9598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L9593-L9598)

```diff
-         function Lm(mm, Hm) {
-           for (var Um = Math.round(Hm.x); mm.get(Um, Math.round(Hm.y));) Um--;
-           for (var dm = Math.round(Hm.x); mm.get(dm, Math.round(Hm.y));) dm++;
-           for (var xm = (Um + dm) / 2, Am = Math.round(Hm.y); mm.get(Math.round(xm), Am);) Am--;
-           for (var Dm = Math.round(Hm.y); mm.get(Math.round(xm), Dm);) Dm++;
-           return {
+     function Rm(mm) {
+       let [xm, Qm] = mm;
+       return xm + Math.random() * (Qm - xm)
+     }
+ 
+     function Hm(mm) {
+       return mm[Math.floor(Math.random() * mm.length)]
+     }
+     class mx {
+       constructor(mm, xm) {
+         var Qm, am, Xm;
+         this.canvas = mm, this.options = xm, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
+           const xm = Math.min(mm - this.lastAt, 50);
+           this.lastAt = mm, this.spawnLingering(xm), this.step(xm), this.draw();
+           const Qm = mm < this.embersUntil || mm < this.rainUntil;
+           this.frame = this.particles.length > 0 || Qm ? requestAnimationFrame(this.Py) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
+ ... (44 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9600` → after: `L760-L881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L760-L881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L760-L881) · [Before (L9600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L9600)

```diff
-             y: (Am + Dm) / 2
+             y: xm,
+             fromX: mm + Math.cos(am) * Xm,
+             fromY: xm + Math.sin(am) * Xm,
+             size: Rm([.5, 1]),
+             lifeMs: Qm * Rm([.55, 1]),
+             additive: !0
+           })
+         }
+       }
+       burst(mm, xm, Qm, am) {
+         const Xm = Cm[this.options.wrap];
+         for (let Om = 0; Om < this.count(Qm); Om++) {
+           const Qm = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
+             Om = Rm(Xm.speed);
+           this.add({
+             sprite: Hm(this.sprites.burst),
+ ... (106 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9604-L9634` → after: `L894-L928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L894-L928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L894-L928) · [Before (L9604-L9634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L9604-L9634)

```diff
-         function Fm(mm, Hm, Um, Am, Bm) {
-           var Lm, Fm, hm;
-           try {
-             Lm = function(mm, Hm, Um, Am) {
-               var Bm = (xm(Dm(mm, Um, Am, 5)) / 7 + xm(Dm(mm, Hm, Am, 5)) / 7 + xm(Dm(Um, mm, Am, 5)) / 7 + xm(Dm(Hm, mm, Am, 5)) / 7) / 4;
-               if (Bm < 1) throw new Error("Invalid module size");
-               var Pm = Math.round(dm(mm, Hm) / Bm),
-                 Lm = Math.round(dm(mm, Um) / Bm),
-                 Fm = Math.floor((Pm + Lm) / 2) + 7;
-               switch (Fm % 4) {
-                 case 0:
-                   Fm++;
-                   break;
-                 case 2:
-                   Fm--
-               }
- ... (15 more removed lines; see GitHub link above)
+     function gx(mm) {
+       let {
+         request: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, nm.A)(), {
+         userContext: Xm
+       } = (0, Dm.d)(), {
+         gift: tm,
+         preview: Zm
+       } = xm, {
+         isTouchScreen: km
+       } = (0, gm.s)(["isTouchScreen"]), om = function(mm) {
+         var xm;
+         const Qm = Em.h.find((xm => xm.id === mm));
+ ... (19 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9636-L9657` → after: `L930-L934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L930-L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L930-L934) · [Before (L9636-L9657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L9636-L9657)

```diff
-             Im = Hm.map((function(Hm) {
-               var Um = (Hm.top.startX + Hm.top.endX + Hm.bottom.startX + Hm.bottom.endX) / 4,
-                 Am = (Hm.top.y + Hm.bottom.y + 1) / 2;
-               if (mm.get(Math.floor(Um), Math.floor(Am))) {
-                 var Dm = [Hm.top.endX - Hm.top.startX, Hm.bottom.endX - Hm.bottom.startX, Hm.bottom.y - Hm.top.y + 1];
-                 return xm(Dm), {
-                   x: Um,
-                   y: Am,
-                   score: Pm({
-                     x: Math.floor(Um),
-                     y: Math.floor(Am)
-                   }, [1, 1, 1], mm) + dm({
-                     x: Um,
-                     y: Am
-                   }, lm)
-                 }
- ... (6 more removed lines; see GitHub link above)
+             gm = new Set;
+           for (const Ym of (0, Xx.e)(Qm)) {
+             const [mm, xm] = Ym.split("|");
+             gm.has(mm) || (gm.add(mm), nm[mm] = xm)
+           }
```

#### 35. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9659-L9660` → after: `L936-L937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L936-L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L936-L937) · [Before (L9659-L9660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L9659-L9660)

```diff
-             alignmentPattern: km >= 15 && Im.length ? Im[0] : lm,
-             dimension: Fm
+             cosmetics: nm,
+             badge: am
```

#### 36. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9663-L9758` → after: `L968-L1128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L968-L1128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L968-L1128) · [Before (L9663-L9758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L9663-L9758)

```diff
-         Hm.locate = function(mm) {
-           for (var Hm = [], Um = [], Am = [], Dm = [], Bm = function(dm) {
-               for (var Bm = 0, Pm = !1, Lm = [0, 0, 0, 0, 0], Fm = function(Hm) {
-                   var Am = mm.get(Hm, dm);
-                   if (Am === Pm) Bm++;
-                   else {
-                     Lm = [Lm[1], Lm[2], Lm[3], Lm[4], Bm], Bm = 1, Pm = Am;
-                     var Fm = xm(Lm) / 7,
-                       hm = Math.abs(Lm[0] - Fm) < Fm && Math.abs(Lm[1] - Fm) < Fm && Math.abs(Lm[2] - 3 * Fm) < 3 * Fm && Math.abs(Lm[3] - Fm) < Fm && Math.abs(Lm[4] - Fm) < Fm && !Am,
-                       bm = xm(Lm.slice(-3)) / 3,
-                       am = Math.abs(Lm[2] - bm) < bm && Math.abs(Lm[3] - bm) < bm && Math.abs(Lm[4] - bm) < bm && Am;
-                     if (hm) {
-                       var km = Hm - Lm[3] - Lm[4],
-                         Rm = km - Lm[2],
-                         lm = {
-                           startX: Rm,
- ... (80 more removed lines; see GitHub link above)
+       }), []), (0, am.useEffect)((() => {
+         const mm = (0, Ox.d)(),
+           Qm = gx.canvas.current,
+           am = Qm && !mm ? new mx(Qm, {
+             wrap: om,
+             tier: Sm,
+             phone: km
+           }) : null,
+           Xm = () => {
+             null === am || void 0 === am || am.resize()
+           };
+         window.addEventListener("resize", Xm),
+           function(mm) {
+             for (const xm of ["wobble", "pop", "sparkle", "sting"]) sm.soundManager.preload(Um(xm, mm))
+           }(Sm), wm("arrive");
+         const Om = new Im({
+ ... (145 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9760-L9784` → after: `L1130-L1141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1130-L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L1130-L1141) · [Before (L9760-L9784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L9760-L9784)

```diff
-           })).filter((function(mm) {
-             return !!mm
-           })).sort((function(mm, Hm) {
-             return mm.score - Hm.score
-           }));
-           if (0 === bm.length) return null;
-           var am = function(mm, Hm, Um) {
-               var xm, Am, Dm, Bm, Pm, Lm, Fm, hm = dm(mm, Hm),
-                 bm = dm(Hm, Um),
-                 am = dm(mm, Um);
-               return bm >= hm && bm >= am ? (Pm = (xm = [Hm, mm, Um])[0], Lm = xm[1], Fm = xm[2]) : am >= bm && am >= hm ? (Pm = (Am = [mm, Hm, Um])[0], Lm = Am[1], Fm = Am[2]) : (Pm = (Dm = [mm, Um, Hm])[0], Lm = Dm[1], Fm = Dm[2]), (Fm.x - Lm.x) * (Pm.y - Lm.y) - (Fm.y - Lm.y)  … [truncated]
-                 bottomLeft: Pm,
-                 topLeft: Lm,
-                 topRight: Fm
-               }
-             }(bm[0].points[0], bm[0].points[1], bm[0].points[2]),
- ... (9 more removed lines; see GitHub link above)
+           }), yx && (0, Pm.jsxs)(ym.g, {
+             className: "GiftOpeningSkip",
+             onClick: vx,
+             children: [Qm("giftOpening:skip"), " ", (0, Pm.jsx)(em.d, {
+               name: "arrow-right"
+             })]
+           }), "done" === Nm && (0, Pm.jsx)(dm, {
+             gift: tm,
+             preview: Zm,
+             analyticsValue: fm,
+             onReplay: () => {
+               im(pm + 1)
```

#### 38. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9786-L9788` → after: `L1143-L1187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1143-L1187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L1143-L1187) · [Before (L9786-L9788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L9786-L9788)

```diff
-             bottomLeft: {
-               x: lm.x,
-               y: lm.y
+             onClose: Yx
+           })]
+         })
+       })
+     }
+   },
+   39467: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       soundManager: () => um,
+       soundVolumes: () => Vm
+     });
+     var am = Qm(14117),
+       Xm = Qm(8598),
+       Om = Qm(14109),
+       nm = Qm(39471),
+       gm = Qm(39491),
+ ... (29 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9790-L9793` → after: `L1189-L1191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1189-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L1189-L1191) · [Before (L9790-L9793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L9790-L9793)

```diff
-             dimension: Im.dimension,
-             topLeft: {
-               x: Rm.x,
-               y: Rm.y
+             fade: (mm, xm, Xm) => {
+               var Om;
+               return null === (Om = this.liveHowl()) || void 0 === Om || Om.fade(mm, xm, Xm, Qm), am
```

#### 40. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9795-L9797` → after: `L1193-L1195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1193-L1195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L1193-L1195) · [Before (L9795-L9797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L9795-L9797)

```diff
-             topRight: {
-               x: km.x,
-               y: km.y
+             rate: mm => {
+               var xm;
+               return null === (xm = this.liveHowl()) || void 0 === xm || xm.rate(mm, Qm), am
```

#### 41. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9799-L9822` → after: `L1197-L1253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1197-L1253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L1197-L1253) · [Before (L9799-L9822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L9799-L9822)

```diff
-           });
-           var sm = Lm(mm, km),
-             pm = Lm(mm, Rm),
-             Mm = Lm(mm, lm),
-             Km = Fm(mm, Am, sm, pm, Mm);
-           return Km && Nm.push({
-             alignmentPattern: {
-               x: Km.alignmentPattern.x,
-               y: Km.alignmentPattern.y
-             },
-             bottomLeft: {
-               x: Mm.x,
-               y: Mm.y
-             },
-             topLeft: {
-               x: pm.x,
- ... (8 more removed lines; see GitHub link above)
+           };
+         return am
+       }
+       liveHowl() {
+         return this._unloaded ? null : this._howl
+       }
+       loaded() {
+         return "loaded" === this._howl.state()
+       }
+       unloadOnceIdle() {
+         (0, Om.i)(this._howl, (() => {
+           this._unloaded = !0
+         }))
+       }
+       setGlobalVolume(mm) {
+         this._volumeMultiplier.setMultiplierType("globalVolume", mm), this._howl.volume(mm)
+ ... (41 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9824-L9825` → after: `L1255-L1268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1255-L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/285.js#L1255-L1268) · [Before (L9824-L9825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/285.js#L9824-L9825)

```diff
-       }]).default
-     }, mm.exports = Hm()
+         return Xm
+       }
+       makeSound(mm, xm) {
+         (0, Fm.e)(xm);
+         const Qm = new Dm(xm, cm.e.get("soundVolume"));
+         return mm[xm] = Qm, Qm
+       }
+       freeSoundsAfterGame() {
+         (0, bm.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+       }
+       freeSounds() {
+         for (const [mm, xm] of Object.entries(this.stereoSounds)) !Km.d.has((0, am.h)(mm)) && xm.loaded() && (xm.unloadOnceIdle(), delete this.stereoSounds[mm])
+       }
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/286.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/286.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469)

#### 1. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/286.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/286.js#L2)

```diff
- export const ids = [286];
+ export const ids = [284, 286];
```

#### 2. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/286.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/286.js#L4)

```diff
-   39861: (mm, Hm, Um) => {
+   42534: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/286.js#L6-L7) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/286.js#L6-L7)

```diff
-       coreDevTools: () => xm,
-       devTools: () => Am
+       openTeamRace: () => rx,
+       showTeamRaceResult: () => dx
```

#### 4. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L9` → after: `L9-L1368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L9-L1368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/286.js#L9-L1368) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/286.js#L9)

```diff
-     var dm = Um(1603);
+     Qm(5567), Qm(39939), Qm(39941);
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(54),
+       nm = Qm(1469),
+       gm = Qm(1805),
+       Ym = Qm(6015),
+       cm = Qm(39467),
+       Km = Qm(39441),
+       ym = Qm(5440),
+       em = Qm(4907),
+       Fm = Qm(1835),
+       bm = Qm(4068),
+       Vm = Qm(1934),
+       Dm = Qm(1577),
+       um = Qm(1394),
+ ... (1344 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L11-L23` → after: `L1370-L1374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R1370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L1370-L1374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/286.js#L1370-L1374) · [Before (L11-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/286.js#L11-L23)

```diff
-       tools: Um(39866).b,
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
-       }
+       gunHeadshot: .96,
+       bulletShellBounce: .18,
+       firstPersonReload: .24,
+       thirdPersonReload: .08,
+       gunShot: .4
```

#### 6. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L27-L50` → after: `L1420-L1471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R1420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L1420-L1471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/286.js#L1420-L1471) · [Before (L27-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/286.js#L27-L50)

```diff
-         this.host = xm
-       }
-       setHost(mm) {
-         this.host = null !== mm && void 0 !== mm ? mm : xm
-       }
-       supports(mm) {
-         return this.host.tools.has(mm)
-       }
-       downloadScene(mm, Hm) {
-         return this.host.downloadScene(mm, Hm)
-       }
-       setAmbientLightIntensity(mm) {
-         return this.host.setAmbientLightIntensity(mm)
-       }
-       capturePhoto(mm, Hm, Um) {
-         return this.host.capturePhoto(mm, Hm, Um)
- ... (8 more removed lines; see GitHub link above)
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ym.k.subscribe("appManagerUpdated|soundVolume", (mm => {
+           for (const xm of Object.values(this.stereoSounds)) xm.setGlobalVolume(mm)
+         }))
+       }
+       play(mm, xm) {
+         return this.loadSound(this.stereoSounds, mm).play(xm)
+       }
+       preload(mm) {
+         const xm = (0, am.n)(mm) ? [mm] : (0, am.u)(mm);
+         if (0 === xm.length) throw new Error(`Invalid sound name ${mm} (no sound has it or starts with it)`);
+         for (const Qm of xm) this.loadSound(this.stereoSounds, Qm)
+       }
+       preloadAtIdle(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : em.f;
+         const Qm = mm.filter((mm => !this.idlePreloads.has(mm)));
+         for (const Xm of Qm) this.idlePreloads.add(Xm);
+ ... (36 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/287.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/287.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1)

#### 1. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/287.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/287.js#L2)

```diff
- export const ids = [286, 287];
+ export const ids = [287];
```

#### 2. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L4-L56` → after: `L4-L9825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L4-L9825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/287.js#L4-L9825) · [Before (L4-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/287.js#L4-L56)

```diff
-   39866: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => dm
-     });
-     const dm = new Set(["chunkBorders"])
-   },
-   39861: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       coreDevTools: () => xm,
-       devTools: () => Am
-     });
-     var dm = Um(1603);
-     const xm = {
-       tools: Um(39866).b,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
- ... (37 more removed lines; see GitHub link above)
+   39498: function(mm) {
+     var xm;
+     "undefined" !== typeof self && self, xm = function() {
+       return function(mm) {
+         var xm = {};
+ 
+         function Qm(am) {
+           if (xm[am]) return xm[am].exports;
+           var Xm = xm[am] = {
+             i: am,
+             l: !1,
+             exports: {}
+           };
+           return mm[am].call(Xm.exports, Xm, Xm.exports, Qm), Xm.l = !0, Xm.exports
+         }
+         return Qm.m = mm, Qm.c = xm, Qm.d = function(mm, xm, am) {
+ ... (9806 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/288.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/288.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1)

#### 1. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/288.js#L4-L7) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/288.js#L4-L6)

```diff
-   39872: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => om
+   39573: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       coreDevTools: () => Xm,
+       devTools: () => Om
```

#### 2. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8-L51` → after: `L9-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/288.js#L9-L22) · [Before (L8-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/288.js#L8-L51)

```diff
-     var dm = Um(50),
-       xm = Um(39889),
-       Am = Um(14),
-       Dm = Um(1471),
-       Bm = Um(5352),
-       Pm = Um(7861),
-       Lm = Um(1953),
-       Fm = Um(3076),
-       hm = Um(1957),
-       bm = Um(4911),
-       am = Um(1946),
-       km = Um(1585),
-       Rm = Um(2317),
-       lm = Um(3097),
-       Im = Um(3135),
-       Nm = Um(1376),
- ... (28 more removed lines; see GitHub link above)
+     var am = Qm(1588);
+     const Xm = {
+       tools: Qm(39582).b,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
+       },
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
+       },
+       snapshotNextFrame: async () => {
+         throw new Error("No game is drawing yet")
```

#### 3. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L53-L65` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L24-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/288.js#L24-L27) · [Before (L53-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/288.js#L53-L65)

```diff
-       try {
-         xm = await mm(Km.g, {
-           code: Um,
-           trafficCode: dm
-         })
-       } catch (Dm) {
-         return Dm instanceof sm.b && 435 === Dm.httpCode && Dm.errorMessageForUser === Km.i ? {
-           ok: !1,
-           reason: "tooFast"
-         } : (console.error("Redeeming a gift card failed:", Dm), {
-           ok: !1,
-           reason: "failed"
-         })
+     };
+     const Om = new class {
+       constructor() {
+         this.host = Xm
```

#### 4. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L67-L198` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L29-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/288.js#L29-L30) · [Before (L67-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/288.js#L67-L198)

```diff
-       const Am = function(mm) {
-         if ("object" !== typeof mm || null === mm) return null;
-         const Hm = mm;
-         if (!0 === Hm.ok) {
-           if ("number" !== typeof Hm.gems || "number" !== typeof Hm.balance) return null;
-           const mm = {
-             ok: !0,
-             gems: Hm.gems,
-             balance: Hm.balance
-           };
-           return !0 === Hm.alreadyRedeemed ? {
-             ...mm,
-             alreadyRedeemed: !0
-           } : mm
-         }
-         if (!1 !== Hm.ok || "string" !== typeof Hm.reason) return null;
- ... (116 more removed lines; see GitHub link above)
+       setHost(mm) {
+         this.host = null !== mm && void 0 !== mm ? mm : Xm
```

#### 5. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L200-L298` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L32-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/288.js#L32-L33) · [Before (L200-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/288.js#L200-L298)

```diff
-       const UH = ym && (0, jm.jsx)("div", {
-           className: ("notYetRedeemable" === ym.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
-           children: (0, tm.e)(Km, ym)
-         }),
-         dH = (0, jm.jsx)(lm.b, {
-           disabled: rm,
-           onClick: () => {
-             Em(null), Sm({
-               kind: "enter"
-             })
-           },
-           children: Km("giftCardRedeem:changeCode")
-         });
-       if ("done" === em.kind) return (0, jm.jsxs)("div", {
-         className: "GiftCardRedeemStep GiftCardRedeemDone",
-         children: [(0, jm.jsx)(Lm.b, {
- ... (83 more removed lines; see GitHub link above)
+       supports(mm) {
+         return this.host.tools.has(mm)
```

#### 6. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L300-L397` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L35-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/288.js#L35-L36) · [Before (L300-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/288.js#L300-L397)

```diff
-       const xH = null !== Ym && Ym !== Vm,
-         AH = () => {
-           xH && (Em(null), Sm({
-             kind: "confirm"
-           }))
-         };
-       return (0, jm.jsxs)("div", {
-         className: "GiftCardRedeemStep",
-         "data-replay-mask-input": !0,
-         children: [(0, jm.jsx)(km.b, {
-           children: Km("giftCardRedeem:title")
-         }), (0, jm.jsx)(Rm.b, {
-           className: "GiftCardRedeemInput",
-           domRef: Gm,
-           defaultValue: um,
-           placeholderText: Km("giftCardRedeem:codePlaceholder"),
- ... (82 more removed lines; see GitHub link above)
+       downloadScene(mm, xm) {
+         return this.host.downloadScene(mm, xm)
```

#### 7. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L399-L446` → after: `L38-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L38-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/288.js#L38-L50) · [Before (L399-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/288.js#L399-L446)

```diff
-     }
- 
-     function Bm(mm) {
-       return "invalid" === mm.reason || "notYetRedeemable" === mm.reason
-     }
-   },
-   39878: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => xm,
-       g: () => dm,
-       i: () => Am,
-       k: () => Bm,
-       n: () => Dm
-     });
-     const dm = "/index/gift-cards/redeem",
-       xm = "/index/gift-cards/purchased",
- ... (32 more removed lines; see GitHub link above)
+       setAmbientLightIntensity(mm) {
+         return this.host.setAmbientLightIntensity(mm)
+       }
+       capturePhoto(mm, xm, Qm) {
+         return this.host.capturePhoto(mm, xm, Qm)
+       }
+       snapshotNextFrame() {
+         return this.host.snapshotNextFrame()
+       }
+     };
+     (0, am.pb)((() => {
+       Om.setHost(Xm)
+     }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/289.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/289.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848)

#### 1. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/289.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/289.js#L2)

```diff
- export const ids = [289];
+ export const ids = [288, 289];
```

#### 2. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L4` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/289.js#L4-L10) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/289.js#L4)

```diff
-   43500: (mm, Hm, Um) => {
+   39582: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => am
+     });
+     const am = new Set(["chunkBorders"])
+   },
+   39573: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L6` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L12-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/289.js#L12-L13) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/289.js#L6)

```diff
-       default: () => tH
+       coreDevTools: () => Xm,
+       devTools: () => Om
```

#### 4. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L8-L192` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/289.js#L15) · [Before (L8-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/289.js#L8-L192)

```diff
-     Um(43508);
-     var dm = Um(2119),
-       xm = Um(1471),
-       Am = Um(5218),
-       Dm = Um(6741),
-       Bm = Um(7884),
-       Pm = Um(1997),
-       Lm = Um(40150),
-       Fm = Um(1544),
-       hm = (Um(5712), Um(50)),
-       bm = Um(1319),
-       am = Um.n(bm),
-       km = Um(5727),
-       Rm = Um(5738),
-       lm = Um(1946),
-       Im = Um(7428),
- ... (169 more removed lines; see GitHub link above)
+     var am = Qm(1588);
```

#### 5. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L194-L195` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/289.js#L17-L19) · [Before (L194-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/289.js#L194-L195)

```diff
-         redeemed: "giftCard:statusRedeemed",
-         voided: "giftCard:statusVoided"
+       tools: Qm(39582).b,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
```

#### 6. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L197-L204` → after: `L21-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L21-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/289.js#L21-L28) · [Before (L197-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/289.js#L197-L204)

```diff
-       ym = [3e3, 6e3, 12e3, 24e3];
- 
-     function Em(mm, Hm) {
-       const Um = Hm.filter((Hm => void 0 !== Hm.intentId && mm.includes(Hm.intentId))),
-         dm = new Set(Um.map((mm => mm.intentId)));
-       return {
-         bought: Um,
-         unlisted: mm.filter((mm => !dm.has(mm)))
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
+       },
+       snapshotNextFrame: async () => {
+         throw new Error("No game is drawing yet")
```

#### 7. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L206-L355` → after: `L30-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L30-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/289.js#L30-L33) · [Before (L206-L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/289.js#L206-L355)

```diff
-     }
- 
-     function Vm(mm) {
-       let {
-         card: Hm
-       } = mm;
-       const {
-         t: Um
-       } = (0, xm.I)(), dm = Hm.gems.toLocaleString();
-       return (0, Km.jsxs)("li", {
-         className: "GiftCardCode",
-         children: [(0, Km.jsx)("span", {
-           className: "SmallTextBold",
-           children: Um("giftCard:codeGems", {
-             gems: dm
-           })
- ... (134 more removed lines; see GitHub link above)
+     };
+     const Om = new class {
+       constructor() {
+         this.host = Xm
```

#### 8. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L357-L362` → after: `L35-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L35-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/289.js#L35-L52) · [Before (L357-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/289.js#L357-L362)

```diff
-     }
-     var BH = Um(5421),
-       PH = Um(151);
-     const LH = {
-       day: PH.g,
-       week: 7 * PH.g
+       setHost(mm) {
+         this.host = null !== mm && void 0 !== mm ? mm : Xm
+       }
+       supports(mm) {
+         return this.host.tools.has(mm)
+       }
+       downloadScene(mm, xm) {
+         return this.host.downloadScene(mm, xm)
+       }
+       setAmbientLightIntensity(mm) {
+         return this.host.setAmbientLightIntensity(mm)
+       }
+       capturePhoto(mm, xm, Qm) {
+         return this.host.capturePhoto(mm, xm, Qm)
+       }
+       snapshotNextFrame() {
+ ... (2 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L364-L946` → after: `L54-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L54-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/289.js#L54-L57) · [Before (L364-L946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/289.js#L364-L946)

```diff
-     PH.j;
- 
-     function FH(mm, Hm) {
-       const Um = LH[mm];
-       return (Math.floor(Hm / Um) + 1) * Um
-     }
-     var hH = Um(5552),
-       bH = Um(5497),
-       aH = Um(5573),
-       kH = Um(17),
-       RH = Um(1511);
-     const lH = 6e5;
-     let IH = !1;
- 
-     function NH(mm) {
-       return {
- ... (567 more removed lines; see GitHub link above)
+     (0, am.pb)((() => {
+       Om.setHost(Xm)
+     }))
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/290.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/290.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b)

#### 1. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/290.js#L4)

```diff
-   39929: (mm, Hm, Um) => {
+   39589: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L6-L43` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L6) · [Before (L6-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/290.js#L6-L43)

```diff
-       d: () => Am,
-       f: () => xm,
-       g: () => dm
-     });
-     const dm = 64,
-       xm = 1e6;
-     class Am {
-       constructor() {
-         this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
-       }
-       read(mm, Hm) {
-         const Um = mm - this.timedTotal >>> 0,
-           Am = Hm - this.usTotal >>> 0,
-           Dm = this.primed;
-         return this.timedTotal = mm, this.usTotal = Hm, this.primed = !0, !(!Dm || Um > dm || Am > Um * xm) && (this.timed = Um, this.us = Am, !0)
-       }
- ... (22 more removed lines; see GitHub link above)
+       b: () => hm
```

#### 3. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L45-L85` → after: `L8-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L8-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L8-L50) · [Before (L45-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/290.js#L45-L85)

```diff
-     var dm = Um(936),
-       xm = Um(14),
-       Am = Um(92),
-       Dm = Um(2179),
-       Bm = Um(6886),
-       Pm = Um(6606),
-       Lm = Um(6612),
-       Fm = Um(6584),
-       hm = Um(6601);
-     Um(3896), Um(3911);
-     let bm = null;
- 
-     function am() {
-       return null !== bm && !(0, Am.isMobile)()
-     }
-     var km = Um(6617),
- ... (25 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(39605),
+       Om = Qm(16),
+       nm = Qm(1469),
+       gm = Qm(5522),
+       Ym = Qm(7863),
+       cm = Qm(1940),
+       Km = Qm(3041),
+       ym = Qm(1949),
+       em = Qm(4998),
+       Fm = Qm(1934),
+       bm = Qm(1577),
+       Vm = Qm(2307),
+       Dm = Qm(3062),
+       um = Qm(3112),
+       Pm = Qm(1394),
+ ... (27 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L88-L270` → after: `L53-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L53-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L53-L64) · [Before (L88-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/290.js#L88-L270)

```diff
-       reset() {
-         this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
-       }
-     }
-     const {
-       windows: Nm,
-       target: sm,
-       stepDown: pm,
-       stepUp: Mm,
-       noGain: Km,
-       probe: Qm,
-       gpuBoundStep: qm
-     } = Lm.d, cm = 1e3 / 60 * 1.08, Xm = 1e3 / 55, tm = 1e3 / 45, jm = 1e3 / 30 * .92, Zm = 1e3 / 30 * 1.08;
-     class Cm {
-       constructor() {
-         this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
- ... (167 more removed lines; see GitHub link above)
+       try {
+         Xm = await mm(Zm.i, {
+           code: Qm,
+           trafficCode: am
+         })
+       } catch (nm) {
+         return nm instanceof tm.d && 435 === nm.httpCode && nm.errorMessageForUser === Zm.l ? {
+           ok: !1,
+           reason: "tooFast"
+         } : (console.error("Redeeming a gift card failed:", nm), {
+           ok: !1,
+           reason: "failed"
```

#### 5. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L273-L353` → after: `L67-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L67-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L67-L80) · [Before (L273-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/290.js#L273-L353)

```diff
-       decide(mm, Hm, Um, dm) {
-         var xm, Am, Dm, Bm;
-         const {
-           dropping: Pm,
-           masked: Lm
-         } = Um;
-         128 === this.windows.length && this.windows.shift();
-         const Fm = {
-           atMs: dm,
-           step: this.step,
-           fps: Math.round(10 * mm) / 10,
-           windows: Hm,
-           masked: Lm,
-           dropping: Pm
-         };
-         this.windows.push(Fm), null === (xm = (Am = this.hooks).window) || void 0 === xm || xm.call(Am, Fm), this.decideFrom(mm, Hm, Um, dm), null === (Dm = (Bm = this.hooks).decided) || void 0 === Dm || Dm.call(Bm)
- ... (65 more removed lines; see GitHub link above)
+       const Om = function(mm) {
+         if ("object" !== typeof mm || null === mm) return null;
+         const xm = mm;
+         if (!0 === xm.ok) {
+           if ("number" !== typeof xm.gems || "number" !== typeof xm.balance) return null;
+           const mm = {
+             ok: !0,
+             gems: xm.gems,
+             balance: xm.balance
+           };
+           return !0 === xm.alreadyRedeemed ? {
+             ...mm,
+             alreadyRedeemed: !0
+           } : mm
```

#### 6. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L355-L390` → after: `L82-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L82-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L82-L96) · [Before (L355-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/290.js#L355-L390)

```diff
-       }
-       watch(mm, Hm, Um, dm, xm) {
-         const {
-           dropping: Am,
-           masked: Dm
-         } = dm, Bm = this.climbed;
-         if (null !== Bm && !Am && !Dm && ++Bm.heldWindows >= Mm.heldWindows && (this.climbed = null, this.record(xm, mm, "held"), this.hooks.held(this.step)), Am ? this.dropRun.add(mm, Hm, dm) : this.dropRun.reset(), "hold" !== Um && (this.cleanRun = "rise" === Um ? this.cleanRun … [truncated]
-         const Pm = null !== this.climbed ? Mm : pm,
-           Lm = this.dropRun;
-         if (Lm.windows >= (Lm.masked ? Pm.maskedWindows : Pm.dropWindows)) {
-           const Hm = Lm.fps(),
-             Um = Lm.clean >= pm.dropWindows && Hm < this.noGainFps[this.step] * Km.heavierShare,
-             dm = Lm.cause(Hm);
-           this.dropRun.reset();
-           const Am = this.climbed;
-           if (this.step !== this.causeStep || null !== Am || this.slowReported || (this.slowReported = !0, this.hooks.slow(dm)), null !== Am) this.failUp(this.step, Am.from, mm, xm), this.climbed = Am.below;
- ... (20 more removed lines; see GitHub link above)
+         if (!1 !== xm.ok || "string" !== typeof xm.reason) return null;
+         switch (xm.reason) {
+           case "notYetRedeemable":
+             return "number" === typeof xm.redeemableAt ? {
+               ok: !1,
+               reason: "notYetRedeemable",
+               redeemableAt: xm.redeemableAt
+             } : null;
+           case "rateLimited":
+           case "dailyLimit":
+             return "number" === typeof xm.retryAt ? {
+               ok: !1,
+               reason: xm.reason,
+               retryAt: xm.retryAt
+             } : null
```

#### 7. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L392-L551` → after: `L98-L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L98-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L98-L112) · [Before (L392-L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/290.js#L392-L551)

```diff
-         const hm = this.step - 1;
-         hm < 0 || xm < this.upUntilMs[hm] || (this.cleanRun >= (this.climbing ? Mm.climbWindows : Mm.cleanWindows) ? this.tryUp(mm, xm, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= Qm.windows && this.baseCount > 0 && xm >= this.probeUntilMs[hm … [truncated]
-       }
-       rungBlock(mm) {
-         let {
-           mainShare: Hm,
-           gpuBusy: Um
-         } = mm;
-         return null !== Hm && Hm >= qm.cpuBoundShare ? "cpu_bound" : this.gpuBoundOnly ? null === Um ? "gpu_unread" : Um < qm.gpuBusyShare ? "gpu_light" : null : null
-       }
-       tryUp(mm, Hm, Um) {
-         const dm = this.probeShare > 0 ? this.baseMedian() : 0;
-         this.phase = {
-           kind: "up",
-           from: this.step,
-           judged: 0,
- ... (144 more removed lines; see GitHub link above)
+         return {
+           ok: !1,
+           reason: om.has(xm.reason) ? xm.reason : "unavailable"
+         }
+       }(Xm);
+       return null === Om ? (console.error("Redeeming a gift card got an answer it can't read:", Xm), {
+         ok: !1,
+         reason: "failed"
+       }) : Om
+     }
+     var Tm = Qm(39586),
+       rm = Qm(39597),
+       dm = Qm(1375);
+     const sm = 6e4,
+       Gm = 5e3;
```

#### 8. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L554-L557` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L115) · [Before (L554-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/290.js#L554-L557)

```diff
-       var Hm;
-       const Um = Math.floor(mm + 1e-6),
-         dm = null !== (Hm = Gm[Um]) && void 0 !== Hm ? Hm : "many";
-       return mm - Um < .001 ? dm : `${dm} plus`
+       return null === (0, Xm.g)(mm) && mm.replace(/[\s-]/g, "").length >= Xm.b
```

#### 9. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L562-L563` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L120-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L120-L121) · [Before (L562-L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/290.js#L562-L563)

```diff
-         fps: Hm,
-         targetFps: Um
+         initialCode: xm,
+         onSpend: Qm
```

#### 10. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L567-L844` → after: `L124-L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L124-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L124-L157) · [Before (L567-L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/290.js#L567-L844)

```diff
-         cleanShare: dm,
-         dropShare: xm
-       } = Lm.d.target;
-       return Hm >= Um * dm ? "fps at target" : Hm < Um * xm ? "fps dropping" : "fps near target"
-     }
- 
-     function im(mm) {
-       let {
-         dpr: Hm,
-         displayScale: Um
-       } = mm;
-       return null === Um ? "display scale none" : Math.abs(Hm - Um) < .001 ? "display scale same" : "display scale zoomed"
-     }
- 
-     function mH() {
-       var mm, Hm;
- ... (262 more removed lines; see GitHub link above)
+         t: Zm
+       } = (0, nm.A)(), km = function() {
+         const mm = (0, Tm.b)(),
+           [xm, Qm] = (0, am.useState)(!1);
+         return (0, am.useEffect)((() => {
+           if (null !== mm) return;
+           const xm = setTimeout((() => {
+             Qm(!0)
+           }), Gm);
+           return () => {
+             clearTimeout(xm)
+           }
+         }), [mm]), null !== mm && void 0 !== mm ? mm : xm ? "on" : null
+       }(), {
+         userContext: om,
+         isUserContextUpdating: hm
+ ... (18 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L846-L927` → after: `L159-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L159-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L159-L161) · [Before (L846-L927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/290.js#L846-L927)

```diff
-       }
-       var Hm;
-       return OH
-     }
- 
-     function wH(mm, Hm) {
-       return (0, Pm.K)(mm, (0, Pm.L)(Hm))
-     }
- 
-     function YH(mm, Hm) {
-       var Um;
-       const dm = Hm.indexOf(null !== (Um = mm.failedUpN) && void 0 !== Um ? Um : -1);
-       return dm >= 0 && rH(mm.failedUpAt) ? {
-         step: dm,
-         untilMs: performance.now() + Lm.d.stepUp.failWaitsMs[0]
-       } : null
- ... (66 more removed lines; see GitHub link above)
+       }), [Wm]);
+       const mx = null === Mm || void 0 === Mm ? void 0 : Mm.reason;
+       if ((0, am.useEffect)((() => {
```

#### 12. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L929-L1001` → after: `L163-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L163-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L163-L193) · [Before (L929-L1001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/290.js#L929-L1001)

```diff
-           null === (mm = XH) || void 0 === mm || mm.stop(), null === (Hm = iH) || void 0 === Hm || Hm.hidden()
-         } catch (Um) {
-           eU("hidden", Um), console.error("The quality steps stopped", Um)
-         }
-       }))
-     }
-     let kU = 0,
-       RU = !0,
-       lU = !0,
-       IU = null,
-       NU = "";
- 
-     function sU() {
-       return `${window.innerWidth}x${window.innerHeight}`
-     }
- 
- ... (57 more removed lines; see GitHub link above)
+           "enter" === Em.kind && "invalid" === mx && (null === (mm = Lm.current) || void 0 === mm || mm.focus(), null === (xm = Lm.current) || void 0 === xm || xm.select())
+         }), [Em.kind, mx]), "on" !== km) return (0, dm.jsxs)("div", {
+         className: "GiftCardRedeemStep",
+         children: [(0, dm.jsx)(bm.c, {
+           children: Zm("giftCardRedeem:title")
+         }), null === km ? (0, dm.jsx)(ym.c, {}) : (0, dm.jsx)("div", {
+           className: "GiftCardRedeemText",
+           children: Zm("offSite" === km ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
+         })]
+       });
+       async function xx() {
+         if (null === Rm || pm) return;
+         lm(!0), im(null);
+         const mm = await
+         function(mm) {
+           return Sm(((mm, xm) => (0, Am.postJsonWithMetricsCookiesAndJsonResponse)(`${Jm.clientSideServerUrls.indexUrl}${mm}`, xm, {
+ ... (15 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1003-L1033` → after: `L195-L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L195-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L195-L208) · [Before (L1003-L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/290.js#L1003-L1033)

```diff
-         }(mm, bm);
-         null !== Hm && ZH(Hm, {
-           milestone: "desktop_floor_step",
-           value: Hm,
-           atMs: performance.now()
-         })
-       };
-       iH = new ym({
-           changed: (mm, Hm) => {
-             var Um;
-             null === (Um = IU) || void 0 === Um || Um.changed(Hm.why), xU(), XU(Hm.why, vU(Hm)), am(Hm)
-           },
-           judged: mm => {
-             XU(mm.why, vU(mm), !0), am(mm)
-           },
-           slow: mm => {
- ... (15 more removed lines; see GitHub link above)
+           im(xm), (0, rm.i)(xm) && (jm(Rm), Bm({
+             kind: "enter"
+           }))
+         }
+       }
+       const Qx = Mm && (0, dm.jsx)("div", {
+           className: ("notYetRedeemable" === Mm.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
+           children: (0, rm.c)(Zm, Mm)
+         }),
+         ax = (0, dm.jsx)(Dm.e, {
+           disabled: pm,
+           onClick: () => {
+             im(null), Bm({
+               kind: "enter"
```

#### 14. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1036-L1049` → after: `L211-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L211-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L211-L245) · [Before (L1036-L1049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/290.js#L1036-L1049)

```diff
-           held: mm => {
-             var Hm;
-             const Um = QH()[mm],
-               dm = {
-                 heldN: Um,
-                 heldAt: Date.now(),
-                 heldTarget: pH()
-               };
-             (null === (Hm = zH()) || void 0 === Hm ? void 0 : Hm.failedUpN) === Um && (dm.failedUpN = void 0), MU(dm)
-           },
-           upFailed: mm => {
-             MU({
-               failedUpN: QH()[mm],
-               failedUpAt: Date.now()
+           children: Zm("giftCardRedeem:changeCode")
+         });
+       if ("done" === Em.kind) return (0, dm.jsxs)("div", {
+         className: "GiftCardRedeemStep GiftCardRedeemDone",
+         children: [(0, dm.jsx)(cm.d, {
+           showSignal: qm
+         }), Em.alreadyRedeemed ? (0, dm.jsxs)(dm.Fragment, {
+           children: [(0, dm.jsx)(bm.c, {
+             children: Zm("giftCardRedeem:title")
+           }), (0, dm.jsx)("div", {
+             className: "GiftCardRedeemText",
+             children: Zm("giftCardRedeem:alreadyRedeemed")
+           })]
+         }) : (0, dm.jsxs)(dm.Fragment, {
+           children: [(0, dm.jsx)(bm.c, {
+             children: Zm("giftCardRedeem:doneTitle")
+ ... (19 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1052-L1054` → after: `L248-L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L248-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L248-L273) · [Before (L1052-L1054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/290.js#L1052-L1054)

```diff
-           noGain: mm => {
-             tU({
-               noGain: null === mm ? void 0 : JH(mm)
+           children: Zm("giftCardRedeem:another")
+         })]
+       });
+       if ("confirm" === Em.kind && (hm || !Hm)) return (0, dm.jsxs)("div", {
+         className: "GiftCardRedeemStep",
+         children: [(0, dm.jsx)(bm.c, {
+           children: Zm("giftCardRedeem:loginTitle")
+         }), hm ? (0, dm.jsx)(ym.c, {}) : (0, dm.jsxs)(dm.Fragment, {
+           children: [(0, dm.jsx)("div", {
+             className: "GiftCardRedeemText",
+             children: Zm("giftCardRedeem:loginText")
+           }), (0, dm.jsx)(Km.b, {
+             showProgressUpdateMessage: !1
+           })]
+         }), ax]
+       });
+ ... (10 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1056-L1086` → after: `L275-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L275-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L275-L283) · [Before (L1056-L1086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/290.js#L1056-L1086)

```diff
-           },
-           window: mm => {
-             var Hm;
-             null === (Hm = IU) || void 0 === Hm || Hm.window(mm)
-           },
-           decided: () => {
-             var mm;
-             null === (mm = IU) || void 0 === mm || mm.settle()
-           },
-           stopped: () => {
-             var mm;
-             null === (mm = IU) || void 0 === mm || mm.stopped()
-           }
-         }, {
-           lowest: Bm,
-           startStep: xm,
- ... (15 more removed lines; see GitHub link above)
+           }), (0, dm.jsx)("div", {
+             className: "GiftCardRedeemCode",
+             children: (0, Xm.f)(Rm)
+           }), Qx, (0, dm.jsx)(Fm.l, {
+             className: "GiftCardRedeemPrimary",
+             loading: pm,
+             padDefaultFocus: !0,
+             onClick: () => {
+               xx()
```

#### 17. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1088-L1092` → after: `L285-L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L285-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L285-L294) · [Before (L1088-L1092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/290.js#L1088-L1092)

```diff
-             mark: mm => {
-               ZH(mm.startsWith("steady_open_") ? "steady_open" : mm, {
-                 milestone: "steady_picture",
-                 value: mm,
-                 atMs: performance.now()
+             children: Zm("giftCardRedeem:redeem")
+           }), (0, dm.jsxs)("div", {
+             className: "GiftCardRedeemLinks",
+             children: [ax, !(0, Om.i)(Um) && (0, dm.jsx)(Dm.e, {
+               disabled: pm,
+               onClick: () => {
+                 (0, Ym.f)(om.whamm)
+               },
+               children: Zm("giftCardRedeem:switchAccount", {
+                 name: mm
```

#### 18. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1094-L1132` → after: `L296-L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L296-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L296-L298) · [Before (L1094-L1132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/290.js#L1094-L1132)

```diff
-             },
-             hold: () => {
-               mm.hold()
-             }
-           }), NU = sU(), IU.start(Hm === dH, yH())
-         }(iH, Bm),
-         function(mm) {
-           const Hm = {
-             get step() {
-               return mm.currentStep()
-             },
-             get n() {
-               var mm;
-               return null !== (mm = DU()) && void 0 !== mm ? mm : BU()
-             },
-             get scale() {
- ... (23 more removed lines; see GitHub link above)
+             })]
+           })]
+         })
```

#### 19. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1135-L1241` → after: `L336-L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L336-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L336-L343) · [Before (L1135-L1241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/290.js#L1135-L1241)

```diff
-     const qU = new class {
-       constructor(mm, Hm) {
-         this.send = mm, this.read = Hm, this.last = null
-       }
-       start() {
-         this.guarded((() => {
-           this.last = this.read()
-         }))
-       }
-       lastAuto() {
-         return null === this.last ? null : this.last.auto
-       }
-       note(mm, Hm) {
-         let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const dm = this.last;
-         null !== dm && this.guarded((() => {
- ... (91 more removed lines; see GitHub link above)
+   },
+   39586: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Om,
+       e: () => nm
+     });
+     var am = Qm(89),
+       Xm = Qm(4985);
```

#### 20. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1244-L1248` → after: `L346-L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L346-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L346-L348) · [Before (L1244-L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/290.js#L1244-L1248)

```diff
-       var mm, Hm, Um, dm, xm;
-       return {
-         fps: null !== (mm = null === (Hm = iH) || void 0 === Hm || null === (Um = Hm.windows.at(-1)) || void 0 === Um ? void 0 : Um.fps) && void 0 !== mm ? mm : null,
-         targetFps: null !== (dm = null === (xm = iH) || void 0 === xm ? void 0 : xm.lastTarget()) && void 0 !== dm ? dm : null
-       }
+       const mm = am.featureFlags.isOwnTopLevelSite,
+         xm = Xm.b.useAnswer(mm);
+       return mm ? null === xm ? null : xm ? "on" : "off" : "offSite"
```

#### 21. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1251-L1261` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L351-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L351-L352) · [Before (L1251-L1261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/290.js#L1251-L1261)

```diff
-     function vU(mm) {
-       const Hm = {
-         fps: "left" === mm.why ? null : mm.fps,
-         targetFps: mm.targetFps
-       };
-       return void 0 !== mm.evidence && (Hm.evidence = mm.evidence), Hm
-     }
- 
-     function XU(mm, Hm) {
-       let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       null !== iH && pH() !== kU || qU.note(mm, Hm, Um)
+     function nm() {
+       return "on" === Om()
```

#### 22. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1265-L1268` → after: `L364-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L364-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L364-L366) · [Before (L1265-L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/290.js#L1265-L1268)

```diff
-       lm.f.setItem(oH(), {
-         ...zH(),
-         ...mm,
-         gpu: UU
+       return new Date(mm).toLocaleString(void 0, {
+         dateStyle: "medium",
+         timeStyle: "short"
```

#### 23. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1276-L1277` → after: `L370-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L370-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L370-L374) · [Before (L1276-L1277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/290.js#L1276-L1277)

```diff
-     function oU() {
-       jU++
+     function Om(mm) {
+       const xm = new Date(mm);
+       return xm.toDateString() === (new Date).toDateString() ? xm.toLocaleTimeString(void 0, {
+         timeStyle: "short"
+       }) : Xm(mm)
```

#### 24. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1280-L1289` → after: `L377-L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L377-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L377-L398) · [Before (L1280-L1289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/290.js#L1280-L1289)

```diff
-     function zU(mm, Hm, Um) {
-       let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       if (QU(), null === iH) return;
-       mm - CU >= 1e3 && (nU = jU - ZU > Lm.d.sceneChange.meshesPerSecond, ZU = jU, CU = mm);
-       const xm = yH(),
-         Am = qU.lastAuto();
-       var Bm;
-       if (null !== Am && xm !== Am && XU("chosen", cU()), WH() || am()) return null === (Bm = XH) || void 0 === Bm || Bm.stop(), void iH.paused(mm);
-       const Pm = Um && !document.hidden;
-       null !== XH && (Pm ? XH.frame(mm, Hm, xm && iH.currentStep() === tH) : XH.stop()), iH.frame(mm, Hm, Pm && xm, nU || dm > 0 || (0, Dm.o)())
+     function nm(mm, xm) {
+       switch (xm.reason) {
+         case "notYetRedeemable":
+           return mm("giftCardRedeem:notYetRedeemable", {
+             time: Xm(xm.redeemableAt)
+           });
+         case "verifyHuman":
+           return mm("accountRecovery:verifyHuman");
+         case "tooFast":
+           return mm(am.l);
+         case "rateLimited":
+         case "dailyLimit":
+           return mm(`giftCardRedeem:${xm.reason}`, {
+             time: Om(xm.retryAt)
+           });
+         case "invalid":
+ ... (6 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1292-L1294` → after: `L401-L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L401-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L401-L402) · [Before (L1292-L1294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/290.js#L1292-L1294)

```diff
-     function JU() {
-       var mm, Hm;
-       return null !== (mm = null === (Hm = iH) || void 0 === Hm ? void 0 : Hm.wantsCause()) && void 0 !== mm && mm
+     function gm(mm) {
+       return "invalid" === mm.reason || "notYetRedeemable" === mm.reason
```

#### 26. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1297-L1299` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L417-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L417-L418) · [Before (L1297-L1299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/290.js#L1297-L1299)

```diff
-     function uU(mm, Hm) {
-       var Um;
-       mm >= 0 && (null === (Um = iH) || void 0 === Um || Um.mainWork(mm, Hm))
+     function nm(mm) {
+       return "notRequired" !== (null === mm || void 0 === mm ? void 0 : mm.cancellationWaiver)
```

#### 27. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1301-L1303` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L420-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L420-L421) · [Before (L1301-L1303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/290.js#L1301-L1303)

```diff
- 
-     function TU(mm, Hm) {
-       mU.read(mm, Hm) && null !== iH && iH.gpuFrames(mU.timed, mU.us)
+     const gm = {
+       cancellationWaiver: "1"
```

#### 28. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1306-L1325` → after: `L434-L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L434-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L434-L439) · [Before (L1306-L1325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/290.js#L1306-L1325)

```diff
-     function eU(mm, Hm) {
-       if (HU) return;
-       HU = !0;
-       const dm = cU();
-       null !== iH && (iH = null, IU = null, RU && tU({
-         noGain: void 0
-       }));
-       try {
-         xU()
-       } catch (xm) {
-         console.error("The quality steps' resize to the player's n failed", xm)
-       }
-       XU("stopped", dm), Promise.all([Um.e(106), Um.e(122), Um.e(308), Um.e(152), Um.e(172), Um.e(306)]).then((() => Um(42636))).then((Um => {
-         let {
-           reportQualityStepsThrew: dm
-         } = Um;
- ... (4 more removed lines; see GitHub link above)
+     function nm(mm) {
+       const xm = mm.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (xm.length !== Xm) return null;
+       for (const Qm of xm)
+         if (!am.includes(Qm)) return null;
+       return xm
```

#### 29. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1328-L1330` → after: `L442-L445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L442-L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/290.js#L442-L445) · [Before (L1328-L1330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/290.js#L1328-L1330)

```diff
-     function SU() {
-       var mm;
-       null === (mm = iH) || void 0 === mm || mm.resized(performance.now()), null === IU || null === iH || WH() || sU() === NU || (NU = sU(), iH.hidden(), IU.disturbed())
+     function gm(mm) {
+       const xm = [];
+       for (let Qm = 0; Qm < mm.length; Qm += Om) xm.push(mm.slice(Qm, Qm + Om));
+       return xm.join("-")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/291.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/291.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4)

#### 1. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L4)

```diff
-   40051: (mm, Hm, Um) => {
+   43147: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L6-L31` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L6) · [Before (L6-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L6-L31)

```diff
-       MAX_BLOCK_ID: () => dm,
-       armourReductionOf: () => Em,
-       clipSizeOf: () => ym,
-       creativeAltNames: () => bH,
-       creativeCategoryOf: () => xH,
-       creativeItemCategories: () => Pm,
-       creativeItemCategoryIcons: () => Lm,
-       creativeItemIds: () => HH,
-       dashImpulseOf: () => Vm,
-       descriptionOf: () => Sm,
-       displayNameOf: () => em,
-       dropsNothing: () => fm,
-       enchantmentPerksOf: () => im,
-       gunTypeOf: () => Om,
-       harvestsNullLevelOf: () => Gm,
-       isDevOnlyItem: () => PH,
- ... (10 more removed lines; see GitHub link above)
+       default: () => rx
```

#### 3. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L33-L54` → after: `L8-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L8-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L8-L28) · [Before (L33-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L33-L54)

```diff
-     const dm = 13186,
-       xm = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
-       Am = "O]<%%%%%UF%%%%%'%%%%3%%%%'%%%%'%%%%HH%+-+-D$+-+-D$+-+-D$+-+-%%'%&T$55W/+++++++++5MV$%%%%ZL$)&[$&3Z$&[$>.'/'>3?.Z1'%4'$_a<bP=]2:9/@%'%+OX$VH$%IO$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%C$%'%&)%'%&)%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%% … [truncated]
-       Dm = "S-$SW$$R&$bN2$GY'$/$/$/$/$/$/$/$/$/$/$/$/$/$/$/$`b&$MU$$]D9$+$QQ7$)$'$)$4$)$X*$I6$-$%$%$JE:$`E:$%%%$]5$b7$ZI=$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$Wa9$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$IY%$'%'$/%VN?$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$ … [truncated]
-       Bm = "Crafting Table|Cauldron|Sign|One-Way Glass|Green One-Way Glass|White One-Way Glass|Light Gray One-Way Glass|Gray One-Way Glass|Black One-Way Glass|Brown One-Way Glass|Red One-Way Glass|Orange One-Way Glass|Yellow One-Way Glass|Lime One-Way Glass|Cyan One-Way Glass|Lig … [truncated]
-       Pm = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
-       Lm = {
-         building: "Stone Bricks",
-         colours: "Magenta Wool",
-         nature: "Grass Block",
-         decoration: "Lantern",
-         utility: "Workbench",
-         tools: "Iron Pickaxe",
-         combat: "Iron Sword",
-         food: "Apple",
-         mobs: "Pig Spawn Orb",
- ... (6 more removed lines; see GitHub link above)
+     Qm(43151);
+     var am = Qm(2109),
+       Xm = Qm(1469),
+       Om = Qm(5364),
+       nm = Qm(6794),
+       gm = Qm(7894),
+       Ym = Qm(2007),
+       cm = Qm(39849),
+       Km = Qm(1523),
+       ym = (Qm(5877), Qm(54)),
+       em = Qm(1349),
+       Fm = Qm.n(em),
+       bm = Qm(5891),
+       Vm = Qm(5899),
+       Dm = Qm(1934),
+       um = Qm(7469),
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L57-L61` → after: `L31-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L31-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L31-L38) · [Before (L57-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L57-L61)

```diff
-       let Hm = null;
-       return Um => {
-         var dm;
-         return Hm ??= (0, hm.B)(mm, 14759), null !== (dm = Hm[Um]) && void 0 !== dm ? dm : 0
-       }
+       let {
+         close: xm,
+         children: Qm
+       } = mm;
+       return (0, tm.createPortal)((0, Zm.jsx)(Jm.b, {
+         close: xm,
+         body: Qm
+       }), (0, Am.g)())
```

#### 5. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L64-L71` → after: `L41-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L41-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L41-L71) · [Before (L64-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L64-L71)

```diff
-     function km(mm, Hm, Um) {
-       const dm = am(mm);
-       let xm = null,
-         Am = [];
-       return mm => {
-         const Dm = dm(mm);
-         if (0 !== Dm) return null === xm && (xm = Hm.split(hm.q), Am = new Array(xm.length)), Am[Dm - 1] ??= Um(xm[Dm - 1])
-       }
+     function om(mm) {
+       let {
+         title: xm,
+         close: Qm,
+         onContinue: am
+       } = mm;
+       const {
+         t: Om
+       } = (0, Xm.A)(), [nm, gm] = (0, ym.useState)(!1);
+       return (0, Zm.jsx)(km, {
+         close: Qm,
+         children: (0, Zm.jsxs)("div", {
+           className: "GiftCardCheckoutStep",
+           children: [(0, Zm.jsx)(Pm.c, {
+             children: xm
+           }), (0, Zm.jsxs)("label", {
+ ... (15 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L75` → after: `L84-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L84-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L84-L121) · [Before (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L75)

```diff
-       return mm
+       let {
+         card: xm,
+         to: Qm,
+         from: am,
+         message: Om
+       } = mm;
+       const {
+         t: nm
+       } = (0, Xm.A)();
+       return (0, Zm.jsxs)("div", {
+         className: "GiftCardPrintCard",
+         children: [(0, Zm.jsx)("div", {
+           className: "GiftCardPrintCardBrand",
+           children: "bloxd.io"
+         }), "" !== Qm && (0, Zm.jsx)("div", {
+           children: nm("giftCard:printCardTo", {
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L79` → after: `L125-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L125-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L125-L187) · [Before (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L79)

```diff
-       return mm === hm.d ? null : (0, hm.C)(mm)
+       var xm;
+       let {
+         cards: Qm
+       } = mm;
+       const {
+         t: am
+       } = (0, Xm.A)(), [Om, nm] = (0, ym.useState)(Qm[0].code), [gm, Ym] = (0, ym.useState)(""), [cm, Km] = (0, ym.useState)(""), [em, Fm] = (0, ym.useState)(""), bm = null !== (xm = Qm.find((mm => mm.code === Om))) && void 0 !== xm ? xm : Qm[0];
+       (0, Gm.b)(Um, !0);
+       const Vm = mm => `${am("giftCard:codeGems",{gems:mm.gems.toLocaleString()})} \xb7 ${(0,Sm.f)(mm.code)}`,
+         um = {
+           card: bm,
+           to: gm,
+           from: cm,
+           message: em
+         };
+       return (0, Zm.jsxs)("div", {
+ ... (47 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L81-L85` → after: `L189-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L189-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L189-L197) · [Before (L81-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L81-L85)

```diff
-     const Im = km("T$$#&#$T'#$F$#$$%$B#$>#$##=$$1$.)$*#$(&$)#)$N$#$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$+##$&#$$%$*/$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$T$&$($$$*$(#$$1$$1$$1$$1$$1$$1$$)$$)$$)$$)$$)$*)$N2#$.($$1$$)$T$$$,#$4#$)##$V'#$)#[$$+#$#$($$'#%$&$$N)*$4#$ … [truncated]
-       Nm = km("$J$#$&$$F&$23$$J$$$A$$c$$,^'$&H2$$'$$'$$0$*9$$R$#49$$($$&$$%$$$#,C(##$$#$&U)#$#$$($B+#2R$$1#7$%#+$6#$$)$J$O$#*-$1#M1$$a$$&'#%$&)$$4$.&$(;$*%$$$$$#$$#$,Z/$$T&$&V$$$Z-$###$%/V$O$$&2$*5#X$#$V%.$&2$&#$*&$$5$$E$#c2R1$&$$cc$c]$$$R%$*G=$]/=$2:$J5-$b*#G$$*T+$*($&TM%$b(#-$b … [truncated]
-       sm = new Map,
-       pm = new Map;
-     let Mm = -1;
+     var Im = Qm(39597),
+       Em = Qm(39594),
+       Bm = Qm(1485),
+       pm = Qm(1397);
+     const lm = {
+         redeemed: "giftCard:statusRedeemed",
+         voided: "giftCard:statusVoided"
+       },
+       Mm = [3e3, 6e3, 12e3, 24e3];
```

#### 9. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L87-L90` → after: `L199-L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L199-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L199-L205) · [Before (L87-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L87-L90)

```diff
-     function Km(mm, Hm, Um) {
-       Mm !== (0, Fm.k)() && (Mm = (0, Fm.k)(), sm.clear(), pm.clear());
-       let dm = mm.get(Hm);
-       return void 0 === dm && (dm = Um(), void 0 !== dm && mm.set(Hm, dm)), dm
+     function im(mm, xm) {
+       const Qm = xm.filter((xm => void 0 !== xm.intentId && mm.includes(xm.intentId))),
+         am = new Set(Qm.map((mm => mm.intentId)));
+       return {
+         bought: Qm,
+         unlisted: mm.filter((mm => !am.has(mm)))
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L108-L112` → after: `L209-L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L209-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L209-L233) · [Before (L108-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L108-L112)

```diff
-       const Hm = Im(mm);
-       return null !== Hm ? Hm : Km(sm, mm, (() => {
-         const Hm = (0, Fm.i)(mm);
-         return void 0 === Hm ? void 0 : (0, hm.I)(Hm)
-       }))
+       let {
+         card: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, Xm.A)(), am = xm.gems.toLocaleString();
+       return (0, Zm.jsxs)("li", {
+         className: "GiftCardCode",
+         children: [(0, Zm.jsx)("span", {
+           className: "SmallTextBold",
+           children: Qm("giftCard:codeGems", {
+             gems: am
+           })
+         }), "active" === xm.status ? (0, Zm.jsx)(Tm.e, {
+           text: (0, Sm.f)(xm.code)
+         }) : (0, Zm.jsx)("span", {
+ ... (9 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L116-L117` → after: `L237-L330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L237-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L237-L330) · [Before (L116-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L116-L117)

```diff
-       const Hm = Nm(mm);
-       return null !== Hm ? Hm : Km(pm, mm, (() => {
+       let {
+         intentIds: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, Xm.A)(), [am, Om] = (0, ym.useState)(null), [nm, gm] = (0, ym.useState)(!1), [Ym, cm] = (0, ym.useState)(!0), [Km, em] = (0, ym.useState)(0), [Fm, bm] = (0, ym.useState)(xm);
+       Fm !== xm && (bm(xm), em(0)), (0, ym.useEffect)((() => {
+         let mm, Qm = !1;
+         cm(!0);
+         const am = xm => {
+           cm(!1);
+           const Qm = Mm[Km];
+           xm || void 0 === Qm || (mm = setTimeout((() => {
+             em(Km + 1)
+           }), Qm))
+         };
+ ... (78 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L119-L120` → after: `L332-L342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L332-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L332-L342) · [Before (L119-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L119-L120)

```diff
-         return null !== (Hm = (0, hm.G)(em(mm))) && void 0 !== Hm ? Hm : void 0
-       }))
+         await pm.userContextManager.getCurrentUserContext().catch((() => {}));
+         const {
+           offering: xm
+         } = await (0, mx.getBillingClient)().getOfferings(zm.g);
+         return {
+           packages: new Map((null !== (mm = null === xm || void 0 === xm ? void 0 : xm.packages) && void 0 !== mm ? mm : []).filter(Hm.g).map((mm => [mm.productId, mm]))),
+           waiverRequired: (0, Em.p)(null === xm || void 0 === xm ? void 0 : xm.hostDetails)
+         }
+       }().catch((mm => {
+         throw Xx = null, mm
+       })), Xx
```

#### 13. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L123-L124` → after: `L345-L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L345-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L345-L356) · [Before (L123-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L123-L124)

```diff
-     function rm(mm) {
-       return Qm(mm)
+     function nx(mm, xm, Qm, am) {
+       var Xm;
+       return {
+         definition: mm,
+         tier: null !== (Xm = ax.get(mm.sku)) && void 0 !== Xm ? Xm : 0,
+         bonusPercent: (0, Cm.e)({
+           usdPrice: mm.usdPrice,
+           amount: mm.gems
+         }, am),
+         package: xm,
+         price: Qm
+       }
```

#### 14. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L127-L128` → after: `L366-L368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L366-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L366-L368) · [Before (L127-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L127-L128)

```diff
-     function gm(mm) {
-       return qm(mm)
+     function cx(mm, xm) {
+       const Qm = vx[mm];
+       return (Math.floor(xm / Qm) + 1) * Qm
```

#### 15. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L132` → after: `L379-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L379-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L379-L385) · [Before (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L132)

```diff
-       return cm(mm)
+       return {
+         kind: "info",
+         key: "giftCard:paymentUnconfirmed",
+         values: {
+           reference: mm
+         }
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L135-L136` → after: `L388-L503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L388-L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L388-L503) · [Before (L135-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L135-L136)

```diff
-     function Em(mm) {
-       return Xm(mm)
+     function Px() {
+       const mm = (0, ex.e)(),
+         [xm, Qm] = (0, ym.useState)(null),
+         [am, Xm] = (0, ym.useState)([]),
+         [Om, nm] = (0, ym.useState)((() => Dx)),
+         [gm] = (0, ym.useState)((() => new Kx.c(mx.getBillingClient, mx.addPurchaseRecordOrTimerListener))),
+         Ym = (0, ym.useRef)(new Set),
+         cm = (0, ym.useRef)(!1);
+ 
+       function Km(mm) {
+         Xm((xm => xm.includes(mm) ? xm : [...xm, mm]))
+       }(0, ym.useEffect)((() => {
+         cm.current = !0;
+         const mm = gm.listen(),
+           xm = Ym.current;
+         return () => {
+ ... (100 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L140` → after: `L507-L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L507-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L507-L511) · [Before (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L140)

```diff
-       return tm(mm)
+       const xm = Math.max(1, mm);
+       return {
+         "--gift-card-columns": xm,
+         "--gift-card-phone-columns": 4 === xm ? 2 : xm
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L143-L144` → after: `L514-L623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L514-L623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L514-L623) · [Before (L143-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L143-L144)

```diff
-     function Wm(mm) {
-       return jm(mm)
+     function Jx() {
+       const {
+         t: mm
+       } = (0, Xm.A)(), {
+         onSale: xm,
+         cards: Qm,
+         waiverRequired: am
+       } = function() {
+         var mm, xm, Qm;
+         const am = null !== (mm = (0, Rm.f)().hidden) && void 0 !== mm && mm,
+           [Xm, Om] = (0, ym.useState)(null),
+           [nm, gm] = (0, ym.useState)(!0),
+           [Ym, cm] = (0, ym.useState)(0);
+         (0, ym.useEffect)((() => {
+           let mm, xm = !1;
+           return Ox().then((mm => {
+ ... (94 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L147-L148` → after: `L629-L654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L629-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L629-L654) · [Before (L147-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L147-L148)

```diff
-     function Om(mm) {
-       return Zm(mm)
+     function ox() {
+       const {
+         t: mm
+       } = (0, Xm.A)(), [xm, Qm] = (0, ym.useState)(!1);
+       return (0, Zm.jsxs)(Zm.Fragment, {
+         children: [(0, Zm.jsx)(Zx.e, {
+           onClick: () => {
+             Qm(!0)
+           },
+           children: mm("giftCard:termsTitle")
+         }), xm && (0, Zm.jsx)(km, {
+           close: () => {
+             Qm(!1)
+           },
+           children: (0, Zm.jsxs)("div", {
+             className: "GiftCardTerms",
+ ... (10 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L151-L152` → after: `L659-L743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L659-L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L659-L743) · [Before (L151-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L151-L152)

```diff
-     function fm(mm) {
-       return 0 !== nm(mm)
+     function rx() {
+       const {
+         t: mm
+       } = (0, Xm.A)();
+       return (0, Ax.n)() ? (0, Zm.jsxs)(gm.d, {
+         children: [(0, Zm.jsxs)("main", {
+           className: "GiftCardPageBody",
+           children: [(0, Zm.jsxs)("header", {
+             className: "GiftCardPageHeader",
+             children: [(0, Zm.jsx)("h1", {
+               className: "FullyFancyText",
+               children: mm("giftCard:heading")
+             }), (0, Zm.jsx)("p", {
+               className: "SmallTextBold",
+               children: mm("giftCard:subline")
+             })]
+ ... (69 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L155-L156` → after: `L746-L752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L746-L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L746-L752) · [Before (L155-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L155-L156)

```diff
-     function Gm(mm) {
-       return om(mm)
+     function dx() {
+       const {
+         t: mm
+       } = (0, Xm.A)();
+       return null === (0, Om.c)() ? null : (0, Zm.jsx)("li", {
+         children: mm("giftCard:what3")
+       })
```

#### 22. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L160` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L773) · [Before (L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L160)

```diff
-       return 0 !== Cm(mm)
+       return Ym.get(mm)
```

#### 23. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L164-L167` → after: `L786-L789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L786-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L786-L789) · [Before (L164-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L164-L167)

```diff
-       const Hm = zm(mm);
-       if (void 0 === Hm || Hm.startsWith(hm.p)) return null === Hm || void 0 === Hm ? void 0 : Hm.slice(hm.p.length);
-       const Um = (0, Fm.i)(mm);
-       return void 0 === Um ? void 0 : `${Um}${hm.q}${Hm}`
+       return new Date(mm).toLocaleString(void 0, {
+         dateStyle: "medium",
+         timeStyle: "short"
+       })
```

#### 24. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L171-L172` → after: `L793-L796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L793-L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L793-L796) · [Before (L171-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L171-L172)

```diff
-       var Hm;
-       return null !== (Hm = Jm(mm)) && void 0 !== Hm ? Hm : bm
+       const xm = new Date(mm);
+       return xm.toDateString() === (new Date).toDateString() ? xm.toLocaleTimeString(void 0, {
+         timeStyle: "short"
+       }) : Xm(mm)
```

#### 25. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L176-L182` → after: `L799-L819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L799-L819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L799-L819) · [Before (L176-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L176-L182)

```diff
-     function HH() {
-       if (null === mH) {
-         const mm = [],
-           Hm = new hm.u(xm);
-         let Um = 0;
-         for (; !Hm.done;) Um += (0, hm.J)(Hm.next()), mm.push(Um);
-         mH = Object.freeze(mm)
+     function nm(mm, xm) {
+       switch (xm.reason) {
+         case "notYetRedeemable":
+           return mm("giftCardRedeem:notYetRedeemable", {
+             time: Xm(xm.redeemableAt)
+           });
+         case "verifyHuman":
+           return mm("accountRecovery:verifyHuman");
+         case "tooFast":
+           return mm(am.l);
+         case "rateLimited":
+         case "dailyLimit":
+           return mm(`giftCardRedeem:${xm.reason}`, {
+             time: Om(xm.retryAt)
+           });
+         case "invalid":
+ ... (5 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L189-L203` → after: `L824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L824) · [Before (L189-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L189-L203)

```diff
-       const Hm = HH(),
-         Um = function() {
-           if (null === UH) {
-             const mm = new Map,
-               Hm = new hm.u(Am);
-             let Um = 0;
-             for (; !Hm.done;) Um += (0, hm.J)(Hm.next()), mm.set(Um, mm.size);
-             UH = mm
-           }
-           return UH
-         }();
-       return mm.some((mm => Um.has(Hm[mm]))) ? mm.sort(((mm, dm) => {
-         var xm, Am;
-         return (null !== (xm = Um.get(Hm[mm])) && void 0 !== xm ? xm : 0) - (null !== (Am = Um.get(Hm[dm])) && void 0 !== Am ? Am : 0)
-       })) : mm
+       return "invalid" === mm.reason || "notYetRedeemable" === mm.reason
```

#### 27. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L207-L212` → after: `L834-L843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L834-L843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L834-L843) · [Before (L207-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L207-L212)

```diff
-       return um(mm)
-     }
- 
-     function AH(mm, Hm) {
-       var Um;
-       return 0 !== ((null !== (Um = Tm(mm)) && void 0 !== Um ? Um : 0) & Hm)
+       let {
+         title: xm
+       } = mm;
+       return (0, am.jsx)("h2", {
+         className: "StoreSectionDivider",
+         children: (0, am.jsx)("span", {
+           className: "StoreSectionDividerTitle",
+           children: xm
+         })
+       })
```

#### 28. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L216` → after: `L857-L884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L857-L884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L857-L884) · [Before (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L216)

```diff
-       return AH(mm, hm.c.OnlyInSearch)
+       let {
+         text: xm,
+         shareLabel: Qm
+       } = mm;
+       const {
+         t: Ym
+       } = (0, Xm.A)(), [cm, Km] = (0, Om.m)(), ym = void 0 !== Qm && (0, Om.i)();
+       return (0, gm.jsxs)("div", {
+         className: "CopyTextRow",
+         children: [(0, gm.jsx)("div", {
+           className: "CopyTextRowText",
+           children: xm
+         }), (0, gm.jsx)(nm.f, {
+           className: "CopyTextRowButton",
+           onClick: () => {
+             ym ? (0, Om.l)(xm, {
+ ... (12 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L219-L220` → after: `L893-L900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L893-L900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L893-L900) · [Before (L219-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L219-L220)

```diff
-     function BH(mm) {
-       return AH(mm, hm.c.OnlyInCategory)
+     function Xm(mm, xm) {
+       (0, am.useLayoutEffect)((() => {
+         if (!xm) return;
+         const Qm = document.documentElement.classList;
+         return Qm.add(mm), () => {
+           Qm.remove(mm)
+         }
+       }), [mm, xm])
```

#### 30. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L224` → after: `L916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L916) · [Before (L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L224)

```diff
-       return AH(mm, hm.c.DevOnly)
+       return "notRequired" !== (null === mm || void 0 === mm ? void 0 : mm.cancellationWaiver)
```

#### 31. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L226-L228` → after: `L918-L919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L918-L919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L918-L919) · [Before (L226-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L226-L228)

```diff
- 
-     function LH(mm) {
-       return !AH(mm, hm.c.HiddenByDefault) && void 0
+     const gm = {
+       cancellationWaiver: "1"
```

#### 32. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L231-L234` → after: `L932-L937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L932-L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L932-L937) · [Before (L231-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L231-L234)

```diff
-     function FH(mm, Hm, Um, dm) {
-       var xm;
-       const Am = null !== (xm = Tm(mm)) && void 0 !== xm ? xm : 0;
-       return 0 !== (Am & hm.c.DisabledInPublicLobbies) && Hm || 0 !== (Am & hm.c.DisabledInProduction) && !0 || !Um || !dm && 0 !== (Am & hm.c.DevOnly)
+     function nm(mm) {
+       const xm = mm.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (xm.length !== Xm) return null;
+       for (const Qm of xm)
+         if (!am.includes(Qm)) return null;
+       return xm
```

#### 33. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L238-L252` → after: `L940-L943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L940-L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L940-L943) · [Before (L238-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L238-L252)

```diff
-     function bH() {
-       if (null === hH) {
-         const mm = Bm.split(hm.q),
-           Hm = new Map,
-           Um = new hm.u(Dm);
-         let dm = 0,
-           xm = 0;
-         for (; !Um.done;) {
-           dm += (0, hm.J)(Um.next());
-           const Am = Um.next();
-           Hm.set(dm, Object.freeze(mm.slice(xm, xm + Am))), xm += Am
-         }
-         hH = Hm
-       }
-       return hH
+     function gm(mm) {
+       const xm = [];
+       for (let Qm = 0; Qm < mm.length; Qm += Om) xm.push(mm.slice(Qm, Qm + Om));
+       return xm.join("-")
```

#### 34. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L254` → after: `L945-L946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L945-L946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/291.js#L945-L946) · [Before (L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/291.js#L254)

```diff
-   }
+   },
+   43151: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/292.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/292.js` (74 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76)

#### 1. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L4)

```diff
-   42369: (mm, Hm, Um) => {
+   39639: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L6-L16` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L6-L8) · [Before (L6-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L6-L16)

```diff
-       c: () => Qm,
-       g: () => qm,
-       j: () => Xm
-     });
-     var dm = Um(42356),
-       xm = Um(7091),
-       Am = Um(42375),
-       Dm = Um(7094);
-     const Bm = new(Um(42378).d)(new URL(Um.p + Um.u(43), Um.b), {
-       name: "figurePictureWorker",
-       type: "module"
+       d: () => Om,
+       f: () => Xm,
+       h: () => am
```

#### 3. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L18-L20` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L10) · [Before (L18-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L18-L20)

```diff
-     var Pm = Um(1120),
-       Lm = Um(92);
-     const Fm = 3e4,
+     const am = 64,
```

#### 4. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L22-L38` → after: `L12-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L12-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L12-L24) · [Before (L22-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L22-L38)

```diff
-     let bm = null,
-       am = !1,
-       km = 0;
-     const Rm = new Map;
-     const lm = !1;
- 
-     function Im() {
-       return !am && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, Lm.isWebKit)()
-     }
- 
-     function Nm(mm) {
-       var Hm;
-       am || console.warn(`[loading-character] pictures are taken on the page, as their worker ${mm}`), am = !0, null === (Hm = bm) || void 0 === Hm || Hm.then((mm => {
-         mm.terminate()
-       }), (() => {})), bm = null;
-       for (const Um of Rm.values()) Um("failed");
- ... (1 more removed lines; see GitHub link above)
+     class Om {
+       constructor() {
+         this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
+       }
+       read(mm, xm) {
+         const Qm = mm - this.timedTotal >>> 0,
+           Om = xm - this.usTotal >>> 0,
+           nm = this.primed;
+         return this.timedTotal = mm, this.usTotal = xm, this.primed = !0, !(!nm || Qm > am || Om > Qm * Xm) && (this.timed = Qm, this.us = Om, !0)
+       }
+       reset() {
+         this.primed = !1
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L42-L77` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L58) · [Before (L42-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L42-L77)

```diff
-       return bm ??= (async () => {
-         const mm = await async function() {
-           return await Bm.ready(), Bm.start()
-         }(), Hm = new Promise(((Hm, Um) => {
-           mm.onmessage = Um => {
-             var dm;
-             let {
-               data: xm
-             } = Um;
-             "started" !== xm.type ? "failed" !== xm.type ? (null === (dm = Rm.get(xm.id)) || void 0 === dm || dm(xm.url), Rm.delete(xm.id)) : Nm(`failed a picture (${xm.message})`) : Hm(mm)
-           }, mm.onerror = mm => {
-             mm.preventDefault();
-             const Hm = mm.message || "its script did not load or run";
-             Nm(`stopped (${Hm})`), Um(new Error(Hm))
-           }
-         }));
- ... (20 more removed lines; see GitHub link above)
+       return null !== em && !(0, Om.isMobile)()
```

#### 6. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L79-L188` → after: `L60-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L60-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L60-L90) · [Before (L79-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L79-L188)

```diff
- 
-     function Qm(mm) {
-       const Hm = Math.min(mm.width, Math.round(mm.height * xm.e));
-       return {
-         canvas: mm,
-         x: Math.round((mm.width - Hm) / 2),
-         width: Hm,
-         y: 0,
-         height: mm.height
-       }
-     }
- 
-     function qm(mm, Hm, Um, xm) {
-       let Am = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : dm.e;
-       return new Promise((dm => {
-         let Bm = !1;
- ... (94 more removed lines; see GitHub link above)
+     var bm = Qm(6684),
+       Vm = Qm(6698),
+       Dm = Qm(32);
+     class um {
+       constructor() {
+         this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
+       }
+       add(mm, xm, Qm) {
+         this.windows += xm, this.fpsSum += mm * xm, this.minFps = Math.min(this.minFps, mm), this.masked ||= Qm.masked, Qm.masked || (this.clean += xm, this.cleanFpsSum += mm * xm, this.cleanMinFps = Math.min(this.cleanMinFps, mm)), this.held += Qm.held, this.mainMs += Qm.mainMs, … [truncated]
+       }
+       fps() {
+         return this.clean > 0 ? this.cleanFpsSum / this.clean : this.fpsSum / this.windows
+       }
+       slowestFps() {
+         return this.clean > 0 ? this.cleanMinFps : this.minFps
+       }
+ ... (15 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L190-L200` → after: `L92-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L92-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L92-L117) · [Before (L190-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L190-L200)

```diff
- 
-     function cm(mm) {
-       let {
-         width: Hm,
-         height: Um
-       } = mm;
-       if (Hm <= 0 || Um <= 0) return null;
-       const dm = Math.min(1, pm / Um);
-       return {
-         width: Math.max(1, Math.round(Hm * dm)),
-         height: Math.max(1, Math.round(Um * dm))
+     const {
+       windows: Pm,
+       target: tm,
+       stepDown: Jm,
+       stepUp: Am,
+       noGain: Zm,
+       probe: km,
+       gpuBoundStep: om
+     } = cm.b, Sm = 1e3 / 60 * 1.08, Tm = 1e3 / 55, rm = 1e3 / 45, dm = 1e3 / 30 * .92, sm = 1e3 / 30 * 1.08;
+     class Gm {
+       constructor() {
+         this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
+       }
+       frame(mm, xm) {
+         const Qm = mm - this.lastMs;
+         this.lastMs = mm;
+ ... (10 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L204-L206` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L121) · [Before (L204-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L204-L206)

```diff
-     function Xm(mm) {
-       const Hm = cm(mm);
-       if (null === Hm) return null;
+     function fm(mm, xm, Qm) {
```

#### 9. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L208-L244` → after: `L123-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L123-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L123-L128) · [Before (L208-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L208-L244)

```diff
-         canvas: Um,
-         x: dm,
-         width: xm,
-         y: Dm,
-         height: Bm
-       } = mm, Pm = document.createElement("canvas");
-       Pm.width = Hm.width, Pm.height = Hm.height;
-       const Lm = Pm.getContext("2d", {
-         willReadFrequently: !0
-       });
-       return Lm ? (Lm.drawImage(Um, dm, Dm, xm, Bm, 0, 0, Pm.width, Pm.height), (0, Am.d)(Lm.getImageData(0, 0, Pm.width, Pm.height).data) ? Pm.toDataURL("image/webp", .85) : null) : null
-     }
-   },
-   42375: (mm, Hm, Um) => {
-     function dm(mm) {
-       for (let Hm = 3; Hm < mm.length; Hm += 4)
- ... (21 more removed lines; see GitHub link above)
+         fast: am,
+         masked: Xm,
+         longFrame: Om,
+         paced: nm
+       } = mm;
+       return !Om && (am && !nm || xm) ? Xm && !Qm ? "hold" : "rise" : Xm ? mm.dropping ? "break" : "hold" : (Om ? am || xm : am && !Qm) ? "hold" : "break"
```

#### 10. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L248-L250` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L140) · [Before (L248-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L248-L250)

```diff
-       mm instanceof Promise ? mm.then(Hm).catch((mm => {
-         console.error("Couldn't open the preview", mm)
-       })) : Hm(mm)
+       return xm > 0 ? Math.round(mm / xm * 1e3) / 1e3 : 0
```

#### 11. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L253-L256` → after: `L143-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L143-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L143-L161) · [Before (L253-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L253-L256)

```diff
-       constructor(mm) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, Dm(mm, (mm => {
-           this.closed ? mm.close() : (this.opened = mm, null !== this.size && mm.resize(this.size.width, this.size.height), null !== this.view && mm.show(this.view))
-         }))
+       constructor(mm, xm) {
+         let {
+           lowest: Qm,
+           startStep: am = 0,
+           noGain: Xm = null,
+           storesNoGain: Om = !0,
+           upWait: nm = null,
+           probeShare: gm = 0,
+           fpsCap: Ym = null,
+           gpuBoundRung: cm = null,
+           gpuBoundOnly: Km = !1,
+           causeStep: ym = null,
+           refresh: em = new Gm
+         } = xm;
+         this.hooks = mm, this.step = void 0, this.lowest = void 0, this.held = !1, this.phase = {
+           kind: "watch"
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L258-L260` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L163-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L163-L164) · [Before (L258-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L258-L260)

```diff
-       show(mm) {
-         var Hm;
-         this.view = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.show(mm)
+       currentStep() {
+         return this.step
```

#### 13. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L262-L267` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L166-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L166-L167) · [Before (L262-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L262-L267)

```diff
-       resize(mm, Hm) {
-         var Um;
-         this.size = {
-           width: mm,
-           height: Hm
-         }, null === (Um = this.opened) || void 0 === Um || Um.resize(mm, Hm)
+       hold() {
+         this.held = !0
```

#### 14. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L269-L271` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L169-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L169-L170) · [Before (L269-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L269-L271)

```diff
-       close() {
-         var mm;
-         this.closed = !0, null === (mm = this.opened) || void 0 === mm || mm.close(), this.opened = null
+       lastTarget() {
+         return this.lastTargetFps
```

#### 15. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L273-L283` → after: `L172-L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L172-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L172-L254) · [Before (L273-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L273-L283)

```diff
-     }
-     class Pm {
-       constructor(mm) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(mm).then((mm => mm.ready)), Dm(mm, (mm => {
-           if (this.closed) mm.close();
-           else {
-             this.opened = mm, null !== this.size && mm.resize(...this.size);
-             for (const [Hm, Um] of this.cosmetics) mm.setCosmetic(Hm, Um);
-             null !== this.armour && mm.setArmour(this.armour), this.still && mm.setStill(!0), this.sceneShown && mm.showScene(!0), this.parked && mm.setParked(!0)
-           }
-         }))
+       wantsCause() {
+         return this.causeStep >= 0 || this.gpuBoundRung >= 0
+       }
+       gpuFrames(mm, xm) {
+         this.windowGpuTimed += mm, this.windowGpuUs += xm
+       }
+       mainWork(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         this.wantsCause() && (xm ? this.ownMainMs += mm : this.pendingMainMs += mm)
+       }
+       frame(mm, xm, Qm) {
+         let am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this.windowMainMs += this.pendingMainMs, this.slowMainMs += this.pendingMainMs, this.pendingMainMs = this.ownMainMs, this.ownMainMs = 0, this.refresh.frame(mm, Qm && !am), !Qm) return void this.leave(mm);
+         const Xm = mm - this.lastFrameMs,
+           Om = this.resizeStall(mm);
+         if (Xm > 2e3 && !Om && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = mm, this.quietUntilMs = Math.max(this.quietUntilMs, mm + Nm), this.graceUntilMs = mm + Nm, this.windowStartMs = -1, void(this.slowStartMs = -1);
+ ... (67 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L285-L286` → after: `L256-L257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L256-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L256-L257) · [Before (L285-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L285-L286)

```diff
-       get dev() {
-         return this.opened.dev
+       hitch(mm) {
+         this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, mm + Um)
```

#### 17. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L288` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L259) · [Before (L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L288)

```diff
-       isReady() {
+       left(mm) {
```

#### 18. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L290` → after: `L261-L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L261-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L261-L265) · [Before (L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L290)

```diff
-         return null !== (mm = null === (Hm = this.opened) || void 0 === Hm ? void 0 : Hm.isReady()) && void 0 !== mm && mm
+         this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset(), this.rungSlow.reset();
+         const am = this.phase;
+         "watch" !== am.kind && (this.phase = {
+           kind: "watch"
+         }, "recheck" === am.kind && (this.recheckUntilMs = Math.max(this.recheckUntilMs, mm + Bm)), "down" !== am.kind && "confirm" !== am.kind || this.unjudgedDown(am.from, mm), this.setStep(am.from, 0, mm, "left"), "up" === am.kind && (this.climbed = am.fromClimbed)), null ===  … [truncated]
```

#### 19. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L292-L294` → after: `L267-L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L267-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L267-L271) · [Before (L292-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L292-L294)

```diff
-       setCosmetic(mm, Hm) {
-         var Um;
-         this.cosmetics.set(mm, Hm), null === (Um = this.opened) || void 0 === Um || Um.setCosmetic(mm, Hm)
+       unjudgedDown(mm, xm) {
+         this.downUntilMs[mm] = xm + Bm, this.noGainFps[mm] = 0, 0 === mm && null !== this.noGain && (this.noGain = {
+           ...this.noGain,
+           untilMs: Math.min(this.noGain.untilMs, xm + Bm)
+         })
```

#### 20. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L296-L298` → after: `L273-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L273-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L273-L288) · [Before (L296-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L296-L298)

```diff
-       setNametag(mm) {
-         var Hm;
-         null === (Hm = this.opened) || void 0 === Hm || Hm.setNametag(mm)
+       decide(mm, xm, Qm, am) {
+         var Xm, Om, nm, gm;
+         const {
+           dropping: Ym,
+           masked: cm
+         } = Qm;
+         128 === this.windows.length && this.windows.shift();
+         const Km = {
+           atMs: am,
+           step: this.step,
+           fps: Math.round(10 * mm) / 10,
+           windows: xm,
+           masked: cm,
+           dropping: Ym
+         };
+         this.windows.push(Km), null === (Xm = (Om = this.hooks).window) || void 0 === Xm || Xm.call(Om, Km), this.decideFrom(mm, xm, Qm, am), null === (nm = (gm = this.hooks).decided) || void 0 === nm || nm.call(gm)
```

#### 21. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L300-L302` → after: `L290-L354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L290-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L290-L354) · [Before (L300-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L300-L302)

```diff
-       playEmote(mm) {
-         var Hm;
-         null === (Hm = this.opened) || void 0 === Hm || Hm.playEmote(mm)
+       decideFrom(mm, xm, Qm, am) {
+         const {
+           dropping: Xm,
+           masked: Om
+         } = Qm, nm = this.phase;
+         switch (nm.kind) {
+           case "watch": {
+             if (this.held) return;
+             Om || 1 !== xm || (this.baseFps[this.baseNext] = mm, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
+             const nm = !Xm && this.keptAfterDip(this.step) && mm >= this.keptFps[this.step] * Am.recoverGain;
+             return void this.watch(mm, xm, fm(Qm, nm, !1), Qm, am)
+           }
+           case "down": {
+             const Xm = nm.judged;
+             if (Xm.add(mm, xm, Qm), Xm.windows < Jm.judgeWindows) return;
+             const Om = Xm.fps(),
+ ... (49 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L304-L306` → after: `L356-L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L356-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L356-L393) · [Before (L304-L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L304-L306)

```diff
-       setArmour(mm) {
-         var Hm;
-         this.armour = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.setArmour(mm)
+       watch(mm, xm, Qm, am, Xm) {
+         const {
+           dropping: Om,
+           masked: nm
+         } = am, gm = this.climbed;
+         if (null !== gm && !Om && !nm && ++gm.heldWindows >= Am.heldWindows && (this.climbed = null, this.record(Xm, mm, "held"), this.hooks.held(this.step)), Om ? this.dropRun.add(mm, xm, am) : this.dropRun.reset(), "hold" !== Qm && (this.cleanRun = "rise" === Qm ? this.cleanRun … [truncated]
+         const Ym = null !== this.climbed ? Am : Jm,
+           cm = this.dropRun;
+         if (cm.windows >= (cm.masked ? Ym.maskedWindows : Ym.dropWindows)) {
+           const xm = cm.fps(),
+             Qm = cm.clean >= Jm.dropWindows && xm < this.noGainFps[this.step] * Zm.heavierShare,
+             am = cm.cause(xm);
+           this.dropRun.reset();
+           const Om = this.climbed;
+           if (this.step !== this.causeStep || null !== Om || this.slowReported || (this.slowReported = !0, this.hooks.slow(am)), null !== Om) this.failUp(this.step, Om.from, mm, Xm), this.climbed = Om.below;
+           else if (this.step < this.lowest && (Qm || this.waitOver(Xm))) {
+ ... (22 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L308-L310` → after: `L395-L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L395-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L395-L400) · [Before (L308-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L308-L310)

```diff
-       showScene(mm) {
-         var Hm;
-         this.sceneShown = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.showScene(mm)
+       rungBlock(mm) {
+         let {
+           mainShare: xm,
+           gpuBusy: Qm
+         } = mm;
+         return null !== xm && xm >= om.cpuBoundShare ? "cpu_bound" : this.gpuBoundOnly ? null === Qm ? "gpu_unread" : Qm < om.gpuBusyShare ? "gpu_light" : null : null
```

#### 24. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L312-L314` → after: `L402-L416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L402-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L402-L416) · [Before (L312-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L312-L314)

```diff
-       setParked(mm) {
-         var Hm;
-         this.parked = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.setParked(mm)
+       tryUp(mm, xm, Qm) {
+         const am = this.probeShare > 0 ? this.baseMedian() : 0;
+         this.phase = {
+           kind: "up",
+           from: this.step,
+           judged: 0,
+           fpsSum: 0,
+           holds: 0,
+           maskedHolds: 0,
+           fromClimbed: this.climbed,
+           baseFps: am,
+           probe: "probe" === Qm,
+           cleanJudged: 0,
+           cleanFpsSum: 0
+         }, this.setStep(this.step - 1, mm, xm, Qm)
```

#### 25. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L316-L318` → after: `L418-L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L418-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L418-L439) · [Before (L316-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L316-L318)

```diff
-       setStill(mm) {
-         var Hm;
-         this.still = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.setStill(mm)
+       judgeRung(mm, xm, Qm, am) {
+         const Xm = {
+           gain: lm(xm, mm.fromFps),
+           afterGain: null,
+           ...mm.cause
+         };
+         if (!this.gpuBoundBarMet(xm, mm.fromFps)) return void this.noGainFrom(mm, this.rungNoGainFps(xm, mm.fromFps), am, Xm);
+         const {
+           from: Om,
+           fromFps: nm,
+           early: gm
+         } = mm;
+         this.watchAt(this.step), this.phase = {
+           kind: "confirm",
+           from: Om,
+           fromFps: nm,
+ ... (6 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L320-L322` → after: `L441-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L441-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L441-L442) · [Before (L320-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L320-L322)

```diff
-       setOrbit(mm) {
-         var Hm;
-         null === (Hm = this.opened) || void 0 === Hm || Hm.setOrbit(mm)
+       rungNoGainFps(mm, xm) {
+         return Math.min(mm, xm * Jm.keepGain)
```

#### 27. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L324-L326` → after: `L444-L445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L444-L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L444-L445) · [Before (L324-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L324-L326)

```diff
-       resetCamera() {
-         var mm;
-         null === (mm = this.opened) || void 0 === mm || mm.resetCamera()
+       judgingRungTrial(mm, xm, Qm, am, Xm, Om) {
+         return Qm === Em ? (this.spoilRungTrial(mm, xm, Om), !1) : (mm.judged.add(xm, Qm, am), !(mm.judged.windows < Xm) && (0 !== mm.judged.clean || (this.spoilRungTrial(mm, xm, Om), !1)))
```

#### 28. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L328-L330` → after: `L447-L448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L447-L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L447-L448) · [Before (L328-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L328-L330)

```diff
-       setZoom(mm) {
-         var Hm;
-         null === (Hm = this.opened) || void 0 === Hm || Hm.setZoom(mm)
+       spoilRungTrial(mm, xm, Qm) {
+         "confirm" === mm.kind ? this.unjudgedDown(mm.from, Qm) : this.recheckUntilMs = Math.max(this.recheckUntilMs, Qm + Bm), this.watchAt(mm.from), this.setStep(mm.from, xm, Qm, "spoiled")
```

#### 29. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L332-L334` → after: `L450-L456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L450-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L450-L456) · [Before (L332-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L332-L334)

```diff
-       async untilDrawn(mm) {
-         var Hm;
-         await this.ready, await (null === (Hm = this.opened) || void 0 === Hm ? void 0 : Hm.untilDrawn(mm))
+       gpuBoundBarMet(mm, xm) {
+         const {
+           keepGain: Qm,
+           cleanShare: am,
+           cleanKeepGain: Xm
+         } = om;
+         return mm >= xm * Qm || mm >= this.lastTargetFps * am && mm >= xm * Xm
```

#### 30. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L336-L338` → after: `L458-L484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L458-L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L458-L484) · [Before (L336-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L336-L338)

```diff
-       async untilShown() {
-         var mm, Hm;
-         await this.ready, await (null === (mm = this.opened) || void 0 === mm || null === (Hm = mm.untilShown) || void 0 === Hm ? void 0 : Hm.call(mm))
+       recheckWhenSlow(mm, xm, Qm, am) {
+         const Xm = this.rungSlow;
+         if (!Qm.dropping) return Xm.reset(), !1;
+         if (Xm.add(mm, xm, Qm), Xm.windows < om.releaseDropWindows || am < this.recheckUntilMs) return !1;
+         const Om = Xm.fps(),
+           nm = this.step;
+         return this.watchAt(nm), this.phase = {
+           kind: "recheck",
+           from: nm,
+           rungFps: Om,
+           cause: Xm.cause(Om),
+           judged: new um
+         }, this.setStep(nm - 1, Om, am, "recheck"), !0
+       }
+       probeBarMet(mm, xm) {
+         return 0 === this.probeShare || 0 === xm || mm >= Math.min(xm, this.lastTargetFps) * this.probeShare
+ ... (11 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L340` → after: `L486-L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L486-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L486-L492) · [Before (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L340)

```diff
-       lastShown() {
+       keepDown(mm, xm, Qm, am, Xm) {
+         let Om = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         this.watchAt(this.step), this.keptFps[this.step] = am;
+         const nm = this.lenientUpFps[mm];
+         nm > 0 && Xm - this.lenientUpAtMs[mm] < Am.lenientFailMs && xm * Am.recoverGain >= nm && this.failTrial(mm, Xm), this.downBackoffMs[mm] = 0, this.noGainFps[mm] = 0, this.step === this.gpuBoundRung && (this.recheckBackoffMs = 0, this.recheckUntilMs = 0), Om && this.record( … [truncated]
+       }
+       noGainFrom(mm, xm, Qm, am) {
```

#### 32. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L342` → after: `L494-L507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L494-L507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L494-L507) · [Before (L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L342)

```diff
-         return null !== (mm = null === (Hm = this.opened) || void 0 === Hm ? void 0 : Hm.lastShown()) && void 0 !== mm ? mm : null
+         let {
+           from: nm,
+           fromFps: gm,
+           early: Ym
+         } = mm, cm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "no_gain";
+         const Km = 0 === nm && this.storesNoGain,
+           ym = Km ? null !== (Xm = null === (Om = this.noGain) || void 0 === Om ? void 0 : Om.backoffMs) && void 0 !== Xm ? Xm : 0 : this.downBackoffMs[nm],
+           em = 0 === ym ? Bm : Ym ? ym : Math.min(2 * ym, pm),
+           Fm = Math.max(gm, xm);
+         this.downBackoffMs[nm] = em, this.downUntilMs[nm] = Qm + em, this.noGainFps[nm] = Fm, Km && (this.noGain = {
+           untilMs: Qm + em,
+           backoffMs: em,
+           fps: Fm
+         }, this.hooks.noGain(this.noGain)), this.watchAt(nm), this.setStep(nm, xm, Qm, cm, am)
```

#### 33. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L344-L348` → after: `L509-L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L509-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L509-L510) · [Before (L344-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L344-L348)

```diff
-       drawWaitState() {
-         var mm, Hm, Um;
-         return null === this.opened ? {
-           opened: "false"
-         } : null !== (mm = null === (Hm = (Um = this.opened).drawWaitState) || void 0 === Hm ? void 0 : Hm.call(Um)) && void 0 !== mm ? mm : {}
+       spoilTrial(mm, xm, Qm) {
+         mm.probe && (this.probeUntilMs[this.step] = Qm + Am.failWaitsMs[0]), this.watchAt(mm.from), this.setStep(mm.from, xm, Qm, "spoiled")
```

#### 34. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L350-L352` → after: `L512-L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L512-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L512-L515) · [Before (L350-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L350-L352)

```diff
-       cantDraw() {
-         var mm, Hm, Um;
-         return null !== (mm = null === (Hm = this.opened) || void 0 === Hm || null === (Um = Hm.cantDraw) || void 0 === Um ? void 0 : Um.call(Hm)) && void 0 !== mm && mm
+       failTrialOf(mm, xm, Qm) {
+         if (!mm.probe) return void this.failUp(this.step, mm.from, xm, Qm);
+         const am = Am.failWaitsMs;
+         this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = Qm + am[Math.min(++this.probeFailures[this.step], am.length) - 1], this.watchAt(mm.from), this.setStep(mm.from, xm, Qm, "up_failed")
```

#### 35. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L354-L356` → after: `L517-L518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L517-L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L517-L518) · [Before (L354-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L354-L356)

```diff
-       resize() {
-         for (var mm, Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
-         this.size = Um, null === (mm = this.opened) || void 0 === mm || mm.resize(...Um)
+       failUp(mm, xm, Qm, am) {
+         this.failTrial(mm, am), this.watchAt(xm), this.setStep(xm, Qm, am, "up_failed")
```

#### 36. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L358-L360` → after: `L520-L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L520-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L520-L543) · [Before (L358-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L358-L360)

```diff
-       close() {
-         var mm;
-         this.closed = !0, null === (mm = this.opened) || void 0 === mm || mm.close(), this.opened = null
+       failTrial(mm, xm) {
+         this.climbing = !1, this.lenientUpFps[mm] = 0;
+         const Qm = Am.failWaitsMs;
+         this.upUntilMs[mm] = xm + Qm[Math.min(++this.upFailures[mm], Qm.length) - 1], this.hooks.upFailed(mm)
+       }
+       watchAt(mm) {
+         this.phase = {
+           kind: "watch"
+         }, this.climbed = mm === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset()
+       }
+       setStep(mm, xm, Qm, am, Xm) {
+         const Om = mm !== this.step;
+         Om && (this.climbed = null, this.baseCount = 0, this.baseNext = 0, this.rungSlow.reset()), this.step = mm, this.record(Qm, xm, am, Xm), Om ? (this.slowStartMs = -1, this.resized(Qm), this.hooks.changed(mm, this.log[this.log.length - 1])) : void 0 !== Xm && this.hooks.judg … [truncated]
+       }
+       record(mm, xm, Qm, am) {
+         64 === this.log.length && this.log.shift();
+ ... (8 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L365` → after: `L589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L589) · [Before (L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L365)

```diff
-         this.host = null, this.makeDefault = null
+         this.sent = new Set, this.governorSent = 0
```

#### 38. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L367-L368` → after: `L591-L593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L591-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L591-L593) · [Before (L367-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L367-L368)

```diff
-       setHost(mm) {
-         this.host = mm
+       take(mm) {
+         const xm = !qm.includes(mm) && !zm.includes(mm);
+         return !(this.sent.has(mm) || xm && this.governorSent >= 3) && (this.sent.add(mm), xm && this.governorSent++, !0)
```

#### 39. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L370-L371` → after: `L595-L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L595-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L595-L601) · [Before (L370-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L370-L371)

```diff
-       setDefaultHost(mm) {
-         this.makeDefault = mm
+     };
+     var Qx = Qm(39642);
+     const ax = 0,
+       Xx = 1;
+     class Ox {
+       constructor(mm, xm, Qm, am) {
+         this.RK = mm, this.target = xm, this.now = Qm, this.hooks = am, this.held = !1, this.settled = !1, this.clean = 0, this.all = 0, this.run = 0, this.runClean = 0, this.trial = null, this.bad = 0
```

#### 40. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L373-L374` → after: `L603-L606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L603-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L603-L606) · [Before (L373-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L373-L374)

```diff
-       hostNow() {
-         return this.current()
+       start(mm, xm) {
+         var Qm, am;
+         const Xm = null !== (Qm = null === (am = this.RK) || void 0 === am ? void 0 : am.sharpness) && void 0 !== Qm ? Qm : "coarse_once";
+         !mm && xm && this.hooks.mark("coarse_once" === Xm ? "steady_open_unpicked" : "coarse" === Xm ? "steady_open_coarse" : "steady_open_sharp"), (mm || "coarse_once" !== Xm) && this.hold(!0)
```

#### 41. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L376-L381` → after: `L608-L615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L608-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L608-L615) · [Before (L376-L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L376-L381)

```diff
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
-         }
-         return this.host
+       window(mm) {
+         let {
+           windows: xm,
+           masked: Qm,
+           dropping: am
+         } = mm;
+         const Xm = Qm ? 0 : xm;
+         this.held ? this.watchPick(Xm, am) : (this.all += xm, this.clean += Xm, null === this.trial ? (this.run = am ? this.run + xm : 0, this.runClean = am ? this.runClean + Xm : 0) : this.trial.clean += Xm)
```

#### 42. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L383-L384` → after: `L617-L618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L617-L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L617-L618) · [Before (L383-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L383-L384)

```diff
-       openMob(mm) {
-         return new Bm(this.current().openMob(mm))
+       settle() {
+         this.held || null !== this.trial || (this.clean >= 40 && 0 === this.run ? this.pickSharp(!1) : this.all >= 120 && this.unread())
```

#### 43. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L386-L387` → after: `L620-L627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L620-L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L620-L627) · [Before (L386-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L386-L387)

```diff
-       openPet(mm) {
-         return new Bm(this.current().openPet(mm))
+       changed(mm) {
+         if (this.held) return;
+         if ("down" === mm) return void(this.trial = {
+           clean: 0,
+           runRead: this.runClean >= 2
+         });
+         const xm = this.trialRead();
+         this.trial = null, "no_gain" === mm && xm ? this.pickSharp(!0) : this.unread()
```

#### 44. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L389-L390` → after: `L629-L650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L629-L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L629-L650) · [Before (L389-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L389-L390)

```diff
-       openMobLineup(mm) {
-         return new Bm(this.current().openMobLineup(mm))
+       keptCoarse() {
+         var mm;
+         if (this.held) return;
+         const xm = this.trialRead();
+         if (this.trial = null, !xm) return void this.unread();
+         const Qm = "coarse_once" === (null === (mm = this.RK) || void 0 === mm ? void 0 : mm.sharpness);
+         this.store(Qm ? "coarse" : "coarse_once"), this.hooks.mark(Qm ? "steady_picked_coarse" : "steady_coarse_once"), this.hold(Qm)
+       }
+       stopped() {
+         this.run = 0, this.runClean = 0
+       }
+       disturbed() {
+         this.stopped(), this.clean = 0, this.all = 0, this.bad = 0
+       }
+       reopens() {
+         return !this.settled
+ ... (6 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L392-L393` → after: `L652-L653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L652-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L652-L653) · [Before (L392-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L392-L393)

```diff
-       client() {
-         return this.current().client
+       unread() {
+         this.hooks.mark("steady_unread"), this.hold(!1)
```

#### 46. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L395-L396` → after: `L655-L671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L655-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L655-L671) · [Before (L395-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L395-L396)

```diff
-       openCharacter(mm, Hm) {
-         return new Pm(this.current().openCharacter(mm, Hm))
+       hold(mm) {
+         this.held = !0, this.settled = mm, this.hooks.hold()
+       }
+       store(mm) {
+         this.RK = {
+           target: this.target,
+           at: this.now(),
+           sharpness: mm
+         }, this.hooks.store(this.RK)
+       }
+       watchPick(mm, xm) {
+         var Qm;
+         const am = null === (Qm = this.RK) || void 0 === Qm ? void 0 : Qm.sharpness;
+         if (!this.settled || "sharp" !== am && "sharp_no_gain" !== am) return;
+         if (this.bad = Math.max(0, this.bad + (xm ? mm : -3 * mm)), this.bad < 60) return;
+         const Xm = "sharp_no_gain" === am;
+ ... (1 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L399-L406` → after: `L674-L680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L674-L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L674-L680) · [Before (L399-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L399-L406)

```diff
-   },
-   40125: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => dm.e,
-       e: () => Am,
-       h: () => dm.h
-     });
-     var dm = Um(40132);
+     var nx = Qm(6936),
+       gx = Qm(3256),
+       Yx = Qm(6751),
+       vx = Qm(7577),
+       cx = Qm(7581);
+     const Kx = cm.b.windows.windowMs,
+       yx = cm.b.target.maxFps * cm.b.target.dropShare;
```

#### 48. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L409-L416` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L683) · [Before (L409-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L409-L416)

```diff
-         this.client = "wasm"
-       }
-       open(mm) {
-         return Um.e(234).then((() => Um(13842))).then((mm => mm.loadWasmPreviews())).then((() => {
-           const Hm = dm.h.hostNow();
-           if (Hm === this) throw new Error("the wasm client's previews set no host");
-           return mm(Hm)
-         }))
+         this.startMs = -1, this.lastMs = -1, this.drawn = 0, this.lowMs = 0
```

#### 49. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L418-L419` → after: `L685-L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L685-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L685-L691) · [Before (L418-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L418-L419)

```diff
-       openMob(mm) {
-         return this.open((Hm => Hm.openMob(mm)))
+       frame(mm, xm, Qm) {
+         const am = mm - this.lastMs;
+         if (this.lastMs = mm, this.startMs < 0 || am > 15e3) return this.startMs = xm ? mm : -1, this.drawn = 0, void(this.lowMs = 0);
+         if (Qm && (this.lowMs += am), !xm) return;
+         this.drawn++;
+         const Xm = mm - this.startMs;
+         Xm < Kx || ((0, cx.d)(Xm, 1e3 * this.drawn / Xm < yx, this.lowMs), this.startMs = mm, this.drawn = 0, this.lowMs = 0)
```

#### 50. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L421-L422` → after: `L693-L694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L693-L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L693-L694) · [Before (L421-L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L421-L422)

```diff
-       openPet(mm) {
-         return this.open((Hm => Hm.openPet(mm)))
+       stop() {
+         this.startMs = -1
```

#### 51. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L424-L428` → after: `L696-L725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L696-L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L696-L725) · [Before (L424-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L424-L428)

```diff
-       openMobLineup(mm) {
-         return this.open((Hm => Hm.openMobLineup(mm)))
-       }
-       openCharacter(mm, Hm) {
-         return this.open((Um => Um.openCharacter(mm, Hm)))
+     }
+     var Fx = Qm(1588),
+       bx = Qm(896);
+     const Vx = "autoGraphics",
+       Dx = "autoGraphicsProbe",
+       ux = 6048e5,
+       Px = "startScale";
+ 
+     function tx() {
+       return (0, Ym.I)(Xm.e.get("clientEscMenuOptions").pixelScale) * (0, Ym.E)()
+     }
+ 
+     function Jx() {
+       return (0, Km.b)() || (0, Vm.h)()
+     }
+ 
+ ... (14 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L433` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L739) · [Before (L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L433)

```diff
-       return dm.h.openMobLineup(mm)
+       return null === (0, ym.h)() || kx() ? null : (0, ym.c)((0, Ym.r)(mm), mm)
```

#### 53. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L435-L467` → after: `L741-L748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L741-L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L741-L748) · [Before (L435-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L435-L467)

```diff
-     dm.h.setDefaultHost((() => new xm))
-   },
-   42356: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       C: () => om,
-       D: () => Xm,
-       H: () => tm,
-       L: () => Km,
-       M: () => qm,
-       e: () => nm,
-       h: () => sm,
-       j: () => Cm,
-       n: () => cm,
-       q: () => Mm,
-       u: () => Qm,
-       y: () => pm
- ... (17 more removed lines; see GitHub link above)
+     let Tx = null,
+       rx = -1;
+     const dx = new Set;
+ 
+     function sx(mm, xm) {
+       dx.has(mm) || (dx.add(mm), (0, Fx.m)(xm))
+     }
+     let Gx = null;
```

#### 54. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L470-L473` → after: `L751-L762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L751-L762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L751-L762) · [Before (L470-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L470-L473)

```diff
-       0 === Lm && (hm = !1, bm = !1, am = null, km = !1), Lm++;
-       let mm = !1;
-       return () => {
-         mm || (mm = !0, Lm--)
+       if (null === Gx) {
+         const mm = new URLSearchParams(window.location.search).get("stepProbe"),
+           {
+             keepShare: xm,
+             weakKeepShare: Qm
+           } = cm.b.probe;
+         if (null === mm) Gx = 0;
+         else {
+           const am = Number(mm),
+             Xm = 1 === am ? (0, gx.h)() ? Qm : xm : am > .5 && am < 1 ? am : 0;
+           0 !== am && 0 === Xm && console.warn(`?stepProbe=${mm} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Gx = Xm
+         }
```

#### 55. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L478-L488` → after: `L768-L780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L768-L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L768-L780) · [Before (L478-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L478-L488)

```diff
-       var mm;
-       let Hm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xm,
-         Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       Lm + Fm.length === 0 && (hm = !1);
-       const dm = {
-         fps: Hm,
-         costAware: null !== (mm = Um.costAware) && void 0 !== mm && mm
-       };
-       return dm.costAware && !Fm.some(jm) && (Im = []), Fm.push(dm), () => {
-         const mm = Fm.indexOf(dm);
-         mm >= 0 && Fm.splice(mm, 1)
+       return fx() > 0 ? Dx : Vx
+     }
+ 
+     function Ux() {
+       const mm = Dm.f.getItem(hx());
+       return "object" !== typeof mm || null === mm || "string" !== typeof mm.gpu ? null : mm
+     }
+ 
+     function Nx(mm) {
+       return {
+         untilEpochMs: Date.now() + (mm.untilMs - performance.now()),
+         backoffMs: mm.backoffMs,
+         fps: mm.fps
```

#### 56. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L493` → after: `L785-L789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L785-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L785-L789) · [Before (L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L493)

```diff
-       mm && !bm && (bm = !0, am = performance.now())
+       return void 0 === mm || "number" !== typeof mm.fps ? null : {
+         untilMs: performance.now() + (mm.untilEpochMs - Date.now()),
+         backoffMs: mm.backoffMs,
+         fps: mm.fps
+       }
```

#### 57. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L501` → after: `L806-L807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L806-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L806-L807) · [Before (L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L501)

```diff
-       km = mm
+       const xm = "number" === typeof mm ? Date.now() - mm : -1;
+       return xm >= 0 && xm < ux
```

#### 58. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L505` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L812) · [Before (L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L505)

```diff
-       return km
+       return lx ??= (0, Om.getDeviceDefaultPixelScale)(), ix(lx)
```

#### 59. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L509` → after: `L816-L817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L816-L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L816-L817) · [Before (L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L509)

```diff
-       hm = mm
+       const xm = Xm.e.get("clientEscMenuOptions");
+       return xm.pixelSmoothing && !(0, gm.d)("pixelScale") && xm.pixelScale === mm
```

#### 60. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L513` → after: `L821-L823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L821-L823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L821-L823) · [Before (L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L513)

```diff
-       return Lm > 0
+       var mm;
+       const xm = null === (mm = Ux()) || void 0 === mm ? void 0 : mm.steady;
+       return (null === xm || void 0 === xm ? void 0 : xm.target) === tx() && px(xm.at) ? xm : null
```

#### 61. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L516-L521` → after: `L826-L845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L826-L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L826-L845) · [Before (L516-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L516-L521)

```diff
-     function tm(mm) {
-       if ((0, dm.c)(mm), Lm + Fm.length > 0) {
-         const Hm = Zm() ? Im.length < Pm ? 0 : Math.min(...Im) : 0;
-         if (hm || mm - Rm < function(mm, Hm) {
-             return Math.max(1e3 / mm, Dm * Hm)
-           }(Math.min(Lm > 0 ? xm : 1 / 0, ...Fm.map((mm => mm.fps))), Hm) - Am) return !1
+     function jx() {
+       return vx.d.isHeld() || Yx.c.isHeld()
+     }
+     let qx = null,
+       zx = 0;
+ 
+     function Lx() {
+       if (null === qx || zx !== tx()) {
+         var mm;
+         zx = tx();
+         const Qm = Number(null !== (mm = new URLSearchParams(window.location.search).get(Px)) && void 0 !== mm ? mm : ""),
+           am = Zx();
+         if (Qm > 0 && Qm <= 1) qx = (0, Ym.z)(am, am[0] / Qm);
+         else if (Ax()) qx = Math.min("coarse" === (null === (xm = Wx()) || void 0 === xm ? void 0 : xm.sharpness) ? Xx : ax, am.length - 1);
+         else {
+           const mm = Ux(),
+ ... (4 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L523` → after: `L847-L848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L847-L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L847-L848) · [Before (L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L523)

```diff
-       return Rm = mm, !0
+       var xm;
+       return qx
```

#### 63. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L526-L527` → after: `L851-L861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L851-L861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L851-L861) · [Before (L526-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L526-L527)

```diff
-     function jm(mm) {
-       return mm.costAware
+     function Cx(mm, xm) {
+       return (0, Ym.z)(mm, (0, Ym.B)(xm))
+     }
+ 
+     function Rx(mm, xm) {
+       var Qm;
+       const am = xm.indexOf(null !== (Qm = mm.failedUpN) && void 0 !== Qm ? Qm : -1);
+       return am >= 0 && px(mm.failedUpAt) ? {
+         step: am,
+         untilMs: performance.now() + cm.b.stepUp.failWaitsMs[0]
+       } : null
```

#### 64. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L531` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L870) · [Before (L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L531)

```diff
-       return 0 === Lm && Fm.length > 0 && Fm.every(jm)
+       for (const mm of aQ) mm()
```

#### 65. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L535-L540` → after: `L874-L911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L874-L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L874-L911) · [Before (L535-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L535-L540)

```diff
-       const mm = {
-         draws: 0,
-         costMs: 0,
-         maxMs: 0
-       };
-       return Nm.push(mm), () => (Nm = Nm.filter((Hm => Hm !== mm)), mm)
+       return xQ ? null : (ZQ(), null === Hx ? (null !== lx || null !== (0, Om.peekGpuVendor)() ? Mx() : ix(1)) ? Lx() : null : Mx() ? Hx.currentStep() : null)
+     }
+ 
+     function nQ() {
+       const mm = function(mm) {
+         return Fm() ? em ? (0, ym.l)(mm) : (0, Ym.B)(mm) : null
+       }(tx());
+       if (null !== mm) return mm === gQ() ? null : mm;
+       const xm = OQ();
+       if (null === xm) return null;
+       const Qm = Zx(),
+         am = Qm[Math.min(xm, Qm.length - 1)];
+       return am === gQ() ? null : am
+     }
+ 
+     function gQ() {
+ ... (22 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L544-L545` → after: `L915-L916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L915-L916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L915-L916) · [Before (L544-L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L544-L545)

```diff
-       return lm.push(mm), () => {
-         lm = lm.filter((Hm => Hm !== mm))
+       return aQ.add(mm), () => {
+         aQ.delete(mm)
```

#### 67. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L550-L558` → after: `L953-L1132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L953-L1132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L953-L1132) · [Before (L550-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L550-L558)

```diff
-       Zm() && (Im.push(mm), Im.length > Bm && Im.shift());
-       for (const dm of Nm) dm.draws++, dm.costMs += mm, dm.maxMs = Math.max(dm.maxMs, mm);
-       if (0 === lm.length) return;
-       const Hm = lm;
-       lm = [];
-       for (const dm of Hm) try {
-         dm()
-       } catch (Um) {
-         console.warn("[bloxd-previews] an after-draw callback threw", Um)
+       VQ && rQ(mm)
+     }
+ 
+     function AQ(mm) {
+       var xm;
+       const Qm = null !== (xm = Ux()) && void 0 !== xm ? xm : {
+           gpu: QQ
+         },
+         am = Zx();
+       FQ = tx();
+       const Xm = Lx(),
+         nm = Ax();
+       bQ = !nm && am[0] === (0, Ym.r)(FQ)[0] && null === (0, Km.f)(), VQ = !nm && !(0, Vm.h)();
+       const gm = function(mm, xm, Qm) {
+           const am = mm.length - 1;
+           if (!(0, Om.isMobile)()) return (0, bm.j)() ? am : Math.max(Qm, (0, Ym.k)(mm, xm));
+ ... (164 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L561-L585` → after: `L1135-L1137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1135-L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L1135-L1137) · [Before (L561-L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L561-L585)

```diff
-   },
-   42378: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => xm
-     });
-     const dm = {
-       wait: function(mm) {
-         return new Promise((Hm => {
-           setTimeout(Hm, mm)
-         }))
-       },
-       stallMs: 2e4
-     };
-     class xm {
-       constructor(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
- ... (9 more removed lines; see GitHub link above)
+     const kQ = new class {
+       constructor(mm, xm) {
+         this.send = mm, this.read = xm, this.last = null
```

#### 69. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L587-L588` → after: `L1139-L1142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1139-L1142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L1139-L1142) · [Before (L587-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L587-L588)

```diff
-       cancel() {
-         null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
+       start() {
+         this.guarded((() => {
+           this.last = this.read()
+         }))
```

#### 70. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L590-L591` → after: `L1144-L1145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1144-L1145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L1144-L1145) · [Before (L590-L591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L590-L591)

```diff
-       forgetFailedFetch() {
-         this.fetched = null
+       lastAuto() {
+         return null === this.last ? null : this.last.auto
```

#### 71. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L593-L594` → after: `L1147-L1165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1147-L1165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L1147-L1165) · [Before (L593-L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L593-L594)

```diff
-       get href() {
-         return this.url.href
+       note(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const am = this.last;
+         null !== am && this.guarded((() => {
+           const Xm = this.read();
+           if (Qm || Xm.n !== am.n || Xm.target !== am.target) {
+             const Qm = "target" === mm && Xm.pixelScale !== am.pixelScale ? "chosen" : mm;
+             this.send({
+               fromN: am.n,
+               toN: Xm.n,
+               fromTarget: am.target,
+               toTarget: Xm.target,
+               pixelScale: Xm.pixelScale,
+               why: Qm,
+               ...xm
+             })
+ ... (3 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L596-L604` → after: `L1167-L1171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1167-L1171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L1167-L1171) · [Before (L596-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L596-L604)

```diff
-       start() {
-         return new Worker(this.scriptUrl, this.options)
-       }
-       async fetchWithRetries(mm) {
-         for (let Hm = 0;; Hm++) {
-           const Um = new URL(this.url);
-           if (Hm > 0 && Um.searchParams.set("cache-bust", `${Date.now()}-${Hm}`), await this.fetchWhole(Um, mm)) return this.scriptUrl = Um, !0;
-           if (Hm >= 3 || mm.aborted) return !1;
-           if (await this.timing.wait(500 * 2 ** Hm), mm.aborted) return !1
+       guarded(mm) {
+         try {
+           mm()
+         } catch (xm) {
+           console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", xm)
```

#### 73. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L607-L629` → after: `L1174-L1188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1174-L1188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L1174-L1188) · [Before (L607-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L607-L629)

```diff
-       async fetchWhole(mm, Hm) {
-         const Um = new AbortController;
-         let dm;
-         const xm = () => {
-             clearTimeout(dm), dm = setTimeout((() => {
-               Um.abort()
-             }), this.timing.stallMs)
-           },
-           Am = () => {
-             Um.abort()
-           };
-         Hm.addEventListener("abort", Am, {
-           once: !0
-         }), xm();
-         try {
-           var Dm;
- ... (7 more removed lines; see GitHub link above)
+     }((function(mm) {
+       try {
+         if (!xx.take(mm.why)) return;
+         const xm = function(mm) {
+             var xm;
+             return {
+               ...mm,
+               dpr: (0, Ym.j)(),
+               displayScale: null !== (xm = (0, Wm.d)()) && void 0 !== xm ? xm : null,
+               fullscreen: mx(),
+               iframe: (0, jm.h)(),
+               pageMs: performance.now()
+             }
+           }(mm),
+           am = function(mm) {
```

#### 74. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L631-L640` → after: `L1190-L1230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1190-L1230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/292.js#L1190-L1230) · [Before (L631-L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/292.js#L631-L640)

```diff
-               done: mm
-             } = await dm.read();
-             if (mm) return !0;
-             xm()
-           }
-         } catch {
-           return !1
-         } finally {
-           clearTimeout(dm), Hm.removeEventListener("abort", Am)
-         }
+               fromN: xm,
+               toN: Qm,
+               why: am,
+               fullscreen: Xm,
+               iframe: Om
+             } = mm;
+             return [`pixel n ${Cm(xm)} to ${Cm(Qm)}`, am, Rm(mm), Hm(mm), "fullscreen " + (Xm ? "yes" : "no"), "iframe " + (Om ? "yes" : "no")].join(", ")
+           }(xm),
+           Xm = function(mm) {
+             return {
+               why: mm.why,
+               fps: null === mm.fps ? "unread" : "read",
+               displayScale: null === mm.displayScale ? "none" : "measured",
+               fullscreen: String(mm.fullscreen),
+               iframe: String(mm.iframe)
+             }
+ ... (25 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/293.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/293.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663)

#### 1. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4-L6` → after: `L4-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/293.js#L4-L31) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/293.js#L4-L6)

```diff
-   42991: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Am
+   39771: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       MAX_BLOCK_ID: () => am,
+       armourReductionOf: () => im,
+       clipSizeOf: () => Mm,
+       creativeAltNames: () => yx,
+       creativeCategoryOf: () => Xx,
+       creativeItemCategories: () => Ym,
+       creativeItemCategoryIcons: () => cm,
+       creativeItemIds: () => xx,
+       dashImpulseOf: () => Wm,
+       descriptionOf: () => Bm,
+       displayNameOf: () => Em,
+       dropsNothing: () => zm,
+       enchantmentPerksOf: () => Hm,
+       gunTypeOf: () => qm,
+ ... (12 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L8-L9` → after: `L33-L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L33-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/293.js#L33-L62) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/293.js#L8-L9)

```diff
-     var dm = Um(50),
-       xm = Um(6308);
+     const am = 13186,
+       Xm = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       Om = "O]<%%%%%UF%%%%%'%%%%3%%%%'%%%%'%%%%HH%+-+-D$+-+-D$+-+-D$+-+-%%'%&T$55W/+++++++++5MV$%%%%ZL$)&[$&3Z$&[$>.'/'>3?.Z1'%4'$_a<bP=]2:9/@%'%+OX$VH$%IO$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%C$%'%&)%'%&)%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%% … [truncated]
+       nm = "S-$SW$$R&$bN2$GY'$/$/$/$/$/$/$/$/$/$/$/$/$/$/$/$`b&$MU$$]D9$+$QQ7$)$'$)$4$)$X*$I6$-$%$%$JE:$`E:$%%%$]5$b7$ZI=$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$Wa9$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$IY%$'%'$/%VN?$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$ … [truncated]
+       gm = "Crafting Table|Cauldron|Sign|One-Way Glass|Green One-Way Glass|White One-Way Glass|Light Gray One-Way Glass|Gray One-Way Glass|Black One-Way Glass|Brown One-Way Glass|Red One-Way Glass|Orange One-Way Glass|Yellow One-Way Glass|Lime One-Way Glass|Cyan One-Way Glass|Lig … [truncated]
+       Ym = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
+       cm = {
+         building: "Stone Bricks",
+         colours: "Magenta Wool",
+         nature: "Grass Block",
+         decoration: "Lantern",
+         utility: "Workbench",
+         tools: "Iron Pickaxe",
+         combat: "Iron Sword",
+         food: "Apple",
+         mobs: "Pig Spawn Orb",
+ ... (14 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L12-L26` → after: `L65-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L65-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/293.js#L65-L71) · [Before (L12-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/293.js#L12-L26)

```diff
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
-       }), [mm, Hm]), (0, dm.useEffect)((() => {
-         Dm <= 0 || Bm <= 0 || Am.current.resize(Dm, Bm)
-       }), [Dm, Bm]), (0, dm.useEffect)((() => {
-         Am.current.show(Um)
-       }), [Um])
+       const am = Fm(mm);
+       let Xm = null,
+         Om = [];
+       return mm => {
+         const nm = am(mm);
+         if (0 !== nm) return null === Xm && (Xm = xm.split(ym.v), Om = new Array(Xm.length)), Om[nm - 1] ??= Qm(Xm[nm - 1])
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L38-L46` → after: `L74-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L74-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/293.js#L74-L79) · [Before (L38-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/293.js#L38-L46)

```diff
-     function Am(mm, Hm) {
-       let [Um, dm, xm] = mm;
-       return [0, .5, 1].map((mm => ({
-         timeFraction: mm,
-         rotation: {
-           ud: "catmull-rom-spline",
-           point: [Um, dm, xm + (.5 === mm ? Hm : 0)]
-         }
-       })))
+     function Vm(mm) {
+       return mm
+     }
+ 
+     function Dm(mm) {
+       return mm === ym.d ? null : (0, ym.F)(mm)
```

#### 5. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L50-L79` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L88-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/293.js#L88-L90) · [Before (L50-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/293.js#L50-L79)

```diff
-       return {
-         Cd: 3200,
-         loop: !0,
-         od: {
-           Root: {
-             timeline: [0, .5, 1].map((mm => ({
-               timeFraction: mm,
-               position: {
-                 ud: "catmull-rom-spline",
-                 point: [0, .5 === mm ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((mm => ({
-               timeFraction: mm,
- ... (14 more removed lines; see GitHub link above)
+       Am !== (0, Km.j)() && (Am = (0, Km.j)(), tm.clear(), Jm.clear());
+       let am = mm.get(xm);
+       return void 0 === am && (am = Qm(), void 0 !== am && mm.set(xm, am)), am
```

#### 6. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L81-L94` → after: `L92-L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L92-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/293.js#L92-L105) · [Before (L81-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/293.js#L81-L94)

```diff
-     const Bm = Dm([0, 0, 0], [0, 0, 0], .07),
-       Pm = (0, xm.c)((0, dm.d)(Bm), "mobIdle"),
-       Lm = Dm([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       Fm = Dm([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       hm = (0, xm.c)((0, dm.d)(Lm), "gunReady"),
-       bm = (0, xm.c)((0, dm.d)(Fm), "gunAimed")
-   },
-   40132: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Am,
-       h: () => Lm
-     });
-     var dm = Um(2061),
-       xm = Um(3784);
+     const km = bm("_$E`/###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
+       om = bm("J,##O$##$#%/$#%/$#%/$-%9$1%#$)%A$#%b&$1%-$[+%S%$%%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%9$M2#+%-$#%/$#%/$#%/$#%%$-&/$-%+$9%3$-%E$$b%%I%$A%#$%%=$b(&-$-&#%/$#%/$#%/$#%%$-&)%'$-%#$7%M'$E+%#$%%#$?%K)$5%#$-&#%%$#%+$#%/$#%/$#%/$#%%$-&Q$%#$-& … [truncated]
+       Sm = bm(".KM0#%#%#%#%#%#%#%#%%%#%#%#%%%#%#%#", "30|20|16|1|2|5|7|12|8|100|21|24|22|75", Number),
+       Tm = bm("&Da/#####%####################$#%#,#%#####,%&#)#,#.#%#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1$HD$'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$1'#*# … [truncated]
+       rm = bm("$Vb0#######%#$J&($<($<($<($A($7($7($7(", "18|20|22|25|28", Number),
+       dm = bm(">KM0#%#)$)%9$", "none|sniper", Vm),
+       sm = bm("*KM0#%#%#%#%$%#)&%(%%%$%%)$)'%&", "semi_automatic|submachine|rifle|pistol|shotgun", Vm),
+       Gm = Fm("]%aF0#c&M.$4E2$44$44$44$49$4/$4/$4/$"),
+       fm = Fm("$a&#$9$Z$K?$&;$$[($(c($6Y&$$)$$$$&G%$*$$$*$(V*$Z$V$$$#$$#$&+$$#$$%$$$$$$$$$$&$$$#$$($,E0$$T&$&V$$D$`-$(%$6*$$%$T$M$$$L%$6;$$$$$2$$W:$*D^%$$N%$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$2O'$2*$2*$2*$2*$2*$2*$2*$2*$2*$:*$0=$&^$$$N$$(Q$$$]$$.#$&6$$K%$:.$*I$$*&$*S+$V$,$H&&$.G)$" … [truncated]
+       hm = bm("$X`/#######%#$ZD$$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%($]$(.1($'(.1($'(.1($'(.1($2(.+($((.+($((.+($((.+($C&($@$", "1|2|3|4|5", (mm => "" === mm ? null : Number(mm))),
+       Um = bm("$F(#$%$$&#$)%$)%$0$$,$$%$$&$$6$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$@$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$'$$I$%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$.#$'&$'&$'&$'&$'&$'&$'&$'&$'&$'&$' … [truncated]
+       Nm = bm(",E`/####$/#+#+###+#4####1+##S(+$$#2A#$H%#$%0$%0$%0$%0$%0$%0$%0$%0$%0$U.0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0:C/(:.($Y$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$(?+$#(#0$%0&&(&#(,#+$#(#0$%0&&(&#(,#+$#(#0$%0 … [truncated]
+       wm = bm(",$#0#$-#-$&#%2#%(#$$$$'%B$##%b$&)$$#$#%A&$&#)%,$%#$#%$&%###%:#$$$$##$%)$%%#)$1).)$$#)$))%$#)$%$$&)B%&#)#&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%$$'$&#$$%%$/)$))$))$))$))$))$))$))$))$))$))$))$))$))$))$))&)$#)$%%#$,#%2%%($$$*$$#%#$#)$1)$1)$1)$1)$1)$1)$))$))$) … [truncated]
+       Im = bm("$b&#$R)#$)%$)%$)%$)%$1%$)%$)%$)%$)%$)%$)%$)%$)%$)%$_7%$'%$'%$'%$'%$'%$'%$-%$'%$'%$'%$'%$'%$'%$'%$a$#$T%%$)%$)%$)%$)%$1%$)%$)%$)%$)%$)%$)%$)%$)%$)%$>#B#'$V$&4%'$%'6%'$)#$b%#$%)$G$%$'%$'%$'%$'%$'%$'%$-%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$-%$'%$'%$'%$'%$'%$'%$' … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L97-L101` → after: `L108-L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L108-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/293.js#L108-L112) · [Before (L97-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/293.js#L97-L101)

```diff
-       var Hm;
-       return {
-         ...xm.c.store,
-         yaw: xm.c.store.yaw + (null !== (Hm = dm.c[mm].previewYaw) && void 0 !== Hm ? Hm : 0)
-       }
+       const xm = um(mm);
+       return null !== xm ? xm : Zm(tm, mm, (() => {
+         const xm = (0, Km.f)(mm);
+         return void 0 === xm ? void 0 : (0, ym.J)(xm)
+       }))
```
