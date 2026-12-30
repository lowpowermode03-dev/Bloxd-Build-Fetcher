# Changed — Bundle Modifications Report (Part 021 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `21 / 182` (**283** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 020](part-020.md) · [Part 022 →](part-022.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/316.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/316.js` (77 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064)

#### 35. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1121-L1126` → after: `L447-L618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L447-L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L447-L618) · [Before (L1121-L1126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1121-L1126)

```diff
-     }
- 
-     function km(mm, Hm) {
-       Am = {
-         running: mm,
-         shell: Hm
+       claimAll(mm) {
+         const xm = this.snapshot.claimable.filter((xm => {
+           var Qm;
+           return null === mm || (null === (Qm = (0, Ym.m)(xm)) || void 0 === Qm ? void 0 : Qm.scope) === mm
+         }));
+         return xm.length > 0 && this.sendShown({
+           achKind: "claimAll",
+           achScope: mm
+         }, this.withClaimed(xm))
+       }
+       sendShown(mm, xm) {
+         const Qm = this.snapshot;
+         return this.snapshot = xm, this.notify(), !!this.sender.send(mm) || (this.snapshot === xm && (this.snapshot = Qm, this.notify()), !1)
+       }
+       apply(mm) {
+         switch (mm.achKind) {
+ ... (156 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1131-L1178` → after: `L623-L635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L623-L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L623-L635) · [Before (L1131-L1178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1131-L1178)

```diff
-       return Dm
-     }
-     async function lm(mm) {
-       const Hm = Am;
-       if ((null === Hm || void 0 === Hm ? void 0 : Hm.running) !== mm) throw new Error("the core's session has ended");
-       const Um = await bm(Hm.shell.audio).catch((mm => {
-         throw new dm(mm)
-       }));
-       if (null !== Dm) return Dm;
-       if (Am !== Hm || mm.isStopped) throw new Error("the core stopped while the game code loaded");
-       if (Dm = Um.startGameHost(mm, Hm.shell), null === Dm) throw new Error("the core's shared tables didn't read, so the game can't start");
-       return Dm
-     }
- 
-     function Im() {
-       null !== Dm && (null !== Pm ? Pm.endGameHost(Dm) : Dm.closeGame()), Dm = null, Am = null
- ... (32 more removed lines; see GitHub link above)
+       return {
+         hasRecord: !1,
+         releasedScopes: Km.d.releasedSets,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: (0, am.d)(),
+         claims: (0, am.d)(),
+         counters: (0, am.d)(),
+         showcase: [],
+         creatorGames: [],
+         creatorSet: null,
+         companions: (0, am.d)()
+       }
```

#### 37. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1196-L1204` → after: `L639-L641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L639-L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L639-L641) · [Before (L1196-L1204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1196-L1204)

```diff
-       const Hm = km[mm] ??= ("low" === mm ? Um.e(46).then((() => Um.t(46046, 17))) : Um.e(45).then((() => Um.t(46050, 17)))).then((mm => {
-         let {
-           default: Hm
-         } = mm;
-         return Hm
-       }));
-       return Hm.catch((() => {
-         km[mm] === Hm && delete km[mm]
-       })), Hm
+       const xm = (0, am.d)();
+       for (const Qm in mm) xm[Qm] = mm[Qm];
+       return xm
```

#### 38. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1206-L1208` → after: `L643-L647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L643-L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L643-L647) · [Before (L1206-L1208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1206-L1208)

```diff
-     class lm {
-       constructor(mm) {
-         this.module = mm, this.loading = {}
+     const Am = new Pm(new class {
+       constructor() {
+         this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, Dm.b.subscribe("connectedGameChanged", (() => {
+           (0, Vm.e)().websocketUrl !== this.queuedFor && this.dropQueued()
+         }))
```

#### 39. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1210-L1211` → after: `L649-L657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L649-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L649-L657) · [Before (L1210-L1211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1210-L1211)

```diff
-       mN() {
-         return this.module.mN()
+       send(mm) {
+         if (null === (0, Vm.e)().websocketUrl) return !1;
+         0 === this.queued.length && (this.queuedFor = (0, Vm.e)().websocketUrl), this.queued.push(mm);
+         try {
+           this.flush()
+         } catch (xm) {
+           return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", xm), !1
+         }
+         return !0
```

#### 40. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1213-L1214` → after: `L659-L660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L659-L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L659-L660) · [Before (L1213-L1214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1213-L1214)

```diff
-       loaded(mm) {
-         return this.module.dHm(Pm[mm])
+       dropQueued() {
+         this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
```

#### 41. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1216-L1225` → after: `L662-L676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L662-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L662-L676) · [Before (L1216-L1225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1216-L1225)

```diff
-       ensure(mm) {
-         if (this.loaded(mm)) return Promise.resolve();
-         const Hm = this.loading[mm] ??= Rm(mm).then((Hm => {
-           var Um;
-           const xm = this.module.xHm(Pm[mm], Hm);
-           if (xm !== Lm) throw xm === hm && (0, dm.p)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${mm} look's file was refused (${null!==(Um=am[xm])&&void 0!==Um?Um:xm})`)
-         }));
-         return Hm.catch((() => {
-           this.loading[mm] === Hm && delete this.loading[mm]
-         })), Hm
+       flush() {
+         const mm = Date.now();
+         for (; this.sentAtMs.length > 0 && mm - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
+         for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
+           const xm = this.queued.shift();
+           bm.gameBridge.send("achievementRequest", xm), this.sentAtMs.push(mm)
+         }
+         this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
+           this.timer = null;
+           try {
+             this.flush()
+           } catch (mm) {
+             this.dropQueued(), console.warn("Dropped achievement requests", mm)
+           }
+         }), this.sentAtMs[0] + 1e4 - mm))
```

#### 42. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1227-L1232` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L678) · [Before (L1227-L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1227-L1232)

```diff
-     }
- 
-     function Im(mm) {
-       const Hm = mm;
-       return "function" !== typeof Hm.xHm || "function" !== typeof Hm.dHm ? null : new lm(Hm)
-     }
+     })
```

#### 43. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1234` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L680) · [Before (L1234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1234)

```diff
-   42582: (mm, Hm, Um) => {
+   44819: (mm, xm, Qm) => {
```

#### 44. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1237-L1238` → after: `L683-L684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L683-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L683-L684) · [Before (L1237-L1238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1237-L1238)

```diff
-       h: () => Fm,
-       k: () => Lm
+       f: () => Ym,
+       j: () => cm
```

#### 45. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1240-L1248` → after: `L686-L689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L686-L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L686-L689) · [Before (L1240-L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1240-L1248)

```diff
-     var dm = Um(1616),
-       xm = Um(977);
-     const Am = "wasmNoContextWaited",
-       Dm = "wasmNoContextBlockedAt",
-       Bm = xm.b + 1e4;
- 
-     function Pm(mm, Hm) {
-       return mm && (0, dm.e)(Dm, Hm, dm.b), (0, dm.e)(Am, Hm, dm.b) ? "full" : mm && Lm(Hm) > 0 ? "blockLeft" : null
-     }
+     var am = Qm(42440),
+       Xm = Qm(5275),
+       Om = Qm(5261),
+       nm = Qm(5268);
```

#### 46. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1251-L1260` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L692) · [Before (L1251-L1260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1251-L1260)

```diff
-       var Hm;
-       const Um = Number(null !== (Hm = (0, dm.o)((0, dm.A)(), Dm)) && void 0 !== Hm ? Hm : NaN) + Bm - mm;
-       return Um > 0 && Um <= Bm ? Um : 0
-     }
- 
-     function Fm() {
-       try {
-         var mm;
-         null === (mm = (0, dm.A)()) || void 0 === mm || mm.removeItem(Dm)
-       } catch {}
+       return (0, Xm.f)() || am.j.includes(mm)
```

#### 47. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1295` → after: `L696-L697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L696-L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L696-L697) · [Before (L1295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1295)

```diff
-       return 0 === Hm ? mm : (null !== mm && void 0 !== mm ? mm : 0) | Hm
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+       return (0, Xm.f)() || (0, am.g)(mm, xm, Qm)
```

#### 48. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1298-L1305` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L700-L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L700-L701) · [Before (L1298-L1305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1298-L1305)

```diff
-     function sm(mm) {
-       var Hm;
-       const Um = (0, Am.pageOperatingSystem)();
-       return null !== (Hm = function(mm, Hm, Um, dm) {
-         return (Um ? dm : "android" === Hm) && "webgl" === mm ? Dm : void 0
-       }(mm, Um, (0, Am.isMobileApp)(), (0, dm.f)())) && void 0 !== Hm ? Hm : function(mm, Hm, Um) {
-         return "windows" !== Hm || "webgl" !== mm && "webgpu" !== mm || "capped" !== Um ? void 0 : Bm
-       }(mm, Um, xm.d.cpu_warm_links_v1)
+     function cm(mm, xm) {
+       return xm === nm._ || (0, Om.j)(xm) || ("all" === mm || mm.includes(xm)) && gm(xm)
```

#### 49. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1308` → after: `L714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L714) · [Before (L1308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1308)

```diff
-   42521: (mm, Hm, Um) => {
+   42005: (mm, xm, Qm) => {
```

#### 50. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1310-L1311` → after: `L716-L717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L716-L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L716-L717) · [Before (L1310-L1311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1310-L1311)

```diff
-       d: () => aH,
-       g: () => DH,
+       b: () => Xm,
+       f: () => Vm,
```

#### 51. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1313-L1333` → after: `L719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L719) · [Before (L1313-L1333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1313-L1333)

```diff
-       l: () => dH,
-       o: () => MH,
-       s: () => IH,
-       w: () => UH,
-       A: () => AH,
-       C: () => mH,
-       G: () => LH,
-       H: () => hH,
-       J: () => jH,
-       N: () => ZH,
-       R: () => tH,
-       T: () => lH,
-       V: () => BH,
-       Z: () => kH,
-       bb: () => nH,
-       db: () => CH,
- ... (5 more removed lines; see GitHub link above)
+       n: () => ym
```

#### 52. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1335-L1363` → after: `L721-L732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L721-L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L721-L732) · [Before (L1335-L1363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1335-L1363)

```diff
-     var dm = Um(135),
-       xm = Um(14),
-       Am = Um(7173),
-       Dm = Um(92),
-       Bm = Um(812),
-       Pm = Um(6486),
-       Lm = Um(2559),
-       Fm = Um(7479),
-       hm = Um(986),
-       bm = Um(977),
-       am = Um(25),
-       km = Um(2550),
-       Rm = Um(966),
-       lm = Um(42528),
-       Im = Um(42576),
-       Nm = Um(42582),
- ... (13 more removed lines; see GitHub link above)
+     var am = Qm(39912);
+     const Xm = !1,
+       Om = 12e3,
+       nm = 101,
+       gm = am.c,
+       Ym = (() => {
+         const mm = (Om / 1e3) ** (1 / (nm - 2)),
+           xm = 1e3 / gm,
+           Qm = [0, 0];
+         for (let am = 2; am <= nm; am++) Qm.push(Qm[am - 1] + Math.round(xm * mm ** (am - 2)) * gm);
+         return Qm
+       })();
```

#### 53. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1366-L1374` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L735) · [Before (L1366-L1374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1366-L1374)

```diff
-       return function(mm, Hm, Um, dm) {
-         const xm = jm(mm, Hm, dm);
-         if (null !== xm) return cm.has(xm) || Xm.has(xm) && "capped" === Um ? qm : void 0
-       }(mm.backend, (0, Dm.pageOperatingSystem)(), Km.d.khr_warm_links_v1, (() => (0, Qm.b)(mm)))
-     }
- 
-     function Cm(mm, Hm, Um) {
-       const dm = jm(mm, Hm, Um);
-       return null !== dm && Xm.has(dm)
+       return mm < nm ? Ym[mm + 1] - Ym[mm] : Om
```

#### 54. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1378-L1383` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L739) · [Before (L1378-L1383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1378-L1383)

```diff
-       const {
-         khr_warm_links_v1: Hm,
-         khr_later_links_v1: Um
-       } = Km.d;
-       return dm = mm.backend, xm = (0, Dm.pageOperatingSystem)(), Am = Um, Bm = () => (0, Qm.b)(mm), "capped" === Hm && "side_by_side" === Am && Cm(dm, xm, Bm) ? Mm.p : 0;
-       var dm, xm, Am, Bm
+       return mm <= nm ? Ym[Math.max(mm, 1)] : Ym[nm] + (mm - nm) * Om
```

#### 55. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1387-L1407` → after: `L743-L771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L743-L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L743-L771) · [Before (L1387-L1407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1387-L1407)

```diff
-       return function(mm, Hm, Um) {
-         if ("android" === Hm) return !1;
-         const dm = jm(mm, Hm, Um);
-         return (null === dm || !tm.has(dm)) && void 0
-       }(mm.backend, (0, Dm.pageOperatingSystem)(), (() => (0, Qm.b)(mm)))
-     }
-     var zm = Um(42627),
-       Jm = (Um(42682), Um(42829)),
-       um = Um(934),
-       Tm = Um(936),
-       em = Um(843),
-       Sm = Um(888);
-     const rm = new Set(["windows", "macos", "chrome_os"]);
- 
-     function gm() {
-       const mm = (0, Dm.getOperatingSystem)();
- ... (5 more removed lines; see GitHub link above)
+       let xm;
+       if (mm >= Ym[nm]) xm = nm + Math.floor((mm - Ym[nm]) / Om);
+       else
+         for (xm = 1; Ym[xm + 1] <= mm;) xm++;
+       return {
+         level: xm,
+         xpIntoLevel: mm - Km(xm),
+         xpForNextLevel: cm(xm)
+       }
+     }
+     const em = [
+         ["plain", 1],
+         ["bronze", 10],
+         ["silver", 20],
+         ["gold", 30],
+         ["diamond", 40],
+ ... (13 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1557-L1642` → after: `L775-L781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L775-L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L775-L781) · [Before (L1557-L1642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1557-L1642)

```diff
-       am.f.setItem(Gm, mm)
-     }
- 
-     function sH() {
-       return null !== am.f.getItem(Gm)
-     }
- 
-     function pH(mm, Hm) {
-       const Um = am.f.getItem(Gm);
-       return null === Um ? function(mm) {
-         if (!1 === (0, Bm.v)()) return "webgl1";
-         if (void 0 !== (0, dm.c)(mm, "webgpu") && ym()) return "webgpu";
-         return function() {
-           try {
-             return (0, lm.Nb)((0, Dm.getOperatingSystem)(), Bm.o)
-           } catch (mm) {
- ... (70 more removed lines; see GitHub link above)
+       return Fm[function(mm) {
+         var xm;
+         return (null !== (xm = em.findLast((xm => {
+           let [, Qm] = xm;
+           return mm >= Qm
+         }))) && void 0 !== xm ? xm : em[0])[0]
+       }(mm)]
```

#### 57. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1645` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L785) · [Before (L1645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1645)

```diff
-   42550: (mm, Hm, Um) => {
+   42465: (mm, xm, Qm) => {
```

#### 58. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1647-L1648` → after: `L787-L791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L787-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L787-L791) · [Before (L1647-L1648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1647-L1648)

```diff
-       c: () => Bm,
-       d: () => Am
+       d: () => Ym,
+       g: () => gm,
+       j: () => em,
+       l: () => cm,
+       p: () => Fm
```

#### 59. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1650-L1651` → after: `L793-L802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L793-L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L793-L802) · [Before (L1650-L1651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1650-L1651)

```diff
-     var dm = Um(936);
-     const xm = "provokingVertex";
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
```

#### 60. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1653-L1656` → after: `L804-L819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L804-L819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L804-L819) · [Before (L1653-L1656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1653-L1656)

```diff
-     function Am(mm, Hm) {
-       if ("webgl" !== mm) return;
-       const Um = new URLSearchParams(Hm).get(xm);
-       return "first" === Um || "last" !== Um && null
+     function em() {
+       return {
+         unlocks: (0, am.d)(),
+         claims: (0, am.d)(),
+         counters: (0, am.d)(),
+         modesPlayed: [],
+         showcase: [],
+         showcaseChosenAt: 0,
+         creatorGames: [],
+         seeds: (0, am.d)(),
+         companions: (0, am.d)(),
+         announcedOutOfGame: [],
+         allowanceFullAt: (0, am.d)(),
+         schema: ym,
+         unknownFields: (0, am.d)()
+       }
```

#### 61. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1660-L1681` → after: `L822-L828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L822-L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L822-L828) · [Before (L1660-L1681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1660-L1681)

```diff
-     function Bm(mm, Hm) {
-       var Um, xm;
-       let Am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Um = null === (xm = globalThis.navigator) || void 0 === xm ? void 0 : xm.userAgent) && void 0 !== Um ? Um : "";
-       try {
-         !1 === Hm || Dm.has(mm) || (Dm.add(mm), mm.addEventListener("webglcontextrestored", (() => {
-           Bm(mm, Hm, Am)
-         })));
-         const Um = mm.getContext("webgl2");
-         if (null === Um || Um.isContextLost()) return !1;
-         if (!(null !== Hm && void 0 !== Hm ? Hm : function(mm, Hm) {
-             var Um, xm;
-             const Am = mm.getExtension("WEBGL_debug_renderer_info");
-             if (null === Am) return !1;
-             return function(mm, Hm, Um) {
-               return Um.includes("Windows") && "adreno_6" === (0, dm.l)(mm, Hm)
-             }(String(null !== (Um = mm.getParameter(Am.UNMASKED_VENDOR_WEBGL)) && void 0 !== Um ? Um : ""), String(null !== (xm = mm.getParameter(Am.UNMASKED_RENDERER_WEBGL)) && void 0 !== xm ? xm : ""), Hm)
- ... (6 more removed lines; see GitHub link above)
+     function Fm(mm) {
+       const xm = new Set(mm.filter((mm => {
+           var xm;
+           return "string" === typeof mm && (null === (xm = (0, Xm.m)(mm)) || void 0 === xm ? void 0 : xm.scope) === Om._
+         }))),
+         Qm = nm.f.filter((mm => xm.has(mm)));
+       return [...new Set([...Qm, ...xm])].slice(0, Km)
```

#### 62. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1684` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L831) · [Before (L1684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1684)

```diff
-   42572: (mm, Hm, Um) => {
+   44811: (mm, xm, Qm) => {
```

#### 63. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1686-L1689` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L833) · [Before (L1686-L1689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1686-L1689)

```diff
-       b: () => Lm,
-       f: () => Bm,
-       h: () => Fm,
-       j: () => Dm
+       e: () => Vm
```

#### 64. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1691-L1693` → after: `L835-L839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L835-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L835-L839) · [Before (L1691-L1693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1691-L1693)

```diff
-     var dm = Um(998),
-       xm = Um(1011);
-     let Am;
+     var am = Qm(123),
+       Xm = Qm(44819),
+       Om = Qm(5261),
+       nm = Qm(42432),
+       gm = Qm(5268);
```

#### 65. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1696-L1698` → after: `L842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L842) · [Before (L1696-L1698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1696-L1698)

```diff
-       var Hm;
-       const Um = Am;
-       return Am = void 0, null !== (Hm = Pm(mm)) && void 0 !== Hm ? Hm : Um
+       return (0, gm.Y)(mm, Number.POSITIVE_INFINITY)
```

#### 66. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1702-L1708` → after: `L846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L846) · [Before (L1702-L1708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1702-L1708)

```diff
-       let Hm;
-       try {
-         Hm = Pm(mm), void 0 !== Hm && (Am = Hm, (0, xm.c)((0, dm.k)(Hm.reason, Hm.message)))
-       } catch (Um) {
-         console.warn("Couldn't keep the WebGPU loss's cause", Um)
-       }
-       return Hm
+       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ym(mm)).reduce(((xm, Qm) => xm + (0, gm.X)(mm.achievements[Qm])), 0)
```

#### 67. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1711-L1717` → after: `L849-L853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L849-L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L849-L853) · [Before (L1711-L1717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1711-L1717)

```diff
-     function Pm(mm) {
-       var Hm;
-       const Um = null === mm || void 0 === mm || null === (Hm = mm.Gw) || void 0 === Hm ? void 0 : Hm.call(mm),
-         dm = null === mm || void 0 === mm ? void 0 : mm.Jw();
-       if (void 0 === dm) return;
-       const xm = new Error(dm);
-       return void 0 !== Um && (xm.reason = Um), xm
+     function Km(mm, xm, Qm) {
+       return Ym(mm).filter((am => {
+         const Xm = mm.achievements[am].progress;
+         return (null === Xm || void 0 === Xm ? void 0 : Xm.counter) === xm && Xm.target > Qm
+       }))
```

#### 68. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1721-L1725` → after: `L857-L863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L857-L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L857-L863) · [Before (L1721-L1725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1721-L1725)

```diff
-       return mm instanceof Error ? mm : void 0
-     }
- 
-     function Fm(mm, Hm) {
-       return "lost" !== mm && "frames_refused" !== mm ? {} : (0, dm.k)("frames_refused" === mm ? mm : null === Hm || void 0 === Hm ? void 0 : Hm.reason, null === Hm || void 0 === Hm ? void 0 : Hm.message)
+       const xm = xm => (0, Xm.f)(mm.scope, xm),
+         Qm = xm => (0, Xm.f)(mm.scope, xm, "counter");
+       return Object.keys(mm.achievements).every(xm) && Object.keys(mm.counters).every(Qm) ? mm : {
+         ...mm,
+         achievements: (0, am.f)(mm.achievements, xm),
+         counters: (0, am.f)(mm.counters, Qm)
+       }
```

#### 69. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1727-L1778` → after: `L865-L896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L865-L896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L865-L896) · [Before (L1727-L1778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1727-L1778)

```diff
-   },
-   42627: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Dm,
-       e: () => Am
-     });
-     var dm = Um(42636);
-     const xm = new WeakSet;
-     const Am = {
-         webgpu: async () => (function() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
-           if (void 0 === mm || xm.has(mm.prototype)) return;
-           xm.add(mm.prototype);
-           const Hm = mm.prototype.requestDevice;
-           mm.prototype.requestDevice = function(mm) {
-             var Um;
- ... (36 more removed lines; see GitHub link above)
+     class em {
+       constructor(mm, xm) {
+         this.shown = void 0, this.scopes = void 0, this.isScopeShown = mm => (0, Om.j)(mm) || null !== this.shown.getAchievementSet(mm), this.isKeyShown = mm => {
+           var xm;
+           const Qm = null === (xm = (0, Om.m)(mm)) || void 0 === xm ? void 0 : xm.scope;
+           return void 0 !== Qm && ((0, Om.j)(Qm) || null !== this.shown.getDefinition(mm))
+         }, this.isCounterShown = mm => {
+           const xm = (0, Om.m)(mm);
+           if (!xm) return !1;
+           if ((0, Om.j)(xm.scope)) return !0;
+           const Qm = this.shown.getAchievementSet(xm.scope);
+           return null !== Qm && Object.hasOwn(Qm.counters, xm.name)
+         };
+         const Qm = mm.sets.filter((Qm => Qm !== mm.globalSet && (0, Xm.j)(xm, Qm.scope))).map(ym),
+           am = function(mm, xm) {
+             const Qm = xm.reduce(((mm, xm) => mm + Ym(xm).length), 0),
+ ... (16 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1780-L1793` → after: `L898-L912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L898-L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L898-L912) · [Before (L1780-L1793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1780-L1793)

```diff
-           if (mm = null !== (Hm = Dm.getContext("webgl2", Bm)) && void 0 !== Hm ? Hm : Dm.getContext("webgl", Bm), !mm) return null;
-           const Pm = mm.getExtension("WEBGL_debug_renderer_info");
-           if (!Pm) return "unknown";
-           const Lm = String(null !== (Um = mm.getParameter(Pm.UNMASKED_RENDERER_WEBGL)) && void 0 !== Um ? Um : "");
-           return "" === Lm ? "unknown" : (0, dm.l)(String(null !== (xm = mm.getParameter(Pm.UNMASKED_VENDOR_WEBGL)) && void 0 !== xm ? xm : ""), Lm)
-         } catch {
-           return null
-         } finally {
-           try {
-             var Dm, Bm;
-             null === (Dm = mm) || void 0 === Dm || null === (Bm = Dm.getExtension("WEBGL_lose_context")) || void 0 === Bm || Bm.loseContext()
-           } catch {}
-         }
-       }(), Bm
+             for (const gm of Xm) delete Fm[gm];
+             return {
+               ...mm,
+               achievements: Fm
+             }
+           }(ym(mm.globalSet), Qm),
+           em = [am, ...Qm],
+           Fm = em.length === mm.sets.length && em.every((xm => mm.sets.includes(xm)));
+         this.shown = Fm ? mm : new nm.b(em), this.scopes = em.map((mm => {
+           let {
+             scope: xm
+           } = mm;
+           return xm
+         }))
+       }
```

#### 71. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1796-L1802` → after: `L917-L922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L917-L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L917-L922) · [Before (L1796-L1802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1796-L1802)

```diff
-     function Lm(mm) {
-       const Hm = (0, xm.pageOperatingSystem)();
-       return null === Hm ? null : function(mm, Hm, Um) {
-         const xm = "software_adapter" === mm.reason ? null : mm.adapter,
-           Am = null === xm || "" === xm.vendor ? null : (0, dm.i)(xm.vendor, xm.architecture);
-         return null !== Am && "other_intel" !== Am ? Am : Dm.has(Hm) ? null : Um()
-       }(mm, Hm, Pm)
+     function Vm(mm, xm) {
+       const Qm = "all" === xm ? "*" : [...xm].sort().join(",");
+       let am = Fm.get(mm);
+       am || (am = new Map, Fm.set(mm, am));
+       let Xm = am.get(Qm);
+       return Xm || (am.size >= bm && am.clear(), Xm = new em(mm, xm), am.set(Qm, Xm)), Xm
```

#### 72. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1805` → after: `L925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L925) · [Before (L1805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1805)

```diff
-   42567: (mm, Hm, Um) => {
+   44826: (mm, xm, Qm) => {
```

#### 73. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1807-L1808` → after: `L927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L927) · [Before (L1807-L1808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1807-L1808)

```diff
-       c: () => Bm,
-       g: () => Pm
+       b: () => gm
```

#### 74. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1810-L1825` → after: `L929-L930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L929-L930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L929-L930) · [Before (L1810-L1825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1810-L1825)

```diff
-     var dm = Um(812);
-     let xm = !1;
- 
-     function Am() {
-       let mm = null;
-       try {
-         return mm = document.createElement("canvas").getContext("webgl2"), null !== mm
-       } catch {
-         return !1
-       } finally {
-         try {
-           var Hm, Um;
-           null === (Hm = mm) || void 0 === Hm || null === (Um = Hm.getExtension("WEBGL_lose_context")) || void 0 === Um || Um.loseContext()
-         } catch {}
-       }
-     }
+     var am = Qm(5261),
+       Xm = Qm(5268);
```

#### 75. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1827-L1828` → after: `L932-L937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L932-L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L932-L937) · [Before (L1827-L1828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1827-L1828)

```diff
-     function Dm() {
-       "hidden" === document.visibilityState && (xm = !1, document.removeEventListener("visibilitychange", Dm))
+     function Om(mm, xm) {
+       var Qm, Om;
+       const nm = (0, am.m)(xm),
+         gm = nm && mm.getAchievementSet(nm.scope),
+         Ym = null === (Qm = mm.getDefinition(xm)) || void 0 === Qm || null === (Om = Qm.progress) || void 0 === Om ? void 0 : Om.counter;
+       return gm && void 0 !== Ym ? (0, Xm.T)(gm, Ym).map((mm => (0, am.h)(gm.scope, mm))) : []
```

#### 76. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1831-L1832` → after: `L940-L942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L940-L942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L940-L942) · [Before (L1831-L1832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1831-L1832)

```diff
-     function Bm() {
-       xm || "visible" !== document.visibilityState || !(0, dm.s)() && !Am() || (xm = !0, document.addEventListener("visibilitychange", Dm))
+     function nm(mm, xm, Qm) {
+       const am = mm.indexOf(xm);
+       return am >= 0 && am < mm.indexOf(Qm) ? Qm : xm
```

#### 77. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1835-L1836` → after: `L945-L948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L945-L948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L945-L948) · [Before (L1835-L1836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/316.js#L1835-L1836)

```diff
-     function Pm() {
-       return xm || Am()
+     function gm(mm, xm, Qm) {
+       const am = Om(mm, xm),
+         Xm = Qm.map((mm => nm(am, mm, xm)));
+       return [...new Set(Xm)]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/317.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/317.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9)

#### 1. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L4-L224` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/317.js#L4-L6) · [Before (L4-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/317.js#L4-L224)

```diff
-   42858: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Rm
-     });
-     var dm = Um(50),
-       xm = Um(1319),
-       Am = Um.n(xm),
-       Dm = Um(42873),
-       Bm = Um(5127),
-       Pm = Um(42864),
-       Lm = Um(1844),
-       Fm = Um(1361);
-     const hm = new Map;
-     const bm = 128;
-     let am = 0;
- 
- ... (205 more removed lines; see GitHub link above)
+   42099: (mm, xm, Qm) => {
+     function am() {
+       return Qm(42103)
```

#### 2. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L228-L229` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/317.js#L10) · [Before (L228-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/317.js#L228-L229)

```diff
-       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
-       return (0, Am.l)((0, Dm.L)(mm))
+       return Qm(42112)
```

#### 3. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L232-L233` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L13-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/317.js#L13-L14) · [Before (L232-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/317.js#L232-L233)

```diff
-     function am(mm, Hm, Um) {
-       return bm(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? km(mm, Hm, Um) : null
+     function Om(mm) {
+       return ["pl", "ru", "tr", "uk", "vi"].includes(mm)
```

#### 4. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L235-L341` → after: `L16-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L16-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/317.js#L16-L20) · [Before (L235-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/317.js#L235-L341)

```diff
- 
-     function km(mm, Hm, Um) {
-       return Um > 0 ? mm("achievements:seasonPassXp", {
-         xp: Um.toLocaleString(Hm)
-       }) : null
-     }
- 
-     function Rm(mm, Hm, Um, dm) {
-       const xm = null === Um ? [] : [Um];
-       for (const Am of dm) xm.push(hm(mm, Hm, Am));
-       return xm
-     }
- 
-     function lm(mm, Hm, Um, dm) {
-       return Rm(mm, Hm, am(mm, Hm, Um), dm)
-     }
- ... (91 more removed lines; see GitHub link above)
+     Qm.d(xm, {
+       d: () => Om,
+       h: () => am,
+       i: () => Xm
+     })
```

#### 5. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L343-L345` → after: `L22-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L22-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/317.js#L22-L26) · [Before (L343-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/317.js#L343-L345)

```diff
-   42846: (mm, Hm, Um) => {
-     const dm = JSON.parse('{"achievements":{"accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coin … [truncated]
-     (0, Um(1471).d)(dm)
+   42103: (mm, xm, Qm) => {
+     mm.exports = Qm.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
+   },
+   42112: (mm, xm, Qm) => {
+     mm.exports = Qm.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/318.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/318.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c)

#### 1. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/318.js#L4)

```diff
-   42858: (mm, Hm, Um) => {
+   42277: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L6` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L6-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L6-L11) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/318.js#L6)

```diff
-       d: () => Rm
+       d: () => am,
+       h: () => Km,
+       k: () => nm,
+       l: () => Xm,
+       o: () => gm,
+       p: () => cm
```

#### 3. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L8-L18` → after: `L13-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L13-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L13-L17) · [Before (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/318.js#L8-L18)

```diff
-     var dm = Um(50),
-       xm = Um(1319),
-       Am = Um.n(xm),
-       Dm = Um(42873),
-       Bm = Um(5127),
-       Pm = Um(42864),
-       Lm = Um(1844),
-       Fm = Um(1361);
-     const hm = new Map;
-     const bm = 128;
-     let am = 0;
+     class am extends Error {
+       constructor() {
+         super(...arguments), this.name = "CoreCorruption"
+       }
+     }
```

#### 4. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L21-L73` → after: `L20-L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L20-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L20-L242) · [Before (L21-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/318.js#L21-L73)

```diff
-       let {
-         src: Hm,
-         silhouette: Um
-       } = mm;
-       const [xm] = (0, dm.useState)((() => am++)), [Am, Dm] = (0, dm.useState)(!1);
-       if (Am) return null;
-       const Bm = `AchievementArtOutline${xm}${Um?"Silhouette":""}`;
-       return (0, Fm.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, Fm.jsxs)("filter", {
-           id: Bm,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, Fm.jsx)("feComponentTransfer", {
-             in: Um ? "SourceAlpha" : "SourceGraphic",
-             result: "art",
- ... (37 more removed lines; see GitHub link above)
+       return mm instanceof RangeError && /call stack/i.test(mm.message) || mm instanceof Error && "InternalError" === mm.name && /recursion/i.test(mm.message)
+     }
+     const Om = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
+ 
+     function nm(mm) {
+       var xm;
+       return mm instanceof WebAssembly.RuntimeError || mm instanceof am || Xm(mm) && Om.test(null !== (xm = mm.stack) && void 0 !== xm ? xm : "")
+     }
+ 
+     function gm(mm, xm) {
+       if (nm(mm)) throw mm;
+       console.error(xm, mm)
+     }
+ 
+     function Ym(mm, xm, Qm, Xm, Om) {
+       if (xm % Xm !== 0 || xm + Qm > mm.byteLength) throw new am(`${Om}: ${Qm} bytes at ${xm}, ${Xm}-aligned, outside ${mm.byteLength} bytes of memory`)
+ ... (207 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L75-L76` → after: `L244-L322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L244-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L244-L322) · [Before (L75-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/318.js#L75-L76)

```diff
-         })]
-       })
+         }),
+         Om = (xm, Qm) => {
+           const am = mm.createBuffer({
+             size: Qm.byteLength,
+             usage: xm | GPUBufferUsage.COPY_DST
+           });
+           return mm.queue.writeBuffer(am, 0, Qm), am
+         },
+         nm = Om(GPUBufferUsage.VERTEX, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])),
+         gm = Om(GPUBufferUsage.INDEX, new Uint16Array([0, 1, 2, 2, 1, 3])),
+         Ym = Om(GPUBufferUsage.VERTEX, new Uint8Array(Lm.flatMap((mm => {
+           let {
+             color: xm
+           } = mm;
+           return [...xm]
+         })))),
+ ... (63 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L78-L87` → after: `L324-L486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L324-L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L324-L486) · [Before (L78-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/318.js#L78-L87)

```diff
-     const Rm = (0, dm.memo)((function(mm) {
-       let {
-         scope: Hm,
-         id: Um,
-         locked: xm,
-         hidden: bm = !1,
-         lockBadge: am = !0,
-         className: Rm
-       } = mm;
-       const lm = function(mm) {
+     async function xx(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : im,
+         am = null,
+         Xm = !1;
+       const Om = async () => {
+         const Qm = await mm.requestAdapter({
+           powerPreference: sm.b
+         });
+         if (null === Qm) return "error";
+         const Om = await Qm.requestDevice();
+         if (Xm) return Om.destroy(), "timeout";
+         am = Om;
+         const nm = am.lost.then((() => "error")),
+           gm = await Promise.race([mx(am, xm), nm]);
+         return "error" === gm ? "error" : function(mm) {
+           return !(mm.length < qm * Mm) && Rm.every((xm => {
+ ... (147 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L89-L99` → after: `L488-L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L488-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L488-L523) · [Before (L89-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/318.js#L89-L99)

```diff
-           const [Um, xm] = (0, dm.useState)(null);
-           return (0, dm.useEffect)((() => {
-             if (null === mm || hm.has(mm) || !(0, Pm.b)(mm)) return;
-             let Hm = !0;
-             return (0, Pm.e)(mm).then((Um => {
-               null !== Um && (hm.set(mm, Um), Hm && xm({
-                 scope: mm,
-                 art: Um
-               }))
-             })), () => {
-               Hm = !1
+           return Qm = !0, Xm = null !== (mm = (0, sm.m)()) && void 0 !== mm ? mm : (0, sm.y)(), Xm
+         }));
+         if ((0, Am.t)(gm, Qm ? function(mm, xm, Qm) {
+             const am = null === Qm ? "unknown" : (0, Am.e)(Qm.renderer);
+             return mm || "other" === am && null !== Qm && function(mm, xm) {
+               const Qm = (0, nm.l)(xm.vendor, xm.renderer),
+                 am = (0, nm.j)(mm.vendor, mm.architecture);
+               if ("amd_gcn" === Qm && "amd_gcn" === am) return /vega/i.test(xm.renderer);
+               return "other_amd" === Qm || ("other_amd" === am ? (0, nm.q)("amd", Qm) : Qm === am)
+             }(xm, Qm) ? am : "unknown"
+           }(gm, mm, Xm) : "" === mm.vendor ? "unknown" : "other"), !gm) return null;
+         const Ym = Vm.e.vega_igpu_webgpu_v1;
+         return "vega_webgl2" !== Ym && am.vb.has(Ym) ? "vega_webgl2" : Ym
+       }))
+     }
+ 
+ ... (20 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L101-L104` → after: `L525-L582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L525-L582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L525-L582) · [Before (L101-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/318.js#L101-L104)

```diff
-           }), [mm]), null === mm ? null : (null === Um || void 0 === Um ? void 0 : Um.scope) === mm ? Um.art : null !== (Hm = hm.get(mm)) && void 0 !== Hm ? Hm : null
-         }(bm ? null : Hm),
-         Im = lm && Object.hasOwn(lm, Um) ? lm[Um] : null,
-         Nm = bm ? null : function(mm, Hm) {
+             const mm = xm.getShaderPrecisionFormat(xm.VERTEX_SHADER, xm.HIGH_FLOAT);
+             (null === mm || mm.precision < Qm.vertexHighFloatBits) && am.push("precision:vertex_high_float")
+           } catch {
+             am.push(Yx)
+           }
+           try {
+             var Xm;
+             null === (Xm = xm.getExtension("WEBGL_lose_context")) || void 0 === Xm || Xm.loseContext()
+           } catch {}
+           return am
+         }(document.createElement("canvas")),
+         webgl1First: () => Nx((() => kx((0, bm.getOperatingSystem)(), sm.y))),
+         offAfterLoss: mm => Nx((() => mm ? (0, tm.I)() : gm.e.isWebGpuOffAfterLoss())),
+         fewWasmMemories: rm.b,
+         firefox148: Tm.c,
+         winOldChromium: () => om.m,
+ ... (42 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L106-L129` → after: `L584-L1062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L584-L1062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L584-L1062) · [Before (L106-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/318.js#L106-L129)

```diff
-           return null !== (Um = null === (dm = Dm.i.getDefinition((0, Bm.h)(mm, Hm))) || void 0 === dm ? void 0 : dm.category) && void 0 !== Um ? Um : null
-         }(Hm, Um);
-       return (0, Fm.jsxs)("span", {
-         className: Am()("AchievementIcon", Nm && `AchievementTile-${Nm}`, Rm, {
-           AchievementIconLocked: xm
-         }),
-         "aria-hidden": "true",
-         children: [(0, Fm.jsxs)("span", {
-           className: "AchievementIconFace",
-           children: [bm && (0, Fm.jsx)("span", {
-             className: "AchievementIconSecretMark",
-             children: "?"
-           }), null !== Im && (0, Fm.jsx)(km, {
-             src: Im,
-             silhouette: xm
-           }, Im)]
- ... (8 more removed lines; see GitHub link above)
+           const Qm = hx();
+           return Gx ??= null !== (mm = null === Qm || void 0 === Qm ? void 0 : Qm.from) && void 0 !== mm ? mm : null, null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.asked) && void 0 !== xm ? xm : null
+         },
+         claimed: () => {
+           const mm = wx((0, cm.e)());
+           return "webgpu" === mm && (0, Sm.h)() ? null : mm
+         },
+         webGpuSetting: () => {
+           if ((0, Sm.h)()) return null;
+           if ("setting" === (0, em.p)()) return !1;
+           const mm = Pm.f.getItem(Xm.Uc);
+           return "boolean" === typeof mm ? mm : null
+         },
+         heldBack: () => om.e,
+         storeHoldbackSpared: mm => {
+           Pm.f.setItem(Jm.Q, mm)
+ ... (463 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L131` → after: `L1064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L1064) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/318.js#L131)

```diff
-   42864: (mm, Hm, Um) => {
+   42310: (mm, xm, Qm) => {
```

#### 11. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L134` → after: `L1067-L1074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1067-L1074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L1067-L1074) · [Before (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/318.js#L134)

```diff
-       e: () => Dm
+       f: () => um,
+       g: () => Vm,
+       h: () => Dm,
+       l: () => em,
+       m: () => Fm,
+       q: () => Km,
+       t: () => ym,
+       x: () => bm
```

#### 12. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L136-L139` → after: `L1076-L1099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1076-L1099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L1076-L1099) · [Before (L136-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/318.js#L136-L139)

```diff
-     var dm = Um(5132);
-     const xm = new Map([
-       [dm.cb, () => Um.e(358).then((() => Um(54945))).then((mm => mm.default))]
-     ]);
+     class am extends Error {
+       constructor(mm) {
+         super(`the join's code did not load: ${mm instanceof Error?mm.message:String(mm)}`, {
+           cause: mm
+         }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === mm || void 0 === mm ? void 0 : mm.request
+       }
+     }
+     let Xm = null,
+       Om = null,
+       nm = null;
+     const gm = [];
+     let Ym = null;
+ 
+     function cm(mm, xm) {
+       try {
+         mm(xm)
+ ... (8 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L142` → after: `L1102-L1131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1102-L1131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L1102-L1131) · [Before (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/318.js#L142)

```diff
-       return xm.has(mm)
+       null === Ym ? gm.push(mm) : cm(mm, Ym)
+     }
+ 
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
+ ... (14 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L145-L146` → after: `L1134-L1163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1134-L1163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L1134-L1163) · [Before (L145-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/318.js#L145-L146)

```diff
-       const Hm = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xm).get(mm);
-       return Hm ? Hm().catch((Hm => (console.error(`Failed to load achievement art for ${mm}`, Hm), null))) : null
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
+       null !== nm && (null !== Ym ? Ym.endGameHost(nm) : nm.closeGame()), nm = null, Om = null
+     }
+   },
+   42142: (mm, xm, Qm) => {
+ ... (14 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L149-L154` → after: `L1166-L1170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1166-L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L1166-L1170) · [Before (L149-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/318.js#L149-L154)

```diff
-   56142: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       FriendsFeedAchievementIcon: () => hm,
-       getFriendsFeedAchievementDescription: () => Lm,
-       getFriendsFeedAchievementTitle: () => Pm,
-       hasFriendsFeedAchievementIcon: () => Fm
+   42189: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Vm,
+       f: () => um,
+       h: () => gm
```

#### 16. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L156-L160` → after: `L1172-L1193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1172-L1193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L1172-L1193) · [Before (L156-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/318.js#L156-L160)

```diff
-     var dm = Um(42873),
-       xm = Um(5127),
-       Am = Um(42858),
-       Dm = Um(42864),
-       Bm = Um(1361);
+     var am = Qm(8265),
+       Xm = Qm(6485),
+       Om = Qm(1067),
+       nm = Qm(6511);
+ 
+     function gm() {
+       return (0, Xm.i)() || (0, nm.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, Om.g)() ? "low" : "classic"
+     }
+     const Ym = {
+         classic: 0,
+         low: 1
+       },
+       cm = 0,
+       Km = 1,
+       ym = 2,
+       em = 3,
+ ... (6 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L163-L164` → after: `L1196-L1383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1196-L1383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L1196-L1383) · [Before (L163-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/318.js#L163-L164)

```diff
-       var Hm, Um;
-       return null !== (Hm = null === (Um = dm.i.getDefinition(mm)) || void 0 === Um ? void 0 : Um.title) && void 0 !== Hm ? Hm : null
+       const xm = bm[mm] ??= ("low" === mm ? Qm.e(46).then((() => Qm.t(45623, 17))) : Qm.e(45).then((() => Qm.t(45629, 17)))).then((mm => {
+         let {
+           default: xm
+         } = mm;
+         return xm
+       }));
+       return xm.catch((() => {
+         bm[mm] === xm && delete bm[mm]
+       })), xm
+     }
+     class Dm {
+       constructor(mm) {
+         this.module = mm, this.loading = {}
+       }
+       pD() {
+         return this.module.pD()
+ ... (172 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L169` → after: `L1662-L1681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1662-L1681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L1662-L1681) · [Before (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/318.js#L169)

```diff
-       return null !== (Hm = null === (Um = dm.i.getDefinition(mm)) || void 0 === Um ? void 0 : Um.description) && void 0 !== Hm ? Hm : null
+       let Om = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Qm = null === (Xm = globalThis.navigator) || void 0 === Xm ? void 0 : Xm.userAgent) && void 0 !== Qm ? Qm : "";
+       try {
+         !1 === xm || nm.has(mm) || (nm.add(mm), mm.addEventListener("webglcontextrestored", (() => {
+           gm(mm, xm, Om)
+         })));
+         const Qm = mm.getContext("webgl2");
+         if (null === Qm || Qm.isContextLost()) return !1;
+         if (!(null !== xm && void 0 !== xm ? xm : function(mm, xm) {
+             var Qm, Xm;
+             const Om = mm.getExtension("WEBGL_debug_renderer_info");
+             if (null === Om) return !1;
+             return function(mm, xm, Qm) {
+               return Qm.includes("Windows") && "adreno_6" === (0, am.l)(mm, xm)
+             }(String(null !== (Qm = mm.getParameter(Om.UNMASKED_VENDOR_WEBGL)) && void 0 !== Qm ? Qm : ""), String(null !== (Xm = mm.getParameter(Om.UNMASKED_RENDERER_WEBGL)) && void 0 !== Xm ? Xm : ""), xm)
+           }(Qm, Om))) return !1;
+         const Xm = Qm.getExtension("WEBGL_provoking_vertex");
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L173-L174` → after: `L1696-L1698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1696-L1698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L1696-L1698) · [Before (L173-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/318.js#L173-L174)

```diff
-       const Hm = (0, xm.m)(mm);
-       return null !== Hm && void 0 !== dm.i.getDefinition(mm) && (0, Dm.b)(Hm.scope)
+       var xm;
+       const Qm = Om;
+       return Om = void 0, null !== (xm = Ym(mm)) && void 0 !== xm ? xm : Qm
```

#### 20. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L178-L186` → after: `L1702-L1883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1702-L1883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L1702-L1883) · [Before (L178-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/318.js#L178-L186)

```diff
-       let {
-         achievementKey: Hm
-       } = mm;
-       const Um = (0, xm.m)(Hm);
-       return Um && dm.i.getDefinition(Hm) ? (0, Bm.jsx)(Am.d, {
-         scope: Um.scope,
-         id: Um.name,
-         locked: !1
-       }) : null
+       let xm;
+       try {
+         xm = Ym(mm), void 0 !== xm && (Om = xm, (0, Xm.d)((0, am.m)(xm.reason, xm.message)))
+       } catch (Qm) {
+         console.warn("Couldn't keep the WebGPU loss's cause", Qm)
+       }
+       return xm
+     }
+ 
+     function Ym(mm) {
+       var xm;
+       const Qm = null === mm || void 0 === mm || null === (xm = mm.Aq) || void 0 === xm ? void 0 : xm.call(mm),
+         am = null === mm || void 0 === mm ? void 0 : mm.Fq();
+       if (void 0 === am) return;
+       const Xm = new Error(am);
+       return void 0 !== Qm && (Xm.reason = Qm), Xm
+ ... (166 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/319.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/319.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9)

#### 1. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/319.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/319.js#L4)

```diff
-   42875: (mm, Hm, Um) => {
+   42416: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/319.js#L6) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/319.js#L6-L8)

```diff
-       d: () => Fm,
-       f: () => bm,
-       i: () => hm
+       e: () => Vm
```

#### 3. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L10` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/319.js#L8-L18) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/319.js#L10)

```diff
-     var dm = Um(5132);
+     var am = Qm(54),
+       Xm = Qm(1349),
+       Om = Qm.n(Xm),
+       nm = Qm(42432),
+       gm = Qm(5261),
+       Ym = Qm(42423),
+       cm = Qm(1835),
+       Km = Qm(1375);
+     const ym = new Map;
+     const em = 128;
+     let Fm = 0;
```

#### 4. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L13` → after: `L21-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L21-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/319.js#L21-L198) · [Before (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/319.js#L13)

```diff
-       return Number.isInteger(mm) && mm > 0 && mm <= dm.r
+       let {
+         src: xm,
+         silhouette: Qm
+       } = mm;
+       const [Xm] = (0, am.useState)((() => Fm++)), [Om, nm] = (0, am.useState)(!1);
+       if (Om) return null;
+       const gm = `AchievementArtOutline${Xm}${Qm?"Silhouette":""}`;
+       return (0, Km.jsxs)("svg", {
+         className: "AchievementIconArt",
+         viewBox: "-8 -8 144 144",
+         children: [(0, Km.jsxs)("filter", {
+           id: gm,
+           colorInterpolationFilters: "sRGB",
+           children: [(0, Km.jsx)("feComponentTransfer", {
+             in: Qm ? "SourceAlpha" : "SourceGraphic",
+             result: "art",
+ ... (162 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L17-L702` → after: `L202-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L202-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/319.js#L202-L340) · [Before (L17-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/319.js#L17-L702)

```diff
-       const Pm = (0, dm.mb)(Hm);
-       return void 0 === Hm.reward || Am && xm(Hm.reward) || Pm.push(`reward must be an integer 1-${dm.r}, in a set with a reward`), (0, dm.gb)(mm) || Pm.push(`id must match ${dm.i} and not be a prototype key`), Hm.progress && (Object.hasOwn(Um, Hm.progress.counter) || Pm.push(`pr … [truncated]
-     }
-     const Dm = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
- 
-     function Bm(mm) {
-       return void 0 === mm || /(Z|[+-]\d\d:\d\d)$/.test(mm) && !Number.isNaN(Date.parse(mm))
-     }
- 
-     function Pm(mm, Hm) {
-       return void 0 === Hm || void 0 !== mm.retiresAt && Date.parse(mm.retiresAt) <= Date.parse(Hm) ? mm : {
-         ...mm,
-         retiresAt: Hm
-       }
-     }
-     const Lm = function(mm) {
- ... (670 more removed lines; see GitHub link above)
+       const nm = Om.filter((mm => {
+         var xm;
+         return (null === (xm = (0, Xm.m)(mm)) || void 0 === xm ? void 0 : xm.scope) === Qm
+       })).length;
+       if (Qm === am._) return 1 === nm ? mm("achievements:toastBackfillAccountOne") : mm("achievements:toastBackfillAccountMany", {
+         count: nm.toLocaleString(xm)
+       });
+       const Ym = gm(mm, Qm);
+       return 1 === nm ? mm("achievements:toastBackfillOne", {
+         game: Ym
+       }) : mm("achievements:toastBackfillMany", {
+         count: nm.toLocaleString(xm),
+         game: Ym
+       })
+     }
+ 
+ ... (123 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L705-L808` → after: `L343-L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L343-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/319.js#L343-L345) · [Before (L705-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/319.js#L705-L808)

```diff
-   42880: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Bm,
-       f: () => Dm,
-       j: () => Pm,
-       l: () => Am
-     });
-     var dm = Um(2077),
-       xm = Um(5132);
- 
-     function Am(mm) {
-       return null !== function(mm) {
-         return (0, dm.g)(mm)
-       }(mm)
-     }
- 
- ... (88 more removed lines; see GitHub link above)
+   42402: (mm, xm, Qm) => {
+     const am = JSON.parse('{"achievements":{"accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coin … [truncated]
+     (0, Qm(1469).c)(am)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/320.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/320.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d)

#### 1. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L4` → after: `L4-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L4-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/320.js#L4-L149) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/320.js#L4)

```diff
-   42899: (mm, Hm, Um) => {
+   42416: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Vm
+     });
+     var am = Qm(54),
+       Xm = Qm(1349),
+       Om = Qm.n(Xm),
+       nm = Qm(42432),
+       gm = Qm(5261),
+       Ym = Qm(42423),
+       cm = Qm(1835),
+       Km = Qm(1375);
+     const ym = new Map;
+     const em = 128;
+     let Fm = 0;
+ 
+ ... (130 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L6-L9` → after: `L151-L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L151-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/320.js#L151-L154) · [Before (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/320.js#L6-L9)

```diff
-       getPlayerAchievementsRequest: () => Mm,
-       invalidatePlayerAchievements: () => Rm,
-       prefetchPlayerAchievements: () => Km,
-       usePlayerAchievements: () => Qm
+       FriendsFeedAchievementIcon: () => ym,
+       getFriendsFeedAchievementDescription: () => cm,
+       getFriendsFeedAchievementTitle: () => Ym,
+       hasFriendsFeedAchievementIcon: () => Km
```

#### 3. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L11-L25` → after: `L156-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L156-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/320.js#L156-L160) · [Before (L11-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/320.js#L11-L25)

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
+     var am = Qm(42432),
+       Xm = Qm(5261),
+       Om = Qm(42416),
+       nm = Qm(42423),
+       gm = Qm(1375);
```

#### 4. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L27-L29` → after: `L162-L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L162-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/320.js#L162-L164) · [Before (L27-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/320.js#L27-L29)

```diff
-     function Rm() {
-       am.clear();
-       for (const mm of km) mm()
+     function Ym(mm) {
+       var xm, Qm;
+       return null !== (xm = null === (Qm = am.f.getDefinition(mm)) || void 0 === Qm ? void 0 : Qm.title) && void 0 !== xm ? xm : null
```

#### 5. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L33-L72` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L168-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/320.js#L168-L169) · [Before (L33-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/320.js#L33-L72)

```diff
-       var Hm, Um, dm;
-       return `${null!==(Hm=mm.playerUrlId)&&void 0!==Hm?Hm:""}|${null!==(Um=mm.playerLowerCaseName)&&void 0!==Um?Um:""}|${null!==(dm=mm.achScope)&&void 0!==dm?dm:""}|${!0===mm.achAll}`
-     }
-     const Im = new Set([420, 435]),
-       Nm = new WeakSet;
-     const sm = 1500;
- 
-     function pm(mm, Hm) {
-       const Um = lm(Hm),
-         dm = am.get(Um);
-       if ((null === dm || void 0 === dm ? void 0 : dm.userContext) === mm) return dm.response;
-       const xm = async function(mm, Hm) {
-         try {
-           return await mm()
-         } catch (dm) {
-           var Um;
- ... (24 more removed lines; see GitHub link above)
+       var xm, Qm;
+       return null !== (xm = null === (Qm = am.f.getDefinition(mm)) || void 0 === Qm ? void 0 : Qm.description) && void 0 !== xm ? xm : null
```

#### 6. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L76-L84` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L173-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/320.js#L173-L174) · [Before (L76-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/320.js#L76-L84)

```diff
-       return mm.urlId ? {
-         playerUrlId: mm.urlId
-       } : {
-         playerLowerCaseName: mm.name.toLowerCase()
-       }
-     }
- 
-     function Km(mm, Hm) {
-       pm(mm, Mm(Hm))
+       const xm = (0, Xm.m)(mm);
+       return null !== xm && void 0 !== am.f.getDefinition(mm) && (0, nm.b)(xm.scope)
```

#### 7. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L88-L141` → after: `L178-L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L178-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/320.js#L178-L186) · [Before (L88-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/320.js#L88-L141)

```diff
-       const {
-         userContext: Hm,
-         isUserContextUpdating: Um
-       } = (0, bm.e)(), xm = null === mm || void 0 === mm ? void 0 : mm.playerUrlId, Am = null === mm || void 0 === mm ? void 0 : mm.playerLowerCaseName, Dm = null === mm || void 0 === mm ? void 0 : mm.achScope, Bm = null === mm || void 0 === mm ? void 0 : mm.achAll, Pm = mm && lm … [truncated]
-         key: null,
-         userContext: null,
-         state: {
-           status: "loading"
-         }
-       }), [hm, am] = (0, dm.useState)(0);
-       return (0, dm.useEffect)((() => {
-         const mm = () => {
-           am((mm => mm + 1))
-         };
-         return km.add(mm), () => {
-           km.delete(mm)
- ... (38 more removed lines; see GitHub link above)
+       let {
+         achievementKey: xm
+       } = mm;
+       const Qm = (0, Xm.m)(xm);
+       return Qm && am.f.getDefinition(xm) ? (0, gm.jsx)(Om.e, {
+         scope: Qm.scope,
+         id: Qm.name,
+         locked: !1
+       }) : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/321.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/321.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49)

#### 1. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L2)

```diff
- export const ids = [320, 321];
+ export const ids = [321];
```

#### 2. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L4)

```diff
-   45273: (mm, Hm, Um) => {
+   42440: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L6-L119` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L6) · [Before (L6-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L6-L119)

```diff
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
-         difficulty: Hm,
-         labelShown: Um = !0
- ... (98 more removed lines; see GitHub link above)
+       d: () => Km,
```

#### 4. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L121-L127` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L8) · [Before (L121-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L121-L127)

```diff
-       i: () => lm,
-       l: () => Bm,
-       n: () => bm,
-       q: () => Im,
-       t: () => Nm,
-       u: () => Rm,
-       x: () => Lm
+       j: () => ym
```

#### 5. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L129-L131` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L10) · [Before (L129-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L129-L131)

```diff
-     var dm = Um(5132),
-       xm = Um(45247),
-       Am = Um(45289);
+     var am = Qm(5268);
```

#### 6. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L134-L145` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L13) · [Before (L134-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L134-L145)

```diff
-       var Hm, Um;
-       const dm = mm.filter((mm => null !== mm.unlockedAt)),
-         xm = null !== (Hm = dm.at(-1)) && void 0 !== Hm ? Hm : mm[0],
-         Am = null !== (Um = mm.slice(null === xm.unlockedAt ? 0 : mm.indexOf(xm) + 1).find((mm => null === mm.unlockedAt))) && void 0 !== Um ? Um : null,
-         Dm = dm.filter((mm => mm.toClaim));
-       return {
-         key: mm[0].key,
-         tiers: mm,
-         face: xm,
-         next: Am,
-         toClaim: Dm
-       }
+       return Number.isInteger(mm) && mm > 0 && mm <= am.q
```

#### 7. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L148-L159` → after: `L16-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L16-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L16-L18) · [Before (L148-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L148-L159)

```diff
-     function Bm(mm) {
-       if (0 === mm.toClaim.length) return null;
-       const Hm = mm.toClaim.filter((mm => mm.claimableHere)),
-         Um = Hm.length > 0 ? Hm : mm.toClaim;
-       let dm = 0;
-       for (const xm of Um) dm += xm.xp;
-       return {
-         keys: Hm.map((mm => mm.key)),
-         xp: dm,
-         rewards: (0, xm.j)(Um.map((mm => mm.reward))),
-         here: Hm.length > 0
-       }
+     function Om(mm, xm, Qm, Om) {
+       const Ym = (0, am.fb)(xm);
+       return void 0 === xm.reward || Om && Xm(xm.reward) || Ym.push(`reward must be an integer 1-${am.q}, in a set with a reward`), (0, am.db)(mm) || Ym.push(`id must match ${am.h} and not be a prototype key`), xm.progress && (Object.hasOwn(Qm, xm.progress.counter) || Ym.push(`pr … [truncated]
```

#### 8. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L163-L165` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L23) · [Before (L163-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L163-L165)

```diff
-       let Hm = null;
-       for (const Um of mm.toClaim) Um.claimableHere && (null === Hm || Um.unlockedAt > Hm) && (Hm = Um.unlockedAt);
-       return Hm
+       return void 0 === mm || /(Z|[+-]\d\d:\d\d)$/.test(mm) && !Number.isNaN(Date.parse(mm))
```

#### 9. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L169-L190` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L27-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L27-L29) · [Before (L169-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L169-L190)

```diff
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
-       return hm((0, Am.x)(mm, Hm, Um).filter((mm => !(0, dm.db)(mm.definition, Um))), (0, dm.Y)(Hm))
-     }
- 
-     function Fm(mm, Hm) {
-       return (0, dm._)(mm, Hm).length > 0
-     }
- 
-     function hm(mm, Hm) {
-       const Um = new Map(mm.map((mm => [mm.id, mm]))),
-         dm = new Map;
-       for (const Am of Hm) {
-         const mm = Am.ids.flatMap((mm => {
-           var Hm;
-           return null !== (Hm = Um.get(mm)) && void 0 !== Hm ? Hm : []
-         }));
- ... (6 more removed lines; see GitHub link above)
+       return void 0 === xm || void 0 !== mm.retiresAt && Date.parse(mm.retiresAt) <= Date.parse(xm) ? mm : {
+         ...mm,
+         retiresAt: xm
```

#### 10. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L194-L230` → after: `L32-L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L32-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L32-L693) · [Before (L194-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L194-L230)

```diff
- 
-     function bm(mm) {
-       let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       const Um = mm.scopes.filter((mm => mm !== dm.cb)),
-         xm = mm => {
-           if (mm.scope === dm.cb) return Um.length;
-           const Hm = Um.indexOf(mm.scope);
-           return -1 === Hm ? Um.length + 1 : Hm
-         };
-       return mm.shown.sets.filter((mm => Fm(mm, Hm))).sort(((mm, Hm) => xm(mm) - xm(Hm)))
-     }
- 
-     function am(mm, Hm) {
-       return mm.tiers.some((mm => mm.key === Hm))
-     }
- 
- ... (21 more removed lines; see GitHub link above)
+     const cm = function(mm) {
+         var xm, Qm, cm, Km, ym;
+         const em = null !== (xm = mm.counters) && void 0 !== xm ? xm : {},
+           Fm = function(mm) {
+             const xm = [],
+               Qm = mm.scope === am._;
+             (0, am.db)(mm.scope) || xm.push(`scope must match ${am.h} and not be a prototype key`), Qm !== (mm.games === am.v) ? xm.push(`games is "${am.v}" exactly for the ${am._} set`) : 0 === mm.games.length && xm.push("games must list at least one analytics id"), Number.isNaN … [truncated]
+             const {
+               seedVersion: Xm = null
+             } = mm;
+             null === Xm || Number.isInteger(Xm) && Xm > 0 || xm.push("seedVersion must be a positive integer");
+             for (const Om in mm.counters) {
+               (0, am.db)(Om) || xm.push(`counter ${Om} must match ${am.h} and not be a prototype key`);
+               const {
+                 kind: Xm = "sum",
+                 mirrorsStat: nm,
+ ... (646 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L232-L237` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L695-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L695-L696) · [Before (L232-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L232-L237)

```diff
-         if (!mm || !(0, Am.F)(mm)) continue;
-         const Hm = null === (xm = dm) || void 0 === xm ? void 0 : xm.next;
-         (!Hm || (0, Am.h)(mm, Hm) < 0) && (dm = Dm)
-       }
-       return null !== (Hm = null === (Um = dm) || void 0 === Um ? void 0 : Um.key) && void 0 !== Hm ? Hm : null
-     }
+         return xm.scope
+       }));
```

#### 12. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L240-L269` → after: `L699-L702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L699-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L699-L702) · [Before (L240-L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L240-L269)

```diff
-       var Um, dm, xm, Dm, Bm;
-       let Lm = null;
-       for (const Am of Hm) {
-         const mm = Pm(Am);
-         null !== mm && (null === Lm || mm > Lm.at) && (Lm = {
-           key: Am.key,
-           at: mm
-         })
-       }
-       if (Lm) return Lm.key;
-       const Fm = null === (Um = Hm[0]) || void 0 === Um ? void 0 : Um.face.scope,
-         hm = void 0 !== Fm && mm.scopes.includes(Fm) ? Im(Hm) : null;
-       if (null !== hm) return hm;
-       const bm = null !== (dm = null !== (xm = null !== (Dm = Hm.find((mm => {
-         let {
-           next: Hm
- ... (14 more removed lines; see GitHub link above)
+       var Qm;
+       let am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+       const Xm = null === (Qm = Km.find((xm => xm.set.scope === mm))) || void 0 === Qm ? void 0 : Qm.set;
+       return void 0 !== Xm && Object.hasOwn("achievement" === am ? Xm.achievements : Xm.counters, xm)
```

#### 13. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L272` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L705) · [Before (L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L272)

```diff
-   45229: (mm, Hm, Um) => {
+   42447: (mm, xm, Qm) => {
```

#### 14. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L274` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L707) · [Before (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L274)

```diff
-       e: () => hm,
+       c: () => gm,
```

#### 15. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L276` → after: `L709-L710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L709-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L709-L710) · [Before (L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L276)

```diff
-       i: () => am
+       h: () => Ym,
+       j: () => Om
```

#### 16. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L278-L279` → after: `L712-L713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L712-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L712-L713) · [Before (L278-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L278-L279)

```diff
-     var dm = Um(50),
-       xm = Um(45238);
+     var am = Qm(2067),
+       Xm = Qm(5268);
```

#### 17. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L282-L354` → after: `L716-L718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L716-L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L716-L718) · [Before (L282-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L282-L354)

```diff
-       let {
-         achRarities: Hm
-       } = mm;
-       return new Map(Object.entries(Hm).map((mm => {
-         let [Hm, {
-           achPercent: Um,
-           achTier: dm
-         }] = mm;
-         return [Hm, {
-           percent: Um,
-           tier: dm
-         }]
-       })))
-     }
-     var Dm = Um(1988),
-       Bm = Um(1385),
- ... (57 more removed lines; see GitHub link above)
+       return null !== function(mm) {
+         return (0, am.f)(mm)
+       }(mm)
```

#### 18. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L377-L440` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L722) · [Before (L377-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L377-L440)

```diff
-       const Um = mm - Hm;
-       return Um <= 0 ? null : Um >= Fm ? {
-         unit: "days",
-         count: Math.floor(Um / Fm)
-       } : Um >= Lm ? {
-         unit: "hours",
-         count: Math.floor(Um / Lm)
-       } : {
-         unit: "minutes",
-         count: Math.max(1, Math.floor(Um / Pm))
-       }
-     }
- 
-     function bm(mm) {
-       let {
-         retiresAt: Hm
- ... (48 more removed lines; see GitHub link above)
+       return Om(xm) ? (0, Xm.X)(mm) : 0
```

#### 19. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L444-L465` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L726) · [Before (L444-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L444-L465)

```diff
-       const dm = Object.keys(Hm.achievements).filter((mm => (0, xm.db)(Hm.achievements[mm], Um))).map((Um => (0, Bm.p)(mm, Hm, Um))).filter((mm => null !== mm.unlockedAt)),
-         Dm = Object.keys(Hm.counters).map((mm => ({
-           counter: mm,
-           ids: (0, xm.N)(Hm, mm)
-         })));
-       return (0, Am.g)(dm, Dm)
-     }
- 
-     function pm(mm, Hm) {
-       const Um = [],
-         dm = [];
-       for (const xm of mm.shown.sets) {
-         const Dm = sm(mm, xm, Hm);
-         0 !== Dm.length && ((0, Am.C)(xm, Hm) ? Um.push(...Dm) : dm.push({
-           set: xm,
-           badges: Dm
- ... (6 more removed lines; see GitHub link above)
+       return null !== xm || nm(mm, Qm) > 0
```

#### 20. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L469-L482` → after: `L730-L733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L730-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L730-L733) · [Before (L469-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L469-L482)

```diff
-       const [Hm, Um] = (0, dm.useState)(Date.now);
-       let Am = Number.POSITIVE_INFINITY;
-       for (const dm of mm)
-         for (const mm of Object.values(dm.achievements)) {
-           const Um = (0, xm.db)(mm, Hm) ? null : bm(mm);
-           Am = Math.min(Am, null !== Um && void 0 !== Um ? Um : Number.POSITIVE_INFINITY)
-         }
-       return (0, dm.useEffect)((() => {
-         if (Am === Number.POSITIVE_INFINITY) return;
-         const mm = setTimeout((() => {
-           Um(Date.now())
-         }), Math.min(Pm, Am - Hm));
-         return () => {
-           clearTimeout(mm)
+       let xm = null;
+       for (const {
+           startsAtMs: Qm,
+           endsAtMs: Xm
```

#### 21. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L484` → after: `L735-L737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L735-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L735-L737) · [Before (L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L484)

```diff
-       }), [Hm, Am]), Hm
+         of am.k)
+         for (const am of [Qm, Xm]) am > mm && (null === xm || am < xm) && (xm = am);
+       return xm
```

#### 22. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L487` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L740) · [Before (L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L487)

```diff
-   45289: (mm, Hm, Um) => {
+   42432: (mm, xm, Qm) => {
```

#### 23. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L489-L498` → after: `L742-L743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L742-L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L742-L743) · [Before (L489-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L489-L498)

```diff
-       B: () => Rm,
-       F: () => Km,
-       I: () => pm,
-       J: () => cm,
-       e: () => km,
-       h: () => Qm,
-       l: () => Im,
-       p: () => am,
-       t: () => lm,
-       x: () => sm
+       b: () => gm,
+       f: () => Ym
```

#### 24. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L500-L519` → after: `L745-L756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L745-L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L745-L756) · [Before (L500-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L500-L519)

```diff
-     var dm = Um(135),
-       xm = Um(5132),
-       Am = Um(5127),
-       Dm = Um(42873),
-       Bm = Um(45209),
-       Pm = Um(42411),
-       Lm = Um(5121);
-     const Fm = new Map;
- 
-     function hm(mm) {
-       let Hm = Fm.get(mm);
-       if (!Hm) {
-         Hm = new Map;
-         for (const Um of (0, xm.Y)(mm)) Um.ids.forEach(((mm, dm) => {
-           Hm.set(mm, {
-             index: dm + 1,
- ... (4 more removed lines; see GitHub link above)
+     var am = Qm(5261),
+       Xm = Qm(5268),
+       Om = Qm(42440),
+       nm = Qm(42447);
+     class gm {
+       constructor(mm) {
+         this.sets = mm, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
+         const xm = mm.filter((mm => mm.games === Xm.v));
+         if (1 !== xm.length) throw new Error(`Expected one global achievement set, got ${xm.length}`);
+         this.globalSet = xm[0];
+         for (const Qm of mm) this.add(Qm);
+         for (const Qm of this.setsByGame.values()) Qm.sort(((mm, xm) => mm.games.length - xm.games.length))
```

#### 25. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L521-L563` → after: `L758-L765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L758-L765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L758-L765) · [Before (L521-L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L521-L563)

```diff
-       return Hm
-     }
- 
-     function bm(mm, Hm) {
-       var Um;
-       const dm = null === (Um = Hm.progress) || void 0 === Um ? void 0 : Um.counter;
-       return mm.scope === xm.cb && void 0 !== dm && xm.B.includes(dm)
-     }
- 
-     function am(mm, Hm, Um) {
-       var Bm, Pm, Lm, Fm;
-       const am = Hm.achievements[Um],
-         km = (0, Am.h)(Hm.scope, Um),
-         Rm = Object.hasOwn(mm.unlocks, km) ? mm.unlocks[km] : null,
-         lm = mm.unclaimed.includes(km),
-         Im = null !== (Bm = null === (Pm = am.progress) || void 0 === Pm ? void 0 : Pm.target) && void 0 !== Bm ? Bm : 0,
- ... (27 more removed lines; see GitHub link above)
+       add(mm) {
+         if (this.setByScope.has(mm.scope) || (0, am.j)(mm.scope)) throw new Error(`Achievement set scope ${mm.scope} is taken by another set or reads as a custom game's`);
+         if (this.setByScope.set(mm.scope, mm), mm.games !== Xm.v)
+           for (const Qm of mm.games) {
+             var xm;
+             const am = null !== (xm = this.setsByGame.get(Qm)) && void 0 !== xm ? xm : [];
+             am.push(mm), this.setsByGame.set(Qm, am)
+           }
```

#### 26. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L565-L590` → after: `L767-L769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L767-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L767-L769) · [Before (L565-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L565-L590)

```diff
-     }
- 
-     function km(mm, Hm, Um) {
-       var xm, Am;
-       const Lm = (0, dm.f)();
-       for (const dm of Hm.achUnlocked) Lm[dm] = 0;
-       return {
-         hasRecord: !0,
-         releasedScopes: Um,
-         shown: (0, Bm.b)(Dm.i, Um).shown,
-         scopes: [],
-         rewardScopes: [],
-         unlocks: Lm,
-         claims: Lm,
-         counters: (0, dm.f)(),
-         xp: null !== (xm = mm.achXp) && void 0 !== xm ? xm : 0,
- ... (10 more removed lines; see GitHub link above)
+       getAchievementSet(mm) {
+         var xm;
+         return null !== (xm = this.setByScope.get(mm)) && void 0 !== xm ? xm : null
```

#### 27. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L592-L604` → after: `L771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L771) · [Before (L592-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L592-L604)

```diff
-     }
- 
-     function Rm(mm, Hm) {
-       var Um, xm, Am;
-       return null !== (Um = (0, dm.c)(null !== (xm = null === (Am = mm.otherPlayer) || void 0 === Am ? void 0 : Am.secrets) && void 0 !== xm ? xm : {}, Hm)) && void 0 !== Um ? Um : 0
-     }
- 
-     function lm(mm) {
-       const Hm = new Map;
-       for (const {
-           definition: dm
-         }
-         of mm) {
+       getAchievementSetsForGame(mm) {
```

#### 28. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L606` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L773) · [Before (L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L606)

```diff
-         if (dm.hint) Hm.set(dm.hint, (null !== (Um = Hm.get(dm.hint)) && void 0 !== Um ? Um : 0) + 1)
+         return null !== (xm = this.setsByGame.get(mm)) && void 0 !== xm ? xm : []
```

#### 29. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L608-L637` → after: `L775-L777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L775-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L775-L777) · [Before (L608-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L608-L637)

```diff
-       return [...Hm]
-     }
- 
-     function Im(mm, Hm) {
-       const Um = (0, Am.m)(Hm),
-         dm = Um && mm.shown.getAchievementSet(Um.scope);
-       return dm && Object.hasOwn(dm.achievements, Um.name) ? am(mm, dm, Um.name) : null
-     }
- 
-     function Nm(mm, Hm) {
-       return (0, Lm.f)(Hm) || Object.hasOwn(mm.unlocks, Hm)
-     }
- 
-     function sm(mm, Hm) {
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
-       return Object.keys(Hm.achievements).map((Um => am(mm, Hm, Um))).filter((Hm => Nm(mm, Hm.key) && (!(0, xm.db)(Hm.definition, Um) || null !== Hm.unlockedAt)))
- ... (14 more removed lines; see GitHub link above)
+       getModeKey(mm) {
+         var xm, Qm;
+         return null !== (xm = null === (Qm = this.getAchievementSetsForGame(mm)[0]) || void 0 === Qm ? void 0 : Qm.scope) && void 0 !== xm ? xm : mm
```

#### 30. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L639-L650` → after: `L779-L782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L779-L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L779-L782) · [Before (L639-L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L639-L650)

```diff
-       return dm = Math.min(Pm.length, dm + Rm(mm, Hm.scope)), {
-         scope: Hm.scope,
-         unlocked: dm,
-         total: Pm.length,
-         toClaim: mm.unclaimed.filter((mm => {
-           const Um = (0, Am.m)(mm);
-           return (null === Um || void 0 === Um ? void 0 : Um.scope) === Hm.scope && Pm.includes(Um.name)
-         })).length,
-         earnedXp: Dm,
-         totalXp: Bm,
-         fraction: 0 === Pm.length ? 0 : dm / Pm.length,
-         mastered: Pm.length > 0 && dm === Pm.length
+       getDefinition(mm) {
+         const xm = (0, am.m)(mm),
+           Qm = xm && this.getAchievementSet(xm.scope);
+         return Qm && Object.hasOwn(Qm.achievements, xm.name) ? Qm.achievements[xm.name] : null
```

#### 31. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L652-L744` → after: `L784-L793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L784-L793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L784-L793) · [Before (L652-L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L652-L744)

```diff
-     }
- 
-     function Mm(mm) {
-       return null === mm.progress ? 0 : mm.progress.value / mm.progress.target
-     }
- 
-     function Km(mm) {
-       return null === mm.unlockedAt && !mm.hidden && !(0, xm.db)(mm.definition) && null !== mm.progress && mm.progress.value > 0
-     }
- 
-     function Qm(mm, Hm) {
-       return Mm(Hm) - Mm(mm) || mm.xp - Hm.xp
-     }
-     const qm = [
-       [10, "X"],
-       [9, "IX"],
- ... (77 more removed lines; see GitHub link above)
+       getReward(mm) {
+         const xm = (0, am.m)(mm),
+           Qm = xm && this.getAchievementSet(xm.scope);
+         return Qm ? (0, Xm.R)(Qm, xm.name) : null
+       }
+       givesClaimAt(mm, xm) {
+         const Qm = this.getDefinition(mm);
+         return null !== Qm && (0, nm.c)(Qm, this.getReward(mm), xm)
+       }
+       isClaimableIn(mm, xm) {
```

#### 32. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L746-L756` → after: `L795-L797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L795-L797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L795-L797) · [Before (L746-L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L746-L756)

```diff
-         ! function(mm) {
-           mm instanceof Dm.b && Im.has(mm.httpCode) || mm instanceof Error && Nm.has(mm) || (0, Pm.reportClientError)("uncaught", mm, `achievements_${(0,hm.d)(mm)}`)
-         }(mm), (null === (Hm = am.get(Um)) || void 0 === Hm ? void 0 : Hm.response) === xm && am.delete(Um)
-       })), xm
-     }
- 
-     function Mm(mm) {
-       return mm.urlId ? {
-         playerUrlId: mm.urlId
-       } : {
-         playerLowerCaseName: mm.name.toLowerCase()
+         if (null === this.getReward(mm)) return !0;
+         const Xm = null === (Qm = (0, am.m)(mm)) || void 0 === Qm ? void 0 : Qm.scope;
+         return void 0 !== Xm && xm.includes(Xm)
```

#### 33. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L758-L817` → after: `L799-L800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L799-L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L799-L800) · [Before (L758-L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L758-L817)

```diff
-     }
- 
-     function Km(mm, Hm) {
-       pm(mm, Mm(Hm))
-     }
- 
-     function Qm(mm) {
-       const {
-         userContext: Hm,
-         isUserContextUpdating: Um
-       } = (0, bm.e)(), xm = null === mm || void 0 === mm ? void 0 : mm.playerUrlId, Am = null === mm || void 0 === mm ? void 0 : mm.playerLowerCaseName, Dm = null === mm || void 0 === mm ? void 0 : mm.achScope, Bm = null === mm || void 0 === mm ? void 0 : mm.achAll, Pm = mm && lm … [truncated]
-         key: null,
-         userContext: null,
-         state: {
-           status: "loading"
-         }
- ... (44 more removed lines; see GitHub link above)
+       getKnownKeys(mm) {
+         return mm.filter((mm => null !== this.getDefinition(mm)))
```

#### 34. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L820-L839` → after: `L803-L809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L803-L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L803-L809) · [Before (L820-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/321.js#L820-L839)

```diff
-   },
-   43294: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => xm,
-       f: () => dm,
-       j: () => Bm
-     });
-     const dm = "Plugin|Achievements",
-       xm = 8,
-       Am = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
- 
-     function Dm(mm) {
-       return "object" === typeof mm && null !== mm && !Array.isArray(mm)
-     }
- 
-     function Bm(mm) {
- ... (4 more removed lines; see GitHub link above)
+     const Ym = new gm(Om.d.map((mm => {
+       let {
+         set: xm
+       } = mm;
+       return xm
+     })).sort(((mm, xm) => Number(xm.games === Xm.v) - Number(mm.games === Xm.v) || (mm.scope < xm.scope ? -1 : mm.scope > xm.scope ? 1 : 0))))
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/322.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/322.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c)

#### 1. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/322.js#L4-L9) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/322.js#L4-L6)

```diff
-   44945: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Dm
+   42472: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       getPlayerAchievementsRequest: () => Am,
+       invalidatePlayerAchievements: () => Vm,
+       prefetchPlayerAchievements: () => Zm,
+       usePlayerAchievements: () => km
```

#### 2. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L8-L9` → after: `L11-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L11-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/322.js#L11-L25) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/322.js#L8-L9)

```diff
-     var dm = Um(1116),
-       xm = Um(876);
+     var am = Qm(54),
+       Xm = Qm(2229),
+       Om = Qm.n(Xm),
+       nm = Qm(433),
+       gm = Qm(447),
+       Ym = Qm(2469),
+       cm = Qm(1994),
+       Km = Qm(2244),
+       ym = Qm(2238),
+       em = Qm(1394);
+     const Fm = new(Om())({
+         ttl: 6e4,
+         max: 100
+       }),
+       bm = new Set;
```

#### 3. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L12` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L28-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/322.js#L28-L29) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/322.js#L12)

```diff
-       return Date.now() - performance.now()
+       Fm.clear();
+       for (const mm of bm) mm()
```

#### 4. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L169` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/322.js#L33-L34) · [Before (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/322.js#L169)

```diff
-       return "js" === mm ? Fm.jsClient : Fm.wasmClient
+       var xm, Qm, am;
+       return `${null!==(xm=mm.playerUrlId)&&void 0!==xm?xm:""}|${null!==(Qm=mm.playerLowerCaseName)&&void 0!==Qm?Qm:""}|${null!==(am=mm.achScope)&&void 0!==am?am:""}|${!0===mm.achAll}`
```

#### 5. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L171-L192` → after: `L36-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L36-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/322.js#L36-L53) · [Before (L171-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/322.js#L171-L192)

```diff
-     class Nm {
-       constructor() {
-         this.steps = new Dm(Bm, hm), this.events = new Dm(am.length, hm), this.frames = new Dm(km.length, hm), this.cameraSets = new Dm(Am.v, 256), this.changes = new Dm(lm.length, 256)
-       }
-     }
-     const sm = new class {
-       constructor() {
-         this.rings = null, this.sample = new Float64Array(am.length), this.startedClient = null, this.startedAtMs = 0
-       }
-       get client() {
-         return this.startedClient
-       }
-       start(mm, Hm) {
-         this.startedClient = mm, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Im(mm)) : Hm && this.allocate()
-       }
-       lockGained() {
- ... (6 more removed lines; see GitHub link above)
+     const um = new Set([420, 435]),
+       Pm = new WeakSet;
+     const tm = 1500;
+ 
+     function Jm(mm, xm) {
+       const Qm = Dm(xm),
+         am = Fm.get(Qm);
+       if ((null === am || void 0 === am ? void 0 : am.userContext) === mm) return am.response;
+       const Xm = async function(mm, xm) {
+         try {
+           return await mm()
+         } catch (am) {
+           var Qm;
+           if (!(am instanceof nm.d) || 429 !== am.httpCode) throw am;
+           if (await (0, gm.J)((0, Km.i)(Math.max(tm, null !== (Qm = am.retryAfterMs) && void 0 !== Qm ? Qm : 0))), !xm()) throw Pm.add(am), am;
+           return mm()
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L194-L196` → after: `L55-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L55-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/322.js#L55-L67) · [Before (L194-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/322.js#L194-L196)

```diff
-         mm[Hm + 6] !== Pm.ak && (null === (Um = this.rings) || void 0 === Um || Um.steps.push(mm, Hm))
-       }
-       cameraSet(mm, Hm) {
+         return (null === (mm = Fm.get(Qm)) || void 0 === mm ? void 0 : mm.response) === Xm
+       })).then((mm => function(mm) {
+         var xm, Qm;
+         return null === mm.achView ? mm : {
+           ...mm,
+           achReleasedScopes: null !== (xm = mm.achReleasedScopes) && void 0 !== xm ? xm : [],
+           achOwnAll: null !== (Qm = mm.achOwnAll) && void 0 !== Qm ? Qm : null
+         }
+       }(mm)));
+       return Fm.set(Qm, {
+         userContext: mm,
+         response: Xm
+       }), Xm.catch((mm => {
```

#### 7. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L198-L283` → after: `L69-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L69-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/322.js#L69-L72) · [Before (L198-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/322.js#L198-L283)

```diff
-         null === (Um = this.rings) || void 0 === Um || Um.cameraSets.push(mm, Hm)
-       }
-       mouseMove(mm, Hm) {
-         const Um = this.rings;
-         if (null === Um) return;
-         const dm = this.sample;
-         dm[0] = mm.timeStamp, dm[1] = performance.now(), dm[2] = mm.movementX, dm[3] = mm.movementY, dm[4] = Hm ? 1 : 0, Um.events.push(dm)
-       }
-       frame(mm, Hm, Um, dm) {
-         const xm = this.rings;
-         if (null === xm || dm === Lm.none) return;
-         const Am = this.sample;
-         Am[0] = performance.now(), Am[1] = mm, Am[2] = Hm, Am[3] = Um, Am[4] = dm, xm.frames.push(Am)
-       }
-       change(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
- ... (70 more removed lines; see GitHub link above)
+         ! function(mm) {
+           mm instanceof nm.d && um.has(mm.httpCode) || mm instanceof Error && Pm.has(mm) || (0, Ym.reportClientError)("uncaught", mm, `achievements_${(0,ym.f)(mm)}`)
+         }(mm), (null === (xm = Fm.get(Qm)) || void 0 === xm ? void 0 : xm.response) === Xm && Fm.delete(Qm)
+       })), Xm
```

#### 8. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L446-L564` → after: `L76-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L76-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/322.js#L76-L79) · [Before (L446-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/322.js#L446-L564)

```diff
-       const Hm = {
-         ...Dm.e[mm]
-       };
-       for (const Um of Object.keys(Pm[mm])) delete Hm[Um];
-       return Hm
-     }
- 
-     function Fm() {
-       var mm, Hm;
-       return null === (mm = null === (Hm = (0, Am.h)()) || void 0 === Hm ? void 0 : Hm.localPlayerAlive()) || void 0 === mm || mm
-     }
- 
-     function hm() {
-       var mm, Hm;
-       return null !== (mm = null === (Hm = (0, Am.h)()) || void 0 === Hm ? void 0 : Hm.localDeaths()) && void 0 !== mm ? mm : null
-     }
- ... (103 more removed lines; see GitHub link above)
+       return mm.urlId ? {
+         playerUrlId: mm.urlId
+       } : {
+         playerLowerCaseName: mm.name.toLowerCase()
```

#### 9. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L569-L583` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/322.js#L84) · [Before (L569-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/322.js#L569-L583)

```diff
-       if (Dm) return !1;
-       switch (mm) {
-         case dm.ib.MouseDown:
-         case dm.ib.MouseUp:
-         case dm.ib.TouchStart:
-         case dm.ib.TouchEnd:
-         case dm.ib.TouchCancel:
-         case dm.ib.TouchButton:
-           return !0;
-         case dm.ib.KeyDown:
-         case dm.ib.KeyUp:
-           return 0 === (Hm & xm.g.Repeat) && !(0, Am.i)(document.activeElement);
-         default:
-           return !1
-       }
+       Jm(mm, Am(xm))
```

#### 10. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L587-L635` → after: `L88-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L88-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/322.js#L88-L141) · [Before (L587-L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/322.js#L587-L635)

```diff
-       Bm || (Bm = !0, queueMicrotask((() => {
-         Bm = !1, mm()
-       })))
-     }
-   },
-   45113: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => dm
-     });
-     const dm = 2e3
-   },
-   45122: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Dm,
-       e: () => Am,
-       i: () => xm
- ... (33 more removed lines; see GitHub link above)
+       const {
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
+ ... (38 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/323.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/323.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3)

#### 1. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/323.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/323.js#L2)

```diff
- export const ids = [323];
+ export const ids = [322, 323];
```

#### 2. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/323.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/323.js#L4)

```diff
-   42927: (mm, Hm, Um) => {
+   44864: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/323.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/323.js#L6)

```diff
-       showInterestPopup: () => Pm
+       e: () => Ym,
+       f: () => gm
```

#### 4. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L8-L13` → after: `L9-L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L9-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/323.js#L9-L298) · [Before (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/323.js#L8-L13)

```diff
-     Um(7753);
-     var dm = Um(50),
-       xm = Um(1814),
-       Am = Um(7755),
-       Dm = Um(7351),
-       Bm = Um(1361);
+     var am = Qm(5268),
+       Xm = Qm(1469),
+       Om = Qm(42456),
+       nm = Qm(1375);
+ 
+     function gm(mm) {
+       return `AchievementDifficulty-${mm}`
+     }
+ 
+     function Ym(mm) {
+       let {
+         difficulty: xm,
+         labelShown: Qm = !0
+       } = mm;
+       const {
+         t: Ym
+ ... (274 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L16-L31` → after: `L301-L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L301-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/323.js#L301-L439) · [Before (L16-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/323.js#L16-L31)

```diff
-       const mm = {
-         saved: !1
-       };
-       return xm.NotificationProvider.showCustomPopup({
-         body: Hm => (0, Bm.jsx)(Lm, {
-           onSave: Um => {
-             mm.saved = !0, (0, Dm.r)(Um), Hm()
-           },
-           onSkip: Hm
-         }),
-         middleScreenPopupClassName: "InterestPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         onClose: () => {
-           mm.saved || (0, Dm.v)("popup")
-         }
+       const [mm, xm] = (0, am.useState)((() => Xm.achievementClientState.getSnapshot()));
+       return (0, am.useEffect)((() => (xm(Xm.achievementClientState.getSnapshot()), Xm.achievementClientState.subscribe((() => {
+         xm(Xm.achievementClientState.getSnapshot())
+       })))), []), mm
+     }
+     const Km = new class {
+       constructor(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
+         this.fetchRarities = mm, this.now = xm, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
+       }
+       get() {
+         return this.rarities
+       }
+       subscribe(mm) {
+         return this.listeners.add(mm), () => {
+           this.listeners.delete(mm)
+ ... (123 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L35-L39` → after: `L443-L475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L443-L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/323.js#L443-L475) · [Before (L35-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/323.js#L35-L39)

```diff
-     function Lm(mm) {
-       let {
-         onSave: Hm,
-         onSkip: Um
-       } = mm;
+     function tm(mm, xm, Qm) {
+       const am = Object.keys(xm.achievements).filter((mm => (0, Xm.cb)(xm.achievements[mm], Qm))).map((Qm => (0, gm.n)(mm, xm, Qm))).filter((mm => null !== mm.unlockedAt)),
+         nm = Object.keys(xm.counters).map((mm => ({
+           counter: mm,
+           ids: (0, Xm.J)(xm, mm)
+         })));
+       return (0, Om.d)(am, nm)
+     }
+ 
+     function Jm(mm, xm) {
+       const Qm = [],
+         am = [];
+       for (const Xm of mm.shown.sets) {
+         const nm = tm(mm, Xm, xm);
+         0 !== nm.length && ((0, Om.B)(Xm, xm) ? Qm.push(...nm) : am.push({
+           set: Xm,
+ ... (17 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L41-L48` → after: `L477-L839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L477-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/323.js#L477-L839) · [Before (L41-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/323.js#L41-L48)

```diff
-         (0, Dm.n)()
-       }), []), (0, Bm.jsx)(Am.d, {
-         onSave: Hm,
-         onSkip: Um,
-         padDefaultFocus: !0
-       })
-     }
-   }
+         if (Om === Number.POSITIVE_INFINITY) return;
+         const mm = setTimeout((() => {
+           Qm(Date.now())
+         }), Math.min(Ym, Om - xm));
+         return () => {
+           clearTimeout(mm)
+         }
+       }), [xm, Om]), xm
+     }
+   },
+   44884: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       C: () => Jm,
+       G: () => Sm,
+       e: () => bm,
+       h: () => km,
+ ... (347 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/324.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/324.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2)

#### 1. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L4-L16` → after: `L4-L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L4-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/324.js#L4-L184) · [Before (L4-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/324.js#L4-L16)

```diff
-   42961: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       PartyStripFigures: () => pm
-     });
-     var dm = Um(50),
-       xm = Um(7828),
-       Am = Um(40125),
-       Dm = Um(42969),
-       Bm = Um(42991),
-       Pm = Um(7819),
-       Lm = Um(42356),
-       Fm = Um(42369),
-       hm = Um(7824);
+   44573: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => nm
+     });
+     var am = Qm(1117),
+       Xm = Qm(857);
+ 
+     function Om() {
+       return Date.now() - performance.now()
+     }
+     class nm {
+       constructor() {
+         this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.longestRunMs = 0, this.longestRunWord = null, this.longestRunPartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = Om(), this.focused = !0, this.blurred = !1, this.resumed = … [truncated]
+           for (const xm of mm) this.viewChanges.push([xm.time, xm.isIntersecting]);
+           this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
+         }, this.onHeartbeat = () => {
+ ... (165 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L19` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/324.js#L187) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/324.js#L19)

```diff
-       return (0, Lm.e)(mm)
+       return "js" === mm ? Km.jsClient : Km.wasmClient
```

#### 3. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L22-L82` → after: `L190-L302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L190-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/324.js#L190-L302) · [Before (L22-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/324.js#L22-L82)

```diff
-       constructor(mm, Hm, Um) {
-         this.container = mm, this.onDone = Um, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.Rb = () => {
-           this.frame++;
-           let mm = !1,
-             Hm = 0;
-           if (this.keys.forEach(((Um, dm) => {
-               var xm;
-               if (void 0 !== hm.f.current().still(Um)) return;
-               Hm++;
-               const Am = function(mm, Hm, Um) {
-                 const dm = mm.getBoundingClientRect(),
-                   xm = dm.left + Hm * dm.width / Um,
-                   Am = dm.left + (Hm + 1) * dm.width / Um,
-                   Dm = (xm + Am) / 2;
-                 let Bm = null;
-                 for (const Rm of mm.querySelectorAll("canvas")) {
- ... (45 more removed lines; see GitHub link above)
+       constructor() {
+         this.steps = new nm(gm, ym), this.events = new nm(Fm.length, ym), this.frames = new nm(bm.length, ym), this.cameraSets = new nm(Om.t, 256), this.changes = new nm(Dm.length, 256)
+       }
+     }
+     const tm = new class {
+       constructor() {
+         this.rings = null, this.sample = new Float64Array(Fm.length), this.startedClient = null, this.startedAtMs = 0
+       }
+       get client() {
+         return this.startedClient
+       }
+       start(mm, xm) {
+         this.startedClient = mm, this.startedAtMs = performance.now(), null !== this.rings ? this.change(um(mm)) : xm && this.allocate()
+       }
+       lockGained() {
+         this.allocate(), this.change(Km.lockGained)
+ ... (97 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L85-L96` → after: `L305-L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L305-L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/324.js#L305-L508) · [Before (L85-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/324.js#L85-L96)

```diff
-       const [Um, xm] = (0, dm.useState)(new Map), Am = (0, dm.useRef)(mm);
-       Am.current = mm;
-       const Dm = JSON.stringify(mm.map((mm => mm.name)));
-       return (0, dm.useEffect)((() => {
-         const mm = Am.current.map((mm => mm.name)).filter((mm => "" !== mm));
-         if (!Hm || 0 === mm.length) return;
-         const Um = new Set,
-           dm = (mm, Hm) => {
-             const dm = setTimeout((() => {
-               Um.delete(dm), Hm()
-             }), mm);
-             Um.add(dm)
+       return xm - am <= mm
+     }
+   },
+   44571: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => am
+     });
+     const am = {
+       stop: () => am,
+       fade: () => am,
+       rate: () => am,
+       getVolume: () => 0,
+       getRelativeVolume: () => 0,
+       setRelativeVolume: () => am,
+       fadeRelativeVolume: () => am,
+       setPannerAttr: () => am,
+ ... (188 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L98-L111` → after: `L510-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L510-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/324.js#L510-L546) · [Before (L98-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/324.js#L98-L111)

```diff
-           Dm = mm => {
-             dm(2e4 + 2e4 * Math.random(), (() => {
-               const Hm = Am.current.find((Hm => Hm.name === mm));
-               if (void 0 === Hm) return;
-               if (document.hidden) return void Dm(mm);
-               const Um = (0, lm.Rb)(function(mm) {
-                 const Hm = (0, km.h)(mm.cosmetics.emote);
-                 return Hm.length > 0 ? Hm : Rm.e
-               }(Hm));
-               xm((Hm => new Map(Hm).set(mm, Um))), dm((0, Im.e)(Um) + 250, (() => {
-                 xm((Hm => {
-                   const Um = new Map(Hm);
-                   return Um.delete(mm), Um
-                 })), Dm(mm)
+           playEmote: mm => {
+             var xm;
+             null === (xm = (0, Om.g)()) || void 0 === xm || xm.send(gm.e.PlayEmote, (0, gm.S)({
+               tY: mm
+             }))
+           },
+           applyTemporaryThirdPerson: mm => {
+             var xm;
+             let {
+               durationMs: Qm
+             } = mm;
+             null === (xm = (0, Om.g)()) || void 0 === xm || xm.thirdPersonFor(Qm)
+           },
+           bindCustomButtonKeys: mm => {
+             var xm;
+             null === (xm = (0, Om.g)()) || void 0 === xm || xm.bindCustomButtonKeys(mm)
+ ... (21 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L157-L179` → after: `L554-L641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L554-L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/324.js#L554-L641) · [Before (L157-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/324.js#L157-L179)

```diff
-         }), [lm]),
-         pm = void 0 !== Lm,
-         Mm = Nm(Hm, !pm),
-         Km = (0, dm.useMemo)((() => void 0 === Mm ? Im : {
-           ...Im,
-           emotes: Mm
-         }), [Im, Mm]);
-       return (0, Bm.b)(Fm, Am.e, Km), (0, dm.useEffect)((() => {
-         var mm;
-         bm.current = !1, null === (mm = hm.current) || void 0 === mm || mm.call(hm, !1)
-       }), [Im]), (0, dm.useEffect)((() => {
-         if (!pm) return;
-         const mm = new am(Fm.current, Hm, Lm);
-         return bm.current && mm.drawn(), km.current = mm, () => {
-           mm.stop(), km.current = null
-         }
- ... (7 more removed lines; see GitHub link above)
+         },
+         queries: cm("queries"),
+         lookups: {
+           ...cm("lookups"),
+           cameraZoom: () => {
+             var mm, xm;
+             return null !== (mm = null === (xm = (0, Om.g)()) || void 0 === xm ? void 0 : xm.cameraZoom()) && void 0 !== mm ? mm : 0
+           }
+         }
+       }
+   },
+   44610: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Km,
+       e: () => cm,
+       h: () => Ym
+ ... (72 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L182-L261` → after: `L644-L654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L644-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/324.js#L644-L654) · [Before (L182-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/324.js#L182-L261)

```diff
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
-       }), [mm, Hm]), (0, dm.useEffect)((() => {
- ... (64 more removed lines; see GitHub link above)
+     })
+   },
+   44584: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Xm
+     });
+     var am = 0;
+ 
+     function Xm(mm) {
+       return "__private_" + am++ + "_" + mm
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/325.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/325.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5)

#### 1. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/325.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/325.js#L4-L6)

```diff
-   55361: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       PostMatchWinners: () => am
+   42505: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       showInterestPopup: () => Ym
```

#### 2. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L8-L65` → after: `L8-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L8-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/325.js#L8-L31) · [Before (L8-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/325.js#L8-L65)

```diff
-     var dm = Um(50),
-       xm = Um(1319),
-       Am = Um.n(xm),
-       Dm = Um(40125),
-       Bm = Um(42969),
-       Pm = Um(42991),
-       Lm = Um(2755),
-       Fm = Um(10854),
-       hm = Um(10847),
-       bm = Um(1361);
-     const am = (0, dm.memo)((function(mm) {
-       var Hm, Um;
-       let {
-         view: xm
-       } = mm;
-       const am = (0, Lm.h)("players"),
- ... (42 more removed lines; see GitHub link above)
+     Qm(7767);
+     var am = Qm(54),
+       Xm = Qm(1805),
+       Om = Qm(7770),
+       nm = Qm(7392),
+       gm = Qm(1375);
+ 
+     function Ym() {
+       const mm = {
+         saved: !1
+       };
+       return Xm.NotificationProvider.showCustomPopup({
+         body: xm => (0, gm.jsx)(cm, {
+           onSave: Qm => {
+             mm.saved = !0, (0, nm.n)(Qm), xm()
+           },
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L114-L144` → after: `L35-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L35-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/325.js#L35-L46) · [Before (L114-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/325.js#L114-L144)

```diff
-     function Dm(mm, Hm, Um) {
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
- ... (15 more removed lines; see GitHub link above)
+     function cm(mm) {
+       let {
+         onSave: xm,
+         onSkip: Qm
+       } = mm;
+       return (0, am.useEffect)((() => {
+         (0, nm.m)()
+       }), []), (0, gm.jsx)(Om.d, {
+         onSave: xm,
+         onSkip: Qm,
+         padDefaultFocus: !0
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/326.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/326.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a)

#### 1. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L4` → after: `L4-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L4-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/326.js#L4-L179) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/326.js#L4)

```diff
-   42975: (mm, Hm, Um) => {
+   42543: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       PartyStripFigures: () => Jm
+     });
+     var am = Qm(54),
+       Xm = Qm(7844),
+       Om = Qm(39832),
+       nm = Qm(42546),
+       gm = Qm(42559),
+       Ym = Qm(7838),
+       cm = Qm(41957),
+       Km = Qm(41972),
+       ym = Qm(7842);
+ 
+     function em(mm) {
+       return (0, cm.c)(mm)
+ ... (160 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L6-L7` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/326.js#L181) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/326.js#L6-L7)

```diff
-       c: () => xm,
-       g: () => Am
+       b: () => Om
```

#### 3. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L9` → after: `L183-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L183-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/326.js#L183-L211) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/326.js#L9)

```diff
-     const dm = new WeakMap;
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
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L12-L87` → after: `L214-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L214-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/326.js#L214-L251) · [Before (L12-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/326.js#L12-L87)

```diff
-       return dm.set(mm, Hm), mm
-     }
- 
-     function Am(mm) {
-       var Hm;
-       return null !== (Hm = dm.get(mm)) && void 0 !== Hm ? Hm : null
-     }
-   },
-   42983: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Bm
-     });
-     let dm = function(mm) {
-         return mm[mm.Linear = 0] = "Linear", mm[mm.CatmullRomSpline = 1] = "CatmullRomSpline", mm
-       }({}),
-       xm = function(mm) {
- ... (60 more removed lines; see GitHub link above)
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
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L90-L316` → after: `L254-L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L254-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/326.js#L254-L261) · [Before (L90-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/326.js#L90-L316)

```diff
-         const Am = [];
-         for (let Lm = 0; Lm < xm.length; Lm++) {
-           var Dm, Bm, Pm;
-           const mm = xm[Lm],
-             Hm = null !== (Dm = xm[Lm - 1]) && void 0 !== Dm ? Dm : mm,
-             dm = null !== (Bm = xm[Lm + 1]) && void 0 !== Bm ? Bm : mm,
-             Fm = null !== (Pm = xm[Lm + 2]) && void 0 !== Pm ? Pm : dm;
-           Am.push({
-             ...mm,
-             ...Um(Hm.post, Hm.timeFraction, mm.post, mm.timeFraction, dm.pre, dm.timeFraction, Fm.pre, Fm.timeFraction)
-           })
-         }
-         return Am
-       }
-       createAnimationFrameWithoutPrecomputes(mm, Hm, Um) {
-         let dm, xm, Am = null;
- ... (211 more removed lines; see GitHub link above)
+       }
+     }
+     const gm = nm([0, 0, 0], [0, 0, 0], .07),
+       Ym = (0, Xm.e)((0, am.b)(gm), "mobIdle"),
+       cm = nm([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       Km = nm([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       ym = (0, Xm.e)((0, am.b)(cm), "gunReady"),
+       em = (0, Xm.e)((0, am.b)(Km), "gunAimed")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/327.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/327.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042)

#### 1. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4` → after: `L4-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/327.js#L4-L69) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/327.js#L4)

```diff
-   43003: (mm, Hm, Um) => {
+   55065: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       PostMatchWinners: () => Fm
+     });
+     var am = Qm(54),
+       Xm = Qm(1349),
+       Om = Qm.n(Xm),
+       nm = Qm(39832),
+       gm = Qm(42546),
+       Ym = Qm(42559),
+       cm = Qm(2762),
+       Km = Qm(10845),
+       ym = Qm(10837),
+       em = Qm(1375);
+     const Fm = (0, am.memo)((function(mm) {
+       var xm, Qm;
+ ... (50 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L6` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/327.js#L71) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/327.js#L6)

```diff
-       settleGuestBackupConflict: () => am
+       b: () => Om
```

#### 3. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8-L34` → after: `L73-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L73-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/327.js#L73-L85) · [Before (L8-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/327.js#L8-L34)

```diff
-     var dm = Um(1176),
-       xm = Um(2629),
-       Am = Um(1607),
-       Dm = Um(2392),
-       Bm = Um(14),
-       Pm = Um(3108),
-       Lm = Um(1478),
-       Fm = Um(1104),
-       hm = Um(1385),
-       bm = Um(3121);
-     async function am() {
-       try {
-         await Dm.d;
-         const Hm = await hm.userContextManager.getCurrentUserContext(),
-           Um = Fm.e.heldConflict();
-         if (null === Um) return;
- ... (11 more removed lines; see GitHub link above)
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
```

#### 4. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L36-L39` → after: `L87-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L87-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/327.js#L87-L141) · [Before (L36-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/327.js#L36-L39)

```diff
-         await async function(mm, Hm) {
-           if ("reason" in Hm) {
-             var Um;
-             return "hasProgress" === Hm.reason && (null === (Um = Fm.e.heldConflict()) || void 0 === Um ? void 0 : Um.pageAccountId) !== mm.pageAccountId ? void Rm("held", mm) : (await Fm.e.settle(), void Rm("hasProgress" === Hm.reason ? "Gh" : Hm.reason, mm))
+       }), [mm, xm]), (0, am.useEffect)((() => {
+         nm <= 0 || gm <= 0 || Om.current.resize(nm, gm)
+       }), [nm, gm]), (0, am.useEffect)((() => {
+         Om.current.show(Qm)
+       }), [Qm])
+     }
+   },
+   42546: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => em,
+       f: () => ym,
+       h: () => Ym
+     });
+     var am = Qm(42556),
+       Xm = Qm(42552);
+ 
+ ... (39 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L41-L56` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/327.js#L143) · [Before (L41-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/327.js#L41-L56)

```diff
-           if (!km(await hm.userContextManager.getCurrentUserContext(), mm)) return void Rm("held", mm);
-           const {
-             backup: dm
-           } = mm;
-           Rm("yielded", mm);
-           const {
-             gameAccountReleased: xm
-           } = Hm, Am = await (0, bm.h)(dm, {
-             leftKeepsGameAccount: !xm,
-             gameAccountReleased: xm
-           });
-           if (Am !== dm.accountId) return void console.error(`The app's guest backup gave the device ${dm.accountId}, but it signed in as ${Am}`);
-           (0, Pm.h)(await hm.userContextManager.getCurrentUserContext(), "welcomeBack")
-         }(Um, dm)
-       } catch (mm) {
-         console.error("Failed to settle the app's guest backup's conflict:", mm)
+         }
```

#### 6. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L59-L80` → after: `L146-L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L146-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/327.js#L146-L151) · [Before (L59-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/327.js#L59-L80)

```diff
- 
-     function km(mm, Hm) {
-       let {
-         whamm: Um,
-         type: Am
-       } = mm;
-       return Um === Hm.pageAccountId && null !== Am && (Am === dm.b.ANONYMOUS || (0, xm.b)(Am)) && !(0, Bm.e)(Bm.d.get("gameState"))
-     }
- 
-     function Rm(mm, Hm) {
-       let {
-         unread: Um,
-         pageAccountId: dm,
-         backup: xm
-       } = Hm;
-       (0, Am.logClientLineFromEveryPage)("guest_backup_conflict", {
- ... (6 more removed lines; see GitHub link above)
+     const gm = nm([0, 0, 0], [0, 0, 0], .07),
+       Ym = (0, Xm.e)((0, am.b)(gm), "mobIdle"),
+       cm = nm([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       Km = nm([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       ym = (0, Xm.e)((0, am.b)(cm), "gunReady"),
+       em = (0, Xm.e)((0, am.b)(Km), "gunAimed")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/328.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/328.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81)

#### 1. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L4-L9` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/328.js#L4-L7) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/328.js#L4-L9)

```diff
-   44886: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       reportLowDroppedToClassic: () => am,
-       reportShaderPackCouldntRun: () => hm,
-       reportShaderPackFailedInGame: () => bm,
-       reportShaderPackSession: () => km
+   42552: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Xm,
+       h: () => Om
```

#### 2. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L11-L59` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L9-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/328.js#L9-L15) · [Before (L11-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/328.js#L11-L59)

```diff
-     var dm = Um(454),
-       xm = Um(906),
-       Am = Um(1976),
-       Dm = Um(2483),
-       Bm = Um(1988),
-       Pm = Um(43027),
-       Lm = Um(1197),
-       Fm = Um(43023);
- 
-     function hm(mm) {
-       (0, Dm.reportClientError)("matchmake_failed", mm, dm.n[dm.n.SHADER_PACK])
-     }
- 
-     function bm() {
-       hm("shaderPack:failedToCompile"), Fm.shaderPackPage.loadActivePreset().then((async mm => {
-         if (null !== mm && void 0 !== mm && mm.presetCopy) {
- ... (33 more removed lines; see GitHub link above)
+     const am = new WeakMap;
+ 
+     function Xm(mm, xm) {
+       return am.set(mm, xm), mm
+     }
+ 
+     function Om(mm) {
```

#### 3. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L61-L69` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/328.js#L17) · [Before (L61-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/328.js#L61-L69)

```diff
-       const dm = null === (Um = await Fm.shaderPackPage.preload()) || void 0 === Um ? void 0 : Um.listing,
-         Dm = (0, Pm.d)();
-       dm && null !== Dm && await Bm.d.reportShaderPackSession(mm, {
-         packId: dm.packId,
-         sourceHash: dm.sourceHash,
-         game: (0, Am.g)(Hm, xm.H, "other"),
-         playSessionId: Dm,
-         visitSessionId: (0, Lm.f)()
-       })
+       return null !== (xm = am.get(mm)) && void 0 !== xm ? xm : null
```

#### 4. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L72` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/328.js#L20) · [Before (L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/328.js#L72)

```diff
-   43027: (mm, Hm, Um) => {
+   42556: (mm, xm, Qm) => {
```

#### 5. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L74-L77` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/328.js#L22) · [Before (L74-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/328.js#L74-L77)

```diff
-       d: () => bm,
-       f: () => Fm,
-       h: () => am,
-       k: () => hm
+       b: () => gm
```

#### 6. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L79-L113` → after: `L24-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L24-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/328.js#L24-L197) · [Before (L79-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/328.js#L79-L113)

```diff
-     var dm = Um(151),
-       xm = Um(1111),
-       Am = Um(1200),
-       Dm = Um(25);
-     const Bm = {
-         idStorageKey: "playSessionId",
-         lastActivityStorageKey: "playSessionLastActivityMs",
-         expiryMs: 3e5
-       },
-       Pm = "playSessionGameNameWithVariation",
-       Lm = "wasMatchmakePlayer";
- 
-     function Fm() {
-       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dm.i;
-       (0, Am.f)(mm, Bm)
-     }
- ... (19 more removed lines; see GitHub link above)
+     let am = function(mm) {
+         return mm[mm.Linear = 0] = "Linear", mm[mm.CatmullRomSpline = 1] = "CatmullRomSpline", mm
+       }({}),
+       Xm = function(mm) {
+         return mm[mm.NoLoop = 0] = "NoLoop", mm[mm.LoopOnLastFrame = 1] = "LoopOnLastFrame", mm[mm.HoldOnLastFrame = 2] = "HoldOnLastFrame", mm
+       }({});
+     var Om = Qm(135),
+       nm = Qm(2651);
+ 
+     function gm(mm) {
+       if ("Um" in mm) return om.createAnimationScript(mm);
+       return new cm(mm).createAnimationScript()
+     }
+     class Ym {
+       createAnimationScript(mm) {
+         const {
+ ... (158 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L115-L126` → after: `L199-L316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L199-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/328.js#L199-L316) · [Before (L115-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/328.js#L115-L126)

```diff
-       let bm;
-       return bm = null !== Um && null !== Fm && (0, Am.e)(Hm, Bm) && function(mm, Hm, Um) {
-           const xm = (0, dm.Db)(mm),
-             Am = (0, dm.Db)(Hm),
-             Dm = (0, dm.xb)(mm),
-             Bm = (0, dm.xb)(Hm);
-           return !(xm !== Am || !Um) || xm === Am && Dm === Bm
-         }(Fm, mm, hm) ? Um : (0, xm.e)(), (0, Am.h)(Hm, Bm, bm), Hm.setItem(Pm, mm),
-         function() {
-           (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dm.i).removeItem(Lm)
-         }(Hm), bm
-     }
+         const Om = [];
+         for (let cm = 0; cm < Xm.length; cm++) {
+           var nm, gm, Ym;
+           const mm = Xm[cm],
+             xm = null !== (nm = Xm[cm - 1]) && void 0 !== nm ? nm : mm,
+             am = null !== (gm = Xm[cm + 1]) && void 0 !== gm ? gm : mm,
+             Km = null !== (Ym = Xm[cm + 2]) && void 0 !== Ym ? Ym : am;
+           Om.push({
+             ...mm,
+             ...Qm(xm.post, xm.timeFraction, mm.post, mm.timeFraction, am.pre, am.timeFraction, Km.pre, Km.timeFraction)
+           })
+         }
+         return Om
+       }
+       createAnimationFrameWithoutPrecomputes(mm, xm, Qm) {
+         let am, Xm, Om = null;
+ ... (102 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/329.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/329.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab)

#### 1. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L4-L138` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/329.js#L4-L6) · [Before (L4-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/329.js#L4-L138)

```diff
-   54940: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       CLASSIC_MAX_PLAYERS: () => zm.e,
-       DOCS_AGENT_PART_CHARS: () => SH.e,
-       DOCS_LLMS_FULL_TXT_PATH: () => SH.f,
-       DOCS_LLMS_TXT_PATH: () => SH.g,
-       DOCS_LLMS_TXT_URL: () => SH.i,
-       DOCS_SLUG_PATTERN: () => SH.j,
-       ROOT_LLMS_TXT_PATH: () => SH.n,
-       allGamemodeSettings: () => dm.b,
-       arcadeModeStaticConfig: () => lm.b,
-       arenaStaticConfig: () => PH,
-       backroomsStaticConfig: () => BH.b,
-       battleBoxStaticConfig: () => bH,
-       bedwarsStaticConfig: () => Cm.b,
-       bloxdAggregatorConfig: () => Pm.e,
- ... (119 more removed lines; see GitHub link above)
+   42565: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       settleGuestBackupConflict: () => Fm
```

#### 2. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L140-L421` → after: `L8-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L8-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/329.js#L8-L57) · [Before (L140-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/329.js#L140-L421)

```diff
-     var dm = Um(121),
-       xm = Um(1279),
-       Am = Um(43047),
-       Dm = Um(1291),
-       Bm = Um(1306),
-       Pm = Um(1288),
-       Lm = Um(1272),
-       Fm = Um(1285),
-       hm = Um(1263),
-       bm = Um(1257),
-       am = Um(497),
-       km = Um(526),
-       Rm = Um(503),
-       lm = Um(507),
-       Im = Um(512),
-       Nm = Um(518),
- ... (266 more removed lines; see GitHub link above)
+     var am = Qm(1165),
+       Xm = Qm(2632),
+       Om = Qm(1595),
+       nm = Qm(2361),
+       gm = Qm(16),
+       Ym = Qm(3077),
+       cm = Qm(1485),
+       Km = Qm(1102),
+       ym = Qm(1397),
+       em = Qm(3097);
+     async function Fm() {
+       try {
+         await nm.d;
+         const xm = await ym.userContextManager.getCurrentUserContext(),
+           Qm = Km.c.heldConflict();
+         if (null === Qm) return;
+ ... (34 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L424-L425` → after: `L60-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L60-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/329.js#L60-L65) · [Before (L424-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/329.js#L424-L425)

```diff
-     function nH(mm) {
-       return mm.map((mm => `<p>${(0,jH.g)(mm)}</p>`)).join("")
+     function bm(mm, xm) {
+       let {
+         whamm: Qm,
+         type: Om
+       } = mm;
+       return Qm === xm.pageAccountId && null !== Om && (Om === am.b.ANONYMOUS || (0, Xm.e)(Om)) && !(0, gm.i)(gm.e.get("gameState"))
```

#### 4. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L428-L469` → after: `L68-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L68-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/329.js#L68-L79) · [Before (L428-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/329.js#L428-L469)

```diff
-     function oH(mm) {
-       return `<ul>${mm.map((mm=>`<li>${mm}</li>`)).join("")}</ul>`
-     }
- 
-     function zH(mm) {
-       return oH(mm.map(jH.g))
-     }
- 
-     function JH(mm, Hm) {
-       return oH(mm.similarGames.map((mm => {
-         var Um, xm;
-         const Am = null !== (Um = null === (xm = ZH.b[mm]) || void 0 === xm ? void 0 : xm.name) && void 0 !== Um ? Um : Hm(dm.b[mm].title);
-         return `<a href="${(0,jH.g)((0,jH.z)(mm))}">${(0,jH.g)(Am)}</a>`
-       })))
-     }
-     async function uH(mm, Hm) {
- ... (26 more removed lines; see GitHub link above)
+     function Vm(mm, xm) {
+       let {
+         unread: Qm,
+         pageAccountId: am,
+         backup: Xm
+       } = xm;
+       (0, Om.logClientLineFromEveryPage)("guest_backup_conflict", {
+         outcome: mm,
+         unread: Qm ? "1" : "0",
+         page: am,
+         backup: Xm.accountId
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/330.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/330.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2)

#### 1. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/330.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/330.js#L4)

```diff
-   44063: (mm, Hm, Um) => {
+   44522: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/330.js#L6-L9) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/330.js#L6)

```diff
-       default: () => fm
+       reportLowDroppedToClassic: () => Fm,
+       reportShaderPackCouldntRun: () => ym,
+       reportShaderPackFailedInGame: () => em,
+       reportShaderPackSession: () => bm
```

#### 3. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L8-L66` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L11-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/330.js#L11-L18) · [Before (L8-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/330.js#L8-L66)

```diff
-     Um(10243);
-     var dm = Um(50),
-       xm = Um(44070),
-       Am = Um(44318),
-       Dm = Um(44453),
-       Bm = Um(44478),
-       Pm = Um(44484),
-       Lm = Um(44561),
-       Fm = Um(44564),
-       hm = Um(44568),
-       bm = Um(44611),
-       am = (Um(44619), Um(780)),
-       km = Um(911),
-       Rm = Um(1471),
-       lm = Um(14),
-       Im = Um(6308),
- ... (43 more removed lines; see GitHub link above)
+     var am = Qm(433),
+       Xm = Qm(896),
+       Om = Qm(1985),
+       nm = Qm(2469),
+       gm = Qm(1994),
+       Ym = Qm(42596),
+       cm = Qm(1189),
+       Km = Qm(42585);
```

#### 4. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L69-L249` → after: `L21-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L21-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/330.js#L21-L35) · [Before (L69-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/330.js#L69-L249)

```diff
-       let {
-         heatmap: Hm,
-         scale: Um,
-         fullyOpaqueFrom: om,
-         bounds: em,
-         fitBounds: Sm,
-         schematic: rm,
-         controls: gm,
-         onStepTime: ym,
-         onShowAllTime: Em,
-         onTogglePlaying: Vm,
-         getReadout: Om = null
-       } = mm;
-       const {
-         t: fm
-       } = (0, Rm.I)(), {
- ... (165 more removed lines; see GitHub link above)
+       (0, nm.reportClientError)("matchmake_failed", mm, am.k[am.k.SHADER_PACK])
+     }
+ 
+     function em() {
+       ym("shaderPack:failedToCompile"), Km.shaderPackPage.loadActivePreset().then((async mm => {
+         if (null !== mm && void 0 !== mm && mm.presetCopy) {
+           const {
+             turnOffFailedPreset: xm
+           } = await Qm.e(203).then((() => Qm(11086)));
+           await xm(mm.presetCopy)
+         } else if (null !== mm && void 0 !== mm && mm.fromTestArm) {
+           const {
+             noteShaderPackPresetV2LowFailed: mm
+           } = await Promise.resolve().then((() => Qm(6511)));
+           mm()
```

#### 5. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L251-L255` → after: `L37-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L37-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/330.js#L37-L53) · [Before (L251-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/330.js#L251-L255)

```diff
-         return hH.current = Hm, Hm.engine.runRenderLoop((() => {
-           const mm = Hm.camera;
-           mm.fov !== Hm.targetFieldOfView && (mm.fov += (Hm.targetFieldOfView - mm.fov) * (mm.fov > Hm.targetFieldOfView ? .3 : .2), Math.abs(Hm.targetFieldOfView - mm.fov) < 5e-4 && (mm.fov = Hm.targetFieldOfView), Hm.needsRender = !0), Hm.needsRender && (Hm.xx.render(), Hm.need … [truncated]
-         })), () => {
-           hH.current = null, Hm.engine.dispose()
+       })).catch((mm => {
+         console.error("Failed to turn off the shader pack preset", mm)
+       }))
+     }
+ 
+     function Fm() {
+       ym("shaderPack:lowDroppedToClassic"), Km.shaderPackPage.loadActivePreset().then((async mm => {
+         if (null !== mm && void 0 !== mm && mm.presetCopy) {
+           const {
+             turnOffFailedPreset: xm
+           } = await Qm.e(203).then((() => Qm(11086)));
+           await xm(mm.presetCopy)
+         } else if (null !== mm && void 0 !== mm && mm.fromTestArm) {
+           const {
+             noteShaderPackPresetV2LowDroppedOnGl: mm
+           } = await Promise.resolve().then((() => Qm(6511)));
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L257-L447` → after: `L55-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L55-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/330.js#L55-L68) · [Before (L257-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/330.js#L257-L447)

```diff
-       }), []), (0, dm.useEffect)((() => {
-         const mm = FH.current;
-         if (!mm) return;
-         const Hm = () => {
-             sH.current = !1, lH(document.pointerLockElement === mm)
-           },
-           Um = () => {
-             sH.current && (sH.current = !1, NH(!1))
-           },
-           dm = Hm => {
-             const Um = !SH.current.canLock && document.activeElement === mm && 0 !== (1 & Hm.buttons);
-             if (document.pointerLockElement !== mm && !Um) return;
-             const dm = SH.current.mouseSensitivity * Qm.h;
-             tH((mm => function(mm, Hm, Um) {
-               const dm = 2 * Math.PI;
-               return {
- ... (175 more removed lines; see GitHub link above)
+       })).catch((mm => {
+         console.error("Failed to turn off the Low WebGL2 dropped", mm)
+       }))
+     }
+     async function bm(mm, xm) {
+       var Qm;
+       const am = null === (Qm = await Km.shaderPackPage.preload()) || void 0 === Qm ? void 0 : Qm.listing,
+         nm = (0, Ym.e)();
+       am && null !== nm && await gm.b.reportShaderPackSession(mm, {
+         packId: am.packId,
+         sourceHash: am.sourceHash,
+         game: (0, Om.i)(xm, Xm.K, "other"),
+         playSessionId: nm,
+         visitSessionId: (0, cm.g)()
```

#### 7. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L452-L772` → after: `L106-L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L106-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/330.js#L106-L125) · [Before (L452-L772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/330.js#L452-L772)

```diff
-       let {
-         heading: Hm,
-         pitch: Um,
-         onViewFrom: xm,
-         onTurn: Am,
-         onFlip: Dm
-       } = mm;
-       const {
-         t: Bm
-       } = (0, Rm.I)(), Pm = (0, dm.useRef)(null), Lm = HH({
-         heading: Hm,
-         pitch: Um
-       }), Fm = UH(Hm), hm = FH(Lm, Fm), bm = ym + Em + 2, am = gm.flatMap((mm => [1, -1].map((Hm => {
-         const Um = PH(mm.direction, Hm);
-         return {
-           ...mm,
- ... (305 more removed lines; see GitHub link above)
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nm.i;
+       const Qm = (0, Om.c)(xm, gm),
+         Km = function(mm) {
+           const xm = mm.getItem(Ym);
+           return "string" !== typeof xm ? null : xm
+         }(xm),
+         ym = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i).getItem(cm)
+         }(xm);
+       let em;
+       return em = null !== Qm && null !== Km && (0, Om.e)(xm, gm) && function(mm, xm, Qm) {
+           const Xm = (0, am.qb)(mm),
+             Om = (0, am.qb)(xm),
+             nm = (0, am.ob)(mm),
+             gm = (0, am.ob)(xm);
+           return !(Xm !== Om || !Qm) || Xm === Om && nm === gm
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/331.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/331.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430)

#### 1. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L4-L178` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L4) · [Before (L4-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/331.js#L4-L178)

```diff
-   44798: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => dm,
-       d: () => xm
-     });
-     const dm = "The world isn't loaded, so no blocks can be seen.",
-       xm = "The world isn't loaded, so nothing in it can be seen."
-   },
-   43411: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Km,
-       f: () => Mm
-     });
-     var dm = Um(4781),
-       xm = Um(1934),
-       Am = Um(50),
- ... (159 more removed lines; see GitHub link above)
+   54674: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L180` → after: `L6-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L6-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L6-L138) · [Before (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/331.js#L180)

```diff
-       startWasmPadGameplay: () => OH
+       CLASSIC_MAX_PLAYERS: () => Um.e,
+       DOCS_AGENT_PART_CHARS: () => Bx.e,
+       DOCS_LLMS_FULL_TXT_PATH: () => Bx.i,
+       DOCS_LLMS_TXT_PATH: () => Bx.j,
+       DOCS_LLMS_TXT_URL: () => Bx.m,
+       DOCS_SLUG_PATTERN: () => Bx.p,
+       ROOT_LLMS_TXT_PATH: () => Bx.t,
+       allGamemodeSettings: () => am.c,
+       arcadeModeStaticConfig: () => Dm.c,
+       arenaStaticConfig: () => Yx,
+       backroomsStaticConfig: () => gx.e,
+       battleBoxStaticConfig: () => yx,
+       bedwarsStaticConfig: () => Gm.b,
+       bloxdAggregatorConfig: () => Ym.d,
+       bloxdPreprodAggregatorConfig: () => cm.e,
+       bloxdStagingAggregatorConfig: () => Km.c,
+ ... (117 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L182-L242` → after: `L140-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L140-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L140-L195) · [Before (L182-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/331.js#L182-L242)

```diff
-     var dm = Um(13764);
-     var xm = Um(17),
-       Am = Um(13655),
-       Dm = Um(13666),
-       Bm = Um(13023),
-       Pm = Um(13063),
-       Lm = Um(13035),
-       Fm = Um(12994);
-     class hm {
-       constructor() {
-         this.fullTiltSinceMs = null
-       }
-       update(mm, Hm, Um) {
-         const dm = (0, Fm.i)(mm, Hm.lookDeadzone);
-         if (Math.hypot(dm.x, dm.y) < .9 || Math.abs(dm.x) < Math.abs(dm.y)) return this.fullTiltSinceMs = null, 1;
-         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = Um);
- ... (45 more removed lines; see GitHub link above)
+     var am = Qm(110),
+       Xm = Qm(1295),
+       Om = Qm(42615),
+       nm = Qm(1312),
+       gm = Qm(1330),
+       Ym = Qm(1303),
+       cm = Qm(1288),
+       Km = Qm(1299),
+       ym = Qm(1282),
+       em = Qm(1274),
+       Fm = Qm(470),
+       bm = Qm(493),
+       Vm = Qm(472),
+       Dm = Qm(476),
+       um = Qm(483),
+       Pm = Qm(487),
+ ... (40 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L244-L246` → after: `L197-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L197-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L197-L207) · [Before (L244-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/331.js#L244-L246)

```diff
-         emoteWheel: Am.e,
-         quickChatWheel: pm.b,
-         actionWheel: Mm.p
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

#### 5. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L248-L291` → after: `L209-L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L209-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L209-L221) · [Before (L248-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/331.js#L248-L291)

```diff
-       Qm = Object.keys(Km),
-       qm = "dead",
-       cm = mm => (0, km.t)().includes(mm),
-       Xm = [{
-         isOpen: Am.g,
-         openButton: () => (0, Bm.g)("emoteWheel"),
-         aim: mm => {
-           xm.l.Oh("emoteWheelPadAim", mm)
-         },
-         commit: mm => {
-           xm.l.Oh("requestEmoteWheelPadCommit", mm)
-         },
-         close: () => {
-           xm.l.Oh("requestEmoteWheelClose")
-         }
-       }, {
- ... (28 more removed lines; see GitHub link above)
+       vx = {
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

#### 6. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L293-L343` → after: `L223-L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L223-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L223-L232) · [Before (L293-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/331.js#L293-L343)

```diff
-       jm = mm => (0, Bm.H)(mm.openButton()),
-       Zm = (mm, Hm) => !(0, Fm.B)(mm.frame.values, Hm);
-     var Cm = Um(14),
-       nm = Um(2179),
-       om = Um(7272),
-       zm = Um(13564),
-       Jm = Um(13071),
-       um = Um(1867),
-       Tm = Um(2321),
-       em = Um(13519),
-       Sm = Um(13677),
-       rm = Um(2704),
-       gm = Um(13610),
-       ym = Um(13606),
-       Em = Um(13573);
-     class Vm {
- ... (35 more removed lines; see GitHub link above)
+       cx = {
+         type: "Arena",
+         title: "Walls",
+         description: "Prepare with your team before the walls comes down and you need to fight to the death!",
+         smallPicture: "wallsThumbnail2",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 7. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L473-L474` → after: `L235-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L235-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L235-L251) · [Before (L473-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/331.js#L473-L474)

```diff
-         running: !1,
-         latchedAtMs: -1 / 0
+         type: "Arena",
+         title: "Dodge Bow",
+         description: "Runners use speed and cover to survive until the timer ends. Hunters use bows, trying to eliminate all runners before time runs out.",
+         smallPicture: "image-c",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         firebaseConfig: {
+           apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+           projectId: "bloxd-ee1aa",
+           storageBucket: "bloxd-ee1aa.appspot.com",
+           messagingSenderId: "758847442742",
+           appId: "1:758847442742:web:65e726de81c0cd0bf02d97",
+           measurementId: "G-KYV287K7XD"
+         },
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L476-L713` → after: `L253-L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L253-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L253-L271) · [Before (L476-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/331.js#L476-L713)

```diff
-       kH = mm => {
-         const Hm = {
-           x: 0,
-           y: 0,
-           magnitude: 0,
-           headingOffset: 0,
-           jumpHeld: !1,
-           jumpPressed: !1,
-           running: !1,
-           sprintHeld: !1
-         };
-         let Um = aH;
-         const Am = new UH,
-           Dm = xm.l.subscribe("appManagerUpdated|activeInputDevice", (Hm => {
-             mm.deviceChanged(Hm)
-           }));
- ... (222 more removed lines; see GitHub link above)
+       yx = {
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
+           countdownToTime: new Date("2025-08-18T13:30:00Z")
+         },
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L724-L725` → after: `L274-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L274-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L274-L285) · [Before (L724-L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/331.js#L724-L725)

```diff
-         SpecialAction1: vH("SpecialAction1"),
-         SpecialAction2: vH("SpecialAction2")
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
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 10. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L727-L728` → after: `L287-L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L287-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L287-L296) · [Before (L727-L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/331.js#L727-L728)

```diff
-       uH = (mm, Hm) => {
-         (0, qH.k)(NH.ib.PadAction, mm, 0, 0, (0, qH.j)(Hm, performance.now()))
+       Fx = {
+         type: "Shooting",
+         title: "Defusal",
+         description: "Defuse or detonate the spike!",
+         smallPicture: "thumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 11. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L730-L731` → after: `L298-L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L298-L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L298-L306) · [Before (L730-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/331.js#L730-L731)

```diff
-       TH = mm => {
-         uH(mm, IH.id.Down)
+       bx = {
+         type: "Arena",
+         title: "Capture the Flag",
+         description: "Classic 'Capture the Flag' with kits.",
+         smallPicture: "ctf",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: []
```

#### 12. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L733-L734` → after: `L308-L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L308-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L308-L325) · [Before (L733-L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/331.js#L733-L734)

```diff
-       eH = mm => {
-         uH(mm, 0)
+       Vx = {
+         type: "Arena",
+         title: "Conqueror",
+         description: "Make tactical choices to conquer your enemies!",
+         smallPicture: "duos_combined_pic",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         firebaseConfig: {
+           apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+           projectId: "bloxd-ee1aa",
+           storageBucket: "bloxd-ee1aa.appspot.com",
+           messagingSenderId: "758847442742",
+           appId: "1:758847442742:web:c3d095738f8bde05f02d97",
+           measurementId: "G-SCYFMGGGEW"
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L736-L737` → after: `L327-L338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L327-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L327-L338) · [Before (L736-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/331.js#L736-L737)

```diff
-       SH = mm => {
-         TH(mm), eH(mm)
+       Dx = {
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
```

#### 14. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L739-L741` → after: `L340-L349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L340-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L340-L349) · [Before (L739-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/331.js#L739-L741)

```diff
-       rH = () => {
-         const mm = (0, MH.h)();
-         return null !== mm && void 0 !== mm && mm.isCoreRunning ? mm : null
+       ux = {
+         type: "Survival",
+         title: "Survival Royale",
+         description: "Fortnite but way better ofc ;)",
+         smallPicture: "survivalRoyale",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 15. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L743-L765` → after: `L351-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L351-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L351-L366) · [Before (L743-L765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/331.js#L743-L765)

```diff
-       gH = mm => IH.x.playerFlags(mm.api.apiView, 0),
-       yH = mm => null !== mm && IH.x.targetBlockId(mm.api.apiView, 0) !== IH.Sc,
-       EH = () => {
-         const mm = (0, dm.d)(),
-           Hm = new hm;
-         let Um = !1;
-         const xm = (mm, Hm) => {
-             (0, qH.k)(NH.ib.PadLook, IH.nd.Rate, mm, Hm, 0)
-           },
-           Am = () => {
-             Um = !1, Hm.reset(), xm(0, 0)
-           };
-         return {
-           update: (dm, Am, Dm) => {
-             Um || (mm.discardPending(), Um = !0);
-             const Bm = bm(Hm, dm, Am, Dm, performance.now());
- ... (7 more removed lines; see GitHub link above)
+       Px = {
+         type: "Parkour",
+         title: "Parkour Builder",
+         description: "Race through a parkour map with a twist - each round, you get to add a new block to the course!",
+         smallPicture: "uchThumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         visibleBetweenDates: {
+           startDate: new Date("2025-10-24T14:00:00Z"),
+           endDate: new Date("2025-10-25T14:00:00Z")
+         },
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 16. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L767-L769` → after: `L368-L377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L368-L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L368-L377) · [Before (L767-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/331.js#L767-L769)

```diff
-       VH = () => {
-         const mm = rH();
-         return null !== mm && 0 !== (gH(mm) & IH.sd.PadSneakToggled)
+       tx = {
+         type: "Arena",
+         title: "The Pit",
+         description: "Jump in the pit, beat everyone else!",
+         smallPicture: "thePitThumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 17. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L771-L891` → after: `L379-L390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L379-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L379-L390) · [Before (L771-L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/331.js#L771-L891)

```diff
-       WH = () => {
-         const mm = (mm => {
-           const Hm = mm => function() {
-             return (0, QH.e)(), mm(...arguments)
-           };
-           return {
-             primaryFireDown: Hm((mm => (uH(XH, IH.id.Down | (mm ? IH.id.Repeat : 0)), 0))),
-             primaryFireUp: Hm((() => {
-               eH(XH)
-             })),
-             altFireDown: Hm((() => (TH(tH), 0))),
-             altFireUp: Hm((() => {
-               eH(tH)
-             })),
-             jumpDown: Hm((() => {
-               SH(ZH)
- ... (105 more removed lines; see GitHub link above)
+       Jx = {
+         type: "Racing",
+         title: "Rush Racing",
+         description: "Compete against other players in a fast-paced racing game!",
+         smallPicture: "racing_thumbnail_compressed",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 18. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L950-L1079` → after: `L393-L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L393-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L393-L407) · [Before (L950-L1079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/331.js#L950-L1079)

```diff
-         states: {
-           health: Am({
-             health: null,
-             maxHealth: null,
-             shield: null,
-             maxShield: null
-           }),
-           inventory: Am({
-             player: [],
-             chestOrCreative: [],
-             chest: null,
-             creative: !1,
-             selectedSlot: 0,
-             freeSlots: 0
-           }),
-           hotbar: Am({
- ... (114 more removed lines; see GitHub link above)
+         title: "Prison",
+         type: "Roleplay",
+         description: "Survive in maximum security prison!",
+         smallPicture: "prison_thumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         firebaseConfig: {
+           apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+           projectId: "bloxd-ee1aa",
+           storageBucket: "bloxd-ee1aa.appspot.com",
+           messagingSenderId: "758847442742",
+           appId: "1:758847442742:web:bd6d1461bd147389f02d97",
+           measurementId: "G-3NHZG8TJSS"
```

#### 19. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1081-L1376` → after: `L409-L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L409-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L409-L418) · [Before (L1081-L1376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/331.js#L1081-L1376)

```diff
-         commands: {
-           selectHotbarSlot: Dm,
-           removeInventoryItem: () => !1,
-           swapInventorySlots: () => !1,
-           moveInventoryItem: () => !1,
-           quickMoveInventoryItem: () => null,
-           closeChest: Dm,
-           setInventoryOpen: Dm,
-           changeIronChestPasskey: Dm,
-           dragReplayCamera: Dm,
-           applyTemporaryThirdPerson: Dm,
-           holdEmoteWheel: Dm,
-           recordFlyingMiddleText: Dm,
-           focusCrafting: Dm,
-           craftRecipe: () => ({
-             gP: 0,
- ... (280 more removed lines; see GitHub link above)
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+       };
+     var Zx = Qm(2070),
+       kx = Qm(2079),
+       ox = Qm(7159),
+       Sx = Qm(7162),
+       Tx = Qm(2077),
+       rx = Qm(6030),
+       dx = Qm(2042),
+       sx = Qm(2093);
```

#### 20. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1378-L1380` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L420-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L420-L421) · [Before (L1378-L1380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/331.js#L1378-L1380)

```diff
-     function nm(mm) {
-       return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Dm(Hm.gh)];
-       var Hm
+     function Gx(mm, xm, Qm) {
+       return `<${mm}><h2>${(0,dx.e)(xm)}</h2>${Qm}</${mm}>`
```

#### 21. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1384-L1387` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L425) · [Before (L1384-L1387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/331.js#L1384-L1387)

```diff
-       return (Fm ??= (0, dm.d)().map((mm => mm.name)), Fm).map((Hm => {
-         return "string" === typeof(Um = mm[Hm]) ? Dm(Um) : Am(Um, Lm);
-         var Um
-       }))
+       return mm.map((mm => `<p>${(0,dx.e)(mm)}</p>`)).join("")
```

#### 22. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1391` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L429) · [Before (L1391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/331.js#L1391)

```diff
-       return Dm(mm)
+       return `<ul>${mm.map((mm=>`<li>${mm}</li>`)).join("")}</ul>`
```

#### 23. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1394-L1396` → after: `L432-L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L432-L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L432-L433) · [Before (L1394-L1396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/331.js#L1394-L1396)

```diff
-     function Jm(mm) {
-       return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Dm(Hm.aB), Dm(Hm.kB)];
-       var Hm
+     function Ux(mm) {
+       return hx(mm.map(dx.e))
```

#### 24. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1399-L1401` → after: `L436-L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L436-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L436-L441) · [Before (L1399-L1401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/331.js#L1399-L1401)

```diff
-     function um(mm) {
-       return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Dm(Hm.JB), Hm.accepted, Hm.uB];
-       var Hm
+     function Nx(mm, xm) {
+       return hx(mm.similarGames.map((mm => {
+         var Qm, Xm;
+         const Om = null !== (Qm = null === (Xm = sx.b[mm]) || void 0 === Xm ? void 0 : Xm.name) && void 0 !== Qm ? Qm : xm(am.c[mm].title);
+         return `<a href="${(0,dx.e)((0,dx.w)(mm))}">${(0,dx.e)(Om)}</a>`
+       })))
```

#### 25. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1403-L1406` → after: `L443-L455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L443-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L443-L455) · [Before (L1403-L1406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/331.js#L1403-L1406)

```diff
- 
-     function Tm(mm) {
-       return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Hm.RB, Hm.lB, Hm.IB];
-       var Hm
+     async function wx(mm, xm) {
+       const Qm = (0, dx.z)(mm);
+       if (!Qm) return null;
+       const am = await (0, sx.g)(Qm),
+         Xm = (0, sx.c)(am),
+         Om = am.faq.map((mm => {
+           let {
+             question: xm,
+             answer: Qm
+           } = mm;
+           return `<h3>${(0,dx.e)(xm)}</h3><p>${(0,dx.e)(Qm)}</p>`
+         })).join("");
+       return `<main style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"><article>${[`<header><h1>${(0,dx.e)(am.name)}</h1><p>${(0,dx.e)(am.description)}</p></header>`,Gx("section",Xm.whatIs,fx(am.whatIs)),Gx("section",Xm.howToPlay,fx(am.howToPlay)) … [truncated]
```

#### 26. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1409` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L461) · [Before (L1409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/331.js#L1409)

```diff
-   44815: (mm, Hm, Um) => {
+   42615: (mm, xm, Qm) => {
```

#### 27. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1411-L1412` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L463) · [Before (L1411-L1412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/331.js#L1411-L1412)

```diff
-       b: () => dm,
-       f: () => xm
+       e: () => Xm
```

#### 28. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1414` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L465) · [Before (L1414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/331.js#L1414)

```diff
-     const dm = ["creative", "useCreativeInventory"];
+     var am = Qm(110);
```

#### 29. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1417` → after: `L468-L469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L468-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L468-L469) · [Before (L1417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/331.js#L1417)

```diff
-       return Boolean(mm("creative")) || Boolean(mm("useCreativeInventory"))
+       var xm, Qm;
+       return null !== (xm = null === (Qm = (0, am.j)(mm)) || void 0 === Qm ? void 0 : Qm.defaultListedVariation) && void 0 !== xm ? xm : mm
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/332.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/332.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1)

#### 1. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/332.js#L4-L7)

```diff
-   43448: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => ld,
-       ungzip: () => Rd
+   43723: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => zm
```

#### 2. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L11-L348` → after: `L69-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L69-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L69-L101) · [Before (L11-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/332.js#L11-L348)

```diff
-       let Hm = mm.length;
-       for (; --Hm >= 0;) mm[Hm] = 0
-     }
-     const xm = 256,
-       Am = 286,
-       Dm = 30,
-       Bm = 15,
-       Pm = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0]),
-       Lm = new Uint8Array([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13]),
-       Fm = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7]),
-       hm = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
-       bm = new Array(576);
-     dm(bm);
-     const am = new Array(60);
-     dm(am);
-     const km = new Array(512);
- ... (322 more removed lines; see GitHub link above)
+       let {
+         heatmap: xm,
+         scale: Qm,
+         fullyOpaqueFrom: hm,
+         bounds: Em,
+         fitBounds: Bm,
+         schematic: pm,
+         controls: lm,
+         onStepTime: Mm,
+         onShowAllTime: im,
+         onTogglePlaying: Wm,
+         getReadout: qm = null
+       } = mm;
+       const {
+         t: zm
+       } = (0, Vm.A)(), {
+ ... (17 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L351-L379` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L104-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L104-L107) · [Before (L351-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/332.js#L351-L379)

```diff
-         } while ((Hm = hm[Hm & Fm]) > Pm && 0 !== --xm);
-         return Dm <= mm.lookahead ? Dm : mm.lookahead
-       },
-       oH = mm => {
-         const Hm = mm.w_size;
-         let Um, dm, xm, Am, Dm;
-         do {
-           if (Am = mm.window_size - mm.lookahead - mm.strstart, mm.strstart >= Hm + (Hm - sH)) {
-             mm.window.set(mm.window.subarray(Hm, Hm + Hm), 0), mm.match_start -= Hm, mm.strstart -= Hm, mm.block_start -= Hm, dm = mm.hash_size, Um = dm;
-             do {
-               xm = mm.head[--Um], mm.head[Um] = xm >= Hm ? xm - Hm : 0
-             } while (--dm);
-             dm = Hm, Um = dm;
-             do {
-               xm = mm.prev[--Um], mm.prev[Um] = xm >= Hm ? xm - Hm : 0
-             } while (--dm);
- ... (13 more removed lines; see GitHub link above)
+           return {
+             positions: Int32Array.from(Qm),
+             values: Float64Array.from(am),
+             count: am.length
```

#### 4. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L381-L399` → after: `L109-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L109-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L109-L115) · [Before (L381-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/332.js#L381-L399)

```diff
-           if (Um = 0, mm.lookahead >= 3 && (mm.ins_h = vH(mm, mm.ins_h, mm.window[mm.strstart + 3 - 1]), Um = mm.prev[mm.strstart & mm.w_mask] = mm.head[mm.ins_h], mm.head[mm.ins_h] = mm.strstart), 0 !== Um && mm.strstart - Um <= mm.w_size - sH && (mm.match_length = nH(mm, Um)),  … [truncated]
-             if (dm = Ym(mm, mm.strstart - mm.match_start, mm.match_length - 3), mm.lookahead -= mm.match_length, mm.match_length <= mm.max_lazy_match && mm.lookahead >= 3) {
-               mm.match_length--;
-               do {
-                 mm.strstart++, mm.ins_h = vH(mm, mm.ins_h, mm.window[mm.strstart + 3 - 1]), Um = mm.prev[mm.strstart & mm.w_mask] = mm.head[mm.ins_h], mm.head[mm.ins_h] = mm.strstart
-               } while (0 !== --mm.match_length);
-               mm.strstart++
-             } else mm.strstart += mm.match_length, mm.match_length = 0, mm.ins_h = mm.window[mm.strstart], mm.ins_h = vH(mm, mm.ins_h, mm.window[mm.strstart + 1]);
-           else dm = Ym(mm, 0, mm.window[mm.strstart]), mm.lookahead--, mm.strstart++;
-           if (dm && (tH(mm, !1), 0 === mm.strm.avail_out)) return 1
-         }
-         return mm.insert = mm.strstart < 2 ? mm.strstart : 2, Hm === dH ? (tH(mm, !0), 0 === mm.strm.avail_out ? 3 : 4) : mm.last_lit && (tH(mm, !1), 0 === mm.strm.avail_out) ? 1 : 2
-       },
-       JH = (mm, Hm) => {
-         let Um, dm, xm;
-         for (;;) {
- ... (3 more removed lines; see GitHub link above)
+         }(xm, dx)), [xm, dx]),
+         Ux = Sm * nx.cameraFOV / 100,
+         Nx = yx.height > 0 ? yx.width / yx.height : 1,
+         wx = (0, am.useMemo)((() => function(mm, xm) {
+           return {
+             min: [mm.min[0] - xm[0], mm.min[1] - xm[1], mm.min[2] - xm[2]],
+             max: [mm.max[0] - xm[0] + 1, mm.max[1] - xm[1] + 1, mm.max[2] - xm[2] + 1]
```

#### 5. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L401-L452` → after: `L117-L130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L117-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L117-L130) · [Before (L401-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/332.js#L401-L452)

```diff
-           if (Um = 0, mm.lookahead >= 3 && (mm.ins_h = vH(mm, mm.ins_h, mm.window[mm.strstart + 3 - 1]), Um = mm.prev[mm.strstart & mm.w_mask] = mm.head[mm.ins_h], mm.head[mm.ins_h] = mm.strstart), mm.prev_length = mm.match_length, mm.prev_match = mm.match_start, mm.match_length  … [truncated]
-             xm = mm.strstart + mm.lookahead - 3, dm = Ym(mm, mm.strstart - 1 - mm.prev_match, mm.prev_length - 3), mm.lookahead -= mm.prev_length - 1, mm.prev_length -= 2;
-             do {
-               ++mm.strstart <= xm && (mm.ins_h = vH(mm, mm.ins_h, mm.window[mm.strstart + 3 - 1]), Um = mm.prev[mm.strstart & mm.w_mask] = mm.head[mm.ins_h], mm.head[mm.ins_h] = mm.strstart)
-             } while (0 !== --mm.prev_length);
-             if (mm.match_available = 0, mm.match_length = 2, mm.strstart++, dm && (tH(mm, !1), 0 === mm.strm.avail_out)) return 1
-           } else if (mm.match_available) {
-             if (dm = Ym(mm, 0, mm.window[mm.strstart - 1]), dm && tH(mm, !1), mm.strstart++, mm.lookahead--, 0 === mm.strm.avail_out) return 1
-           } else mm.match_available = 1, mm.strstart++, mm.lookahead--
-         }
-         return mm.match_available && (dm = Ym(mm, 0, mm.window[mm.strstart - 1]), mm.match_available = 0), mm.insert = mm.strstart < 2 ? mm.strstart : 2, Hm === dH ? (tH(mm, !0), 0 === mm.strm.avail_out ? 3 : 4) : mm.last_lit && (tH(mm, !1), 0 === mm.strm.avail_out) ? 1 : 2
-       };
- 
-     function uH(mm, Hm, Um, dm, xm) {
-       this.good_length = mm, this.max_lazy = Hm, this.nice_length = Um, this.max_chain = dm, this.func = xm
-     }
- ... (36 more removed lines; see GitHub link above)
+         }(Bm, dx)), [Bm, dx]),
+         Ix = ax(wx, Nx, Ux),
+         Ex = null !== Tx && void 0 !== Tx ? Tx : Ix,
+         Bx = (0, am.useRef)({
+           fittedView: Ix,
+           fieldOfView: Ux,
+           mouseSensitivity: nx.mouseSensitivity,
+           canLock: Dx
+         });
+       Bx.current = {
+         fittedView: Ix,
+         fieldOfView: Ux,
+         mouseSensitivity: nx.mouseSensitivity,
+         canLock: Dx
```

#### 6. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L454-L512` → after: `L132-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L132-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L132-L148) · [Before (L454-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/332.js#L454-L512)

```diff
-     var yH = {
-       deflateInit: (mm, Hm) => gH(mm, Hm, IH, 15, 8, RH),
-       deflateInit2: gH,
-       deflateReset: rH,
-       deflateResetKeep: SH,
-       deflateSetHeader: (mm, Hm) => mm && mm.state ? 2 !== mm.state.wrap ? BH : (mm.state.gzhead = Hm, AH) : BH,
-       deflate: (mm, Hm) => {
-         let Um, dm;
-         if (!mm || !mm.state || Hm > xH || Hm < 0) return mm ? QH(mm, BH) : BH;
-         const xm = mm.state;
-         if (!mm.output || !mm.input && 0 !== mm.avail_in || xm.status === KH && Hm !== dH) return QH(mm, 0 === mm.avail_out ? LH : BH);
-         xm.strm = mm;
-         const Am = xm.last_flush;
-         if (xm.last_flush = Hm, 42 === xm.status)
-           if (2 === xm.wrap) mm.adler = 0, jH(xm, 31), jH(xm, 139), jH(xm, 8), xm.gzhead ? (jH(xm, (xm.gzhead.text ? 1 : 0) + (xm.gzhead.hcrc ? 2 : 0) + (xm.gzhead.extra ? 4 : 0) + (xm.gzhead.name ? 8 : 0) + (xm.gzhead.comment ? 16 : 0)), jH(xm, 255 & xm.gzhead.time), jH(xm, xm.g … [truncated]
-           else {
- ... (43 more removed lines; see GitHub link above)
+       const px = (0, am.useMemo)((() => {
+           if (!Ax) return null;
+           const mm = (mm, Qm, am) => {
+               var Xm, Om, nm;
+               return null !== (Xm = null === (Om = xm.frequencies[mm + dx[0]]) || void 0 === Om || null === (nm = Om[Qm + dx[1]]) || void 0 === nm ? void 0 : nm[am + dx[2]]) && void 0 !== Xm ? Xm : 0
+             },
+             am = function(mm, xm, Qm, am) {
+               let Xm = 0,
+                 Om = 1 / 0;
+               for (const ym of [0, 1, 2]) {
+                 if (0 === xm[ym]) {
+                   if (mm[ym] < 0 || mm[ym] > Qm[ym]) return null;
+                   continue
+                 }
+                 const am = (0 - mm[ym]) / xm[ym],
+                   nm = (Qm[ym] - mm[ym]) / xm[ym];
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L514-L523` → after: `L150-L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L150-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L150-L165) · [Before (L514-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/332.js#L514-L523)

```diff
-               if (mm.match_length = 0, Um = Ym(mm, 0, mm.window[mm.strstart]), mm.lookahead--, mm.strstart++, Um && (tH(mm, !1), 0 === mm.strm.avail_out)) return 1
-             }
-             return mm.insert = 0, Hm === dH ? (tH(mm, !0), 0 === mm.strm.avail_out ? 3 : 4) : mm.last_lit && (tH(mm, !1), 0 === mm.strm.avail_out) ? 1 : 2
-           })(xm, Hm) : xm.strategy === aH ? ((mm, Hm) => {
-             let Um, dm, xm, Am;
-             const Dm = mm.window;
-             for (;;) {
-               if (mm.lookahead <= NH) {
-                 if (oH(mm), mm.lookahead <= NH && Hm === mH) return 1;
-                 if (0 === mm.lookahead) break
+               if (Xm > Om) return null;
+               const nm = [0, 1, 2].map((am => Math.min(Qm[am] - 1, Math.max(0, Math.floor(mm[am] + xm[am] * Xm))))),
+                 gm = [0, 1, 2].map((mm => Math.sign(xm[mm]))),
+                 Ym = [0, 1, 2].map((Qm => {
+                   if (0 === gm[Qm]) return 1 / 0;
+                   return ((gm[Qm] > 0 ? nm[Qm] + 1 : nm[Qm]) - mm[Qm]) / xm[Qm]
+                 })),
+                 cm = [0, 1, 2].map((mm => 0 === gm[mm] ? 1 / 0 : Math.abs(1 / xm[mm])));
+               let Km = null;
+               for (;;) {
+                 const mm = am(nm[0], nm[1], nm[2]);
+                 if (mm >= 1) return nm;
+                 mm > 0 && (Km = [nm[0], nm[1], nm[2]]);
+                 const xm = Ym[0] < Ym[1] ? Ym[0] < Ym[2] ? 0 : 2 : Ym[1] < Ym[2] ? 1 : 2;
+                 if (Ym[xm] > Om) return Km;
+                 if (nm[xm] += gm[xm], Ym[xm] += cm[xm], nm[xm] < 0 || nm[xm] >= Qm[xm]) return Km
```

#### 8. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L525-L528` → after: `L167-L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L167-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L167-L186) · [Before (L525-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/332.js#L525-L528)

```diff
-               if (mm.match_length = 0, mm.lookahead >= 3 && mm.strstart > 0 && (xm = mm.strstart - 1, dm = Dm[xm], dm === Dm[++xm] && dm === Dm[++xm] && dm === Dm[++xm])) {
-                 Am = mm.strstart + NH;
-                 do {} while (dm === Dm[++xm] && dm === Dm[++xm] && dm === Dm[++xm] && dm === Dm[++xm] && dm === Dm[++xm] && dm === Dm[++xm] && dm === Dm[++xm] && dm === Dm[++xm] && xm < Am);
-                 mm.match_length = NH - (Am - xm), mm.match_length > mm.lookahead && (mm.match_length = mm.lookahead)
+             }(Ex.position, xx(Ex), fx, ((xm, am, Xm) => (0, Jm.t)(mm(xm, am, Xm), Qm, hm)));
+           return null === am ? null : {
+             x: am[0] + dx[0],
+             y: am[1] + dx[1],
+             z: am[2] + dx[2],
+             value: mm(am[0], am[1], am[2])
+           }
+         }), [Ax, xm, dx, Ex, fx, Qm, hm]),
+         {
+           keyHandlers: lx
+         } = (0, Am.h)({
+           isEnabled: Ax,
+           claimedKeyCodes: Gm,
+           IU: mm => {
+             rx((xm => function(mm, xm) {
+               const Qm = [Math.sin(mm.heading), 0, Math.cos(mm.heading)],
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L530-L535` → after: `L188-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L188-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L188-L249) · [Before (L530-L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/332.js#L530-L535)

```diff
-               if (mm.match_length >= 3 ? (Um = Ym(mm, 1, mm.match_length - 3), mm.lookahead -= mm.match_length, mm.strstart += mm.match_length, mm.match_length = 0) : (Um = Ym(mm, 0, mm.window[mm.strstart]), mm.lookahead--, mm.strstart++), Um && (tH(mm, !1), 0 === mm.strm.avail_o … [truncated]
-             }
-             return mm.insert = 0, Hm === dH ? (tH(mm, !0), 0 === mm.strm.avail_out ? 3 : 4) : mm.last_lit && (tH(mm, !1), 0 === mm.strm.avail_out) ? 1 : 2
-           })(xm, Hm) : TH[xm.level].func(xm, Hm);
-           if (3 !== Um && 4 !== Um || (xm.status = KH), 1 === Um || 3 === Um) return 0 === mm.avail_out && (xm.last_flush = -1), AH;
-           if (2 === Um && (Hm === HH ? im(xm) : Hm !== xH && (Gm(xm, 0, 0, !1), Hm === UH && (cH(xm.head), 0 === xm.lookahead && (xm.strstart = 0, xm.block_start = 0, xm.insert = 0))), XH(mm), 0 === mm.avail_out)) return xm.last_flush = -1, AH
+             }(null !== xm && void 0 !== xm ? xm : Bx.current.fittedView, mm)))
+           },
+           onZoomChange: kx
+         });
+       (0, am.useEffect)((() => {
+         const mm = cx.current;
+         if (!mm) return;
+         let xm;
+         try {
+           xm = function(mm, xm) {
+             const Qm = new Xm.b(mm, !0, {
+                 stencil: !1
+               }, !0),
+               am = new Om.e(Qm),
+               [Fm, bm, Vm] = Jm.G;
+             am.clearColor = new cm.f(Fm / 255, bm / 255, Vm / 255, 1);
+ ... (46 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L537-L553` → after: `L251-L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L251-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L251-L255) · [Before (L537-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/332.js#L537-L553)

```diff
-         return Hm !== dH ? AH : xm.wrap <= 0 ? DH : (2 === xm.wrap ? (jH(xm, 255 & mm.adler), jH(xm, mm.adler >> 8 & 255), jH(xm, mm.adler >> 16 & 255), jH(xm, mm.adler >> 24 & 255), jH(xm, 255 & mm.total_in), jH(xm, mm.total_in >> 8 & 255), jH(xm, mm.total_in >> 16 & 255), jH(xm … [truncated]
-       },
-       deflateEnd: mm => {
-         if (!mm || !mm.state) return BH;
-         const Hm = mm.state.status;
-         return 42 !== Hm && 69 !== Hm && 73 !== Hm && 91 !== Hm && Hm !== pH && Hm !== MH && Hm !== KH ? QH(mm, BH) : (mm.state = null, Hm === MH ? QH(mm, PH) : AH)
-       },
-       deflateSetDictionary: (mm, Hm) => {
-         let Um = Hm.length;
-         if (!mm || !mm.state) return BH;
-         const dm = mm.state,
-           xm = dm.wrap;
-         if (2 === xm || 1 === xm && 42 !== dm.status || dm.lookahead) return BH;
-         if (1 === xm && (mm.adler = ym(mm.adler, Hm, Um, 0)), dm.wrap = 0, Um >= dm.w_size) {
-           0 === xm && (cH(dm.head), dm.strstart = 0, dm.block_start = 0, dm.insert = 0);
-           let mm = new Uint8Array(dm.w_size);
- ... (1 more removed lines; see GitHub link above)
+         return Kx.current = xm, xm.engine.runRenderLoop((() => {
+           const mm = xm.camera;
+           mm.fov !== xm.targetFieldOfView && (mm.fov += (xm.targetFieldOfView - mm.fov) * (mm.fov > xm.targetFieldOfView ? .3 : .2), Math.abs(xm.targetFieldOfView - mm.fov) < 5e-4 && (mm.fov = xm.targetFieldOfView), xm.needsRender = !0), xm.needsRender && (xm.xx.render(), xm.need … [truncated]
+         })), () => {
+           Kx.current = null, xm.engine.dispose()
```

#### 11. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L555-L564` → after: `L257-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L257-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L257-L280) · [Before (L555-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/332.js#L555-L564)

```diff
-         const Am = mm.avail_in,
-           Dm = mm.next_in,
-           Bm = mm.input;
-         for (mm.avail_in = Um, mm.next_in = 0, mm.input = Hm, oH(dm); dm.lookahead >= 3;) {
-           let mm = dm.strstart,
-             Hm = dm.lookahead - 2;
-           do {
-             dm.ins_h = vH(dm, dm.ins_h, dm.window[mm + 3 - 1]), dm.prev[mm & dm.w_mask] = dm.head[dm.ins_h], dm.head[dm.ins_h] = mm, mm++
-           } while (--Hm);
-           dm.strstart = mm, dm.lookahead = 2, oH(dm)
+       }), []), (0, am.useEffect)((() => {
+         const mm = cx.current;
+         if (!mm) return;
+         const xm = () => {
+             Px.current = !1, Vx(document.pointerLockElement === mm)
+           },
+           Qm = () => {
+             Px.current && (Px.current = !1, ux(!1))
+           },
+           am = xm => {
+             const Qm = !Bx.current.canLock && document.activeElement === mm && 0 !== (1 & xm.buttons);
+             if (document.pointerLockElement !== mm && !Qm) return;
+             const am = Bx.current.mouseSensitivity * km.f;
+             rx((mm => function(mm, xm, Qm) {
+               const am = 2 * Math.PI;
+               return {
+ ... (8 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L566-L577` → after: `L282-L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L282-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L282-L300) · [Before (L566-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/332.js#L566-L577)

```diff
-         return dm.strstart += dm.lookahead, dm.block_start = dm.strstart, dm.insert = dm.lookahead, dm.lookahead = 0, dm.match_length = dm.prev_length = 2, dm.match_available = 0, mm.next_in = Dm, mm.input = Bm, mm.avail_in = Am, dm.wrap = xm, AH
-       },
-       deflateInfo: "pako deflate (from Nodeca project)"
-     };
-     const EH = (mm, Hm) => Object.prototype.hasOwnProperty.call(mm, Hm);
-     var VH = function(mm) {
-         const Hm = Array.prototype.slice.call(arguments, 1);
-         for (; Hm.length;) {
-           const Um = Hm.shift();
-           if (Um) {
-             if ("object" !== typeof Um) throw new TypeError(Um + "must be non-object");
-             for (const Hm in Um) EH(Um, Hm) && (mm[Hm] = Um[Hm])
+       }), []), (0, am.useEffect)((() => {
+         const mm = Kx.current;
+         null !== mm && 0 !== yx.width && 0 !== yx.height && (mm.engine.resize(), mm.needsRender = !0)
+       }), [yx.width, yx.height]), (0, am.useEffect)((() => {
+         const mm = Kx.current;
+         null !== mm && (mm.targetFieldOfView = Ux * (Zx ? Tm : 1))
+       }), [Ux, Zx]), (0, am.useEffect)((() => {
+         const mm = Kx.current;
+         null !== mm && function(mm, xm, Qm, am) {
+           const Xm = [],
+             Om = [],
+             nm = [],
+             gm = [];
+           for (let Ym = 0; Ym < xm.count; Ym++) {
+             const mm = xm.values[Ym],
+               cm = (0, Jm.t)(mm, Qm, am);
+ ... (3 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L581-L588` → after: `L577-L591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L577-L591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L577-L591) · [Before (L581-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/332.js#L581-L588)

```diff
-       },
-       WH = mm => {
-         let Hm = 0;
-         for (let dm = 0, xm = mm.length; dm < xm; dm++) Hm += mm[dm].length;
-         const Um = new Uint8Array(Hm);
-         for (let dm = 0, xm = 0, Am = mm.length; dm < Am; dm++) {
-           let Hm = mm[dm];
-           Um.set(Hm, xm), xm += Hm.length
+       })), Dm = -Xm[1], um = [];
+       for (const cm of Vm) um.push([new Km.c(Fm[0], Dm, cm), new Km.c(Fm[Fm.length - 1], Dm, cm)]);
+       for (const cm of Fm) um.push([new Km.c(cm, Dm, Vm[0]), new Km.c(cm, Dm, Vm[Vm.length - 1])]);
+       const Pm = (0, em.b)("Heatmap3DChunkGrid", {
+         lines: um
+       }, mm.xx);
+       Pm.color = new cm.e(.45, .6, .78), Pm.mw = !1, Pm.isVisible = ym, mm.chunkGrid = Pm, mm.chunkGridCentre = gm, mm.needsRender = !0
+     }
+ 
+     function Rm(mm, xm, Qm, am) {
+       mm.Mw("matrix", function(mm, xm) {
+         const Qm = new Float32Array(16 * xm);
+         for (let am = 0; am < xm; am++) {
+           const xm = 16 * am;
+           Qm[xm] = 1, Qm[xm + 5] = 1, Qm[xm + 10] = 1, Qm[xm + 12] = mm[3 * am], Qm[xm + 13] = mm[3 * am + 1], Qm[xm + 14] = mm[3 * am + 2], Qm[xm + 15] = 1
```

#### 14. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L591-L596` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L594) · [Before (L591-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/332.js#L591-L596)

```diff
-       };
-     let OH = !0;
-     try {
-       String.fromCharCode.apply(null, new Uint8Array(1))
-     } catch (Id) {
-       OH = !1
+       }(xm, am), 16, !0), mm.Mw("color", Qm, 4, !0), mm.isVisible = am > 0
```

#### 15. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L657-L672` → after: `L598-L610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L598-L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L598-L610) · [Before (L657-L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/332.js#L657-L672)

```diff
-       this.options = VH({
-         level: BU,
-         method: LU,
-         Bb: 16384,
-         windowBits: 15,
-         memLevel: 8,
-         strategy: PU
-       }, mm || {});
-       let Hm = this.options;
-       Hm.raw && Hm.windowBits > 0 ? Hm.windowBits = -Hm.windowBits : Hm.gzip && Hm.windowBits > 0 && Hm.windowBits < 16 && (Hm.windowBits += 16), this.err = 0, this.BB = "", this.ended = !1, this.chunks = [], this.strm = new iH, this.strm.avail_out = 0;
-       let Um = yH.deflateInit2(this.strm, Hm.level, Hm.method, Hm.windowBits, Hm.memLevel, Hm.strategy);
-       if (Um !== AU) throw new Error(Wm[Um]);
-       if (Hm.header && yH.deflateSetHeader(this.strm, Hm.header), Hm.dictionary) {
-         let mm;
-         if (mm = "string" === typeof Hm.dictionary ? GH(Hm.dictionary) : "[object ArrayBuffer]" === mU.call(Hm.dictionary) ? new Uint8Array(Hm.dictionary) : Hm.dictionary, Um = yH.deflateSetDictionary(this.strm, mm), Um !== AU) throw new Error(Wm[Um]);
-         this._dict_set = !0
+       const {
+         camera: xm,
+         translucent: Qm
+       } = mm, am = [xm.position.x, xm.position.y, xm.position.z], Xm = mm.translucentSortedFrom;
+       if (null !== Xm && Math.hypot(am[0] - Xm[0], am[1] - Xm[1], am[2] - Xm[2]) < hm) return;
+       mm.translucentSortedFrom = am;
+       const Om = new Float64Array(Qm.count),
+         nm = new Uint32Array(Qm.count);
+       for (let cm = 0; cm < Qm.count; cm++) {
+         const mm = Qm.wG[3 * cm] - am[0],
+           xm = Qm.wG[3 * cm + 1] - am[1],
+           Xm = Qm.wG[3 * cm + 2] - am[2];
+         Om[cm] = mm * mm + xm * xm + Xm * Xm, nm[cm] = cm
```

#### 16. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L677-L679` → after: `L621-L625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L621-L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L621-L625) · [Before (L677-L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/332.js#L677-L679)

```diff
-       const Um = new FU(Hm);
-       if (Um.push(mm, !0), Um.err) throw Um.BB || Wm[Um.err];
-       return Um.result
+       const Qm = (Qm, am, Xm) => new Km.c(0 === Qm ? mm[0] : xm[0], 0 === am ? mm[1] : xm[1], 0 === Xm ? mm[2] : xm[2]),
+         am = [];
+       for (const Xm of [0, 1])
+         for (const mm of [0, 1]) am.push([Qm(0, Xm, mm), Qm(1, Xm, mm)], [Qm(Xm, 0, mm), Qm(Xm, 1, mm)], [Qm(Xm, mm, 0), Qm(Xm, mm, 1)]);
+       return am
```

#### 17. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L681-L790` → after: `L627-L653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L627-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L627-L653) · [Before (L681-L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/332.js#L681-L790)

```diff
-     FU.prototype.push = function(mm, Hm) {
-       const Um = this.strm,
-         dm = this.options.Bb;
-       let xm, Am;
-       if (this.ended) return !1;
-       for (Am = Hm === ~~Hm ? Hm : !0 === Hm ? xU : HU, "string" === typeof mm ? Um.input = GH(mm) : "[object ArrayBuffer]" === mU.call(mm) ? Um.input = new Uint8Array(mm) : Um.input = mm, Um.next_in = 0, Um.avail_in = Um.input.length;;)
-         if (0 === Um.avail_out && (Um.output = new Uint8Array(dm), Um.next_out = 0, Um.avail_out = dm), (Am === UU || Am === dU) && Um.avail_out <= 6) this.onData(Um.output.subarray(0, Um.next_out)), Um.avail_out = 0;
-         else {
-           if (xm = yH.deflate(Um, Am), xm === DU) return Um.next_out > 0 && this.onData(Um.output.subarray(0, Um.next_out)), xm = yH.deflateEnd(this.strm), this.onEnd(xm), this.ended = !0, xm === AU;
-           if (0 !== Um.avail_out) {
-             if (Am > 0 && Um.next_out > 0) this.onData(Um.output.subarray(0, Um.next_out)), Um.avail_out = 0;
-             else if (0 === Um.avail_in) break
-           } else this.onData(Um.output)
-         } return !0
-     }, FU.prototype.onData = function(mm) {
-       this.chunks.push(mm)
- ... (94 more removed lines; see GitHub link above)
+ 
+     function xx(mm) {
+       return [Math.sin(mm.heading) * Math.cos(mm.pitch), -Math.sin(mm.pitch), Math.cos(mm.heading) * Math.cos(mm.pitch)]
+     }
+ 
+     function Qx(mm) {
+       return [Math.cos(mm), 0, -Math.sin(mm)]
+     }
+ 
+     function ax(mm, xm, Qm) {
+       let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
+         heading: Em,
+         pitch: Bm
+       };
+       const Xm = [mm.max[0] - mm.min[0], mm.max[1] - mm.min[1], mm.max[2] - mm.min[2]],
+         Om = xx(am),
+ ... (11 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L792-L845` → after: `L655-L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L655-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L655-L658) · [Before (L792-L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/332.js#L792-L845)

```diff
-           break
-         }
-       } while (Um < dm && xm < Dm);
-       pm = am >> 3, Um -= pm, am -= pm << 3, bm &= (1 << am) - 1, mm.next_in = Um, mm.next_out = xm, mm.avail_in = Um < dm ? dm - Um + 5 : 5 - (Um - dm), mm.avail_out = xm < Dm ? Dm - xm + 257 : 257 - (xm - Dm), Xm.hold = bm, Xm.bits = am
-     };
-     const kU = 15,
-       RU = new Uint16Array([3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0]),
-       lU = new Uint8Array([16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78]),
-       IU = new Uint16Array([1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0]),
-       NU = new Uint8Array([16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64]);
-     var sU = (mm, Hm, Um, dm, xm, Am, Dm, Bm) => {
-       const Pm = Bm.bits;
-       let Lm, Fm, hm, bm, am, km, Rm = 0,
-         lm = 0,
-         Im = 0,
-         Nm = 0,
- ... (38 more removed lines; see GitHub link above)
+       return {
+         position: gx([mm.min[0] + Xm[0] / 2, mm.min[1] + Xm[1] / 2, mm.min[2] + Xm[2] / 2], Yx(Om, -Km * pm)),
+         heading: am.heading,
+         pitch: am.pitch
```

#### 19. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L847-L861` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L660) · [Before (L847-L861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/332.js#L847-L861)

```diff
-       return 0 !== qm && (xm[am + qm] = Rm - Mm << 24 | 64 << 16), Bm.bits = sm, 0
-     };
-     const {
-       Z_FINISH: pU,
-       Z_BLOCK: MU,
-       Z_TREES: KU,
-       Z_OK: QU,
-       Z_STREAM_END: qU,
-       Z_NEED_DICT: cU,
-       Z_STREAM_ERROR: vU,
-       Z_DATA_ERROR: XU,
-       Z_MEM_ERROR: tU,
-       Z_BUF_ERROR: jU,
-       Z_DEFLATED: ZU
-     } = Om, CU = 12, nU = 30, oU = mm => (mm >>> 24 & 255) + (mm >>> 8 & 65280) + ((65280 & mm) << 8) + ((255 & mm) << 24);
+     }
```

#### 20. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L863-L864` → after: `L662-L675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L662-L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L662-L675) · [Before (L863-L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/332.js#L863-L864)

```diff
-     function zU() {
-       this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = … [truncated]
+     function Xx(mm, xm, Qm) {
+       const am = nx(mm),
+         Xm = nx(Qm),
+         Om = gx(mm.position, Yx(xm, -1)),
+         nm = [0, 1, 2].reduce(((mm, xm) => gx(mm, Yx(Xm[xm], vx(Om, am[xm])))), [0, 0, 0]);
+       return {
+         position: gx(xm, nm),
+         heading: Qm.heading,
+         pitch: Qm.pitch
+       }
+     }
+ 
+     function Ox(mm) {
+       return Yx(gx(mm.min, mm.max), .5)
```

#### 21. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1327-L1336` → after: `L679-L681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L679-L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L679-L681) · [Before (L1327-L1336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/332.js#L1327-L1336)

```diff
-       this.options = VH({
-         Bb: 65536,
-         windowBits: 15,
-         to: ""
-       }, mm || {});
-       const Hm = this.options;
-       Hm.raw && Hm.windowBits >= 0 && Hm.windowBits < 16 && (Hm.windowBits = -Hm.windowBits, 0 === Hm.windowBits && (Hm.windowBits = -15)), !(Hm.windowBits >= 0 && Hm.windowBits < 16) || mm && mm.windowBits || (Hm.windowBits += 32), Hm.windowBits > 15 && Hm.windowBits < 48 && 0 = … [truncated]
-       let Um = VU.inflateInit2(this.strm, Hm.windowBits);
-       if (Um !== wU) throw new Error(Wm[Um]);
-       if (this.header = new WU, VU.inflateGetHeader(this.strm, this.header), Hm.dictionary && ("string" === typeof Hm.dictionary ? Hm.dictionary = GH(Hm.dictionary) : "[object ArrayBuffer]" === OU.call(Hm.dictionary) && (Hm.dictionary = new Uint8Array(Hm.dictionary)), Hm.raw && ( … [truncated]
+       const xm = xx(mm),
+         Qm = Qx(mm.heading);
+       return [xm, Qm, cx(xm, Qm)]
```

#### 22. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1340-L1342` → after: `L685-L772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L685-L772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/332.js#L685-L772) · [Before (L1340-L1342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/332.js#L1340-L1342)

```diff
-       const Um = new dd(Hm);
-       if (Um.push(mm), Um.err) throw Um.BB || Wm[Um.err];
-       return Um.result
+       return [mm[0] + xm[0], mm[1] + xm[1], mm[2] + xm[2]]
+     }
+ 
+     function Yx(mm, xm) {
+       return [mm[0] * xm, mm[1] * xm, mm[2] * xm]
+     }
+ 
+     function vx(mm, xm) {
+       return mm[0] * xm[0] + mm[1] * xm[1] + mm[2] * xm[2]
+     }
+ 
+     function cx(mm, xm) {
+       return [mm[1] * xm[2] - mm[2] * xm[1], mm[2] * xm[0] - mm[0] * xm[2], mm[0] * xm[1] - mm[1] * xm[0]]
+     }
+   },
+   42797: (mm, xm, Qm) => {
+ ... (72 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/333.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/333.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613)

#### 1. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4` → after: `L4-L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/333.js#L4-L178) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/333.js#L4)

```diff
-   43511: (mm, Hm, Um) => {
+   44448: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am,
+       f: () => Xm
+     });
+     const am = "The world isn't loaded, so no blocks can be seen.",
+       Xm = "The world isn't loaded, so nothing in it can be seen."
+   },
+   43033: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Zm,
+       e: () => Am
+     });
+     var am = Qm(4856),
+       Xm = Qm(1920),
+       Om = Qm(54),
+ ... (159 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6-L17` → after: `L180-L1199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L180-L1199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/333.js#L180-L1199) · [Before (L6-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/333.js#L6-L17)

```diff
-       default: () => lm
-     });
-     Um(43508);
-     var dm = Um(50),
-       xm = Um(2043),
-       Am = Um(1471),
-       Dm = Um(1814),
-       Bm = Um(1464),
-       Pm = Um(7884),
-       Lm = Um(1997),
-       Fm = Um(1544);
-     let hm;
+       startWasmPadGameplay: () => qx
+     });
+     var am = Qm(13665);
+     var Xm = Qm(23),
+       Om = Qm(13570),
+       nm = Qm(13581),
+       gm = Qm(12932),
+       Ym = Qm(12960),
+       cm = Qm(12940),
+       Km = Qm(12912);
+     class ym {
+       constructor() {
+         this.fullTiltSinceMs = null
+       }
+       update(mm, xm, Qm) {
+         const am = (0, Km.l)(mm, xm.lookDeadzone);
+ ... (1004 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L21` → after: `L1203-L1276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1203-L1276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/333.js#L1203-L1276) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/333.js#L21)

```diff
-       void 0 === hm && (hm = null !== (mm = window.bloxdGiftCardCode) && void 0 !== mm ? mm : null, delete window.bloxdGiftCardCode);
+       null === (mm = am) || void 0 === mm || mm()
+     }
+   },
+   44387: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       C: () => Nm,
+       F: () => rm,
+       J: () => Sm,
+       N: () => km,
+       R: () => sm,
+       S: () => Jm,
+       V: () => Am,
+       X: () => Dm,
+       Z: () => Tm,
+       bb: () => fm,
+       e: () => Xm,
+ ... (58 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L25-L26` → after: `L1282-L1317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1282-L1317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/333.js#L1282-L1317) · [Before (L25-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/333.js#L25-L26)

```diff
-     function am() {
-       hm = null
+     function cm(mm) {
+       return mm
+     }
+     let Km;
+ 
+     function ym(mm) {
+       return null === mm || "object" !== typeof mm ? mm : [nm(mm.policy), nm(mm.dg)]
+     }
+ 
+     function em(mm) {
+       return null === mm || "object" !== typeof mm ? mm : [Om(mm.sQ, cm), Om(mm.Lg, cm)]
+     }
+ 
+     function Fm(mm) {
+       return null === (xm = mm) || "object" !== typeof xm ? xm : [nm(xm.DK), nm(xm.uK)];
+       var xm
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L28-L29` → after: `L1319-L1449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1319-L1449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/333.js#L1319-L1449) · [Before (L28-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/333.js#L28-L29)

```diff
-     var km = Um(39872),
-       Rm = Um(1361);
+ 
+     function Pm(mm) {
+       return null === (xm = mm) || "object" !== typeof xm ? xm : [Om(xm.jn, cm), nm(xm.qn), nm(xm.zn), xm.Ln];
+       var xm
+     }
+ 
+     function tm(mm) {
+       return null === (xm = mm) || "object" !== typeof xm ? xm : [nm(xm.CQ), nm(xm.RQ)];
+       var xm
+     }
+ 
+     function Jm(mm) {
+       return null === (xm = mm) || "object" !== typeof xm ? xm : [nm(xm.tY)];
+       var xm
+     }
+ 
+ ... (115 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L32-L56` → after: `L1452-L1482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1452-L1482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/333.js#L1452-L1482) · [Before (L32-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/333.js#L32-L56)

```diff
-       const {
-         t: mm
-       } = (0, Am.I)(), [Hm] = (0, dm.useState)(bm);
-       return (0, dm.useEffect)((() => am), []), (0, Rm.jsxs)(Pm.g, {
-         children: [(0, Rm.jsxs)("main", {
-           className: "GiftCardPageBody GiftCardRedeemPage",
-           children: [(0, Rm.jsx)("header", {
-             className: "GiftCardPageHeader",
-             children: (0, Rm.jsx)("h1", {
-               className: "FullyFancyText",
-               children: mm("giftCard:heading")
-             })
-           }), (0, Rm.jsx)(Fm.d, {
-             level: 2,
-             surface: "panel",
-             className: "GiftCardRedeemPanel",
- ... (9 more removed lines; see GitHub link above)
+       if (null !== Om) return Om;
+       const mm = [],
+         xm = [],
+         Qm = [],
+         nm = [];
+       for (const Om of Object.keys(Xm.m))(0, am.f)(Om) ? mm.push(Om) : (0, am.k)(Om) && xm.push(Om), (0, am.j)(Om) && Qm.push(Om), (Om.includes(" Bed Head") || Om.includes(" Strongbed Head")) && nm.push(Om);
+       return Om = {
+         leafBeds: mm,
+         woolBeds: xm,
+         strongBeds: Qm,
+         beds: [...mm, ...xm, ...Qm],
+         bedHeads: nm
+       }, Om
+     }
+     const gm = {
+       get leafBeds() {
+ ... (15 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L59` → after: `L1485-L1517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1485-L1517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/333.js#L1485-L1517) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/333.js#L59)

```diff
-   43508: () => {}
+   43041: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => nm,
+       g: () => Xm,
+       h: () => Ym,
+       k: () => Om,
+       o: () => cm,
+       p: () => am,
+       q: () => gm
+     });
+     let am = function(mm) {
+         return mm[mm.DEFAULT = 0] = "DEFAULT", mm[mm.BOAT = 1] = "BOAT", mm[mm.GLIDER = 2] = "GLIDER", mm[mm.BALLOON = 3] = "BALLOON", mm[mm.SLEEPING = 4] = "SLEEPING", mm[mm.RIDING_MOB = 5] = "RIDING_MOB", mm[mm.CAR = 6] = "CAR", mm[mm.HOVERCRAFT = 7] = "HOVERCRAFT", mm
+       }({}),
+       Xm = function(mm) {
+         return mm[mm.WOOD = 0] = "WOOD", mm[mm.OBSIDIAN = 1] = "OBSIDIAN", mm[mm.SPEED = 2] = "SPEED", mm
+       }({}),
+ ... (17 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/334.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/334.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069)

#### 1. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L4)

```diff
-   43636: (mm, Hm, Um) => {
+   43068: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L6)

```diff
-       b: () => Lm
+       d: () => ba,
+       ungzip: () => Fa
```

#### 3. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L12-L18` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L11-L12) · [Before (L12-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L12-L18)

```diff
-       return new Promise(((Hm, Um) => {
-         mm.onsuccess = () => {
-           Hm(mm.result)
-         }, mm.onerror = () => {
-           Um(mm.error)
-         }
-       }))
+       let xm = mm.length;
+       for (; --xm >= 0;) mm[xm] = 0
```

#### 4. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L21-L35` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L34-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L34-L35) · [Before (L21-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L21-L35)

```diff
-     function Dm(mm) {
-       return new Promise(((Hm, Um) => {
-         mm.oncomplete = () => {
-           Hm()
-         }, mm.onerror = () => {
-           Um(mm.error)
-         }, mm.onabort = () => {
-           var Hm;
-           Um(null !== (Hm = mm.error) && void 0 !== Hm ? Hm : new Error("IndexedDB transaction aborted"))
-         }
-       }))
-     }
- 
-     function Bm(mm) {
-       return IDBKeyRange.bound([mm], [mm, []])
+     function Pm(mm, xm, Qm, am, Xm) {
+       this.static_tree = mm, this.extra_bits = xm, this.extra_base = Qm, this.elems = am, this.max_length = Xm, this.has_stree = mm && mm.length
```

#### 5. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L39` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L40) · [Before (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L39)

```diff
-       return IDBKeyRange.bound([mm, Hm], [mm, Hm, []])
+       this.dyn_tree = mm, this.max_code = 0, this.stat_desc = xm
```

#### 6. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L41-L52` → after: `L42-L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L42-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L42-L66) · [Before (L41-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L41-L52)

```diff
-     class Lm {
-       constructor() {
-         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
-       }
-       get working() {
-         return !this.failed
-       }
-       static get supported() {
-         try {
-           return "undefined" !== typeof indexedDB
-         } catch {
-           return !1
+     am(um);
+     const km = mm => mm < 256 ? bm[mm] : bm[256 + (mm >>> 7)],
+       om = (mm, xm) => {
+         mm.pending_buf[mm.pending++] = 255 & xm, mm.pending_buf[mm.pending++] = xm >>> 8 & 255
+       },
+       Sm = (mm, xm, Qm) => {
+         mm.bi_valid > 16 - Qm ? (mm.bi_buf |= xm << mm.bi_valid & 65535, om(mm, mm.bi_buf), mm.bi_buf = xm >> 16 - mm.bi_valid, mm.bi_valid += Qm - 16) : (mm.bi_buf |= xm << mm.bi_valid & 65535, mm.bi_valid += Qm)
+       },
+       Tm = (mm, xm, Qm) => {
+         Sm(mm, Qm[2 * xm], Qm[2 * xm + 1])
+       },
+       rm = (mm, xm) => {
+         let Qm = 0;
+         do {
+           Qm |= 1 & mm, mm >>>= 1, Qm <<= 1
+         } while (--xm > 0);
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L54-L83` → after: `L68-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L68-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L68-L128) · [Before (L54-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L54-L83)

```diff
-       }
-       putRecording(mm) {
-         this.write(["recordings"], (Hm => {
-           Hm.objectStore("recordings").put(mm)
-         }))
-       }
-       putVideoSequence(mm, Hm, Um) {
-         this.write(["recordings", "videoSequences"], (dm => {
-           dm.objectStore("recordings").put(mm), dm.objectStore("videoSequences").put({
-             recordingId: mm.recordingId,
-             segmentId: Hm,
-             sequence: Um
-           })
-         }))
-       }
-       appendVideo(mm, Hm) {
- ... (14 more removed lines; see GitHub link above)
+       },
+       sm = mm => {
+         let xm;
+         for (xm = 0; xm < Om; xm++) mm.dyn_ltree[2 * xm] = 0;
+         for (xm = 0; xm < nm; xm++) mm.dyn_dtree[2 * xm] = 0;
+         for (xm = 0; xm < 19; xm++) mm.bl_tree[2 * xm] = 0;
+         mm.dyn_ltree[512] = 1, mm.opt_len = mm.static_len = 0, mm.last_lit = mm.matches = 0
+       },
+       Gm = mm => {
+         mm.bi_valid > 8 ? om(mm, mm.bi_buf) : mm.bi_valid > 0 && (mm.pending_buf[mm.pending++] = mm.bi_buf), mm.bi_buf = 0, mm.bi_valid = 0
+       },
+       fm = (mm, xm, Qm, am) => {
+         const Xm = 2 * xm,
+           Om = 2 * Qm;
+         return mm[Xm] < mm[Om] || mm[Xm] === mm[Om] && am[xm] <= am[Qm]
+       },
+ ... (45 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L85-L170` → after: `L130-L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L130-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L130-L208) · [Before (L85-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L85-L170)

```diff
-         }))
-       }
-       removeVideoChunks(mm, Hm) {
-         this.write(["videoChunks"], (Um => {
-           Um.objectStore("videoChunks").delete(Pm(mm, Hm))
-         }))
-       }
-       removeVideo(mm, Hm) {
-         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (Um => {
-           Um.objectStore("videoHeaders").delete([mm, Hm]), Um.objectStore("videoChunks").delete(Pm(mm, Hm)), Um.objectStore("videoSequences").delete([mm, Hm]), Um.objectStore("videoProgress").delete([mm, Hm])
-         }))
-       }
-       putTelemetry(mm) {
-         this.write(["telemetry"], (Hm => {
-           Hm.objectStore("telemetry").put(mm)
-         }))
- ... (70 more removed lines; see GitHub link above)
+         })(mm, xm), dm(Qm, Km, mm.bl_count)
+       },
+       wm = (mm, xm, Qm) => {
+         let am, Xm, Om = -1,
+           nm = xm[1],
+           gm = 0,
+           Ym = 7,
+           cm = 4;
+         for (0 === nm && (Ym = 138, cm = 3), xm[2 * (Qm + 1) + 1] = 65535, am = 0; am <= Qm; am++) Xm = nm, nm = xm[2 * (am + 1) + 1], ++gm < Ym && Xm === nm || (gm < cm ? mm.bl_tree[2 * Xm] += gm : 0 !== Xm ? (Xm !== Om && mm.bl_tree[2 * Xm]++, mm.bl_tree[32]++) : gm <= 10 ? mm. … [truncated]
+       },
+       Im = (mm, xm, Qm) => {
+         let am, Xm, Om = -1,
+           nm = xm[1],
+           gm = 0,
+           Ym = 7,
+           cm = 4;
+ ... (63 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L172-L203` → after: `L210-L349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L210-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L210-L349) · [Before (L172-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L172-L203)

```diff
-       }
-       async deleteRecording(mm) {
-         const Hm = (await this.open()).transaction([...xm], "readwrite");
-         Hm.objectStore("recordings").delete(mm);
-         for (const Um of xm.slice(1)) Hm.objectStore(Um).delete(Bm(mm));
-         await Dm(Hm)
-       }
-       async forgetSent(mm, Hm) {
-         const Um = (await this.open()).transaction([...xm], "readwrite"),
-           {
-             recordingId: dm
-           } = mm;
-         Um.objectStore("recordings").put(mm);
-         for (const xm of Hm.videoSegmentIds) Um.objectStore("videoHeaders").delete([dm, xm]), Um.objectStore("videoChunks").delete(Pm(dm, xm)), Um.objectStore("videoSequences").delete([dm, xm]), Um.objectStore("videoProgress").delete([dm, xm]);
-         for (const xm of Hm.telemetrySequences) Um.objectStore("telemetry").delete([dm, xm]);
-         for (const xm of Hm.domSequences) Um.objectStore("dom").delete([dm, xm]);
- ... (16 more removed lines; see GitHub link above)
+       };
+     var Mm = (mm, xm, Qm, am) => {
+       let Xm = 65535 & mm,
+         Om = mm >>> 16 & 65535,
+         nm = 0;
+       for (; 0 !== Qm;) {
+         nm = Qm > 2e3 ? 2e3 : Qm, Qm -= nm;
+         do {
+           Xm = Xm + xm[am++] | 0, Om = Om + Xm | 0
+         } while (--nm);
+         Xm %= 65521, Om %= 65521
+       }
+       return Xm | Om << 16
+     };
+     const im = new Uint32Array((() => {
+       let mm, xm = [];
+ ... (124 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L205-L223` → after: `L351-L390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L351-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L351-L390) · [Before (L205-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L205-L223)

```diff
-         };
-         null === this.db ? this.open().then(dm, (mm => {
-           this.fail(mm)
-         })) : dm(this.db)
-       }
-       fail(mm) {
-         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", mm), this.dropTails())
-       }
-       dropTails() {
-         if (null === this.db || 0 === this.tailRecordings.size) return;
-         const mm = mm => {
-           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", mm)
-         };
-         try {
-           const Hm = this.db.transaction(["domTail"], "readwrite");
-           for (const mm of this.tailRecordings) Hm.objectStore("domTail").delete(Bm(mm));
- ... (3 more removed lines; see GitHub link above)
+         } while ((xm = ym[xm & Km]) > Ym && 0 !== --Xm);
+         return nm <= mm.lookahead ? nm : mm.lookahead
+       },
+       hx = mm => {
+         const xm = mm.w_size;
+         let Qm, am, Xm, Om, nm;
+         do {
+           if (Om = mm.window_size - mm.lookahead - mm.strstart, mm.strstart >= xm + (xm - Px)) {
+             mm.window.set(mm.window.subarray(xm, xm + xm), 0), mm.match_start -= xm, mm.strstart -= xm, mm.block_start -= xm, am = mm.hash_size, Qm = am;
+             do {
+               Xm = mm.head[--Qm], mm.head[Qm] = Xm >= xm ? Xm - xm : 0
+             } while (--am);
+             am = xm, Qm = am;
+             do {
+               Xm = mm.prev[--Qm], mm.prev[Qm] = Xm >= xm ? Xm - xm : 0
+             } while (--am);
+ ... (24 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L225-L260` → after: `L392-L399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L392-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L392-L399) · [Before (L225-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L225-L260)

```diff
-       }
-       open() {
-         return this.opening ??= new Promise(((mm, Hm) => {
-           const Um = indexedDB.open(dm.j, 5);
-           Um.onupgradeneeded = mm => {
-             const Hm = Um.result;
-             mm.oldVersion < 1 && (Hm.createObjectStore("recordings", {
-               keyPath: "recordingId"
-             }), Hm.createObjectStore("videoHeaders", {
-               keyPath: ["recordingId", "segmentId"]
-             }), Hm.createObjectStore("videoChunks", {
-               keyPath: ["recordingId", "segmentId", "index"]
-             }), Hm.createObjectStore("videoSequences", {
-               keyPath: ["recordingId", "segmentId"]
-             }), Hm.createObjectStore("telemetry", {
-               keyPath: ["recordingId", "sequence"]
- ... (20 more removed lines; see GitHub link above)
+         return mm.insert = mm.strstart < 2 ? mm.strstart : 2, xm === ax ? (rx(mm, !0), 0 === mm.strm.avail_out ? 3 : 4) : mm.last_lit && (rx(mm, !1), 0 === mm.strm.avail_out) ? 1 : 2
+       },
+       Nx = (mm, xm) => {
+         let Qm, am, Xm;
+         for (;;) {
+           if (mm.lookahead < Px) {
+             if (hx(mm), mm.lookahead < Px && xm === mx) return 1;
+             if (0 === mm.lookahead) break
```

#### 12. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L262-L307` → after: `L401-L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L401-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L401-L409) · [Before (L262-L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L262-L307)

```diff
-         })), this.opening
-       }
-     }
-   },
-   43601: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => Pm,
-       f: () => Am,
-       i: () => Bm
-     });
-     var dm = Um(43579);
-     const xm = new TextEncoder;
- 
-     function Am(mm, Hm) {
-       return new Blob([xm.encode(`${JSON.stringify(mm)}\n`), Hm], {
-         type: "text/plain"
- ... (30 more removed lines; see GitHub link above)
+           if (Qm = 0, mm.lookahead >= 3 && (mm.ins_h = Sx(mm, mm.ins_h, mm.window[mm.strstart + 3 - 1]), Qm = mm.prev[mm.strstart & mm.w_mask] = mm.head[mm.ins_h], mm.head[mm.ins_h] = mm.strstart), mm.prev_length = mm.match_length, mm.prev_match = mm.match_start, mm.match_length  … [truncated]
+             Xm = mm.strstart + mm.lookahead - 3, am = Rm(mm, mm.strstart - 1 - mm.prev_match, mm.prev_length - 3), mm.lookahead -= mm.prev_length - 1, mm.prev_length -= 2;
+             do {
+               ++mm.strstart <= Xm && (mm.ins_h = Sx(mm, mm.ins_h, mm.window[mm.strstart + 3 - 1]), Qm = mm.prev[mm.strstart & mm.w_mask] = mm.head[mm.ins_h], mm.head[mm.ins_h] = mm.strstart)
+             } while (0 !== --mm.prev_length);
+             if (mm.match_available = 0, mm.match_length = 2, mm.strstart++, am && (rx(mm, !1), 0 === mm.strm.avail_out)) return 1
+           } else if (mm.match_available) {
+             if (am = Rm(mm, 0, mm.window[mm.strstart - 1]), am && rx(mm, !1), mm.strstart++, mm.lookahead--, 0 === mm.strm.avail_out) return 1
+           } else mm.match_available = 1, mm.strstart++, mm.lookahead--
```

#### 13. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L309-L347` → after: `L411-L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L411-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L411-L412) · [Before (L309-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L309-L347)

```diff
-         return "refused" === Lm.outcome ? (console.info(`Session replay's part joiner refused to relay (${Lm.reason}); uploading straight to storage.`), this.refused = !0, null) : Lm.status
-       }
-       beacon(mm, Hm, Um, dm) {
-         if (this.goesDirect(Hm, Um)) return null;
-         const xm = Am({
-           token: this.token,
-           contentType: Um,
-           target: mm
-         }, Hm);
-         return dm.sendUploadBeacon(this.relay.url, xm, xm.size)
-       }
-       goesDirect(mm, Hm) {
-         return this.refused || this.nowMs() < this.skipUntilMs || mm.byteLength > this.relay.maxBytes || "video/mp4" === Hm
-       }
-     }
- 
- ... (23 more removed lines; see GitHub link above)
+         return mm.match_available && (am = Rm(mm, 0, mm.window[mm.strstart - 1]), mm.match_available = 0), mm.insert = mm.strstart < 2 ? mm.strstart : 2, xm === ax ? (rx(mm, !0), 0 === mm.strm.avail_out ? 3 : 4) : mm.last_lit && (rx(mm, !1), 0 === mm.strm.avail_out) ? 1 : 2
+       };
```

#### 14. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L349-L350` → after: `L414-L415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L414-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L414-L415) · [Before (L349-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L349-L350)

```diff
-     function Bm(mm) {
-       return 6e4 + Math.ceil(mm / 16384 * 1e3)
+     function wx(mm, xm, Qm, am, Xm) {
+       this.good_length = mm, this.max_lazy = xm, this.nice_length = Qm, this.max_chain = am, this.func = Xm
```

#### 15. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L352-L361` → after: `L417-L427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L417-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L417-L427) · [Before (L352-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L352-L361)

```diff
- 
-     function Pm(mm, Hm, Um) {
-       const xm = new FormData;
-       let Am = Hm.byteLength + Dm;
-       for (const [Dm, Bm] of Object.entries(mm.fields)) xm.append(Dm, Bm), Am += (0, dm.j)(Dm) + (0, dm.j)(Bm);
-       return xm.append("file", new Blob([Hm], {
-         type: Um
-       })), {
-         form: xm,
-         byteLength: Am
+     const Ix = [new wx(0, 0, 0, 0, ((mm, xm) => {
+       let Qm = 65535;
+       for (Qm > mm.pending_buf_size - 5 && (Qm = mm.pending_buf_size - 5);;) {
+         if (mm.lookahead <= 1) {
+           if (hx(mm), 0 === mm.lookahead && xm === mx) return 1;
+           if (0 === mm.lookahead) break
+         }
+         mm.strstart += mm.lookahead, mm.lookahead = 0;
+         const am = mm.block_start + Qm;
+         if ((0 === mm.strstart || mm.strstart >= am) && (mm.lookahead = mm.strstart - am, mm.strstart = am, rx(mm, !1), 0 === mm.strm.avail_out)) return 1;
+         if (mm.strstart - mm.block_start >= mm.w_size - Px && (rx(mm, !1), 0 === mm.strm.avail_out)) return 1
```

#### 16. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L363-L371` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L429-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L429-L430) · [Before (L363-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L363-L371)

```diff
-     }
- 
-     function Lm(mm, Hm, Um) {
-       return new Am.b(`Segment ${mm} failed with ${Hm}${null===Um?"":` (${Um})`}`, Hm, Um)
-     }
- 
-     function Fm(mm) {
-       if (mm < 200 || mm > 299) throw Lm("POST", mm, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
-     }
+       return mm.insert = 0, xm === ax ? (rx(mm, !0), 0 === mm.strm.avail_out ? 3 : 4) : (mm.strstart > mm.block_start && (rx(mm, !1), mm.strm.avail_out), 1)
+     })), new wx(4, 4, 8, 4, Ux), new wx(4, 5, 16, 8, Ux), new wx(4, 6, 32, 32, Ux), new wx(4, 4, 16, 16, Nx), new wx(8, 16, 32, 32, Nx), new wx(8, 16, 128, 128, Nx), new wx(8, 32, 128, 256, Nx), new wx(32, 128, 258, 1024, Nx), new wx(32, 258, 258, 4096, Nx)];
```

#### 17. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L373-L385` → after: `L432-L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L432-L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L432-L433) · [Before (L373-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L373-L385)

```diff
-     function hm(mm, Hm) {
-       if ((mm < 200 || mm > 299) && (!Hm || 412 !== mm)) throw Lm("PUT", mm, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
-     }
-     async function bm(mm) {
-       var Hm, Um;
-       if (mm.ok) return null;
-       let dm;
-       try {
-         dm = await mm.text()
-       } catch (xm) {
-         return console.warn("Session replay couldn't read storage's error answer", xm), null
-       }
-       return null !== (Hm = null === (Um = /<Code>([^<]+)<\/Code>/.exec(dm)) || void 0 === Um ? void 0 : Um[1]) && void 0 !== Hm ? Hm : null
+     function Ex() {
+       this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = Dx, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, thi … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L387-L388` → after: `L435-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L435-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L435-L442) · [Before (L387-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L387-L388)

```diff
-     class am {
-       constructor(mm) {
+     const Bx = mm => {
+         if (!mm || !mm.state) return Zx(mm, gx);
+         mm.total_in = mm.total_out = 0, mm.data_type = Vx;
+         const xm = mm.state;
+         return xm.pending = 0, xm.pending_out = 0, xm.wrap < 0 && (xm.wrap = -xm.wrap), xm.status = xm.wrap ? 42 : Jx, mm.adler = 2 === xm.wrap ? 0 : 1, xm.last_flush = mx, zm(xm), Ox
+       },
+       px = mm => {
+         const xm = Bx(mm);
```

#### 19. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L390-L461` → after: `L444-L535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L444-L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L444-L535) · [Before (L390-L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L390-L461)

```diff
-         let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         this.segmentUploadUrl = mm, this.deadline = void 0, this.relay = void 0, this.deadline = Um.deadline, this.relay = null !== (Hm = Um.relay) && void 0 !== Hm ? Hm : null
-       }
-       requestPutUrl(mm) {
-         return this.presign(mm)
-       }
-       requestPostTargets(mm) {
-         return this.presign(mm)
-       }
-       async presign(mm) {
-         const Hm = await fetch(this.segmentUploadUrl, {
-           method: "POST",
-           headers: {
-             "Content-Type": "application/json"
-           },
-           body: JSON.stringify(mm),
- ... (56 more removed lines; see GitHub link above)
+         return xm === Ox && ((Qm = mm.state).window_size = 2 * Qm.w_size, ox(Qm.head), Qm.max_lazy_match = Ix[Qm.level].max_lazy, Qm.good_match = Ix[Qm.level].good_length, Qm.nice_match = Ix[Qm.level].nice_length, Qm.max_chain_length = Ix[Qm.level].max_chain, Qm.strstart = 0, Qm. … [truncated]
+       },
+       lx = (mm, xm, Qm, am, Xm, Om) => {
+         if (!mm) return gx;
+         let nm = 1;
+         if (xm === cx && (xm = 6), am < 0 ? (nm = 0, am = -am) : am > 15 && (nm = 2, am -= 16), Xm < 1 || Xm > 9 || Qm !== Dx || am < 8 || am > 15 || xm < 0 || xm > 9 || Om < 0 || Om > Fx) return Zx(mm, gx);
+         8 === am && (am = 9);
+         const gm = new Ex;
+         return mm.state = gm, gm.strm = mm, gm.wrap = nm, gm.gzhead = null, gm.w_bits = am, gm.w_size = 1 << gm.w_bits, gm.w_mask = gm.w_size - 1, gm.hash_bits = Xm + 7, gm.hash_size = 1 << gm.hash_bits, gm.hash_mask = gm.hash_size - 1, gm.hash_shift = ~~((gm.hash_bits + 3 - 1) / … [truncated]
+       };
+     var Mx = {
+       deflateInit: (mm, xm) => lx(mm, xm, Dx, 15, 8, bx),
+       deflateInit2: lx,
+       deflateReset: px,
+       deflateResetKeep: Bx,
+       deflateSetHeader: (mm, xm) => mm && mm.state ? 2 !== mm.state.wrap ? gx : (mm.state.gzhead = xm, Ox) : gx,
+ ... (76 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L463-L472` → after: `L537-L553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L537-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L537-L553) · [Before (L463-L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L463-L472)

```diff
-       }
-       async requestPostTargets(mm) {
-         return {
-           targets: Array.from({
-             length: mm.parts.count
-           }, (() => ({
-             url: "",
-             fields: {}
-           }))),
-           expiresInSecs: 900
+         return xm !== ax ? Ox : Xm.wrap <= 0 ? nx : (2 === Xm.wrap ? (dx(Xm, 255 & mm.adler), dx(Xm, mm.adler >> 8 & 255), dx(Xm, mm.adler >> 16 & 255), dx(Xm, mm.adler >> 24 & 255), dx(Xm, 255 & mm.total_in), dx(Xm, mm.total_in >> 8 & 255), dx(Xm, mm.total_in >> 16 & 255), dx(Xm … [truncated]
+       },
+       deflateEnd: mm => {
+         if (!mm || !mm.state) return gx;
+         const xm = mm.state.status;
+         return 42 !== xm && 69 !== xm && 73 !== xm && 91 !== xm && xm !== tx && xm !== Jx && xm !== Ax ? Zx(mm, gx) : (mm.state = null, xm === Jx ? Zx(mm, Yx) : Ox)
+       },
+       deflateSetDictionary: (mm, xm) => {
+         let Qm = xm.length;
+         if (!mm || !mm.state) return gx;
+         const am = mm.state,
+           Xm = am.wrap;
+         if (2 === Xm || 1 === Xm && 42 !== am.status || am.lookahead) return gx;
+         if (1 === Xm && (mm.adler = Mm(mm.adler, xm, Qm, 0)), am.wrap = 0, Qm >= am.w_size) {
+           0 === Xm && (ox(am.head), am.strstart = 0, am.block_start = 0, am.insert = 0);
+           let mm = new Uint8Array(am.w_size);
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L474-L526` → after: `L555-L564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L555-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L555-L564) · [Before (L474-L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L474-L526)

```diff
-       }
-       put() {
-         return Promise.resolve()
-       }
-       post() {
-         return Promise.resolve()
-       }
-     }
-   },
-   43550: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Dm
-     });
-     var dm = Um(42325),
-       xm = Um.n(dm);
- 
- ... (37 more removed lines; see GitHub link above)
+         const Om = mm.avail_in,
+           nm = mm.next_in,
+           gm = mm.input;
+         for (mm.avail_in = Qm, mm.next_in = 0, mm.input = xm, hx(am); am.lookahead >= 3;) {
+           let mm = am.strstart,
+             xm = am.lookahead - 2;
+           do {
+             am.ins_h = Sx(am, am.ins_h, am.window[mm + 3 - 1]), am.prev[mm & am.w_mask] = am.head[am.ins_h], am.head[am.ins_h] = mm, mm++
+           } while (--xm);
+           am.strstart = mm, am.lookahead = 2, hx(am)
```

#### 22. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L528-L561` → after: `L566-L577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L566-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L566-L577) · [Before (L528-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L528-L561)

```diff
-         return this.worker.onmessage = mm => {
-           const {
-             id: Hm,
-             bytes: Um,
-             inflatedBytes: dm
-           } = mm.data, xm = this.waiting.get(Hm);
-           this.waiting.delete(Hm), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === xm || void 0 === xm || xm.resolve({
-             bytes: Um,
-             inflatedBytes: dm
-           })
-         }, this.worker.onerror = mm => {
-           this.broke(mm.message || "it didn't load")
-         }, this.worker.onmessageerror = () => {
-           this.broke("a reply couldn't be read")
-         }, this.worker
-       }
- ... (18 more removed lines; see GitHub link above)
+         return am.strstart += am.lookahead, am.block_start = am.strstart, am.insert = am.lookahead, am.lookahead = 0, am.match_length = am.prev_length = 2, am.match_available = 0, mm.next_in = nm, mm.input = gm, mm.avail_in = Om, am.wrap = Xm, Ox
+       },
+       deflateInfo: "pako deflate (from Nodeca project)"
+     };
+     const ix = (mm, xm) => Object.prototype.hasOwnProperty.call(mm, xm);
+     var Wx = function(mm) {
+         const xm = Array.prototype.slice.call(arguments, 1);
+         for (; xm.length;) {
+           const Qm = xm.shift();
+           if (Qm) {
+             if ("object" !== typeof Qm) throw new TypeError(Qm + "must be non-object");
+             for (const xm in Qm) ix(Qm, xm) && (mm[xm] = Qm[xm])
```

#### 23. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L563-L565` → after: `L579-L596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L579-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L579-L596) · [Before (L563-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L563-L565)

```diff
-           of this.waiting.values()) Um(mm);
-         this.waiting.clear()
-       }
+         }
+         return mm
+       },
+       jx = mm => {
+         let xm = 0;
+         for (let am = 0, Xm = mm.length; am < Xm; am++) xm += mm[am].length;
+         const Qm = new Uint8Array(xm);
+         for (let am = 0, Xm = 0, Om = mm.length; am < Om; am++) {
+           let xm = mm[am];
+           Qm.set(xm, Xm), Xm += xm.length
+         }
+         return Qm
+       };
+     let qx = !0;
+     try {
+       String.fromCharCode.apply(null, new Uint8Array(1))
+ ... (2 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L567-L572` → after: `L598-L654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L598-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L598-L654) · [Before (L567-L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L567-L572)

```diff
-   },
-   43523: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => xm
-     });
-     var dm = Um(43530);
+     const zx = new Uint8Array(256);
+     for (let Da = 0; Da < 256; Da++) zx[Da] = Da >= 252 ? 6 : Da >= 248 ? 5 : Da >= 240 ? 4 : Da >= 224 ? 3 : Da >= 192 ? 2 : 1;
+     zx[254] = zx[254] = 1;
+     var Lx = mm => {
+         if ("function" === typeof TextEncoder && TextEncoder.prototype.encode) return (new TextEncoder).encode(mm);
+         let xm, Qm, am, Xm, Om, nm = mm.length,
+           gm = 0;
+         for (Xm = 0; Xm < nm; Xm++) Qm = mm.charCodeAt(Xm), 55296 === (64512 & Qm) && Xm + 1 < nm && (am = mm.charCodeAt(Xm + 1), 56320 === (64512 & am) && (Qm = 65536 + (Qm - 55296 << 10) + (am - 56320), Xm++)), gm += Qm < 128 ? 1 : Qm < 2048 ? 2 : Qm < 65536 ? 3 : 4;
+         for (xm = new Uint8Array(gm), Om = 0, Xm = 0; Om < gm; Xm++) Qm = mm.charCodeAt(Xm), 55296 === (64512 & Qm) && Xm + 1 < nm && (am = mm.charCodeAt(Xm + 1), 56320 === (64512 & am) && (Qm = 65536 + (Qm - 55296 << 10) + (am - 56320), Xm++)), Qm < 128 ? xm[Om++] = Qm : Qm < 20 … [truncated]
+         return xm
+       },
+       Cx = (mm, xm) => {
+         const Qm = xm || mm.length;
+         if ("function" === typeof TextDecoder && TextDecoder.prototype.decode) return (new TextDecoder).decode(mm.subarray(0, xm));
+         let am, Xm;
+         const Om = new Array(2 * Qm);
+ ... (41 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L575-L578` → after: `L657-L672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L657-L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L657-L672) · [Before (L575-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L575-L578)

```diff
-       const Hm = (new TextEncoder).encode(mm);
-       return {
-         bytes: (0, dm.e)(Hm),
-         inflatedBytes: Hm.byteLength
+       this.options = Wx({
+         level: gQ,
+         method: vQ,
+         vy: 16384,
+         windowBits: 15,
+         memLevel: 8,
+         strategy: YQ
+       }, mm || {});
+       let xm = this.options;
+       xm.raw && xm.windowBits > 0 ? xm.windowBits = -xm.windowBits : xm.gzip && xm.windowBits > 0 && xm.windowBits < 16 && (xm.windowBits += 16), this.err = 0, this.DK = "", this.ended = !1, this.chunks = [], this.strm = new Hx, this.strm.avail_out = 0;
+       let Qm = Mx.deflateInit2(this.strm, xm.level, xm.method, xm.windowBits, xm.memLevel, xm.strategy);
+       if (Qm !== OQ) throw new Error(jm[Qm]);
+       if (xm.header && Mx.deflateSetHeader(this.strm, xm.header), xm.dictionary) {
+         let mm;
+         if (mm = "string" === typeof xm.dictionary ? Lx(xm.dictionary) : "[object ArrayBuffer]" === mQ.call(xm.dictionary) ? new Uint8Array(xm.dictionary) : xm.dictionary, Qm = Mx.deflateSetDictionary(this.strm, mm), Qm !== OQ) throw new Error(jm[Qm]);
+         this._dict_set = !0
```

#### 26. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L589-L592` → after: `L676-L679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L676-L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L676-L679) · [Before (L589-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L589-L592)

```diff
-     function Am() {
-       const mm = performance.now(),
-         Hm = Date.now();
-       return Math.abs(Hm - (mm + xm)) > dm && (xm = Hm - mm), mm + xm
+     function KQ(mm, xm) {
+       const Qm = new cQ(xm);
+       if (Qm.push(mm, !0), Qm.err) throw Qm.DK || jm[Qm.err];
+       return Qm.result
```

#### 27. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L594-L610` → after: `L681-L844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L681-L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L681-L844) · [Before (L594-L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L594-L610)

```diff
-   },
-   43560: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Dm
-     });
-     var dm = Um(43566),
-       xm = Um(43575),
-       Am = Um(1478);
- 
-     function Dm() {
-       return {
-         segmentUploadUrl: `${Am.clientSideServerUrls.indexUrl}${dm.r}`,
-         manifestUrl: `${Am.clientSideServerUrls.indexUrl}${dm.j}`,
-         timeline: {
-           url: `${Am.clientSideServerUrls.indexUrl}${xm.l}`,
-           maxEvents: xm.e,
- ... (1 more removed lines; see GitHub link above)
+     cQ.prototype.push = function(mm, xm) {
+       const Qm = this.strm,
+         am = this.options.vy;
+       let Xm, Om;
+       if (this.ended) return !1;
+       for (Om = xm === ~~xm ? xm : !0 === xm ? XQ : xQ, "string" === typeof mm ? Qm.input = Lx(mm) : "[object ArrayBuffer]" === mQ.call(mm) ? Qm.input = new Uint8Array(mm) : Qm.input = mm, Qm.next_in = 0, Qm.avail_in = Qm.input.length;;)
+         if (0 === Qm.avail_out && (Qm.output = new Uint8Array(am), Qm.next_out = 0, Qm.avail_out = am), (Om === QQ || Om === aQ) && Qm.avail_out <= 6) this.onData(Qm.output.subarray(0, Qm.next_out)), Qm.avail_out = 0;
+         else {
+           if (Xm = Mx.deflate(Qm, Om), Xm === nQ) return Qm.next_out > 0 && this.onData(Qm.output.subarray(0, Qm.next_out)), Xm = Mx.deflateEnd(this.strm), this.onEnd(Xm), this.ended = !0, Xm === OQ;
+           if (0 !== Qm.avail_out) {
+             if (Om > 0 && Qm.next_out > 0) this.onData(Qm.output.subarray(0, Qm.next_out)), Qm.avail_out = 0;
+             else if (0 === Qm.avail_in) break
+           } else this.onData(Qm.output)
+         } return !0
+     }, cQ.prototype.onData = function(mm) {
+       this.chunks.push(mm)
+ ... (148 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L613-L622` → after: `L847-L861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L847-L861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L847-L861) · [Before (L613-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L613-L622)

```diff
-     }
-   },
-   43579: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => xm,
-       g: () => Dm,
-       j: () => Am
-     });
-     var dm = Um(2263);
-     const xm = 32768;
+       return 0 !== om && (Xm[Fm + om] = Vm - Am << 24 | 64 << 16), gm.bits = tm, 0
+     };
+     const {
+       Z_FINISH: tQ,
+       Z_BLOCK: JQ,
+       Z_TREES: AQ,
+       Z_OK: ZQ,
+       Z_STREAM_END: kQ,
+       Z_NEED_DICT: oQ,
+       Z_STREAM_ERROR: SQ,
+       Z_DATA_ERROR: TQ,
+       Z_MEM_ERROR: rQ,
+       Z_BUF_ERROR: dQ,
+       Z_DEFLATED: sQ
+     } = qm, GQ = 12, fQ = 30, hQ = mm => (mm >>> 24 & 255) + (mm >>> 8 & 65280) + ((65280 & mm) << 8) + ((255 & mm) << 24);
```

#### 29. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L624-L625` → after: `L863-L864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L863-L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L863-L864) · [Before (L624-L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L624-L625)

```diff
-     function Am(mm) {
-       return (new TextEncoder).encode(mm).byteLength
+     function UQ() {
+       this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = … [truncated]
```

#### 30. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L627-L636` → after: `L866-L876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L866-L876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L866-L876) · [Before (L627-L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L627-L636)

```diff
-     const Dm = new class {
-       constructor() {
-         this.inFlightBytes = 0, this.inFlightLabels = new Map
-       }
-       async fetch(mm, Hm, Um, xm, Am) {
-         if (this.inFlightBytes + Um > 49152) return await fetch(mm, Hm);
-         this.inFlightBytes += Um, this.countLabel(xm, 1), null === Am || void 0 === Am || Am(!0);
-         const Dm = () => {
-           this.inFlightBytes -= Um, this.countLabel(xm, -1)
-         };
+     const NQ = mm => {
+         if (!mm || !mm.state) return SQ;
+         const xm = mm.state;
+         return mm.total_in = mm.total_out = xm.total = 0, mm.DK = "", xm.wrap && (mm.adler = 1 & xm.wrap), xm.mode = 1, xm.last = 0, xm.havedict = 0, xm.dmax = 32768, xm.head = null, xm.hold = 0, xm.bits = 0, xm.lencode = xm.lendyn = new Int32Array(852), xm.distcode = xm.distdyn  … [truncated]
+       },
+       wQ = mm => {
+         if (!mm || !mm.state) return SQ;
+         const xm = mm.state;
+         return xm.wsize = 0, xm.whave = 0, xm.wnext = 0, NQ(mm)
+       },
+       IQ = (mm, xm) => {
```

#### 31. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L638-L646` → after: `L878-L903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L878-L903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L878-L903) · [Before (L638-L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L638-L646)

```diff
-         try {
-           Bm = await fetch(mm, {
-             ...Hm,
-             keepalive: !0
-           })
-         } catch (Lm) {
-           var Pm;
-           if (Dm(), null !== (Pm = Hm.signal) && void 0 !== Pm && Pm.aborted || (0, dm.d)()) throw Lm;
-           return console.info("Session replay keepalive request failed; retrying without keepalive.", Lm), null === Am || void 0 === Am || Am(!1), await fetch(mm, Hm)
+         if (!mm || !mm.state) return SQ;
+         const am = mm.state;
+         return xm < 0 ? (Qm = 0, xm = -xm) : (Qm = 1 + (xm >> 4), xm < 48 && (xm &= 15)), xm && (xm < 8 || xm > 15) ? SQ : (null !== am.window && am.wbits !== xm && (am.window = null), am.wrap = Qm, am.wbits = xm, wQ(mm))
+       },
+       EQ = (mm, xm) => {
+         if (!mm) return SQ;
+         const Qm = new UQ;
+         mm.state = Qm, Qm.window = null;
+         const am = IQ(mm, xm);
+         return am !== ZQ && (mm.state = null), am
+       };
+     let BQ, pQ, lQ = !0;
+     const MQ = mm => {
+         if (lQ) {
+           BQ = new Int32Array(512), pQ = new Int32Array(32);
+           let xm = 0;
+ ... (10 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L648-L710` → after: `L905-L1324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L905-L1324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L905-L1324) · [Before (L648-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L648-L710)

```diff
-         return Dm(), Bm
-       }
-       isInFlight(mm) {
-         var Hm;
-         return (null !== (Hm = this.inFlightLabels.get(mm)) && void 0 !== Hm ? Hm : 0) > 0
-       }
-       sendBeacon(mm, Hm) {
-         const Um = Am(Hm);
-         return !(this.inFlightBytes + Um > 57344) && this.beaconSent(navigator.sendBeacon(mm, new Blob([Hm], {
-           type: "text/plain"
-         })), Um)
-       }
-       sendUploadBeacon(mm, Hm, Um) {
-         return !(this.inFlightBytes + Um > 40960) && this.beaconSent(navigator.sendBeacon(mm, Hm), Um)
-       }
-       countLabel(mm, Hm) {
- ... (47 more removed lines; see GitHub link above)
+         mm.lencode = BQ, mm.lenbits = 9, mm.distcode = pQ, mm.distbits = 5
+       },
+       iQ = (mm, xm, Qm, am) => {
+         let Xm;
+         const Om = mm.state;
+         return null === Om.window && (Om.wsize = 1 << Om.wbits, Om.wnext = 0, Om.whave = 0, Om.window = new Uint8Array(Om.wsize)), am >= Om.wsize ? (Om.window.set(xm.subarray(Qm - Om.wsize, Qm), 0), Om.wnext = 0, Om.whave = Om.wsize) : (Xm = Om.wsize - Om.wnext, Xm > am && (Xm =  … [truncated]
+       };
+     var WQ = {
+       inflateReset: wQ,
+       inflateReset2: IQ,
+       inflateResetKeep: NQ,
+       inflateInit: mm => EQ(mm, 15),
+       inflateInit2: EQ,
+       inflate: (mm, xm) => {
+         let Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, em, Fm, bm, Vm, Dm, um, Pm, tm, Jm, Am, Zm, km, om = 0;
+         const Sm = new Uint8Array(4);
+ ... (404 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L712-L745` → after: `L1326-L1336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1326-L1336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L1326-L1336) · [Before (L712-L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L712-L745)

```diff
-     function Bm(mm, Hm) {
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xm;
-       const {
-         domSegments: Bm,
-         ...Pm
-       } = mm.manifest, Lm = () => ({
-         ...mm,
-         manifest: {
-           ...Pm,
-           videoSegments: [],
-           telemetrySegments: [],
-           games: []
-         },
-         creatorGrants: []
-       }), Fm = (0, dm.j)(JSON.stringify(Lm())), hm = [];
-       let bm = {
- ... (18 more removed lines; see GitHub link above)
+     function aa(mm) {
+       this.options = Wx({
+         vy: 65536,
+         windowBits: 15,
+         to: ""
+       }, mm || {});
+       const xm = this.options;
+       xm.raw && xm.windowBits >= 0 && xm.windowBits < 16 && (xm.windowBits = -xm.windowBits, 0 === xm.windowBits && (xm.windowBits = -15)), !(xm.windowBits >= 0 && xm.windowBits < 16) || mm && mm.windowBits || (xm.windowBits += 32), xm.windowBits > 15 && xm.windowBits < 48 && 0 = … [truncated]
+       let Qm = WQ.inflateInit2(this.strm, xm.windowBits);
+       if (Qm !== CQ) throw new Error(jm[Qm]);
+       if (this.header = new jQ, WQ.inflateGetHeader(this.strm, this.header), xm.dictionary && ("string" === typeof xm.dictionary ? xm.dictionary = Lx(xm.dictionary) : "[object ArrayBuffer]" === qQ.call(xm.dictionary) && (xm.dictionary = new Uint8Array(xm.dictionary)), xm.raw && ( … [truncated]
```

#### 34. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L748-L773` → after: `L1339-L1342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1339-L1342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L1339-L1342) · [Before (L748-L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L748-L773)

```diff
-     function Pm(mm) {
-       let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xm;
-       return Bm(mm, function(mm) {
-         var Hm;
-         return [...mm.creatorGrants.map((mm => ({
-           list: "creatorGrants",
-           value: mm
-         }))), ...mm.manifest.games.map((mm => ({
-           list: "games",
-           value: mm
-         }))), ...mm.manifest.videoSegments.map((mm => ({
-           list: "videoSegments",
-           value: mm
-         }))), ...mm.manifest.telemetrySegments.map((mm => ({
-           list: "telemetrySegments",
-           value: mm
- ... (10 more removed lines; see GitHub link above)
+     function Xa(mm, xm) {
+       const Qm = new aa(xm);
+       if (Qm.push(mm), Qm.err) throw Qm.DK || jm[Qm.err];
+       return Qm.result
```

#### 35. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L775-L783` → after: `L1344-L1369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1344-L1369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L1344-L1369) · [Before (L775-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L775-L783)

```diff
-   },
-   43607: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => dm
-     });
-     class dm extends Error {
-       constructor(mm, Hm) {
-         let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         super(mm), this.status = Hm, this.storageCode = Um
+     aa.prototype.push = function(mm, xm) {
+       const Qm = this.strm,
+         am = this.options.vy,
+         Xm = this.options.dictionary;
+       let Om, nm, gm;
+       if (this.ended) return !1;
+       for (nm = xm === ~~xm ? xm : !0 === xm ? LQ : zQ, "[object ArrayBuffer]" === qQ.call(mm) ? Qm.input = new Uint8Array(mm) : Qm.input = mm, Qm.next_in = 0, Qm.avail_in = Qm.input.length;;) {
+         for (0 === Qm.avail_out && (Qm.output = new Uint8Array(am), Qm.next_out = 0, Qm.avail_out = am), Om = WQ.inflate(Qm, nm), Om === HQ && Xm && (Om = WQ.inflateSetDictionary(Qm, Xm), Om === CQ ? Om = WQ.inflate(Qm, nm) : Om === xa && (Om = HQ)); Qm.avail_in > 0 && Om === RQ  … [truncated]
+         switch (Om) {
+           case ma:
+           case xa:
+           case HQ:
+           case Qa:
+             return this.onEnd(Om), this.ended = !0, !1
+         }
+         if (gm = Qm.avail_out, Qm.next_out && (0 === Qm.avail_out || Om === RQ))
+ ... (10 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L785-L817` → after: `L1371-L1407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1371-L1407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/334.js#L1371-L1407) · [Before (L785-L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/334.js#L785-L817)

```diff
-     }
-   },
-   43575: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => xm,
-       e: () => Am,
-       g: () => Dm,
-       j: () => Bm,
-       l: () => dm
-     });
-     const dm = "/index/replay/timeline",
-       xm = 102400,
-       Am = 100,
-       Dm = 64,
-       Bm = 32768
-   },
- ... (17 more removed lines; see GitHub link above)
+       return !0
+     }, aa.prototype.onData = function(mm) {
+       this.chunks.push(mm)
+     }, aa.prototype.onEnd = function(mm) {
+       mm === CQ && ("string" === this.options.to ? this.result = this.chunks.join("") : this.result = jx(this.chunks)), this.chunks = [], this.err = mm, this.DK = this.strm.DK
+     };
+     var Oa = {
+       Inflate: aa,
+       inflate: Xa,
+       inflateRaw: function(mm, xm) {
+         return (xm = xm || {}).raw = !0, Xa(mm, xm)
+       },
+       ungzip: Xa,
+       constants: qm
+     };
+     const {
+ ... (21 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/335.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/335.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6)

#### 1. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/335.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/335.js#L4-L7)

```diff
-   44798: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => dm,
-       d: () => xm
+   43160: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => Dm
```

#### 2. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9-L64` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/335.js#L8-L17) · [Before (L9-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/335.js#L9-L64)

```diff
-     const dm = "The world isn't loaded, so no blocks can be seen.",
-       xm = "The world isn't loaded, so nothing in it can be seen."
-   },
-   44914: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       $: () => Tm,
-       D: () => Cm,
-       F: () => Gm,
-       G: () => um,
-       K: () => Sm,
-       O: () => em,
-       Q: () => LH,
-       S: () => Jm,
-       V: () => gm,
-       W: () => rm,
-       X: () => zm,
- ... (40 more removed lines; see GitHub link above)
+     Qm(43151);
+     var am = Qm(54),
+       Xm = Qm(2045),
+       Om = Qm(1469),
+       nm = Qm(1805),
+       gm = Qm(1460),
+       Ym = Qm(7894),
+       cm = Qm(2007),
+       Km = Qm(1523);
+     let ym;
```

#### 3. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L71` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/335.js#L26) · [Before (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/335.js#L71)

```diff
-       return Km
+       ym = null
```

#### 4. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L75-L206` → after: `L32-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L32-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/335.js#L32-L56) · [Before (L75-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/335.js#L75-L206)

```diff
-       return tm
-     }
- 
-     function zm() {
-       return (0, Dm.A)() && !tm
-     }
- 
-     function Jm(mm) {
-       let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (mm !== tm) {
-         tm = mm;
-         for (const mm of [...Zm]) mm(tm);
-         Hm && dH()
-       }
-     }
- 
- ... (116 more removed lines; see GitHub link above)
+       const {
+         t: mm
+       } = (0, Om.A)(), [xm] = (0, am.useState)(em);
+       return (0, am.useEffect)((() => Fm), []), (0, Vm.jsxs)(Ym.d, {
+         children: [(0, Vm.jsxs)("main", {
+           className: "GiftCardPageBody GiftCardRedeemPage",
+           children: [(0, Vm.jsx)("header", {
+             className: "GiftCardPageHeader",
+             children: (0, Vm.jsx)("h1", {
+               className: "FullyFancyText",
+               children: mm("giftCard:heading")
+             })
+           }), (0, Vm.jsx)(Km.e, {
+             level: 2,
+             surface: "panel",
+             className: "GiftCardRedeemPanel",
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L209-L727` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/335.js#L59) · [Before (L209-L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/335.js#L209-L727)

```diff
-   43633: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Rm,
-       g: () => lm,
-       i: () => Im,
-       j: () => Fm,
-       m: () => km,
-       p: () => bm,
-       r: () => Lm,
-       s: () => am,
-       t: () => hm
-     });
-     var dm = Um(42335);
-     const xm = {
-       memoryBytes: () => 0,
-       busy: () => !1
- ... (503 more removed lines; see GitHub link above)
+   43151: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/336.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/336.js` (76 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028)

#### 1. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L4)

```diff
-   43648: (mm, Hm, Um) => {
+   43276: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L6-L7)

```diff
-       d: () => NL,
-       h: () => Ea
+       d: () => cm
```

#### 3. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L9-L131` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L8-L9) · [Before (L9-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L9-L131)

```diff
-     const dm = "0.9.4",
-       xm = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: dm
-       };
-     var Am = xm;
-     const Dm = "$early_access_features",
-       Bm = "$active_feature_flags",
-       Pm = "$feature_flag_details",
-       Lm = "$feature_flag_errors",
-       Fm = "$feature_flag_evaluated_at",
-       hm = "$feature_flag_request_id",
-       bm = "$minimal_flag_called_events",
-       am = "$enabled_feature_flags",
- ... (107 more removed lines; see GitHub link above)
+     var am = Qm(7934);
+     const Xm = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
```

#### 4. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L133-L134` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L11-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L11-L18) · [Before (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L133-L134)

```diff
-     function aU(mm, Hm) {
-       return -1 !== mm.indexOf(Hm)
+     function Om(mm) {
+       return new Promise(((xm, Qm) => {
+         mm.onsuccess = () => {
+           xm(mm.result)
+         }, mm.onerror = () => {
+           Qm(mm.error)
+         }
+       }))
```

#### 5. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L144-L159` → after: `L22-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L22-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L22-L29) · [Before (L144-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L144-L159)

```diff
-       var Hm;
-       const Um = [];
-       return null !== (Hm = JSON.stringify(mm, (function(mm, Hm) {
-         if ("bigint" == typeof Hm) return Hm.toString();
-         if ("function" != typeof Hm && "symbol" != typeof Hm) {
-           if (Hm instanceof Error) return {
-             name: Hm.name,
-             message: Hm.message,
-             stack: Hm.stack
-           };
-           if (Hm && "object" == typeof Hm) {
-             for (; Um.length > 0 && Um[Um.length - 1] !== this;) Um.pop();
-             if (Um.includes(Hm)) return "[Circular]";
-             Um.push(Hm)
-           }
-           return Hm
+       return new Promise(((xm, Qm) => {
+         mm.oncomplete = () => {
+           xm()
+         }, mm.onerror = () => {
+           Qm(mm.error)
+         }, mm.onabort = () => {
+           var xm;
+           Qm(null !== (xm = mm.error) && void 0 !== xm ? xm : new Error("IndexedDB transaction aborted"))
```

#### 6. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L161` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L31) · [Before (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L161)

```diff
-       }))) && void 0 !== Hm ? Hm : "null"
+       }))
```

#### 7. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L191` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L35) · [Before (L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L191)

```diff
-       return null === mm || "object" != typeof mm
+       return IDBKeyRange.bound([mm], [mm, []])
```

#### 8. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L195` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L39) · [Before (L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L195)

```diff
-       return {}.toString.call(mm) === `[object ${Hm}]`
+       return IDBKeyRange.bound([mm, xm], [mm, xm, []])
```

#### 9. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L197-L207` → after: `L41-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L41-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L41-L43) · [Before (L197-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L197-L207)

```diff
- 
-     function uU(mm) {
-       switch ({}.toString.call(mm)) {
-         case "[object Error]":
-         case "[object Exception]":
-         case "[object DOMException]":
-         case "[object DOMError]":
-         case "[object WebAssembly.Exception]":
-           return !0;
-         default:
-           return eU(mm, Error)
+     class cm {
+       constructor() {
+         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
```

#### 10. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L209-L219` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L45-L46) · [Before (L209-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L209-L219)

```diff
-     }
- 
-     function TU(mm) {
-       return "u" > typeof Event && eU(mm, Event)
-     }
- 
-     function eU(mm, Hm) {
-       try {
-         return mm instanceof Hm
-       } catch (mm) {
-         return !1
+       get working() {
+         return !this.failed
```

#### 11. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L221-L231` → after: `L48-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L48-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L48-L53) · [Before (L221-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L221-L231)

```diff
-     }
-     const SU = [!0, "true", 1, "1", "yes"],
-       rU = mm => aU(SU, mm),
-       gU = [!1, "false", 0, "0", "no"];
- 
-     function yU(mm, Hm, Um, dm, xm, Am, Dm) {
-       try {
-         var Bm = mm[Am](Dm),
-           Pm = Bm.value
-       } catch (mm) {
-         return void Um(mm)
+       static get supported() {
+         try {
+           return "undefined" !== typeof indexedDB
+         } catch {
+           return !1
+         }
```

#### 12. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L233-L248` → after: `L55-L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L55-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L55-L83) · [Before (L233-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L233-L248)

```diff
-       Bm.done ? Hm(Pm) : Promise.resolve(Pm).then(dm, xm)
-     }
- 
-     function EU(mm) {
-       return function() {
-         var Hm = this,
-           Um = arguments;
-         return new Promise((function(dm, xm) {
-           var Am = mm.apply(Hm, Um);
- 
-           function Dm(mm) {
-             yU(Am, dm, xm, Dm, Bm, "next", mm)
-           }
- 
-           function Bm(mm) {
-             yU(Am, dm, xm, Dm, Bm, "throw", mm)
+       putRecording(mm) {
+         this.write(["recordings"], (xm => {
+           xm.objectStore("recordings").put(mm)
+         }))
+       }
+       putVideoSequence(mm, xm, Qm) {
+         this.write(["recordings", "videoSequences"], (am => {
+           am.objectStore("recordings").put(mm), am.objectStore("videoSequences").put({
+             recordingId: mm.recordingId,
+             segmentId: xm,
+             sequence: Qm
+           })
+         }))
+       }
+       appendVideo(mm, xm) {
+         this.write(["videoHeaders", "videoChunks"], (Qm => {
+ ... (13 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L253-L279` → after: `L87-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L87-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L87-L95) · [Before (L253-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L253-L279)

```diff
-     }
-     const VU = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
-       WU = new Map,
-       OU = function(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-         if (!mm) return !1;
-         const Um = function(mm, Hm) {
-             let Um = "";
-             for (let dm = 0; Hm.length > dm; dm++) {
-               const mm = Hm[dm];
-               Um += mm.length + ":" + mm
-             }
-             return mm.length + ":" + mm + "|" + Hm.length + ":" + Um
-           }(mm, Hm),
-           dm = WU.get(Um);
-         if (void 0 !== dm) return dm;
- ... (11 more removed lines; see GitHub link above)
+       removeVideoChunks(mm, xm) {
+         this.write(["videoChunks"], (Qm => {
+           Qm.objectStore("videoChunks").delete(Ym(mm, xm))
+         }))
+       }
+       removeVideo(mm, xm) {
+         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (Qm => {
+           Qm.objectStore("videoHeaders").delete([mm, xm]), Qm.objectStore("videoChunks").delete(Ym(mm, xm)), Qm.objectStore("videoSequences").delete([mm, xm]), Qm.objectStore("videoProgress").delete([mm, xm])
+         }))
```
