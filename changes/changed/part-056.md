# Changed — Bundle Modifications Report (Part 056 / 142)

- **Updated at**: `2026-12-31T04:02 JST`
- **Part**: `56 / 142` (**418** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 055](part-055.md) · [Part 057 →](part-057.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/316.js` (f61kqq.249dffbe → 1snwdh.321deb68 · continued)

- **File**: `bundles/bloxd.io/chunks/js/316.js` (105 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064)

#### 38. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L259-L260` → after: `L259-L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L259-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L259-L260) · [Before (L259-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L259-L260)

```diff
-               xp: Ym ? (0, cm.f)(Ym, 1e3 * (null !== (nm = this.record.claims[mm]) && void 0 !== nm ? nm : 0)) : 0,
-               newLevel: gm > Om ? gm : null
+               xp: nD ? (0, sD.g)(nD, 1e3 * (null !== (TD = this.record.claims[DD]) && void 0 !== TD ? TD : 0)) : 0,
+               newLevel: vD > kD ? vD : null
```

#### 39. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L267` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L267) · [Before (L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L267)

```diff
-         const Qm = mm.length <= nm.g && new Set(mm).size === mm.length && mm.every((mm => this.isUnlocked(mm) && null !== this.Xy.getDefinition(mm) && this.release.isKeyShown(mm)));
+         const aD = DD.length <= TD.c && new Set(DD).size === DD.length && DD.every((DD => this.isUnlocked(DD) && null !== this.vy.getDefinition(DD) && this.release.isKeyShown(DD)));
```

#### 40. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L271-L272` → after: `L271-L272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L271-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L271-L272) · [Before (L271-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L271-L272)

```diff
-         const Qm = this.Xy.getAchievementSet(mm);
-         return Qm ? Object.keys(Qm.counters).flatMap((mm => "derived" === (0, Xm.B)(Qm, mm) ? [] : this.unlockReachedTargets(Qm, mm, xm))) : []
+         const aD = this.vy.getAchievementSet(DD);
+         return aD ? Object.keys(aD.counters).flatMap((DD => "derived" === (0, mD.F)(aD, DD) ? [] : this.unlockReachedTargets(aD, DD, ED))) : []
```

#### 41. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L275-L276` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L275-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L275-L276) · [Before (L275-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L275-L276)

```diff
-         const am = this.Xy.getAchievementSet(mm);
-         return am && Object.hasOwn(am.counters, xm) && (0, Xm.B)(am, xm) === Qm ? am : null
+         const cD = this.vy.getAchievementSet(DD);
+         return cD && Object.hasOwn(cD.counters, ED) && (0, mD.F)(cD, ED) === aD ? cD : null
```

#### 42. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L283-L285` → after: `L283-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L283-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L283-L285) · [Before (L283-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L283-L285)

```diff
-           }(Qm)) return console.warn(`Ignored achievement increment of ${mm}/${xm} by ${Qm}`), null;
-         const nm = (0, am.h)(mm, xm);
-         return this.record.counters[nm] = (null !== (Xm = this.record.counters[nm]) && void 0 !== Xm ? Xm : 0) + Qm, Om
+           }(aD)) return console.warn(`Ignored achievement increment of ${DD}/${ED} by ${aD}`), null;
+         const TD = (0, cD.f)(DD, ED);
+         return this.record.counters[TD] = (null !== (mD = this.record.counters[TD]) && void 0 !== mD ? mD : 0) + aD, kD
```

#### 43. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L288` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L288) · [Before (L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L288)

```diff
-         const Xm = this.unlockTargetsAt(mm, xm, this.record.counters[(0, am.h)(mm.scope, xm)], Qm);
+         const mD = this.unlockTargetsAt(DD, ED, this.record.counters[(0, cD.f)(DD.scope, ED)], aD);
```

#### 44. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L294-L295` → after: `L294-L295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L294-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L294-L295) · [Before (L294-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L294-L295)

```diff
-         for (const gm of (0, Xm.J)(mm, xm)) {
-           const xm = (0, am.h)(mm.scope, gm),
+         for (const vD of (0, mD.M)(DD, ED)) {
+           const ED = (0, cD.f)(DD.scope, vD),
```

#### 45. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L297) · [Before (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L297)

```diff
-           !(0, Xm.cb)(Ym, 1e3 * Om) && !this.isUnlocked(xm) && Qm >= Ym.progress.target && (this.record.unlocks[xm] = Om, this.record.showcase = (0, ym.b)(this.Xy, xm, this.record.showcase), nm.push(xm))
+           !(0, mD.fb)(nD, 1e3 * kD) && !this.isUnlocked(ED) && aD >= nD.progress.target && (this.record.unlocks[ED] = kD, this.record.showcase = (0, uD.d)(this.vy, ED, this.record.showcase), TD.push(ED))
```

#### 46. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L302-L303` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L302-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L302-L303) · [Before (L302-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L302-L303)

```diff
-     var bm = Qm(5355);
-     const Vm = (0, am.h)(Xm._, "modes_played");
+     var CD = aD(5279);
+     const FD = (0, cD.f)(mD.db, "modes_played");
```

#### 47. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L306-L307` → after: `L306-L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L306-L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L306-L307) · [Before (L306-L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L306-L307)

```diff
-       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Om.f,
-         Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, bm.v)();
+       let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kD.d,
+         aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, CD.A)();
```

#### 48. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L309` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L309) · [Before (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L309)

```diff
-           ...(0, nm.j)(),
+           ...(0, TD.d)(),
```

#### 49. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L320` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L320) · [Before (L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L320)

```diff
-         Xm = (0, gm.e)(xm, mm.releasedScopes),
+         mD = (0, vD.d)(ED, DD.releasedScopes),
```

#### 50. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L350` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L350) · [Before (L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L350)

```diff
-   44834: (mm, xm, Qm) => {
+   45266: (DD, ED, aD) => {
```

#### 51. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L355-L368` → after: `L355-L368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L355-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L355-L368) · [Before (L355-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L355-L368)

```diff
-     var am = Qm(123),
-       Xm = Qm(23),
-       Om = Qm(42432),
-       nm = Qm(42916),
-       gm = Qm(42465),
-       Ym = Qm(5261),
-       cm = Qm(44826),
-       Km = Qm(44819),
-       ym = Qm(44843),
-       em = Qm(44848),
-       Fm = Qm(44807),
-       bm = Qm(2695),
-       Vm = Qm(1747),
-       Dm = Qm(1756);
+     var cD = aD(140),
+       mD = aD(28),
+       kD = aD(42840),
+       TD = aD(43267),
+       vD = aD(42857),
+       nD = aD(5173),
+       sD = aD(45255),
+       ID = aD(45250),
+       uD = aD(45273),
+       yD = aD(45279),
+       SD = aD(45242),
+       CD = aD(2772),
+       FD = aD(1815),
+       jD = aD(1827);
```

#### 52. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L394-L395` → after: `L394-L395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L394-L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L394-L395) · [Before (L394-L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L394-L395)

```diff
-         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Om.f;
-         this.sender = mm, this.Xy = xm, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new um, this.backfills = new um, this.claimed = new um, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(tm())
+         let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kD.d;
+         this.sender = DD, this.vy = ED, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new VD, this.backfills = new VD, this.claimed = new VD, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(bD())
```

#### 53. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L422` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L422) · [Before (L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L422)

```diff
-         const xm = (0, nm.h)(mm);
+         const ED = (0, TD.k)(DD);
```

#### 54. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L426` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L426) · [Before (L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L426)

```diff
-         return mm.length <= gm.g && new Set(mm).size === mm.length && mm.every((mm => Object.hasOwn(this.snapshot.unlocks, mm) && null !== this.snapshot.shown.getDefinition(mm))) && this.sendShown({
+         return DD.length <= vD.c && new Set(DD).size === DD.length && DD.every((DD => Object.hasOwn(this.snapshot.unlocks, DD) && null !== this.snapshot.shown.getDefinition(DD))) && this.sendShown({
```

#### 55. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L437-L438` → after: `L437-L438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L437-L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L437-L438) · [Before (L437-L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L437-L438)

```diff
-         for (let am = 0; am < xm.length; am += nm.b) {
-           const mm = xm.slice(am, am + nm.b);
+         for (let cD = 0; cD < ED.length; cD += TD.c) {
+           const DD = ED.slice(cD, cD + TD.c);
```

#### 56. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L450` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L450) · [Before (L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L450)

```diff
-           return null === mm || (null === (Qm = (0, Ym.m)(xm)) || void 0 === Qm ? void 0 : Qm.scope) === mm
+           return null === DD || (null === (aD = (0, nD.k)(ED)) || void 0 === aD ? void 0 : aD.scope) === DD
```

#### 57. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L469` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L469) · [Before (L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L469)

```diff
-             return this.markClaimed(xm.keys), this.claimed.emit(xm), void Xm.k.LK("achievementsClaimed")
+             return this.markClaimed(ED.keys), this.claimed.emit(ED), void mD.l.Ou("achievementsClaimed")
```

#### 58. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L511` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L511) · [Before (L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L511)

```diff
-           releasedScopes: null !== (xm = mm.achReleasedScopes) && void 0 !== xm ? xm : [],
+           releasedScopes: null !== (ED = DD.achReleasedScopes) && void 0 !== ED ? ED : [],
```

#### 59. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L565` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L565) · [Before (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L565)

```diff
-           am = (0, cm.b)(this.Xy, xm, this.snapshot.showcase),
+           cD = (0, sD.d)(this.vy, ED, this.snapshot.showcase),
```

#### 60. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L605` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L605) · [Before (L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L605)

```diff
-         } = this.snapshot, Om = null === (Qm = (0, Ym.m)(mm)) || void 0 === Qm ? void 0 : Qm.scope;
+         } = this.snapshot, kD = null === (aD = (0, nD.k)(DD)) || void 0 === aD ? void 0 : aD.scope;
```

#### 61. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L612` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L612) · [Before (L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L612)

```diff
-         }, ...nm].slice(0, gm.l)
+         }, ...TD].slice(0, vD.f)
```

#### 62. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L615` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L615) · [Before (L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L615)

```diff
-         return (0, Fm.c)(mm, this.Xy)
+         return (0, SD.d)(DD, this.vy)
```

#### 63. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L625` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L625) · [Before (L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L625)

```diff
-         releasedScopes: Km.d.releasedSets,
+         releasedScopes: ID.b.releasedSets,
```

#### 64. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L628-L630` → after: `L628-L630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L628-L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L628-L630) · [Before (L628-L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L628-L630)

```diff
-         unlocks: (0, am.d)(),
-         claims: (0, am.d)(),
-         counters: (0, am.d)(),
+         unlocks: (0, cD.e)(),
+         claims: (0, cD.e)(),
+         counters: (0, cD.e)(),
```

#### 65. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L634` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L634) · [Before (L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L634)

```diff
-         companions: (0, am.d)()
+         companions: (0, cD.e)()
```

#### 66. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L639` → after: `L639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L639) · [Before (L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L639)

```diff
-       const xm = (0, am.d)();
+       const ED = (0, cD.e)();
```

#### 67. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L645` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L645) · [Before (L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L645)

```diff
-         this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, Dm.b.subscribe("connectedGameChanged", (() => {
+         this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, jD.d.subscribe("connectedGameChanged", (() => {
```

#### 68. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L680` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L680) · [Before (L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L680)

```diff
-   44819: (mm, xm, Qm) => {
+   45250: (DD, ED, aD) => {
```

#### 69. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L682` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L682) · [Before (L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L682)

```diff
-       d: () => Km,
+       b: () => ID,
```

#### 70. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L684` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L684) · [Before (L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L684)

```diff
-       j: () => cm
+       g: () => sD
```

#### 71. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L686-L689` → after: `L686-L689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L686-L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L686-L689) · [Before (L686-L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L686-L689)

```diff
-     var am = Qm(42440),
-       Xm = Qm(5275),
-       Om = Qm(5261),
-       nm = Qm(5268);
+     var cD = aD(42847),
+       mD = aD(5191),
+       kD = aD(5173),
+       TD = aD(5182);
```

#### 72. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L692` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L692) · [Before (L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L692)

```diff
-       return (0, Xm.f)() || am.j.includes(mm)
+       return (0, mD.f)() || cD.h.includes(DD)
```

#### 73. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L697` → after: `L697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L697) · [Before (L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L697)

```diff
-       return (0, Xm.f)() || (0, am.g)(mm, xm, Qm)
+       return (0, mD.f)() || (0, cD.e)(DD, ED, aD)
```

#### 74. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L701` → after: `L701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L701) · [Before (L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L701)

```diff
-       return xm === nm._ || (0, Om.j)(xm) || ("all" === mm || mm.includes(xm)) && gm(xm)
+       return ED === TD.db || (0, kD.j)(ED) || ("all" === DD || DD.includes(ED)) && vD(ED)
```

#### 75. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L714` → after: `L714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L714) · [Before (L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L714)

```diff
-   42005: (mm, xm, Qm) => {
+   42397: (DD, ED, aD) => {
```

#### 76. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L716-L719` → after: `L716-L719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L716-L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L716-L719) · [Before (L716-L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L716-L719)

```diff
-       b: () => Xm,
-       f: () => Vm,
-       j: () => bm,
-       n: () => ym
+       e: () => mD,
+       i: () => FD,
+       k: () => CD,
+       o: () => uD
```

#### 77. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L721` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L721) · [Before (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L721)

```diff
-     var am = Qm(39912);
+     var cD = aD(40229);
```

#### 78. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L725` → after: `L725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L725) · [Before (L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L725)

```diff
-       gm = am.c,
+       vD = cD.e,
```

#### 79. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L780` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L780) · [Before (L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L780)

```diff
-         }))) && void 0 !== xm ? xm : em[0])[0]
+         }))) && void 0 !== ED ? ED : yD[0])[0]
```

#### 80. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L785` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L785) · [Before (L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L785)

```diff
-   42465: (mm, xm, Qm) => {
+   42857: (DD, ED, aD) => {
```

#### 81. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L788-L791` → after: `L790-L791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L790-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L790-L791) · [Before (L788-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L788-L791)

```diff
-       g: () => gm,
-       j: () => em,
-       l: () => cm,
-       p: () => Fm
+       f: () => sD,
+       j: () => SD
```

#### 82. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L793-L796` → after: `L793-L796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L793-L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L793-L796) · [Before (L793-L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L793-L796)

```diff
-     var am = Qm(123),
-       Xm = Qm(5261),
-       Om = Qm(5268),
-       nm = Qm(5256);
+     var cD = aD(140),
+       mD = aD(5173),
+       kD = aD(5182),
+       TD = aD(5169);
```

#### 83. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L806-L808` → after: `L806-L808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L806-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L806-L808) · [Before (L806-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L806-L808)

```diff
-         unlocks: (0, am.d)(),
-         claims: (0, am.d)(),
-         counters: (0, am.d)(),
+         unlocks: (0, cD.e)(),
+         claims: (0, cD.e)(),
+         counters: (0, cD.e)(),
```

#### 84. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L813-L814` → after: `L813-L814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L813-L814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L813-L814) · [Before (L813-L814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L813-L814)

```diff
-         seeds: (0, am.d)(),
-         companions: (0, am.d)(),
+         seeds: (0, cD.e)(),
+         companions: (0, cD.e)(),
```

#### 85. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L816` → after: `L816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L816) · [Before (L816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L816)

```diff
-         allowanceFullAt: (0, am.d)(),
+         allowanceFullAt: (0, cD.e)(),
```

#### 86. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L818` → after: `L818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L818) · [Before (L818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L818)

```diff
-         unknownFields: (0, am.d)()
+         unknownFields: (0, cD.e)()
```

#### 87. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L825` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L825) · [Before (L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L825)

```diff
-           return "string" === typeof mm && (null === (xm = (0, Xm.m)(mm)) || void 0 === xm ? void 0 : xm.scope) === Om._
+           return "string" === typeof DD && (null === (ED = (0, mD.k)(DD)) || void 0 === ED ? void 0 : ED.scope) === kD.db
```

#### 88. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L831` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L831) · [Before (L831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L831)

```diff
-   44811: (mm, xm, Qm) => {
+   45244: (DD, ED, aD) => {
```

#### 89. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L833` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L833) · [Before (L833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L833)

```diff
-       e: () => Vm
+       d: () => FD
```

#### 90. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L835-L839` → after: `L835-L839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L835-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L835-L839) · [Before (L835-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L835-L839)

```diff
-     var am = Qm(123),
-       Xm = Qm(44819),
-       Om = Qm(5261),
-       nm = Qm(42432),
-       gm = Qm(5268);
+     var cD = aD(140),
+       mD = aD(45250),
+       kD = aD(5173),
+       TD = aD(42840),
+       vD = aD(5182);
```

#### 91. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L842` → after: `L842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L842) · [Before (L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L842)

```diff
-       return (0, gm.Y)(mm, Number.POSITIVE_INFINITY)
+       return (0, vD.cb)(DD, Number.POSITIVE_INFINITY)
```

#### 92. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L846` → after: `L846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L846) · [Before (L846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L846)

```diff
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ym(mm)).reduce(((xm, Qm) => xm + (0, gm.X)(mm.achievements[Qm])), 0)
+       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nD(DD)).reduce(((ED, aD) => ED + (0, vD._)(DD.achievements[aD])), 0)
```

#### 93. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L859` → after: `L859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L859) · [Before (L859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L859)

```diff
-       return Object.keys(mm.achievements).every(xm) && Object.keys(mm.counters).every(Qm) ? mm : {
+       return Object.keys(DD.achievements).every(ED) && Object.keys(DD.counters).every(aD) ? DD : {
```

#### 94. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L861-L862` → after: `L861-L862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L861-L862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L861-L862) · [Before (L861-L862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L861-L862)

```diff
-         achievements: (0, am.f)(mm.achievements, xm),
-         counters: (0, am.f)(mm.counters, Qm)
+         achievements: (0, cD.h)(DD.achievements, ED),
+         counters: (0, cD.h)(DD.counters, aD)
```

#### 95. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L869` → after: `L869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L869) · [Before (L869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L869)

```diff
-           const Qm = null === (xm = (0, Om.m)(mm)) || void 0 === xm ? void 0 : xm.scope;
+           const aD = null === (ED = (0, kD.k)(DD)) || void 0 === ED ? void 0 : ED.scope;
```

#### 96. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L872` → after: `L872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L872) · [Before (L872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L872)

```diff
-           const xm = (0, Om.m)(mm);
+           const ED = (0, kD.k)(DD);
```

#### 97. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L878` → after: `L878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L878) · [Before (L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L878)

```diff
-         const Qm = mm.sets.filter((Qm => Qm !== mm.globalSet && (0, Xm.j)(xm, Qm.scope))).map(ym),
+         const aD = DD.sets.filter((aD => aD !== DD.globalSet && (0, mD.g)(ED, aD.scope))).map(uD),
```

#### 98. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L893` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L893) · [Before (L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L893)

```diff
-             for (; em < Om.length && Om[em].target <= ym;) ym += (0, gm.X)(mm.achievements[Om[em].id]), em++;
+             for (; yD < kD.length && kD[yD].target <= uD;) uD += (0, vD._)(DD.achievements[kD[yD].id]), yD++;
```

#### 99. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L906` → after: `L906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L906) · [Before (L906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L906)

```diff
-         this.shown = Fm ? mm : new nm.b(em), this.scopes = em.map((mm => {
+         this.shown = SD ? DD : new TD.b(yD), this.scopes = yD.map((DD => {
```

#### 100. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L925` → after: `L925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L925) · [Before (L925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L925)

```diff
-   44826: (mm, xm, Qm) => {
+   45255: (DD, ED, aD) => {
```

#### 101. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L927` → after: `L927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L927) · [Before (L927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L927)

```diff
-       b: () => gm
+       d: () => vD
```

#### 102. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L929-L930` → after: `L929-L930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L929-L930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L929-L930) · [Before (L929-L930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L929-L930)

```diff
-     var am = Qm(5261),
-       Xm = Qm(5268);
+     var cD = aD(5173),
+       mD = aD(5182);
```

#### 103. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L934` → after: `L934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L934) · [Before (L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L934)

```diff
-       const nm = (0, am.m)(xm),
+       const TD = (0, cD.k)(ED),
```

#### 104. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L937` → after: `L937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L937) · [Before (L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L937)

```diff
-       return gm && void 0 !== Ym ? (0, Xm.T)(gm, Ym).map((mm => (0, am.h)(gm.scope, mm))) : []
+       return vD && void 0 !== nD ? (0, mD.V)(vD, nD).map((DD => (0, cD.f)(vD.scope, DD))) : []
```

#### 105. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L942` → after: `L942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/316.js#L942) · [Before (L942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/316.js#L942)

```diff
-       return am >= 0 && am < mm.indexOf(Qm) ? Qm : xm
+       return cD >= 0 && cD < DD.indexOf(aD) ? aD : ED
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/317.js` (f61kqq.249dffbe → 1snwdh.321deb68)

- **File**: `bundles/bloxd.io/chunks/js/317.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9)

#### 1. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/317.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/317.js#L4)

```diff
-   42099: (mm, xm, Qm) => {
+   42479: (DD, ED, aD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/317.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/317.js#L6)

```diff
-       return Qm(42103)
+       return aD(42483)
```

#### 3. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/317.js#L10) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/317.js#L10)

```diff
-       return Qm(42112)
+       return aD(42487)
```

#### 4. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/317.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/317.js#L18-L19)

```diff
-       h: () => am,
-       i: () => Xm
+       e: () => cD,
+       h: () => mD
```

#### 5. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/317.js#L22) · [Before (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/317.js#L22)

```diff
-   42103: (mm, xm, Qm) => {
+   42483: (DD, ED, aD) => {
```

#### 6. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/317.js#L25) · [Before (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/317.js#L25)

```diff
-   42112: (mm, xm, Qm) => {
+   42487: (DD, ED, aD) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/318.js` (f61kqq.249dffbe → 1snwdh.321deb68)

- **File**: `bundles/bloxd.io/chunks/js/318.js` (210 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c)

#### 1. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L4)

```diff
-   42277: (mm, xm, Qm) => {
+   42634: (DD, ED, aD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L10-L11) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L11)

```diff
-       p: () => cm
+       p: () => vD,
+       q: () => sD
```

#### 3. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L26) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L26)

```diff
-       return mm instanceof WebAssembly.RuntimeError || mm instanceof am || Xm(mm) && Om.test(null !== (xm = mm.stack) && void 0 !== xm ? xm : "")
+       return DD instanceof WebAssembly.RuntimeError || DD instanceof cD || mD(DD) && kD.test(null !== (ED = DD.stack) && void 0 !== ED ? ED : "")
```

#### 4. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L35) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L35)

```diff
-       if (xm % Xm !== 0 || xm + Qm > mm.byteLength) throw new am(`${Om}: ${Qm} bytes at ${xm}, ${Xm}-aligned, outside ${mm.byteLength} bytes of memory`)
+       if (ED % mD !== 0 || ED + aD > DD.byteLength) throw new cD(`${kD}: ${aD} bytes at ${ED}, ${mD}-aligned, outside ${DD.byteLength} bytes of memory`)
```

#### 5. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L46` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L46) · [Before (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L46)

```diff
-   42137: (mm, xm, Qm) => {
+   42506: (DD, ED, aD) => {
```

#### 6. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L56-L57` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L55) · [Before (L56-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L56-L57)

```diff
-       s: () => ox,
-       w: () => PQ,
+       u: () => NE,
```

#### 7. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L62` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L60) · [Before (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L62)

```diff
-       I: () => kQ,
+       J: () => ja,
```

#### 8. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L64-L65` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L62-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L62-L64) · [Before (L64-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L64-L65)

```diff
-       O: () => Ix,
-       R: () => fx,
+       M: () => Aa,
+       Q: () => fE,
+       U: () => XE,
```

#### 9. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L67-L68` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L66-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L66-L67) · [Before (L67-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L67-L68)

```diff
-       Z: () => Hx,
-       $: () => Cx,
+       X: () => HE,
+       Y: () => OE,
```

#### 10. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L71-L72` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L71) · [Before (L71-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L71-L72)

```diff
-       eb: () => xQ,
-       gb: () => QQ,
+       fb: () => Da,
```

#### 11. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L74-L76` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L73-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L73-L75) · [Before (L74-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L74-L76)

```diff
-       mb: () => aQ,
-       qb: () => XQ,
-       rb: () => mQ,
+       kb: () => ba,
+       lb: () => aa,
+       pb: () => ca,
```

#### 12. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L78` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L77-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L77-L78) · [Before (L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L78)

```diff
-       ub: () => OQ,
+       tb: () => UE,
+       vb: () => ma,
```

#### 13. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L80` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L80-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L80-L81) · [Before (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L80)

```diff
-       zb: () => vx,
+       yb: () => nE,
+       Ab: () => sE,
```

#### 14. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L82` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L83-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L83-L84) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L82)

```diff
-       Hb: () => KQ,
+       Eb: () => WE,
+       Gb: () => AE,
```

#### 15. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L84-L85` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L86) · [Before (L84-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L84-L85)

```diff
-       Kb: () => kx,
-       Mb: () => FQ,
+       Nb: () => iE,
```

#### 16. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L87-L89` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L88-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L88-L89) · [Before (L87-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L87-L89)

```diff
-       Tb: () => uQ,
-       Zb: () => yx,
-       Wb: () => Kx
+       Yb: () => uE,
+       Ub: () => IE
```

#### 17. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L91-L110` → after: `L91-L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L91-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L91-L110) · [Before (L91-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L91-L110)

```diff
-     var am = Qm(811),
-       Xm = Qm(454),
-       Om = Qm(936),
-       nm = Qm(941),
-       gm = Qm(16),
-       Ym = Qm(2338),
-       cm = Qm(1603),
-       Km = Qm(7621),
-       ym = Qm(1004),
-       em = Qm(1e3),
-       Fm = Qm(6476),
-       bm = Qm(89),
-       Vm = Qm(798),
-       Dm = Qm(822),
-       um = Qm(998),
-       Pm = Qm(32),
- ... (4 more removed lines; see GitHub link above)
+     var cD = aD(795),
+       mD = aD(442),
+       kD = aD(918),
+       TD = aD(925),
+       vD = aD(25),
+       nD = aD(2381),
+       sD = aD(1669),
+       ID = aD(7662),
+       uD = aD(1001),
+       yD = aD(994),
+       SD = aD(6482),
+       CD = aD(104),
+       FD = aD(785),
+       jD = aD(806),
+       VD = aD(985),
+       eD = aD(44),
+ ... (4 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L113-L117` → after: `L113-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L113-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L113-L115) · [Before (L113-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L113-L117)

```diff
-       Sm = Qm(1051),
-       Tm = Qm(964),
-       rm = Qm(978),
-       dm = Qm(790),
-       sm = Qm(785),
+       ND = aD(1059),
+       GD = aD(955),
+       tD = aD(967),
```

#### 19. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L119-L128` → after: `L117-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L117-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L117-L128) · [Before (L119-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L119-L128)

```diff
-       fm = Qm(8532),
-       hm = Qm(42142),
-       Um = Qm(1123),
-       Nm = Qm(42145),
-       wm = Qm(42153),
-       Im = Qm(42162),
-       Em = Qm(39642),
-       Bm = Qm(42170),
-       pm = Qm(39655),
-       lm = Qm(42177);
+       HD = aD(771),
+       QD = aD(769),
+       rD = aD(8578),
+       qD = aD(42511),
+       BD = aD(1144),
+       JD = aD(42519),
+       RD = aD(42524),
+       XD = aD(42529),
+       oD = aD(39963),
+       LD = aD(42537),
+       xD = aD(39982),
+       iD = aD(42545);
```

#### 20. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L351` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L351) · [Before (L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L351)

```diff
-         return await (0, Um.m)(Om(), Qm, `the old Intel draw check didn't settle in ${Qm/1e3} s`)
+         return await (0, BD.l)(kD(), aD, `the old Intel draw check didn't settle in ${aD/1e3} s`)
```

#### 21. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L353` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L353) · [Before (L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L353)

```diff
-         return gm instanceof Um.i ? (Xm = !0, "timeout") : (console.warn("The old Intel draw check failed.", gm), "error")
+         return vD instanceof BD.f ? (mD = !0, "timeout") : (console.warn("The old Intel draw check failed.", vD), "error")
```

#### 22. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L371` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L371) · [Before (L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L371)

```diff
-       return mm && (0, dm.E)(am, xm), (0, dm.h)(am), console.info(`Old Intel draw check: ${am}.`), am
+       return DD && (0, KD.A)(cD, ED), (0, KD.d)(cD), console.info(`Old Intel draw check: ${cD}.`), cD
```

#### 23. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L373` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L373) · [Before (L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L373)

```diff
-     var Ox = Qm(42185);
+     var mE = aD(42551);
```

#### 24. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L414` → after: `L414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L414) · [Before (L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L414)

```diff
-         Qm = "number" === typeof mm && mm > 0 ? mm : null
+         aD = "number" === typeof DD && DD > 0 ? DD : null
```

#### 25. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L445` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L445) · [Before (L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L445)

```diff
-       return null !== Qm && Zx.has((0, nm.l)(Qm.vendor, Qm.renderer))
+       return null !== aD && ME.has((0, TD.j)(aD.vendor, aD.renderer))
```

#### 26. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L458` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L458) · [Before (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L458)

```diff
-       return void 0 !== am ? am : "android_arm" === mm && xm === Fx && "mobileAndroid" !== Qm ? "webgpu_default" : "webgl_default"
+       return void 0 !== cD ? cD : "android_arm" === DD && ED === SE && "mobileAndroid" !== aD ? "webgpu_default" : "webgl_default"
```

#### 27. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L465-L466` → after: `L465-L466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L465-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L465-L466) · [Before (L465-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L465-L466)

```diff
-         const Ym = null !== (Qm = null === (am = mm.info) || void 0 === am ? void 0 : am.vendor) && void 0 !== Qm ? Qm : "";
-         return "windows" === (0, bm.getOperatingSystem)() && "" !== Ym && "intel" !== (0, bm.normaliseGpuVendor)(Ym) ? null : ((0, bm.seedGpuVendor)(Ym), (0, Sm.h)() ? "webgl_default" : Sx((0, Om.k)(), function(mm, xm, Qm) {
+         const nD = null !== (aD = null === (cD = DD.info) || void 0 === cD ? void 0 : cD.vendor) && void 0 !== aD ? aD : "";
+         return "windows" === (0, CD.getOperatingSystem)() && "" !== nD && "intel" !== (0, CD.normaliseGpuVendor)(nD) ? null : ((0, CD.seedGpuVendor)(nD), (0, ND.f)() ? "webgl_default" : NE((0, kD.l)(), function(DD, ED, aD) {
```

#### 28. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L468-L469` → after: `L468-L469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L468-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L468-L469) · [Before (L468-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L468-L469)

```diff
-           return Qm !== bx || "" !== mm && !(0, nm.q)(mm, bx) ? am && null !== Qm && (0, nm.q)(mm, Qm) ? Qm : (0, nm.j)(mm, xm) : bx
-         }(Ym, null !== (Xm = null === (gm = mm.info) || void 0 === gm ? void 0 : gm.architecture) && void 0 !== Xm ? Xm : "", (0, nm.u)(), xm), Dm.siteUsed))
+           return aD !== CE || "" !== DD && !(0, TD.q)(DD, CE) ? cD && null !== aD && (0, TD.q)(DD, aD) ? aD : (0, TD.g)(DD, ED) : CE
+         }(nD, null !== (mD = null === (vD = DD.info) || void 0 === vD ? void 0 : vD.architecture) && void 0 !== mD ? mD : "", (0, TD.s)(), ED), jD.siteUsed))
```

#### 29. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L481` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L481) · [Before (L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L481)

```diff
-           if ("windows" !== mm || "amd" !== (0, bm.normaliseGpuVendor)(xm.vendor) || ![...Am.b.values()].some(Xm)) return !1;
+           if ("windows" !== DD || "amd" !== (0, CD.normaliseGpuVendor)(ED.vendor) || ![...wD.e.values()].some(mD)) return !1;
```

#### 30. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L483-L484` → after: `L483-L484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L483-L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L483-L484) · [Before (L483-L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L483-L484)

```diff
-             gm = null === nm ? void 0 : (0, Om.r)(nm.renderer),
-             Ym = void 0 === gm ? void 0 : Am.b.get(gm);
+             vD = null === TD ? void 0 : (0, kD.n)(TD.renderer),
+             nD = void 0 === vD ? void 0 : wD.e.get(vD);
```

#### 31. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L486` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L486) · [Before (L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L486)

```diff
-         }(null !== (xm = (0, bm.pageOperatingSystem)()) && void 0 !== xm ? xm : "other", mm, (() => {
+         }(null !== (ED = (0, CD.pageOperatingSystem)()) && void 0 !== ED ? ED : "other", DD, (() => {
```

#### 32. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L488` → after: `L488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L488) · [Before (L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L488)

```diff
-           return Qm = !0, Xm = null !== (mm = (0, sm.m)()) && void 0 !== mm ? mm : (0, sm.y)(), Xm
+           return aD = !0, mD = null !== (DD = (0, HD.h)()) && void 0 !== DD ? DD : (0, HD.t)(), mD
```

#### 33. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L490-L491` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L490-L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L490-L491) · [Before (L490-L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L490-L491)

```diff
-         if ((0, Am.t)(gm, Qm ? function(mm, xm, Qm) {
-             const am = null === Qm ? "unknown" : (0, Am.e)(Qm.renderer);
+         if ((0, wD.r)(vD, aD ? function(DD, ED, aD) {
+             const cD = null === aD ? "unknown" : (0, wD.f)(aD.renderer);
```

#### 34. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L493-L494` → after: `L493-L494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L493-L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L493-L494) · [Before (L493-L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L493-L494)

```diff
-               const Qm = (0, nm.l)(xm.vendor, xm.renderer),
-                 am = (0, nm.j)(mm.vendor, mm.architecture);
+               const aD = (0, TD.j)(ED.vendor, ED.renderer),
+                 cD = (0, TD.g)(DD.vendor, DD.architecture);
```

#### 35. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L497` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L497) · [Before (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L497)

```diff
-             }(xm, Qm) ? am : "unknown"
+             }(ED, aD) ? cD : "unknown"
```

#### 36. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L499-L500` → after: `L499-L500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L499-L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L499-L500) · [Before (L499-L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L499-L500)

```diff
-         const Ym = Vm.e.vega_igpu_webgpu_v1;
-         return "vega_webgl2" !== Ym && am.vb.has(Ym) ? "vega_webgl2" : Ym
+         const nD = FD.b.vega_igpu_webgpu_v1;
+         return "vega_webgl2" !== nD && cD.Fb.has(nD) ? "vega_webgl2" : nD
```

#### 37. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L507-L508` → after: `L507-L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L507-L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L507-L508) · [Before (L507-L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L507-L508)

```diff
-         gpu: null !== (mm = navigator.gpu) && void 0 !== mm ? mm : null,
-         webgl2: lm.e,
+         gpu: null !== (DD = navigator.gpu) && void 0 !== DD ? DD : null,
+         webgl2: iD.i,
```

#### 38. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L510` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L510) · [Before (L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L510)

```diff
-           let xm, Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hm.b;
+           let ED, aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qD.c;
```

#### 39. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L523` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L523) · [Before (L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L523)

```diff
-               ("number" !== typeof Qm || Qm < Om) && am.push(`limit:${Xm}`)
+               ("number" !== typeof aD || aD < kD) && cD.push(`limit:${mD}`)
```

#### 40. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L536-L542` → after: `L536-L542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L536-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L536-L542) · [Before (L536-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L536-L542)

```diff
-         webgl1First: () => Nx((() => kx((0, bm.getOperatingSystem)(), sm.y))),
-         offAfterLoss: mm => Nx((() => mm ? (0, tm.I)() : gm.e.isWebGpuOffAfterLoss())),
-         fewWasmMemories: rm.b,
-         firefox148: Tm.c,
-         winOldChromium: () => om.m,
-         oldIntelDriver: mm => Nx((() => (0, Jm.g)(mm))),
-         intelGen9: mm => Nx((() => (0, Jm.y)(mm))),
+         webgl1First: () => JE((() => AE((0, CD.getOperatingSystem)(), HD.t))),
+         offAfterLoss: DD => JE((() => DD ? (0, bD.K)() : vD.d.isWebGpuOffAfterLoss())),
+         fewWasmMemories: tD.e,
+         firefox148: GD.d,
+         winOldChromium: () => PD.k,
+         oldIntelDriver: DD => JE((() => (0, WD.f)(DD))),
+         intelGen9: DD => JE((() => (0, WD.o)(DD))),
```

#### 41. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L544` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L544) · [Before (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L544)

```diff
-           Pm.f.setItem(Jm.V, mm)
+           eD.h.setItem(WD.D, DD)
```

#### 42. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L548` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L548) · [Before (L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L548)

```diff
-           Pm.f.setItem(Jm.U, mm)
+           eD.h.setItem(WD.C, DD)
```

#### 43. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L553-L554` → after: `L553-L554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L553-L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L553-L554) · [Before (L553-L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L553-L554)

```diff
-           const Qm = (0, nm.j)(mm.vendor, mm.architecture);
-           return Jx(null !== (xm = (0, bm.pageOperatingSystem)()) && void 0 !== xm ? xm : "other", Qm) || "vega_webgl2" === rx(mm)
+           const aD = (0, TD.g)(DD.vendor, DD.architecture);
+           return WE(null !== (ED = (0, CD.pageOperatingSystem)()) && void 0 !== ED ? ED : "other", aD) || "vega_webgl2" === tE(DD)
```

#### 44. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L557` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L557) · [Before (L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L557)

```diff
-           Pm.f.setItem(Jm.Z, mm);
+           eD.h.setItem(WD.M, DD);
```

#### 45. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L561-L566` → after: `L561-L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L561-L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L561-L566) · [Before (L561-L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L561-L566)

```diff
-             const Qm = Pm.f.getItem(Jm.U);
-             if ("windows" === xm && !km.d.has(Qm)) return !1;
-             const am = (0, sm.i)();
-             return (0, km.i)({
-               gpuClass: (0, Om.k)(),
-               webGpuSettingOn: !0 === Pm.f.getItem(Xm.Uc),
+             const aD = eD.h.getItem(WD.C);
+             if ("windows" === ED && !AD.e.has(aD)) return !1;
+             const cD = (0, HD.f)();
+             return (0, AD.h)({
+               gpuClass: (0, kD.l)(),
+               webGpuSettingOn: !0 === eD.h.getItem(mD.Fc),
```

#### 46. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L570` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L570) · [Before (L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L570)

```diff
-               adapterFamily: null === am ? null : (0, nm.j)(am.vendor, am.architecture)
+               adapterFamily: null === cD ? null : (0, TD.g)(cD.vendor, cD.architecture)
```

#### 47. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L573` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L573) · [Before (L573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L573)

```diff
-           (0, km.m)(xm)
+           (0, AD.i)(ED)
```

#### 48. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L576-L577` → after: `L576-L577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L576-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L576-L577) · [Before (L576-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L576-L577)

```diff
-         storeOldIntelSeen: dm.d,
-         oldIntelDefault: dm.x,
+         storeOldIntelSeen: KD.c,
+         oldIntelDefault: KD.v,
```

#### 49. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L580` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L580) · [Before (L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L580)

```diff
-         oldIntelPassDirect: dm.l,
+         oldIntelPassDirect: KD.i,
```

#### 50. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L585` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L585) · [Before (L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L585)

```diff
-           return Gx ??= null !== (mm = null === Qm || void 0 === Qm ? void 0 : Qm.from) && void 0 !== mm ? mm : null, null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.asked) && void 0 !== xm ? xm : null
+           return QE ??= null !== (DD = null === aD || void 0 === aD ? void 0 : aD.from) && void 0 !== DD ? DD : null, null !== (ED = null === aD || void 0 === aD ? void 0 : aD.asked) && void 0 !== ED ? ED : null
```

#### 51. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L588-L589` → after: `L588-L589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L588-L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L588-L589) · [Before (L588-L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L588-L589)

```diff
-           const mm = wx((0, cm.e)());
-           return "webgpu" === mm && (0, Sm.h)() ? null : mm
+           const DD = RE((0, sD.f)());
+           return "webgpu" === DD && (0, ND.f)() ? null : DD
```

#### 52. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L592-L595` → after: `L592-L595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L592-L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L592-L595) · [Before (L592-L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L592-L595)

```diff
-           if ((0, Sm.h)()) return null;
-           if ("setting" === (0, em.p)()) return !1;
-           const mm = Pm.f.getItem(Xm.Uc);
-           return "boolean" === typeof mm ? mm : null
+           if ((0, ND.f)()) return null;
+           if ("setting" === (0, yD.m)()) return !1;
+           const DD = eD.h.getItem(mD.Fc);
+           return "boolean" === typeof DD ? DD : null
```

#### 53. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L597` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L597) · [Before (L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L597)

```diff
-         heldBack: () => om.e,
+         heldBack: () => PD.d,
```

#### 54. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L599` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L599) · [Before (L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L599)

```diff
-           Pm.f.setItem(Jm.Q, mm)
+           eD.h.setItem(WD.z, DD)
```

#### 55. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L602` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L602) · [Before (L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L602)

```diff
-         mF: () => Nx((() => (0, Fm.d)(bm.featureFlags.settings.canUseShaderPacks))),
+         yC: () => JE((() => (0, SD.d)(CD.featureFlags.settings.canUseShaderPacks))),
```

#### 56. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L604` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L604) · [Before (L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L604)

```diff
-         defaultCompatibility: pm.b
+         defaultCompatibility: xD.c
```

#### 57. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L610` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L610) · [Before (L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L610)

```diff
-       return null !== (mm = null === (xm = hx(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === xm ? void 0 : xm.asked) && void 0 !== mm ? mm : null
+       return null !== (DD = null === (ED = qE(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === ED ? void 0 : ED.asked) && void 0 !== DD ? DD : null
```

#### 58. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L620` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L620) · [Before (L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L620)

```diff
-       if ((0, Ym.o)("render") && "webgl1" === (0, Ym.k)("renderer")) return {
+       if ((0, nD.n)("render") && "webgl1" === (0, nD.l)("renderer")) return {
```

#### 59. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L625-L626` → after: `L625-L626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L625-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L625-L626) · [Before (L625-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L625-L626)

```diff
-         ["url", () => new URLSearchParams(window.location.search).get(ym.e)],
-         ["key", () => Pm.f.getItem(ym.h)],
+         ["url", () => new URLSearchParams(window.location.search).get(uD.d)],
+         ["key", () => eD.h.getItem(uD.f)],
```

#### 60. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L695` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L695) · [Before (L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L695)

```diff
-           Pm = await (0, Um.m)((0, Gm.p)(em.gpu, {
+           eD = await (0, BD.l)((0, QD.o)(yD.gpu, {
```

#### 61. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L697` → after: `L697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L697) · [Before (L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L697)

```diff
-           }), AQ, `requestAdapter didn't settle in ${AQ/1e3} s`)
+           }), wa, `requestAdapter didn't settle in ${wa/1e3} s`)
```

#### 62. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L709` → after: `L709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L709) · [Before (L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L709)

```diff
-         const Am = (0, Gm.b)(tm);
+         const wD = (0, QD.d)(bD);
```

#### 63. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L711` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L711) · [Before (L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L711)

```diff
-         const Zm = mm.windows() && ox((0, nm.j)(Am.vendor, Am.architecture));
+         const MD = DD.windows() && PE((0, TD.g)(wD.vendor, wD.architecture));
```

#### 64. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L721-L722` → after: `L721-L722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L721-L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L721-L722) · [Before (L721-L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L721-L722)

```diff
-         const rm = bm && Tm ? null !== (Qm = null === (am = mm.oldIntelDefault) || void 0 === am ? void 0 : am.call(mm)) && void 0 !== Qm ? Qm : "webgl2" : null,
-           sm = null === rm ? null : (0, dm.o)(rm);
+         const tD = CD && GD ? null !== (aD = null === (cD = DD.oldIntelDefault) || void 0 === cD ? void 0 : cD.call(DD)) && void 0 !== aD ? aD : "webgl2" : null,
+           HD = null === tD ? null : (0, KD.l)(tD);
```

#### 65. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L728` → after: `L728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L728) · [Before (L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L728)

```diff
-           }, mm)) && void 0 !== Xm ? Xm : Jm ? "compatibility_mode" : "none", Am),
+           }, DD)) && void 0 !== mD ? mD : WD ? "compatibility_mode" : "none", wD),
```

#### 66. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L730-L731` → after: `L730-L731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L730-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L730-L731) · [Before (L730-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L730-L731)

```diff
-           Nm = hm && null !== (Om = null === (gm = mm.vegaWebGpuArm) || void 0 === gm ? void 0 : gm.call(mm, Am)) && void 0 !== Om ? Om : null,
-           wm = null === Nm || "vega_webgl2" === Nm ? fm : {
+           JD = qD && null !== (kD = null === (vD = DD.vegaWebGpuArm) || void 0 === vD ? void 0 : vD.call(DD, wD)) && void 0 !== kD ? kD : null,
+           RD = null === JD || "vega_webgl2" === JD ? rD : {
```

#### 67. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L744-L745` → after: `L744-L745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L744-L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L744-L745) · [Before (L744-L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L744-L745)

```diff
-           const xm = null === (lm = pm ? Em : null === (Mm = mm.drawsIndirect) || void 0 === Mm ? void 0 : Mm.call(mm, Im, !1)) || void 0 === lm || lm;
-           if ("pass" !== (null !== (im = await (null === (Wm = mm.oldIntelDrawCheck) || void 0 === Wm ? void 0 : Wm.call(mm, pm, xm))) && void 0 !== im ? im : "error")) return um("old_intel_selftest", Am)
+           const ED = null === (iD = xD ? oD : null === (zD = DD.drawsIndirect) || void 0 === zD ? void 0 : zD.call(DD, XD, !1)) || void 0 === iD || iD;
+           if ("pass" !== (null !== (fD = await (null === (lD = DD.oldIntelDrawCheck) || void 0 === lD ? void 0 : lD.call(DD, xD, ED))) && void 0 !== fD ? fD : "error")) return VD("old_intel_selftest", wD)
```

#### 68. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L748` → after: `L748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L748) · [Before (L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L748)

```diff
-       }(mm).finally(dm.A);
+       }(DD).finally(KD.y);
```

#### 69. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L785` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L785) · [Before (L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L785)

```diff
-       return "pack" === Qm || "claim" === Qm ? void 0 : (0, pm.f)(Qm, mm.defaultCompatibility)
+       return "pack" === aD || "claim" === aD ? void 0 : (0, xD.j)(aD, DD.defaultCompatibility)
```

#### 70. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L791` → after: `L791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L791) · [Before (L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L791)

```diff
-         am = null === xm && !0 !== Qm && mm.mF(),
+         cD = null === ED && !0 !== aD && DD.yC(),
```

#### 71. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L835-L837` → after: `L835-L837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L835-L837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L835-L837) · [Before (L835-L837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L835-L837)

```diff
-       Mx = !("missing" in Qm) && "webgpu" === Qm.backend && "claim" === Qm.source, (0, Zm.e)(!("missing" in Qm) && "webgpu" === Qm.backend);
-       const am = (0, sm.m)();
-       return "missing" in Qm || "webgpu" === Qm.backend ? (0, Am.x)() : null !== am && (0, Am.q)(am.renderer), "missing" in Qm ? Qm : {
+       zE = !("missing" in aD) && "webgpu" === aD.backend && "claim" === aD.source, (0, MD.h)(!("missing" in aD) && "webgpu" === aD.backend);
+       const cD = (0, HD.h)();
+       return "missing" in aD || "webgpu" === aD.backend ? (0, wD.v)() : null !== cD && (0, wD.p)(cD.renderer), "missing" in aD ? aD : {
```

#### 72. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L845` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L845) · [Before (L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L845)

```diff
-       return "webgpu" === mm.backend && (null !== (am = YQ(mm, xm, "indirectDraws", "off", "on")) && void 0 !== am ? am : jx(mm, Qm))
+       return "webgpu" === DD.backend && (null !== (cD = va(DD, ED, "indirectDraws", "off", "on")) && void 0 !== cD ? cD : hE(DD, aD))
```

#### 73. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L849` → after: `L849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L849) · [Before (L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L849)

```diff
-       return "vega_webgpu_no_indirect" === mm.vegaArm || (!(null === mm.adapter || !(0, Jm.G)(mm.adapter, xm) || "gen9_no_indirect" !== Vm.e.intel_gen9_indirect_v1) || (!(null === mm.adapter || !(0, Jm.C)(mm.adapter, xm)) || null))
+       return "vega_webgpu_no_indirect" === DD.vegaArm || (!(null === DD.adapter || !(0, WD.s)(DD.adapter, ED) || "gen9_no_indirect" !== FD.b.intel_gen9_indirect_v1) || (!(null === DD.adapter || !(0, WD.r)(DD.adapter, ED)) || null))
```

#### 74. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L859` → after: `L859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L859) · [Before (L859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L859)

```diff
-         const mm = await (0, Um.m)(Qm.requestAdapter({
+         const DD = await (0, BD.l)(aD.requestAdapter({
```

#### 75. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L861-L862` → after: `L861-L862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L861-L862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L861-L862) · [Before (L861-L862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L861-L862)

```diff
-         }).then((async mm => (null !== mm && await (0, Gm.e)(mm), mm))), AQ, `the low-power requestAdapter didn't settle in ${AQ/1e3} s`);
-         return (0, Jm.C)(null !== (Om = null === mm || void 0 === mm ? void 0 : mm.info) && void 0 !== Om ? Om : {}, am)
+         }).then((async DD => (null !== DD && await (0, QD.e)(DD), DD))), wa, `the low-power requestAdapter didn't settle in ${wa/1e3} s`);
+         return (0, WD.r)(null !== (kD = null === DD || void 0 === DD ? void 0 : DD.info) && void 0 !== kD ? kD : {}, cD)
```

#### 76. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L864` → after: `L864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L864) · [Before (L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L864)

```diff
-         return nm instanceof Um.i
+         return TD instanceof BD.f
```

#### 77. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L872` → after: `L872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L872) · [Before (L872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L872)

```diff
-       return null !== Xm ? Xm : null !== mm.adapter && ((0, Jm.s)(mm.adapter, Qm) || (0, Jm.o)(mm.adapter, am))
+       return null !== mD ? mD : null !== DD.adapter && ((0, WD.j)(DD.adapter, aD) || (0, WD.i)(DD.adapter, cD))
```

#### 78. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L879` → after: `L879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L879) · [Before (L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L879)

```diff
-       return null !== am ? am : null !== mm.adapter && null !== Qm && (0, Jm.k)(mm.adapter, Qm)
+       return null !== cD ? cD : null !== DD.adapter && null !== aD && (0, WD.g)(DD.adapter, aD)
```

#### 79. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L885` → after: `L885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L885) · [Before (L885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L885)

```diff
-       return null !== Qm ? Qm : null !== mm.adapter && (0, nm.j)(mm.adapter.vendor, mm.adapter.architecture) === Fx
+       return null !== aD ? aD : null !== DD.adapter && (0, TD.g)(DD.adapter.vendor, DD.adapter.architecture) === SE
```

#### 80. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L893` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L893) · [Before (L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L893)

```diff
-       return null !== am ? am : !("compatibility_mode" !== mm.reason || null === Qm || !Rx.has(Qm)) || null !== mm.adapter && "powervr_rogue" === (0, nm.j)(mm.adapter.vendor, mm.adapter.architecture)
+       return null !== cD ? cD : !("compatibility_mode" !== DD.reason || null === aD || !ZE.has(aD)) || null !== DD.adapter && "powervr_rogue" === (0, TD.g)(DD.adapter.vendor, DD.adapter.architecture)
```

#### 81. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L899` → after: `L899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L899) · [Before (L899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L899)

```diff
-       return null !== am ? am : null !== mm.adapter && (0, Jm.v)(mm.adapter, Qm)
+       return null !== cD ? cD : null !== DD.adapter && (0, WD.k)(DD.adapter, aD)
```

#### 82. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L908` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L908) · [Before (L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L908)

```diff
-       return "webgl" !== mm.backend ? null : null !== (am = YQ(mm, xm, "lifeformFold", "1", "0")) && void 0 !== am ? am : !Qm && null
+       return "webgl" !== DD.backend ? null : null !== (cD = va(DD, ED, "lifeformFold", "1", "0")) && void 0 !== cD ? cD : !aD && null
```

#### 83. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L916-L917` → after: `L916-L917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L916-L917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L916-L917) · [Before (L916-L917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L916-L917)

```diff
-           Om = null !== (Qm = YQ(mm, xm, "particleRecords", "inst", "tex")) && void 0 !== Qm ? Qm : "inst" === Vm.e.infernal_records_inst_v1;
-         return (am ? Bm.f : 0) | (Xm ? Bm.d : 0) | (Om ? Bm.m : 0)
+           kD = null !== (aD = va(DD, ED, "particleRecords", "inst", "tex")) && void 0 !== aD ? aD : "inst" === FD.b.infernal_records_inst_v1;
+         return (cD ? LD.e : 0) | (mD ? LD.c : 0) | (kD ? LD.i : 0)
```

#### 84. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L920` → after: `L920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L920) · [Before (L920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L920)

```diff
-         return (!0 === YQ(mm, xm, "gpuWorkDoneTrim", "on", "off") ? Bm.i : 0) | ("vega_webgpu_pacing" === mm.vegaArm ? Bm.t : 0)
+         return (!0 === va(DD, ED, "gpuWorkDoneTrim", "on", "off") ? LD.h : 0) | ("vega_webgpu_pacing" === DD.vegaArm ? LD.n : 0)
```

#### 85. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L928` → after: `L928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L928) · [Before (L928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L928)

```diff
-       return null === Qm ? 0 : Qm ? Bm.y : Bm.w
+       return null === aD ? 0 : aD ? LD.u : LD.q
```

#### 86. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L935` → after: `L935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L935) · [Before (L935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L935)

```diff
-       if (!(null !== am && void 0 !== am ? am : "ios" === Qm)) return 0;
+       if (!(null !== cD && void 0 !== cD ? cD : "ios" === aD)) return 0;
```

#### 87. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L937` → after: `L937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L937) · [Before (L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L937)

```diff
-       return Bm.C | (Xm ? Bm.A : 0)
+       return LD.w | (mD ? LD.v : 0)
```

#### 88. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L941` → after: `L941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L941) · [Before (L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L941)

```diff
-       return "webgpu" !== mm.backend || xm && (null === mm.adapter || !(0, tm.M)(mm.adapter))
+       return "webgpu" !== DD.backend || ED && (null === DD.adapter || !(0, bD.N)(DD.adapter))
```

#### 89. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L946` → after: `L946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L946) · [Before (L946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L946)

```diff
-         Om = null !== Xm && void 0 !== Xm ? Xm : null === mm ? null : (0, cm.d)(Qm);
+         kD = null !== mD && void 0 !== mD ? mD : null === DD ? null : (0, sD.e)(aD);
```

#### 90. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L967` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L967) · [Before (L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L967)

```diff
-         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gm.e,
+         let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vD.d,
```

#### 91. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L971-L973` → after: `L971-L973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L971-L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L971-L973) · [Before (L971-L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L971-L973)

```diff
-             Xm = (0, Ox.i)(mm, Qm),
-             Om = xm.turnOffWebGpuAfterDeviceLoss(am ? "visible" : (0, tm.l)((0, um.h)()), am, Xm);
-           return Mx && (0, cm.m)("webgpuLoss"), xm.isWebGpuOffAfterLoss() && "webgpu" === wx(Pm.f.getItem(ym.h)) && Pm.f.removeItem(ym.h), (0, Ym.o)("webgpuloss") && (0, Km.d)((xm => {
+             mD = (0, mE.g)(DD, aD),
+             kD = ED.turnOffWebGpuAfterDeviceLoss(cD ? "visible" : (0, bD.p)((0, VD.h)()), cD, mD);
+           return zE && (0, sD.s)("webgpuLoss"), ED.isWebGpuOffAfterLoss() && "webgpu" === RE(eD.h.getItem(uD.f)) && eD.h.removeItem(uD.f), (0, nD.n)("webgpuloss") && (0, ID.c)((ED => {
```

#### 92. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L975` → after: `L975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L975) · [Before (L975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L975)

```diff
-             xm.noteWebGpuLoss(Om ? mm : `${mm}, which nothing kept`, null !== (Qm = Xm.message) && void 0 !== Qm ? Qm : null)
+             ED.noteWebGpuLoss(kD ? DD : `${DD}, which nothing kept`, null !== (aD = mD.message) && void 0 !== aD ? aD : null)
```

#### 93. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L980` → after: `L980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L980) · [Before (L980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L980)

```diff
-       }(mm, gm.e, Qm) ? null : "neither storage nor the address keeps WebGPU off" : "the URL asks for WebGPU"
+       }(DD, vD.d, aD) ? null : "neither storage nor the address keeps WebGPU off" : "the URL asks for WebGPU"
```

#### 94. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L985-L986` → after: `L985-L986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L985-L986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L985-L986) · [Before (L985-L986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L985-L986)

```diff
-       const Qm = gQ("webgpu" === (null === xm || void 0 === xm ? void 0 : xm.backend) ? xm : null, mm, yQ, (mm => /^\d{1,9}$/.test(mm)));
-       return null !== Qm ? Number(Qm) : "webgpu" === (null === xm || void 0 === xm ? void 0 : xm.backend) && "vega_webgpu_pacing" === xm.vegaArm ? Ax : void 0
+       const aD = Ta("webgpu" === (null === ED || void 0 === ED ? void 0 : ED.backend) ? ED : null, DD, ua, (DD => /^\d{1,9}$/.test(DD)));
+       return null !== aD ? Number(aD) : "webgpu" === (null === ED || void 0 === ED ? void 0 : ED.backend) && "vega_webgpu_pacing" === ED.vegaArm ? wE : void 0
```

#### 95. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L992` → after: `L992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L992) · [Before (L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L992)

```diff
-         return "webgpu" === wx(new URLSearchParams(mm).get(ym.e))
+         return "webgpu" === RE(new URLSearchParams(DD).get(uD.d))
```

#### 96. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L999` → after: `L999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L999) · [Before (L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L999)

```diff
-       return !!DQ(mm) || mm instanceof Error && !(mm instanceof WebAssembly.RuntimeError) && mm.message.startsWith(`${fm.I.RenderSurfaceUnusable}:`)
+       return !!ja(DD) || DD instanceof Error && !(DD instanceof WebAssembly.RuntimeError) && DD.message.startsWith(`${rD.E.RenderSurfaceUnusable}:`)
```

#### 97. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1004` → after: `L1004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1004) · [Before (L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1004)

```diff
-       const xm = mm instanceof Nm.d ? mm.trap : mm,
+       const ED = DD instanceof JD.b ? DD.trap : DD,
```

#### 98. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1008` → after: `L1008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1008) · [Before (L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1008)

```diff
-         } = null !== xm && void 0 !== xm ? xm : {};
+         } = null !== ED && void 0 !== ED ? ED : {};
```

#### 99. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1018` → after: `L1018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1018) · [Before (L1018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1018)

```diff
-       return "function" === typeof xm.UW && "function" === typeof xm.jW ? xm : null
+       return "function" === typeof ED.VY && "function" === typeof ED.JY ? ED : null
```

#### 100. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1022` → after: `L1022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1022) · [Before (L1022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1022)

```diff
-       return "function" === typeof mm.kF ? mm : null
+       return "function" === typeof DD.zC ? DD : null
```

#### 101. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1028-L1029` → after: `L1028-L1029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1028-L1029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1028-L1029) · [Before (L1028-L1029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1028-L1029)

```diff
-       const nm = () => (0, Um.m)(function(mm, xm, Qm, am, Xm, Om) {
-           const nm = (0, Nm.h)(mm, xm, (() => mm.kF(Qm, am, Xm, Om.indirectHangs, Om.storagePullBreaks, Om.splitPassBreaks, Om.earlySky, Om.instancedTerrain, Om.cellLight, Om.framesAhead, Om.webGpuRestores, Om.bufferCopiesCrash, Om.khrWarmLinks, Om.heldFrames, Om.lifeformFold, Om … [truncated]
+       const TD = () => (0, BD.l)(function(DD, ED, aD, cD, mD, kD) {
+           const TD = (0, JD.f)(DD, ED, (() => DD.zC(aD, cD, mD, kD.indirectHangs, kD.storagePullBreaks, kD.splitPassBreaks, kD.earlySky, kD.instancedTerrain, kD.cellLight, kD.framesAhead, kD.webGpuRestores, kD.bufferCopiesCrash, kD.khrWarmLinks, kD.heldFrames, kD.lifeformFold, kD … [truncated]
```

#### 102. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1033-L1036` → after: `L1033-L1036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1033-L1036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1033-L1036) · [Before (L1033-L1036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1033-L1036)

```diff
-             Ym = void 0 !== mm.Fmm;
-           return void 0 !== gm || Ym ? nm.then((mm => (void 0 !== gm && (0, Im.e)(Qm, gm), Ym && (0, Em.c)(Qm), mm))) : nm
-         }(mm, xm, Qm, am, Xm, Om), ZQ, `${fm.I.RenderSurfaceUnusable}: the renderer didn't open in ${ZQ/1e3} s`, SQ),
-         gm = new wm.e(Qm);
+             nD = void 0 !== DD.pDD;
+           return void 0 !== vD || nD ? TD.then((DD => (void 0 !== vD && (0, XD.e)(aD, vD), nD && (0, oD.b)(aD), DD))) : TD
+         }(DD, ED, aD, cD, mD, kD), Ma, `${rD.E.RenderSurfaceUnusable}: the renderer didn't open in ${Ma/1e3} s`, Na),
+         vD = new RD.c(aD);
```

#### 103. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1040` → after: `L1040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1040) · [Before (L1040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1040)

```diff
-         if (!(0, wm.f)(Ym)) throw Ym;
+         if (!(0, RD.d)(nD)) throw nD;
```

#### 104. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1042` → after: `L1042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1042) · [Before (L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1042)

```diff
-         if ("restored" !== mm) throw Ym.message += "not_restored" === mm ? `; not restored in ${wm.b/1e3} s` : "; no loss event", Ym;
+         if ("restored" !== DD) throw nD.message += "not_restored" === DD ? `; not restored in ${RD.b/1e3} s` : "; no loss event", nD;
```

#### 105. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1049` → after: `L1049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1049) · [Before (L1049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1049)

```diff
-       if ("function" !== typeof mm.Y_) throw new Error("this core has no set_renderer");
+       if ("function" !== typeof DD.cDD) throw new Error("this core has no set_renderer");
```

#### 106. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1052` → after: `L1052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1052) · [Before (L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1052)

```diff
-         mm.Y_(nm)
+         DD.cDD(TD)
```

#### 107. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1064` → after: `L1064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1064) · [Before (L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1064)

```diff
-   42310: (mm, xm, Qm) => {
+   42683: (DD, ED, aD) => {
```

#### 108. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1066-L1067` → after: `L1066-L1068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1066-L1068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1066-L1068) · [Before (L1066-L1067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1066-L1067)

```diff
-       b: () => am,
-       f: () => um,
+       c: () => cD,
+       d: () => VD,
+       e: () => FD,
```

#### 109. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1069-L1074` → after: `L1070-L1074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1070-L1074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1070-L1074) · [Before (L1069-L1074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1069-L1074)

```diff
-       h: () => Dm,
-       l: () => em,
-       m: () => Fm,
-       q: () => Km,
-       t: () => ym,
-       x: () => bm
+       k: () => yD,
+       n: () => SD,
+       r: () => ID,
+       s: () => uD,
+       v: () => CD
```

#### 110. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1078` → after: `L1078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1078) · [Before (L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1078)

```diff
-         super(`the join's code did not load: ${mm instanceof Error?mm.message:String(mm)}`, {
+         super(`the join's code did not load: ${DD instanceof Error?DD.message:String(DD)}`, {
```

#### 111. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1106` → after: `L1106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1106) · [Before (L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1106)

```diff
-       return Xm ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(140), Qm.e(228), Qm.e(107), Qm.e(267), Qm.e(310), Qm.e(167), Qm.e(293), Qm.e(137), Qm.e(314), Qm.e(349), Qm.e(350), Qm.e(112), Qm.e(114), Qm.e(292), Qm.e(171), Qm.e(271), Qm.e(60), Qm.e(128), Qm.e(351), Qm.e(337), Qm.e(3 … [truncated]
+       return mD ??= Promise.all([aD.e(103), aD.e(102), aD.e(140), aD.e(228), aD.e(107), aD.e(267), aD.e(310), aD.e(167), aD.e(293), aD.e(137), aD.e(314), aD.e(349), aD.e(350), aD.e(112), aD.e(114), aD.e(292), aD.e(171), aD.e(271), aD.e(60), aD.e(128), aD.e(351), aD.e(337), aD.e(3 … [truncated]
```

#### 112. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1149` → after: `L1149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1149) · [Before (L1149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1149)

```diff
-   42142: (mm, xm, Qm) => {
+   42511: (DD, ED, aD) => {
```

#### 113. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1151` → after: `L1151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1151) · [Before (L1151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1151)

```diff
-       b: () => am
+       c: () => cD
```

#### 114. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1166` → after: `L1166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1166) · [Before (L1166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1166)

```diff
-   42189: (mm, xm, Qm) => {
+   42557: (DD, ED, aD) => {
```

#### 115. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1169-L1170` → after: `L1169-L1170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1169-L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1169-L1170) · [Before (L1169-L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1169-L1170)

```diff
-       f: () => um,
-       h: () => gm
+       d: () => VD,
+       g: () => vD
```

#### 116. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1172-L1175` → after: `L1172-L1175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1172-L1175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1172-L1175) · [Before (L1172-L1175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1172-L1175)

```diff
-     var am = Qm(8265),
-       Xm = Qm(6485),
-       Om = Qm(1067),
-       nm = Qm(6511);
+     var cD = aD(8279),
+       mD = aD(6484),
+       kD = aD(1080),
+       TD = aD(6503);
```

#### 117. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1178` → after: `L1178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1178) · [Before (L1178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1178)

```diff
-       return (0, Xm.i)() || (0, nm.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, Om.g)() ? "low" : "classic"
+       return (0, mD.j)() || (0, TD.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, kD.h)() ? "low" : "classic"
```

#### 118. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1196` → after: `L1196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1196) · [Before (L1196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1196)

```diff
-       const xm = bm[mm] ??= ("low" === mm ? Qm.e(46).then((() => Qm.t(45623, 17))) : Qm.e(45).then((() => Qm.t(45629, 17)))).then((mm => {
+       const ED = CD[DD] ??= ("low" === DD ? aD.e(46).then((() => aD.t(46084, 17))) : aD.e(45).then((() => aD.t(46093, 17)))).then((DD => {
```

#### 119. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1211` → after: `L1211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1211) · [Before (L1211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1211)

```diff
-         return this.module.pD()
+         return this.module.DW()
```

#### 120. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1214` → after: `L1214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1214) · [Before (L1214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1214)

```diff
-         return this.module.ymm(Ym[mm])
+         return this.module.YDD(nD[DD])
```

#### 121. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1220-L1221` → after: `L1220-L1221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1220-L1221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1220-L1221) · [Before (L1220-L1221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1220-L1221)

```diff
-           const Xm = this.module.emm(Ym[mm], xm);
-           if (Xm !== cm) throw Xm === ym && (0, am.o)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${mm} look's file was refused (${null!==(Qm=Fm[Xm])&&void 0!==Qm?Qm:Xm})`)
+           const mD = this.module.UDD(nD[DD], ED);
+           if (mD !== sD) throw mD === uD && (0, cD.o)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${DD} look's file was refused (${null!==(aD=SD[mD])&&void 0!==aD?aD:mD})`)
```

#### 122. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1231` → after: `L1231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1231) · [Before (L1231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1231)

```diff
-       return "function" !== typeof xm.emm || "function" !== typeof xm.ymm ? null : new Dm(xm)
+       return "function" !== typeof ED.UDD || "function" !== typeof ED.YDD ? null : new jD(ED)
```

#### 123. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1234` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1234) · [Before (L1234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1234)

```diff
-   42198: (mm, xm, Qm) => {
+   42562: (DD, ED, aD) => {
```

#### 124. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1236-L1238` → after: `L1236-L1238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1236-L1238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1236-L1238) · [Before (L1236-L1238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1236-L1238)

```diff
-       c: () => Ym,
-       f: () => Km,
-       i: () => cm
+       e: () => nD,
+       g: () => ID,
+       h: () => sD
```

#### 125. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1240-L1241` → after: `L1240-L1241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1240-L1241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1240-L1241) · [Before (L1240-L1241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1240-L1241)

```diff
-     var am = Qm(1610),
-       Xm = Qm(989);
+     var cD = aD(1671),
+       mD = aD(979);
```

#### 126. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1244` → after: `L1244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1244) · [Before (L1244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1244)

```diff
-       gm = Xm.c + 1e4;
+       vD = mD.e + 1e4;
```

#### 127. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1247` → after: `L1247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1247) · [Before (L1247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1247)

```diff
-       return mm && (0, am.f)(nm, xm, am.d), (0, am.f)(Om, xm, am.d) ? "full" : mm && cm(xm) > 0 ? "blockLeft" : null
+       return DD && (0, cD.i)(TD, ED, cD.e), (0, cD.i)(kD, ED, cD.e) ? "full" : DD && sD(ED) > 0 ? "blockLeft" : null
```

#### 128. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1252-L1253` → after: `L1252-L1253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1252-L1253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1252-L1253) · [Before (L1252-L1253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1252-L1253)

```diff
-       const Qm = Number(null !== (xm = (0, am.o)((0, am.u)(), nm)) && void 0 !== xm ? xm : NaN) + gm - mm;
-       return Qm > 0 && Qm <= gm ? Qm : 0
+       const aD = Number(null !== (ED = (0, cD.t)((0, cD.w)(), TD)) && void 0 !== ED ? ED : NaN) + vD - DD;
+       return aD > 0 && aD <= vD ? aD : 0
```

#### 129. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1259` → after: `L1259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1259) · [Before (L1259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1259)

```diff
-         null === (mm = (0, am.u)()) || void 0 === mm || mm.removeItem(nm)
+         null === (DD = (0, cD.w)()) || void 0 === DD || DD.removeItem(TD)
```

#### 130. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1263` → after: `L1263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1263) · [Before (L1263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1263)

```diff
-   42170: (mm, xm, Qm) => {
+   42537: (DD, ED, aD) => {
```

#### 131. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1266-L1270` → after: `L1266-L1268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1266-L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1266-L1268) · [Before (L1266-L1270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1266-L1270)

```diff
-       C: () => ym,
-       D: () => tm,
-       G: () => Pm,
-       d: () => Km,
-       f: () => Ym,
+       c: () => ID,
+       e: () => nD,
+       h: () => sD,
```

#### 132. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1272` → after: `L1270-L1271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1270-L1271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1270-L1271) · [Before (L1272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1272)

```diff
-       m: () => bm,
+       j: () => VD,
+       n: () => SD,
```

#### 133. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1274` → after: `L1273-L1274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1273-L1274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1273-L1274) · [Before (L1274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1274)

```diff
-       t: () => Fm,
+       u: () => FD,
+       v: () => yD,
```

#### 134. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1276` → after: `L1276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1276) · [Before (L1276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1276)

```diff
-       y: () => Vm
+       z: () => bD
```

#### 135. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1278-L1280` → after: `L1278-L1280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1278-L1280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1278-L1280) · [Before (L1278-L1280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1278-L1280)

```diff
-     var am = Qm(6555),
-       Xm = Qm(798),
-       Om = Qm(89);
+     var cD = aD(6544),
+       mD = aD(785),
+       kD = aD(104);
```

#### 136. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1295` → after: `L1295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1295) · [Before (L1295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1295)

```diff
-       return 0 === xm ? mm : (null !== mm && void 0 !== mm ? mm : 0) | xm
+       return 0 === ED ? DD : (null !== DD && void 0 !== DD ? DD : 0) | ED
```

#### 137. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1302-L1303` → after: `L1302-L1303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1302-L1303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1302-L1303) · [Before (L1302-L1303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1302-L1303)

```diff
-         return (Qm ? am : "android" === xm) && "webgl" === mm ? nm : void 0
-       }(mm, Qm, (0, Om.isMobileApp)(), (0, am.c)())) && void 0 !== xm ? xm : function(mm, xm, Qm) {
+         return (aD ? cD : "android" === ED) && "webgl" === DD ? TD : void 0
+       }(DD, aD, (0, kD.isMobileApp)(), (0, cD.h)())) && void 0 !== ED ? ED : function(DD, ED, aD) {
```

#### 138. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1305` → after: `L1305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1305) · [Before (L1305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1305)

```diff
-       }(mm, Qm, Xm.e.cpu_warm_links_v1)
+       }(DD, aD, mD.b.cpu_warm_links_v1)
```

#### 139. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1308` → after: `L1308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1308) · [Before (L1308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1308)

```diff
-   42129: (mm, xm, Qm) => {
+   42498: (DD, ED, aD) => {
```

#### 140. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1312` → after: `L1315-L1316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1315-L1316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1315-L1316) · [Before (L1312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1312)

```diff
-       k: () => Px,
+       j: () => jE,
+       l: () => EE,
```

#### 141. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1314-L1315` → after: `L1318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1318) · [Before (L1314-L1315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1314-L1315)

```diff
-       n: () => Jx,
-       o: () => Dx,
+       q: () => dD,
```

#### 142. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1317` → after: `L1320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1320) · [Before (L1317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1317)

```diff
-       u: () => Ox,
+       s: () => IE,
```

#### 143. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1328-L1333` → after: `L1329-L1333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1329-L1333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1329-L1333) · [Before (L1328-L1333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1328-L1333)

```diff
-       N: () => Gx,
-       Q: () => bx,
-       T: () => Ax,
-       W: () => ux,
-       _: () => yx,
-       cb: () => hx
+       O: () => CE,
+       R: () => wE,
+       V: () => VE,
+       Y: () => uE,
+       $: () => qE
```

#### 144. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1335-L1338` → after: `L1335-L1353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1335-L1353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1335-L1353) · [Before (L1335-L1338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1335-L1338)

```diff
-     var am = Qm(123),
-       Xm = Qm(16),
-       Om = Qm(7196),
-       nm = Qm(89),
+     var cD = aD(140),
+       mD = aD(25),
+       kD = aD(7270),
+       TD = aD(104),
+       vD = aD(771),
+       nD = aD(6570),
+       sD = aD(2619),
+       ID = aD(7594),
+       uD = aD(985),
+       yD = aD(979),
+       SD = aD(44),
+       CD = aD(2612),
+       FD = aD(967),
+       jD = aD(42506),
+       VD = aD(42557),
+       eD = aD(42562),
+ ... (3 more added lines; see GitHub link above)
```

#### 145. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1340-L1355` → after: `L1355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1355) · [Before (L1340-L1355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1340-L1355)

```diff
-       Ym = Qm(6575),
-       cm = Qm(2562),
-       Km = Qm(7526),
-       ym = Qm(998),
-       em = Qm(989),
-       Fm = Qm(32),
-       bm = Qm(2556),
-       Vm = Qm(978),
-       Dm = Qm(42137),
-       um = Qm(42189),
-       Pm = Qm(42198),
-       tm = Qm(42162),
-       Jm = Qm(42204),
-       Am = Qm(42170),
-       Zm = Qm(798),
-       km = Qm(42224);
+       AD = aD(42582);
```

#### 146. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1368-L1369` → after: `L1368-L1369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1368-L1369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1368-L1369) · [Before (L1368-L1369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1368-L1369)

```diff
-         if (null !== Xm) return Sm.has(Xm) || Tm.has(Xm) && "capped" === Qm ? om : void 0
-       }(mm.backend, (0, nm.pageOperatingSystem)(), Zm.e.khr_warm_links_v1, (() => (0, km.c)(mm)))
+         if (null !== mD) return ND.has(mD) || GD.has(mD) && "capped" === aD ? PD : void 0
+       }(DD.backend, (0, TD.pageOperatingSystem)(), MD.b.khr_warm_links_v1, (() => (0, AD.c)(DD)))
```

#### 147. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1381-L1382` → after: `L1381-L1382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1381-L1382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1381-L1382) · [Before (L1381-L1382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1381-L1382)

```diff
-       } = Zm.e;
-       return am = mm.backend, Xm = (0, nm.pageOperatingSystem)(), Om = Qm, gm = () => (0, km.c)(mm), "capped" === xm && "side_by_side" === Om && Gm(am, Xm, gm) ? Am.q : 0;
+       } = MD.b;
+       return cD = DD.backend, mD = (0, TD.pageOperatingSystem)(), kD = aD, vD = () => (0, AD.c)(DD), "capped" === ED && "side_by_side" === kD && QD(cD, mD, vD) ? wD.j : 0;
```

#### 148. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1393-L1398` → after: `L1393-L1398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1393-L1398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1393-L1398) · [Before (L1393-L1398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1393-L1398)

```diff
-     var Um = Qm(42230),
-       Nm = (Qm(42279), Qm(42395)),
-       wm = Qm(936),
-       Im = Qm(941),
-       Em = Qm(822),
-       Bm = Qm(875);
+     var BD = aD(42587),
+       JD = (aD(42637), aD(42796)),
+       RD = aD(918),
+       XD = aD(925),
+       oD = aD(806),
+       LD = aD(847);
```

#### 149. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1410-L1413` → after: `L1410-L1413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1410-L1413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1410-L1413) · [Before (L1410-L1413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1410-L1413)

```diff
-       const xm = (0, gm.u)();
-       if (!xm || "none" !== (0, Bm.c)(xm)) return null;
-       const Qm = (0, Im.l)(xm.vendor, xm.renderer),
-         am = (0, wm.u)("");
+       const ED = (0, vD.n)();
+       if (!ED || "none" !== (0, LD.b)(ED)) return null;
+       const aD = (0, XD.j)(ED.vendor, ED.renderer),
+         cD = (0, RD.r)("");
```

#### 150. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1425` → after: `L1425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1425) · [Before (L1425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1425)

```diff
-           override: () => (0, Dm.V)(!1)
+           override: () => (0, jD.X)(!1)
```

#### 151. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1431-L1433` → after: `L1431-L1433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1431-L1433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1431-L1433) · [Before (L1431-L1433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1431-L1433)

```diff
-         const am = (0, Dm.Qb)(mm);
-         if (!("gpu" in am) || am.heldBack && (!mm.windows() || !(0, Dm.s)(Qm.family))) return !1;
-         if ("windows" === Qm.os && "qualcomm" === Qm.vendor && void 0 === (0, Dm.j)(mm, am)) return !1;
+         const cD = (0, jD.Nb)(DD);
+         if (!("gpu" in cD) || cD.heldBack && (!DD.windows() || !(0, jD.y)(aD.family))) return !1;
+         if ("windows" === aD.os && "qualcomm" === aD.vendor && void 0 === (0, jD.k)(DD, cD)) return !1;
```

#### 152. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1437-L1438` → after: `L1437-L1438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1437-L1438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1437-L1438) · [Before (L1437-L1438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1437-L1438)

```diff
-             webGlArm: Xm ? null : (0, Dm.q)(Qm.gpuClass, Qm.family, Em.siteUsed),
-             webGlDefaultFamily: (0, Dm.Jb)(Qm.os, Qm.family)
+             webGlArm: mD ? null : (0, jD.u)(aD.gpuClass, aD.family, oD.siteUsed),
+             webGlDefaultFamily: (0, jD.Eb)(aD.os, aD.family)
```

#### 153. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1440` → after: `L1440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1440) · [Before (L1440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1440)

```diff
-         return null === (0, Dm.k)(am.source, Om, mm)
+         return null === (0, jD.o)(cD.source, kD, DD)
```

#### 154. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1445-L1447` → after: `L1445-L1447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1445-L1447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1445-L1447) · [Before (L1445-L1447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1445-L1447)

```diff
-     var im = Qm(42254),
-       Wm = Qm(2278),
-       jm = Qm(1027);
+     var fD = aD(42614),
+       lD = aD(2338),
+       hD = aD(1032);
```

#### 155. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1453` → after: `L1453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1453) · [Before (L1453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1453)

```diff
-           return `override:${null!==xm&&void 0!==xm?xm:"unknown"}`;
+           return `override:${null!==ED&&void 0!==ED?ED:"unknown"}`;
```

#### 156. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1455` → after: `L1455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1455) · [Before (L1455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1455)

```diff
-           return `setting:${(0,jm.i)(!1,Qm)}`;
+           return `setting:${(0,hD.f)(!1,aD)}`;
```

#### 157. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1465` → after: `L1465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1465) · [Before (L1465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1465)

```diff
-     var zm = Qm(42177);
+     var UD = aD(42545);
```

#### 158. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1499` → after: `L1499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1499) · [Before (L1499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1499)

```diff
-       Yx = mm, (0, ym.d)(mm), bm.c.noteOpened()
+       vE = DD, (0, uD.c)(DD), CD.b.noteOpened()
```

#### 159. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1504` → after: `L1504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1504) · [Before (L1504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1504)

```diff
-       Fm.i.setItem(cx, !0)
+       SD.j.setItem(sE, !0)
```

#### 160. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1508` → after: `L1508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1508) · [Before (L1508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1508)

```diff
-       return !0 === Fm.i.getItem(cx)
+       return !0 === SD.j.getItem(sE)
```

#### 161. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1521` → after: `L1521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1521) · [Before (L1521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1521)

```diff
-         Fm.f.removeItem("wasmLastPick"), Fm.f.removeItem("wasmGuessVerdict");
+         SD.h.removeItem("wasmLastPick"), SD.h.removeItem("wasmGuessVerdict");
```

#### 162. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1524` → after: `L1524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1524) · [Before (L1524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1524)

```diff
-         } catch {}(0, ym.k)(), Cm = (0, Vm.k)().then((() => (0, Dm.K)(Um.f))).then((mm => (bm.c.notePick(mm, (0, nm.pageOperatingSystem)()), function(mm) {
+         } catch {}(0, uD.i)(), gD = (0, FD.j)().then((() => (0, jD.Q)(BD.d))).then((DD => (CD.b.notePick(DD, (0, TD.pageOperatingSystem)()), function(DD) {
```

#### 163. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1526` → after: `L1526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1526) · [Before (L1526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1526)

```diff
-             (0, Wm.d)({
+             (0, lD.f)({
```

#### 164. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1528` → after: `L1528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1528) · [Before (L1528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1528)

```diff
-               value: qm(mm.source, (0, Dm.R)())
+               value: YD(DD.source, (0, jD.V)())
```

#### 165. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1533` → after: `L1533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1533) · [Before (L1533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1533)

```diff
-         }(mm), Qm.e(358).then((() => Qm(45620))).then((mm => {
+         }(DD), aD.e(358).then((() => aD(46075))).then((DD => {
```

#### 166. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1540` → after: `L1540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1540) · [Before (L1540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1540)

```diff
-         })), null === mm || (0, Dm.y)(mm) && (0, Dm.C)(mm) || (0, Pm.f)(), null === mm || (0, Dm.y)(mm) || (Rm = Nm.c[mm.backend], (0, Km.o)(mm), Xm.e.followGameGpu("webgpu" === mm.backend ? mm.adapter : null), "webgpu" === mm.backend && (0, im.d)()), mm)))
+         })), null === DD || (0, jD.C)(DD) && (0, jD.F)(DD) || (0, eD.g)(), null === DD || (0, jD.C)(DD) || (ZD = JD.b[DD.backend], (0, ID.j)(DD), mD.d.followGameGpu("webgpu" === DD.backend ? DD.adapter : null), "webgpu" === DD.backend && (0, fD.d)()), DD)))
```

#### 167. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1557` → after: `L1557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1557) · [Before (L1557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1557)

```diff
-       Fm.f.setItem(Lm, mm)
+       SD.h.setItem(pD, DD)
```

#### 168. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1561` → after: `L1561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1561) · [Before (L1561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1561)

```diff
-       return null !== Fm.f.getItem(Lm)
+       return null !== SD.h.getItem(pD)
```

#### 169. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1565` → after: `L1565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1565) · [Before (L1565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1565)

```diff
-       const Qm = Fm.f.getItem(Lm);
+       const aD = SD.h.getItem(pD);
```

#### 170. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1567` → after: `L1567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1567) · [Before (L1567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1567)

```diff
-         if (!1 === (0, gm.s)()) return "webgl1";
+         if (!1 === (0, vD.j)()) return "webgl1";
```

#### 171. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1571` → after: `L1571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1571) · [Before (L1571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1571)

```diff
-             return (0, Dm.Kb)((0, nm.getOperatingSystem)(), gm.m)
+             return (0, jD.Gb)((0, TD.getOperatingSystem)(), vD.h)
```

#### 172. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1576` → after: `L1576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1576) · [Before (L1576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1576)

```diff
-       }(mm) : "none" === Qm ? null : "string" === typeof Qm && void 0 !== (0, am.b)(mm, Qm) ? Qm : (xm && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(Qm)}, is none of this client's: guessing WebGL2's`), "webgl")
+       }(DD) : "none" === aD ? null : "string" === typeof aD && void 0 !== (0, cD.b)(DD, aD) ? aD : (ED && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(aD)}, is none of this client's: guessing WebGL2's`), "webgl")
```

#### 173. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1579-L1581` → after: `L1579-L1581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1579-L1581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1579-L1581) · [Before (L1579-L1581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1579-L1581)

```diff
-       if (null === Um.f) return Dx(null);
-       const mm = tx(Um.f, !0);
-       return "webgl" === mm && (0, um.b)((0, um.h)()).catch((() => {})), null === mm ? null : Um.f[mm]()
+       if (null === BD.d) return jE(null);
+       const DD = bE(BD.d, !0);
+       return "webgl" === DD && (0, VD.b)((0, VD.g)()).catch((() => {})), null === DD ? null : BD.d[DD]()
```

#### 174. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1585-L1587` → after: `L1585-L1587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1585-L1587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1585-L1587) · [Before (L1585-L1587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1585-L1587)

```diff
-       if (null !== Cm || null === Um.f) return;
-       const mm = tx(Um.f, !1);
-       ("webgl" === mm || "webgpu" === mm && (0, gm.p)()) && (0, zm.b)()
+       if (null !== gD || null === BD.d) return;
+       const DD = bE(BD.d, !1);
+       ("webgl" === DD || "webgpu" === DD && (0, vD.i)()) && (0, UD.e)()
```

#### 175. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1597` → after: `L1597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1597) · [Before (L1597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1597)

```diff
-         const xm = null !== mm && !(0, Dm.y)(mm),
+         const ED = null !== DD && !(0, jD.C)(DD),
```

#### 176. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1602-L1611` → after: `L1602-L1611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1602-L1611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1602-L1611) · [Before (L1602-L1611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1602-L1611)

```diff
-             storagePullBreaks: xm && (0, Dm.sb)(mm, window.location.search),
-             firstInstanceBreaks: xm && (0, Dm.ab)(mm, window.location.search),
-             splitPassBreaks: xm && (0, Dm.rb)(mm, window.location.search),
-             earlySky: xm && (0, Dm.$)(mm, window.location.search),
-             instancedTerrain: xm ? (0, Dm.eb)(mm, window.location.search) : null,
-             cellLight: xm && await (0, Om.g)("cellLight"),
-             framesAhead: (0, Dm.o)(window.location.search, xm ? mm : null),
-             webGpuRestores: !xm || (0, Dm.xb)(mm, (0, Jm.e)()),
-             bufferCopiesCrash: xm && (0, Dm.Z)(mm, window.location.search),
-             firstVertex: xm ? (0, tm.g)(mm.backend, window.location.search) : void 0,
+             storagePullBreaks: ED && (0, jD.tb)(DD, window.location.search),
+             firstInstanceBreaks: ED && (0, jD.bb)(DD, window.location.search),
+             splitPassBreaks: ED && (0, jD.sb)(DD, window.location.search),
+             earlySky: ED && (0, jD.ab)(DD, window.location.search),
+             instancedTerrain: ED ? (0, jD.fb)(DD, window.location.search) : null,
+             cellLight: ED && await (0, kD.l)("cellLight"),
+             framesAhead: (0, jD.q)(window.location.search, ED ? DD : null),
+             webGpuRestores: !ED || (0, jD.xb)(DD, (0, WD.d)()),
+             bufferCopiesCrash: ED && (0, jD.Y)(DD, window.location.search),
+             firstVertex: ED ? (0, bD.h)(DD.backend, window.location.search) : void 0,
```

#### 177. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1614-L1617` → after: `L1614-L1617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1614-L1617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1614-L1617) · [Before (L1614-L1617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1614-L1617)

```diff
-             heldFrames: xm ? (0, Am.G)((0, Am.D)(mm.backend), (0, Dm.mb)(mm, window.location.search) | (0, Dm.ub)(mm, window.location.search) | (0, Dm.qb)(mm, window.location.search) | fm(mm)) : void 0,
-             lifeformFold: xm ? (0, Dm.gb)(mm, window.location.search, am) : null,
-             iosWebKit15: xm ? am : void 0,
-             ios15SerialLinks: am ? (0, Ym.i)() : void 0
+             heldFrames: ED ? (0, wD.A)((0, wD.z)(DD.backend), (0, jD.lb)(DD, window.location.search) | (0, jD.vb)(DD, window.location.search) | (0, jD.pb)(DD, window.location.search) | rD(DD)) : void 0,
+             lifeformFold: ED ? (0, jD.ib)(DD, window.location.search, cD) : null,
+             iosWebKit15: ED ? cD : void 0,
+             ios15SerialLinks: cD ? (0, nD.j)() : void 0
```

#### 178. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1621` → after: `L1621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1621) · [Before (L1621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1621)

```diff
-         }(mm), Sx = !Xm.webGpuRestores, Tx = xm && "webgpu" === mm.backend && null !== mm.adapter && (0, em.M)(mm.adapter), Xm
+         }(DD), NE = !mD.webGpuRestores, GE = ED && "webgpu" === DD.backend && null !== DD.adapter && (0, yD.N)(DD.adapter), mD
```

#### 179. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1642` → after: `L1642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1642) · [Before (L1642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1642)

```diff
-       return null !== mm && (0, Dm.y)(mm) && (Cm = null, Zx = null, kx = null, Sx = null), bx()
+       return null !== DD && (0, jD.C)(DD) && (gD = null, ME = null, AE = null, NE = null), CE()
```

#### 180. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1645` → after: `L1645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1645) · [Before (L1645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1645)

```diff
-   42162: (mm, xm, Qm) => {
+   42529: (DD, ED, aD) => {
```

#### 181. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1648` → after: `L1648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1648) · [Before (L1648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1648)

```diff
-       g: () => Om
+       h: () => kD
```

#### 182. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1650` → after: `L1650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1650) · [Before (L1650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1650)

```diff
-     var am = Qm(941);
+     var cD = aD(925);
```

#### 183. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1662` → after: `L1662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1662) · [Before (L1662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1662)

```diff
-       let Om = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Qm = null === (Xm = globalThis.navigator) || void 0 === Xm ? void 0 : Xm.userAgent) && void 0 !== Qm ? Qm : "";
+       let kD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (aD = null === (mD = globalThis.navigator) || void 0 === mD ? void 0 : mD.userAgent) && void 0 !== aD ? aD : "";
```

#### 184. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1669` → after: `L1669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1669) · [Before (L1669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1669)

```diff
-         if (!(null !== xm && void 0 !== xm ? xm : function(mm, xm) {
+         if (!(null !== ED && void 0 !== ED ? ED : function(DD, ED) {
```

#### 185. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1674-L1675` → after: `L1674-L1675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1674-L1675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1674-L1675) · [Before (L1674-L1675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1674-L1675)

```diff
-               return Qm.includes("Windows") && "adreno_6" === (0, am.l)(mm, xm)
-             }(String(null !== (Qm = mm.getParameter(Om.UNMASKED_VENDOR_WEBGL)) && void 0 !== Qm ? Qm : ""), String(null !== (Xm = mm.getParameter(Om.UNMASKED_RENDERER_WEBGL)) && void 0 !== Xm ? Xm : ""), xm)
+               return aD.includes("Windows") && "adreno_6" === (0, cD.j)(DD, ED)
+             }(String(null !== (aD = DD.getParameter(kD.UNMASKED_VENDOR_WEBGL)) && void 0 !== aD ? aD : ""), String(null !== (mD = DD.getParameter(kD.UNMASKED_RENDERER_WEBGL)) && void 0 !== mD ? mD : ""), ED)
```

#### 186. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1684` → after: `L1684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1684) · [Before (L1684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1684)

```diff
-   42185: (mm, xm, Qm) => {
+   42551: (DD, ED, aD) => {
```

#### 187. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1686-L1689` → after: `L1686-L1689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1686-L1689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1686-L1689) · [Before (L1686-L1689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1686-L1689)

```diff
-       b: () => cm,
-       e: () => gm,
-       i: () => Km,
-       m: () => nm
+       d: () => sD,
+       f: () => vD,
+       g: () => ID,
+       k: () => TD
```

#### 188. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1691-L1692` → after: `L1691-L1692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1691-L1692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1691-L1692) · [Before (L1691-L1692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1691-L1692)

```diff
-     var am = Qm(1010),
-       Xm = Qm(1015);
+     var cD = aD(1004),
+       mD = aD(1020);
```

#### 189. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1698` → after: `L1698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1698) · [Before (L1698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1698)

```diff
-       return Om = void 0, null !== (xm = Ym(mm)) && void 0 !== xm ? xm : Qm
+       return kD = void 0, null !== (ED = nD(DD)) && void 0 !== ED ? ED : aD
```

#### 190. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1704` → after: `L1704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1704) · [Before (L1704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1704)

```diff
-         xm = Ym(mm), void 0 !== xm && (Om = xm, (0, Xm.d)((0, am.m)(xm.reason, xm.message)))
+         ED = nD(DD), void 0 !== ED && (kD = ED, (0, mD.h)((0, cD.o)(ED.reason, ED.message)))
```

#### 191. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1713-L1714` → after: `L1713-L1714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1713-L1714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1713-L1714) · [Before (L1713-L1714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1713-L1714)

```diff
-       const Qm = null === mm || void 0 === mm || null === (xm = mm.Aq) || void 0 === xm ? void 0 : xm.call(mm),
-         am = null === mm || void 0 === mm ? void 0 : mm.Fq();
+       const aD = null === DD || void 0 === DD || null === (ED = DD.PU) || void 0 === ED ? void 0 : ED.call(DD),
+         cD = null === DD || void 0 === DD ? void 0 : DD.IU();
```

#### 192. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1721` → after: `L1721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1721) · [Before (L1721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1721)

```diff
-       return mm instanceof Error ? mm : void 0
+       return DD instanceof Error ? DD : void 0
```

#### 193. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1725` → after: `L1725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1725) · [Before (L1725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1725)

```diff
-       return "lost" !== mm && "frames_refused" !== mm ? {} : (0, am.m)("frames_refused" === mm ? mm : null === xm || void 0 === xm ? void 0 : xm.reason, null === xm || void 0 === xm ? void 0 : xm.message)
+       return "lost" !== DD && "frames_refused" !== DD ? {} : (0, cD.o)("frames_refused" === DD ? DD : null === ED || void 0 === ED ? void 0 : ED.reason, null === ED || void 0 === ED ? void 0 : ED.message)
```

#### 194. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1728` → after: `L1728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1728) · [Before (L1728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1728)

```diff
-   42230: (mm, xm, Qm) => {
+   42587: (DD, ED, aD) => {
```

#### 195. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1730-L1731` → after: `L1730-L1731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1730-L1731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1730-L1731) · [Before (L1730-L1731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1730-L1731)

```diff
-       d: () => em,
-       f: () => ym
+       c: () => yD,
+       d: () => uD
```

#### 196. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1733` → after: `L1733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1733) · [Before (L1733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1733)

```diff
-     var am = Qm(42237);
+     var cD = aD(42596);
```

#### 197. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1767` → after: `L1767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1767) · [Before (L1767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1767)

```diff
-               if (xm !== Om) return nm.includes(xm) ? xm : "unlisted";
+               if (ED !== kD) return TD.includes(ED) ? ED : "unlisted";
```

#### 198. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1781` → after: `L1781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1781) · [Before (L1781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1781)

```diff
-             const Xm = null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.requiredLimits) && void 0 !== Qm ? Qm : {},
+             const mD = null !== (aD = null === DD || void 0 === DD ? void 0 : DD.requiredLimits) && void 0 !== aD ? aD : {},
```

#### 199. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1788` → after: `L1788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1788) · [Before (L1788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1788)

```diff
-             return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${Om.join(", ")}`), (0, am.reportDroppedRequiredLimits)(Om), xm.call(this, {
+             return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${kD.join(", ")}`), (0, cD.reportDroppedRequiredLimits)(kD), ED.call(this, {
```

#### 200. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1802-L1804` → after: `L1802-L1804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1802-L1804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1802-L1804) · [Before (L1802-L1804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1802-L1804)

```diff
-         }(), (await Qm.e(7).then((() => Qm(45634)))).bloxdWasmWebgpu),
-         webgl: async () => (await Qm.e(5).then((() => Qm(45642)))).bloxdWasmWebgl,
-         webgl1: async () => (await Qm.e(6).then((() => Qm(45652)))).bloxdWasmWebgl1
+         }(), (await aD.e(7).then((() => aD(46099)))).bloxdWasmWebgpu),
+         webgl: async () => (await aD.e(5).then((() => aD(46110)))).bloxdWasmWebgl,
+         webgl1: async () => (await aD.e(6).then((() => aD(46125)))).bloxdWasmWebgl1
```

#### 201. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1806` → after: `L1806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1806) · [Before (L1806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1806)

```diff
-       em = async () => (await Qm.e(4).then((() => Qm(45666)))).compileAnimationPackInWasm
+       yD = async () => (await aD.e(4).then((() => aD(46138)))).compileAnimationPackInWasm
```

#### 202. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1808` → after: `L1808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1808) · [Before (L1808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1808)

```diff
-   42224: (mm, xm, Qm) => {
+   42582: (DD, ED, aD) => {
```

#### 203. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1812-L1814` → after: `L1812-L1814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1812-L1814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1812-L1814) · [Before (L1812-L1814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1812-L1814)

```diff
-     var am = Qm(941),
-       Xm = Qm(89),
-       Om = Qm(785);
+     var cD = aD(925),
+       mD = aD(104),
+       kD = aD(771);
```

#### 204. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1827` → after: `L1827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1827) · [Before (L1827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1827)

```diff
-           if (mm = null !== (xm = nm.getContext("webgl2", gm)) && void 0 !== xm ? xm : nm.getContext("webgl", gm), !mm) return null;
+           if (DD = null !== (ED = TD.getContext("webgl2", vD)) && void 0 !== ED ? ED : TD.getContext("webgl", vD), !DD) return null;
```

#### 205. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1830-L1831` → after: `L1830-L1831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1830-L1831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1830-L1831) · [Before (L1830-L1831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1830-L1831)

```diff
-           const cm = String(null !== (Qm = mm.getParameter(Ym.UNMASKED_RENDERER_WEBGL)) && void 0 !== Qm ? Qm : "");
-           return "" === cm ? "unknown" : (0, am.l)(String(null !== (Xm = mm.getParameter(Ym.UNMASKED_VENDOR_WEBGL)) && void 0 !== Xm ? Xm : ""), cm)
+           const sD = String(null !== (aD = DD.getParameter(nD.UNMASKED_RENDERER_WEBGL)) && void 0 !== aD ? aD : "");
+           return "" === sD ? "unknown" : (0, cD.j)(String(null !== (mD = DD.getParameter(nD.UNMASKED_VENDOR_WEBGL)) && void 0 !== mD ? mD : ""), sD)
```

#### 206. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1847-L1848` → after: `L1847-L1848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1847-L1848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1847-L1848) · [Before (L1847-L1848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1847-L1848)

```diff
-           Om = null === Xm || "" === Xm.vendor ? null : (0, am.j)(Xm.vendor, Xm.architecture);
-         return null !== Om && "other_intel" !== Om ? Om : nm.has(xm) ? null : Qm()
+           kD = null === mD || "" === mD.vendor ? null : (0, cD.g)(mD.vendor, mD.architecture);
+         return null !== kD && "other_intel" !== kD ? kD : TD.has(ED) ? null : aD()
```

#### 207. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1852` → after: `L1852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1852) · [Before (L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1852)

```diff
-   42177: (mm, xm, Qm) => {
+   42545: (DD, ED, aD) => {
```

#### 208. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1854-L1855` → after: `L1854-L1855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1854-L1855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1854-L1855) · [Before (L1854-L1855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1854-L1855)

```diff
-       b: () => gm,
-       e: () => Ym
+       e: () => vD,
+       i: () => nD
```

#### 209. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1857` → after: `L1857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1857) · [Before (L1857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1857)

```diff
-     var am = Qm(785);
+     var cD = aD(771);
```

#### 210. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1879` → after: `L1879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/318.js#L1879) · [Before (L1879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/318.js#L1879)

```diff
-       Xm || "visible" !== document.visibilityState || !(0, am.p)() && !Om() || (Xm = !0, document.addEventListener("visibilitychange", nm))
+       mD || "visible" !== document.visibilityState || !(0, cD.i)() && !kD() || (mD = !0, document.addEventListener("visibilitychange", TD))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/319.js` (f61kqq.249dffbe → 1snwdh.321deb68)

- **File**: `bundles/bloxd.io/chunks/js/319.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9)

#### 1. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L4)

```diff
-   42416: (mm, xm, Qm) => {
+   42823: (DD, ED, aD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L6)

```diff
-       e: () => Vm
+       d: () => FD
```

#### 3. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L8-L9) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L8-L9)

```diff
-     var am = Qm(54),
-       Xm = Qm(1349),
+     var cD = aD(70),
+       mD = aD(1399),
```

#### 4. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L11-L15` → after: `L11-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L11-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L11-L15) · [Before (L11-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L11-L15)

```diff
-       nm = Qm(42432),
-       gm = Qm(5261),
-       Ym = Qm(42423),
-       cm = Qm(1835),
-       Km = Qm(1375);
+       TD = aD(42840),
+       vD = aD(5173),
+       nD = aD(42832),
+       sD = aD(1911),
+       ID = aD(1435);
```

#### 5. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L27) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L27)

```diff
-       const gm = `AchievementArtOutline${Xm}${Qm?"Silhouette":""}`;
+       const vD = `AchievementArtOutline${mD}${aD?"Silhouette":""}`;
```

#### 6. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L71) · [Before (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L71)

```diff
-           filter: `url(#${gm})`,
+           filter: `url(#${vD})`,
```

#### 7. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L91) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L91)

```diff
-             if (null === mm || ym.has(mm) || !(0, Ym.b)(mm)) return;
+             if (null === DD || uD.has(DD) || !(0, nD.c)(DD)) return;
```

#### 8. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L93) · [Before (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L93)

```diff
-             return (0, Ym.c)(mm).then((Qm => {
+             return (0, nD.f)(DD).then((aD => {
```

#### 9. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L101) · [Before (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L101)

```diff
-           }), [mm]), null === mm ? null : (null === Qm || void 0 === Qm ? void 0 : Qm.scope) === mm ? Qm.art : null !== (xm = ym.get(mm)) && void 0 !== xm ? xm : null
+           }), [DD]), null === DD ? null : (null === aD || void 0 === aD ? void 0 : aD.scope) === DD ? aD.art : null !== (ED = uD.get(DD)) && void 0 !== ED ? ED : null
```

#### 10. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L106) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L106)

```diff
-           return null !== (Qm = null === (am = nm.f.getDefinition((0, gm.h)(mm, xm))) || void 0 === am ? void 0 : am.category) && void 0 !== Qm ? Qm : null
+           return null !== (aD = null === (cD = TD.d.getDefinition((0, vD.f)(DD, ED))) || void 0 === cD ? void 0 : cD.category) && void 0 !== aD ? aD : null
```

#### 11. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L109` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L109) · [Before (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L109)

```diff
-         className: Om()("AchievementIcon", Pm && `AchievementTile-${Pm}`, Vm, {
+         className: kD()("AchievementIcon", eD && `AchievementTile-${eD}`, FD, {
```

#### 12. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L124) · [Before (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L124)

```diff
-           children: (0, Km.jsx)(cm.d, {
+           children: (0, ID.jsx)(sD.e, {
```

#### 13. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L131) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L131)

```diff
-   42423: (mm, xm, Qm) => {
+   42832: (DD, ED, aD) => {
```

#### 14. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L133-L134` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L133-L134) · [Before (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L133-L134)

```diff
-       b: () => Om,
-       c: () => nm
+       c: () => kD,
+       f: () => TD
```

#### 15. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L136) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L136)

```diff
-     var am = Qm(5268);
+     var cD = aD(5182);
```

#### 16. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L138) · [Before (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L138)

```diff
-       [am._, () => Qm.e(360).then((() => Qm(54682))).then((mm => mm.default))]
+       [cD.db, () => aD.e(360).then((() => aD(55121))).then((DD => DD.default))]
```

#### 17. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L146) · [Before (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L146)

```diff
-       return xm ? xm().catch((xm => (console.error(`Failed to load achievement art for ${mm}`, xm), null))) : null
+       return ED ? ED().catch((ED => (console.error(`Failed to load achievement art for ${DD}`, ED), null))) : null
```

#### 18. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L149` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L149) · [Before (L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L149)

```diff
-   42456: (mm, xm, Qm) => {
+   42854: (DD, ED, aD) => {
```

#### 19. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L151` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L151-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L151-L152) · [Before (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L151)

```diff
-       C: () => Am,
+       B: () => tD,
+       E: () => WD,
```

#### 20. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L155` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L155) · [Before (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L155)

```diff
-       K: () => Dm,
+       J: () => eD,
```

#### 21. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L157` → after: `L157-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L157-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L157-L158) · [Before (L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L157)

```diff
-       P: () => Fm,
+       Q: () => VD,
+       S: () => HD,
```

#### 22. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L159-L161` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L160-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L160-L161) · [Before (L159-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L159-L161)

```diff
-       V: () => sm,
-       Y: () => em,
-       e: () => Sm,
+       c: () => ND,
+       d: () => GD,
```

#### 23. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L163` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L163) · [Before (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L163)

```diff
-       j: () => cm,
+       l: () => MD,
```

#### 24. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L165-L167` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L165-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L165-L166) · [Before (L165-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L165-L167)

```diff
-       o: () => tm,
-       p: () => dm,
-       s: () => km,
+       r: () => KD,
+       u: () => AD,
```

#### 25. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L169` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L168-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L168-L169) · [Before (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L169)

```diff
-       y: () => gm
+       w: () => vD,
+       x: () => wD
```

#### 26. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L171-L177` → after: `L171-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L171-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L171-L177) · [Before (L171-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L171-L177)

```diff
-     var am = Qm(5268),
-       Xm = Qm(5261),
-       Om = Qm(42447),
-       nm = Qm(5355);
- 
-     function gm(mm, xm) {
-       return mm(`achievements:set_${xm}`)
+     var cD = aD(5182),
+       mD = aD(5173),
+       kD = aD(42852),
+       TD = aD(5279);
+ 
+     function vD(DD, ED) {
+       return DD(`achievements:set_${ED}`)
```

#### 27. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L193` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L193) · [Before (L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L193)

```diff
-         minutes: am.n
+         minutes: cD.l
```

#### 28. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L195` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L195) · [Before (L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L195)

```diff
-       return null === Xm ? Om : mm("achievements:countsInWithMaxPerMinute", {
+       return null === mD ? kD : DD("achievements:countsInWithMaxPerMinute", {
```

#### 29. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L204` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L204) · [Before (L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L204)

```diff
-         return (null === (xm = (0, Xm.m)(mm)) || void 0 === xm ? void 0 : xm.scope) === Qm
+         return (null === (ED = (0, mD.k)(DD)) || void 0 === ED ? void 0 : ED.scope) === aD
```

#### 30. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L206` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L206) · [Before (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L206)

```diff
-       if (Qm === am._) return 1 === nm ? mm("achievements:toastBackfillAccountOne") : mm("achievements:toastBackfillAccountMany", {
+       if (aD === cD.db) return 1 === TD ? DD("achievements:toastBackfillAccountOne") : DD("achievements:toastBackfillAccountMany", {
```

#### 31. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L220` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L220) · [Before (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L220)

```diff
-       return 1 === Qm.amount ? mm(`achievements:reward_${Qm.currency}_one`, {
+       return 1 === aD.amount ? DD(`achievements:reward_${aD.currency}_one`, {
```

#### 32. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L222` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L222) · [Before (L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L222)

```diff
-       }) : mm(`achievements:reward_${Qm.currency}_many`, {
+       }) : DD(`achievements:reward_${aD.currency}_many`, {
```

#### 33. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L229` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L229) · [Before (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L229)

```diff
-       return (0, Om.j)((0, nm.v)(mm))
+       return (0, kD.k)((0, TD.A)(DD))
```

#### 34. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L263` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L263) · [Before (L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L263)

```diff
-       return null === Xm ? nm : mm("achievements:toastClaimIn", {
+       return null === mD ? TD : DD("achievements:toastClaimIn", {
```

#### 35. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L270` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L270) · [Before (L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L270)

```diff
-       return mm(`achievements:difficulty_${xm}`)
+       return DD(`achievements:difficulty_${ED}`)
```

#### 36. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L279) · [Before (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L279)

```diff
-         tier: `${xm.index}/${xm.count}`
+         tier: `${ED.index}/${ED.count}`
```

#### 37. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L290-L294` → after: `L290-L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L290-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L290-L294) · [Before (L290-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L290-L294)

```diff
-       return null !== xm.unlockedAt || xm.hidden || null === xm.progressLimit ? null : mm(`achievements:progressLimit_${xm.progressLimit}`)
-     }
- 
-     function om(mm, xm, Qm) {
-       const am = mm(`achievements:rarity_${Qm.tier}`);
+       return null !== ED.unlockedAt || ED.hidden || null === ED.progressLimit ? null : DD(`achievements:progressLimit_${ED.progressLimit}`)
+     }
+ 
+     function PD(DD, ED, aD) {
+       const cD = DD(`achievements:rarity_${aD.tier}`);
```

#### 38. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L324` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L324) · [Before (L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L324)

```diff
-       return mm(`achievements:timeLeft_${Qm.unit}`, {
+       return DD(`achievements:timeLeft_${aD.unit}`, {
```

#### 39. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L343` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L343) · [Before (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L343)

```diff
-   42402: (mm, xm, Qm) => {
+   42806: (DD, ED, aD) => {
```

#### 40. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L345` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/319.js#L345) · [Before (L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/319.js#L345)

```diff
-     (0, Qm(1469).c)(am)
+     (0, aD(1522).b)(cD)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/320.js` (f61kqq.249dffbe → 1snwdh.321deb68)

- **File**: `bundles/bloxd.io/chunks/js/320.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d)

#### 1. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/320.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/320.js#L4)

```diff
-   42416: (mm, xm, Qm) => {
+   42823: (DD, ED, aD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/320.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/320.js#L6)

```diff
-       e: () => Vm
+       d: () => FD
```

#### 3. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/320.js#L8-L9) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/320.js#L8-L9)

```diff
-     var am = Qm(54),
-       Xm = Qm(1349),
+     var cD = aD(70),
+       mD = aD(1399),
```

#### 4. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L11-L15` → after: `L11-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L11-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/320.js#L11-L15) · [Before (L11-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/320.js#L11-L15)

```diff
-       nm = Qm(42432),
-       gm = Qm(5261),
-       Ym = Qm(42423),
-       cm = Qm(1835),
-       Km = Qm(1375);
+       TD = aD(42840),
+       vD = aD(5173),
+       nD = aD(42832),
+       sD = aD(1911),
+       ID = aD(1435);
```

#### 5. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/320.js#L27) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/320.js#L27)

```diff
-       const gm = `AchievementArtOutline${Xm}${Qm?"Silhouette":""}`;
+       const vD = `AchievementArtOutline${mD}${aD?"Silhouette":""}`;
```

#### 6. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/320.js#L71) · [Before (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/320.js#L71)

```diff
-           filter: `url(#${gm})`,
+           filter: `url(#${vD})`,
```

#### 7. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/320.js#L91) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/320.js#L91)

```diff
-             if (null === mm || ym.has(mm) || !(0, Ym.b)(mm)) return;
+             if (null === DD || uD.has(DD) || !(0, nD.c)(DD)) return;
```

#### 8. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/320.js#L93) · [Before (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/320.js#L93)

```diff
-             return (0, Ym.c)(mm).then((Qm => {
+             return (0, nD.f)(DD).then((aD => {
```

#### 9. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/320.js#L101) · [Before (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/320.js#L101)

```diff
-           }), [mm]), null === mm ? null : (null === Qm || void 0 === Qm ? void 0 : Qm.scope) === mm ? Qm.art : null !== (xm = ym.get(mm)) && void 0 !== xm ? xm : null
+           }), [DD]), null === DD ? null : (null === aD || void 0 === aD ? void 0 : aD.scope) === DD ? aD.art : null !== (ED = uD.get(DD)) && void 0 !== ED ? ED : null
```

#### 10. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/320.js#L106) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/320.js#L106)

```diff
-           return null !== (Qm = null === (am = nm.f.getDefinition((0, gm.h)(mm, xm))) || void 0 === am ? void 0 : am.category) && void 0 !== Qm ? Qm : null
+           return null !== (aD = null === (cD = TD.d.getDefinition((0, vD.f)(DD, ED))) || void 0 === cD ? void 0 : cD.category) && void 0 !== aD ? aD : null
```

#### 11. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L109` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/320.js#L109) · [Before (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/320.js#L109)

```diff
-         className: Om()("AchievementIcon", Pm && `AchievementTile-${Pm}`, Vm, {
+         className: kD()("AchievementIcon", eD && `AchievementTile-${eD}`, FD, {
```

#### 12. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/320.js#L124) · [Before (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/320.js#L124)

```diff
-           children: (0, Km.jsx)(cm.d, {
+           children: (0, ID.jsx)(sD.e, {
```

#### 13. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/320.js#L131) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/320.js#L131)

```diff
-   42423: (mm, xm, Qm) => {
+   42832: (DD, ED, aD) => {
```

#### 14. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L133-L134` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/320.js#L133-L134) · [Before (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/320.js#L133-L134)

```diff
-       b: () => Om,
-       c: () => nm
+       c: () => kD,
+       f: () => TD
```

#### 15. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/320.js#L136) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/320.js#L136)

```diff
-     var am = Qm(5268);
+     var cD = aD(5182);
```

#### 16. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/320.js#L138) · [Before (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/320.js#L138)

```diff
-       [am._, () => Qm.e(360).then((() => Qm(54682))).then((mm => mm.default))]
+       [cD.db, () => aD.e(360).then((() => aD(55121))).then((DD => DD.default))]
```

#### 17. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/320.js#L146) · [Before (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/320.js#L146)

```diff
-       return xm ? xm().catch((xm => (console.error(`Failed to load achievement art for ${mm}`, xm), null))) : null
+       return ED ? ED().catch((ED => (console.error(`Failed to load achievement art for ${DD}`, ED), null))) : null
```

#### 18. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L149` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/320.js#L149) · [Before (L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/320.js#L149)

```diff
-   55884: (mm, xm, Qm) => {
+   56283: (DD, ED, aD) => {
```

#### 19. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L156-L160` → after: `L156-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L156-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/320.js#L156-L160) · [Before (L156-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/320.js#L156-L160)

```diff
-     var am = Qm(42432),
-       Xm = Qm(5261),
-       Om = Qm(42416),
-       nm = Qm(42423),
-       gm = Qm(1375);
+     var cD = aD(42840),
+       mD = aD(5173),
+       kD = aD(42823),
+       TD = aD(42832),
+       vD = aD(1435);
```

#### 20. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/320.js#L164) · [Before (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/320.js#L164)

```diff
-       return null !== (xm = null === (Qm = am.f.getDefinition(mm)) || void 0 === Qm ? void 0 : Qm.title) && void 0 !== xm ? xm : null
+       return null !== (ED = null === (aD = cD.d.getDefinition(DD)) || void 0 === aD ? void 0 : aD.title) && void 0 !== ED ? ED : null
```

#### 21. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/320.js#L169) · [Before (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/320.js#L169)

```diff
-       return null !== (xm = null === (Qm = am.f.getDefinition(mm)) || void 0 === Qm ? void 0 : Qm.description) && void 0 !== xm ? xm : null
+       return null !== (ED = null === (aD = cD.d.getDefinition(DD)) || void 0 === aD ? void 0 : aD.description) && void 0 !== ED ? ED : null
```

#### 22. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L173-L174` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L173-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/320.js#L173-L174) · [Before (L173-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/320.js#L173-L174)

```diff
-       const xm = (0, Xm.m)(mm);
-       return null !== xm && void 0 !== am.f.getDefinition(mm) && (0, nm.b)(xm.scope)
+       const ED = (0, mD.k)(DD);
+       return null !== ED && void 0 !== cD.d.getDefinition(DD) && (0, TD.c)(ED.scope)
```

#### 23. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L181-L182` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L181-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/320.js#L181-L182) · [Before (L181-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/320.js#L181-L182)

```diff
-       const Qm = (0, Xm.m)(xm);
-       return Qm && am.f.getDefinition(xm) ? (0, gm.jsx)(Om.e, {
+       const aD = (0, mD.k)(ED);
+       return aD && cD.d.getDefinition(ED) ? (0, vD.jsx)(kD.d, {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/321.js` (f61kqq.249dffbe → 1snwdh.321deb68)

- **File**: `bundles/bloxd.io/chunks/js/321.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49)

#### 1. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L4)

```diff
-   42440: (mm, xm, Qm) => {
+   42847: (DD, ED, aD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L6-L8) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L6-L8)

```diff
-       d: () => Km,
-       g: () => em,
-       j: () => ym
+       c: () => ID,
+       e: () => yD,
+       h: () => uD
```

#### 3. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L10) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L10)

```diff
-     var am = Qm(5268);
+     var cD = aD(5182);
```

#### 4. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L17-L18` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L17-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L17-L18) · [Before (L17-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L17-L18)

```diff
-       const Ym = (0, am.fb)(xm);
-       return void 0 === xm.reward || Om && Xm(xm.reward) || Ym.push(`reward must be an integer 1-${am.q}, in a set with a reward`), (0, am.db)(mm) || Ym.push(`id must match ${am.h} and not be a prototype key`), xm.progress && (Object.hasOwn(Qm, xm.progress.counter) || Ym.push(`pr … [truncated]
+       const nD = (0, cD.mb)(ED);
+       return void 0 === ED.reward || kD && mD(ED.reward) || nD.push(`reward must be an integer 1-${cD.q}, in a set with a reward`), (0, cD.hb)(DD) || nD.push(`id must match ${cD.h} and not be a prototype key`), ED.progress && (Object.hasOwn(aD, ED.progress.counter) || nD.push(`pr … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L27) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L27)

```diff
-       return void 0 === xm || void 0 !== mm.retiresAt && Date.parse(mm.retiresAt) <= Date.parse(xm) ? mm : {
+       return void 0 === ED || void 0 !== DD.retiresAt && Date.parse(DD.retiresAt) <= Date.parse(ED) ? DD : {
```

#### 6. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L34) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L34)

```diff
-         const em = null !== (xm = mm.counters) && void 0 !== xm ? xm : {},
+         const yD = null !== (ED = DD.counters) && void 0 !== ED ? ED : {},
```

#### 7. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L37-L38` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L37-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L37-L38) · [Before (L37-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L37-L38)

```diff
-               Qm = mm.scope === am._;
-             (0, am.db)(mm.scope) || xm.push(`scope must match ${am.h} and not be a prototype key`), Qm !== (mm.games === am.v) ? xm.push(`games is "${am.v}" exactly for the ${am._} set`) : 0 === mm.games.length && xm.push("games must list at least one analytics id"), Number.isNaN … [truncated]
+               aD = DD.scope === cD.db;
+             (0, cD.hb)(DD.scope) || ED.push(`scope must match ${cD.h} and not be a prototype key`), aD !== (DD.games === cD.x) ? ED.push(`games is "${cD.x}" exactly for the ${cD.db} set`) : 0 === DD.games.length && ED.push("games must list at least one analytics id"), Number.isNa … [truncated]
```

#### 8. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L44) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L44)

```diff
-               (0, am.db)(Om) || xm.push(`counter ${Om} must match ${am.h} and not be a prototype key`);
+               (0, cD.hb)(kD) || ED.push(`counter ${kD} must match ${cD.h} and not be a prototype key`);
```

#### 9. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L55` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L55) · [Before (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L55)

```diff
-               ym && !Qm && xm.push(`counter ${Om}: only the ${am._} set's counters skip creative (achievementsPlugin)`), "derived" !== Xm || Qm && am.x.includes(Om) || xm.push(`counter ${Om}: only the ${am._} set has derived counters, named ${am.x.join(", ")}`), void 0 === nm ||  … [truncated]
+               uD && !aD && ED.push(`counter ${kD}: only the ${cD.db} set's counters skip creative (achievementsPlugin)`), "derived" !== mD || aD && cD.A.includes(kD) || ED.push(`counter ${kD}: only the ${cD.db} set has derived counters, named ${cD.A.join(", ")}`), void 0 === TD | … [truncated]
```

#### 10. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L59) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L59)

```diff
-           bm = null !== (Qm = mm.reward) && void 0 !== Qm ? Qm : null,
+           CD = null !== (aD = DD.reward) && void 0 !== aD ? aD : null,
```

#### 11. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L61) · [Before (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L61)

```diff
-             return !xm && am.t.includes(mm.currency) && am.g.every((xm => {
+             return !ED && cD.s.includes(DD.currency) && cD.e.every((ED => {
```

#### 12. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L65-L66` → after: `L65-L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L65-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L65-L66) · [Before (L65-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L65-L66)

```diff
-           }(bm, mm.scope === am._) ? bm : null;
-         null !== bm && null === Vm && Fm.push(`reward: only a game set pays one, in a known currency, an integer 1-${am.q} for each difficulty`);
+           }(CD, DD.scope === cD.db) ? CD : null;
+         null !== CD && null === FD && SD.push(`reward: only a game set pays one, in a known currency, an integer 1-${cD.q} for each difficulty`);
```

#### 13. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L74) · [Before (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L74)

```diff
-           const xm = `Invalid achievement set "${mm.scope}":\n${Fm.join("\n")}`;
+           const ED = `Invalid achievement set "${DD.scope}":\n${SD.join("\n")}`;
```

#### 14. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L80-L82` → after: `L80-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L80-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L80-L82) · [Before (L80-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L80-L82)

```diff
-           earnIn: null !== (cm = mm.earnIn) && void 0 !== cm ? cm : "publicLobbies",
-           seedVersion: null !== (Km = mm.seedVersion) && void 0 !== Km ? Km : null,
-           killsPerVictim: null !== (ym = mm.killsPerVictim) && void 0 !== ym ? ym : 3,
+           earnIn: null !== (sD = DD.earnIn) && void 0 !== sD ? sD : "publicLobbies",
+           seedVersion: null !== (ID = DD.seedVersion) && void 0 !== ID ? ID : null,
+           killsPerVictim: null !== (uD = DD.killsPerVictim) && void 0 !== uD ? uD : 3,
```

#### 15. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L89-L90` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L89-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L89-L90) · [Before (L89-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L89-L90)

```diff
-         scope: am._,
-         games: am.v,
+         scope: cD.db,
+         games: cD.x,
```

#### 16. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L705` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L705) · [Before (L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L705)

```diff
-   42447: (mm, xm, Qm) => {
+   42852: (DD, ED, aD) => {
```

#### 17. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L707-L708` → after: `L707-L708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L707-L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L707-L708) · [Before (L707-L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L707-L708)

```diff
-       c: () => gm,
-       f: () => nm,
+       e: () => vD,
+       g: () => TD,
```

#### 18. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L710) · [Before (L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L710)

```diff
-       j: () => Om
+       k: () => kD
```

#### 19. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L712-L713` → after: `L712-L713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L712-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L712-L713) · [Before (L712-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L712-L713)

```diff
-     var am = Qm(2067),
-       Xm = Qm(5268);
+     var cD = aD(2145),
+       mD = aD(5182);
```

#### 20. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L717` → after: `L717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L717) · [Before (L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L717)

```diff
-         return (0, am.f)(mm)
+         return (0, cD.g)(DD)
```

#### 21. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L722` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L722) · [Before (L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L722)

```diff
-       return Om(xm) ? (0, Xm.X)(mm) : 0
+       return kD(ED) ? (0, mD._)(DD) : 0
```

#### 22. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L735` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L735) · [Before (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L735)

```diff
-         of am.k)
+         of cD.o)
```

#### 23. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L740` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L740) · [Before (L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L740)

```diff
-   42432: (mm, xm, Qm) => {
+   42840: (DD, ED, aD) => {
```

#### 24. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L743` → after: `L743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L743) · [Before (L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L743)

```diff
-       f: () => Ym
+       d: () => nD
```

#### 25. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L745-L748` → after: `L745-L748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L745-L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L745-L748) · [Before (L745-L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L745-L748)

```diff
-     var am = Qm(5261),
-       Xm = Qm(5268),
-       Om = Qm(42440),
-       nm = Qm(42447);
+     var cD = aD(5173),
+       mD = aD(5182),
+       kD = aD(42847),
+       TD = aD(42852);
```

#### 26. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L752-L753` → after: `L752-L753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L752-L753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L752-L753) · [Before (L752-L753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L752-L753)

```diff
-         const xm = mm.filter((mm => mm.games === Xm.v));
-         if (1 !== xm.length) throw new Error(`Expected one global achievement set, got ${xm.length}`);
+         const ED = DD.filter((DD => DD.games === mD.x));
+         if (1 !== ED.length) throw new Error(`Expected one global achievement set, got ${ED.length}`);
```

#### 27. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L759-L760` → after: `L759-L760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L759-L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L759-L760) · [Before (L759-L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L759-L760)

```diff
-         if (this.setByScope.has(mm.scope) || (0, am.j)(mm.scope)) throw new Error(`Achievement set scope ${mm.scope} is taken by another set or reads as a custom game's`);
-         if (this.setByScope.set(mm.scope, mm), mm.games !== Xm.v)
+         if (this.setByScope.has(DD.scope) || (0, cD.j)(DD.scope)) throw new Error(`Achievement set scope ${DD.scope} is taken by another set or reads as a custom game's`);
+         if (this.setByScope.set(DD.scope, DD), DD.games !== mD.x)
```

#### 28. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L763` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L763) · [Before (L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L763)

```diff
-             const am = null !== (xm = this.setsByGame.get(Qm)) && void 0 !== xm ? xm : [];
+             const cD = null !== (ED = this.setsByGame.get(aD)) && void 0 !== ED ? ED : [];
```

#### 29. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L769` → after: `L769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L769) · [Before (L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L769)

```diff
-         return null !== (xm = this.setByScope.get(mm)) && void 0 !== xm ? xm : null
+         return null !== (ED = this.setByScope.get(DD)) && void 0 !== ED ? ED : null
```

#### 30. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L773` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L773) · [Before (L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L773)

```diff
-         return null !== (xm = this.setsByGame.get(mm)) && void 0 !== xm ? xm : []
+         return null !== (ED = this.setsByGame.get(DD)) && void 0 !== ED ? ED : []
```

#### 31. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L777` → after: `L777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L777) · [Before (L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L777)

```diff
-         return null !== (xm = null === (Qm = this.getAchievementSetsForGame(mm)[0]) || void 0 === Qm ? void 0 : Qm.scope) && void 0 !== xm ? xm : mm
+         return null !== (ED = null === (aD = this.getAchievementSetsForGame(DD)[0]) || void 0 === aD ? void 0 : aD.scope) && void 0 !== ED ? ED : DD
```

#### 32. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L780` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L780) · [Before (L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L780)

```diff
-         const xm = (0, am.m)(mm),
+         const ED = (0, cD.k)(DD),
```

#### 33. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L785` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L785) · [Before (L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L785)

```diff
-         const xm = (0, am.m)(mm),
+         const ED = (0, cD.k)(DD),
```

#### 34. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L787` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L787) · [Before (L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L787)

```diff
-         return Qm ? (0, Xm.R)(Qm, xm.name) : null
+         return aD ? (0, mD.S)(aD, ED.name) : null
```

#### 35. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L791` → after: `L791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L791) · [Before (L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L791)

```diff
-         return null !== Qm && (0, nm.c)(Qm, this.getReward(mm), xm)
+         return null !== aD && (0, TD.e)(aD, this.getReward(DD), ED)
```

#### 36. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L796` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L796) · [Before (L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L796)

```diff
-         const Xm = null === (Qm = (0, am.m)(mm)) || void 0 === Qm ? void 0 : Qm.scope;
+         const mD = null === (aD = (0, cD.k)(DD)) || void 0 === aD ? void 0 : aD.scope;
```

#### 37. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L803` → after: `L803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L803) · [Before (L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L803)

```diff
-     const Ym = new gm(Om.d.map((mm => {
+     const nD = new vD(kD.c.map((DD => {
```

#### 38. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L808` → after: `L808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/321.js#L808) · [Before (L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/321.js#L808)

```diff
-     })).sort(((mm, xm) => Number(xm.games === Xm.v) - Number(mm.games === Xm.v) || (mm.scope < xm.scope ? -1 : mm.scope > xm.scope ? 1 : 0))))
+     })).sort(((DD, ED) => Number(ED.games === mD.x) - Number(DD.games === mD.x) || (DD.scope < ED.scope ? -1 : DD.scope > ED.scope ? 1 : 0))))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/322.js` (f61kqq.249dffbe → 1snwdh.321deb68)

- **File**: `bundles/bloxd.io/chunks/js/322.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c)

#### 1. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/322.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/322.js#L4)

```diff
-   42472: (mm, xm, Qm) => {
+   42866: (DD, ED, aD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L11-L12` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/322.js#L11-L12) · [Before (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/322.js#L11-L12)

```diff
-     var am = Qm(54),
-       Xm = Qm(2229),
+     var cD = aD(70),
+       mD = aD(2295),
```

#### 3. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L15-L20` → after: `L16-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L16-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/322.js#L16-L20) · [Before (L15-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/322.js#L15-L20)

```diff
-       gm = Qm(447),
-       Ym = Qm(2469),
-       cm = Qm(1994),
-       Km = Qm(2244),
-       ym = Qm(2238),
-       em = Qm(1394);
+       nD = aD(2536),
+       sD = aD(2062),
+       ID = aD(2315),
+       uD = aD(2308),
+       yD = aD(1454);
```

#### 4. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/322.js#L34) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/322.js#L34)

```diff
-       return `${null!==(xm=mm.playerUrlId)&&void 0!==xm?xm:""}|${null!==(Qm=mm.playerLowerCaseName)&&void 0!==Qm?Qm:""}|${null!==(am=mm.achScope)&&void 0!==am?am:""}|${!0===mm.achAll}`
+       return `${null!==(ED=DD.playerUrlId)&&void 0!==ED?ED:""}|${null!==(aD=DD.playerLowerCaseName)&&void 0!==aD?aD:""}|${null!==(cD=DD.achScope)&&void 0!==cD?cD:""}|${!0===DD.achAll}`
```

#### 5. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L49-L50` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L49-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/322.js#L49-L50) · [Before (L49-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/322.js#L49-L50)

```diff
-           if (!(am instanceof nm.d) || 429 !== am.httpCode) throw am;
-           if (await (0, gm.J)((0, Km.i)(Math.max(tm, null !== (Qm = am.retryAfterMs) && void 0 !== Qm ? Qm : 0))), !xm()) throw Pm.add(am), am;
+           if (!(cD instanceof TD.e) || 429 !== cD.httpCode) throw cD;
+           if (await (0, vD.S)((0, ID.j)(Math.max(bD, null !== (aD = cD.retryAfterMs) && void 0 !== aD ? aD : 0))), !ED()) throw eD.add(cD), cD;
```

#### 6. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/322.js#L58) · [Before (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/322.js#L58)

```diff
-         return null === mm.achView ? mm : {
+         return null === DD.achView ? DD : {
```

#### 7. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L60-L61` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L60-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/322.js#L60-L61) · [Before (L60-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/322.js#L60-L61)

```diff
-           achReleasedScopes: null !== (xm = mm.achReleasedScopes) && void 0 !== xm ? xm : [],
-           achOwnAll: null !== (Qm = mm.achOwnAll) && void 0 !== Qm ? Qm : null
+           achReleasedScopes: null !== (ED = DD.achReleasedScopes) && void 0 !== ED ? ED : [],
+           achOwnAll: null !== (aD = DD.achOwnAll) && void 0 !== aD ? aD : null
```

#### 8. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L70` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR70) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/322.js#L70) · [Before (L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/322.js#L70)

```diff
-           mm instanceof nm.d && um.has(mm.httpCode) || mm instanceof Error && Pm.has(mm) || (0, Ym.reportClientError)("uncaught", mm, `achievements_${(0,ym.f)(mm)}`)
+           DD instanceof TD.e && VD.has(DD.httpCode) || DD instanceof Error && eD.has(DD) || (0, nD.reportClientError)("uncaught", DD, `achievements_${(0,uD.e)(DD)}`)
```

#### 9. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/322.js#L108) · [Before (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/322.js#L108)

```diff
-         return Km((mm => mm.key === Ym && mm.userContext === xm && "loaded" === mm.state.status ? mm : {
+         return ID((DD => DD.key === nD && DD.userContext === ED && "loaded" === DD.state.status ? DD : {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/323.js` (f61kqq.249dffbe → 1snwdh.321deb68)

- **File**: `bundles/bloxd.io/chunks/js/323.js` (99 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3)

#### 1. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/323.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/323.js#L4)

```diff
-   44864: (mm, xm, Qm) => {
+   45292: (DD, ED, aD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/323.js#L6-L7) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/323.js#L6-L7)

```diff
-       e: () => Ym,
-       f: () => gm
+       c: () => nD,
+       e: () => vD
```

#### 3. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L9-L12` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/323.js#L9-L12) · [Before (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/323.js#L9-L12)

```diff
-     var am = Qm(5268),
-       Xm = Qm(1469),
-       Om = Qm(42456),
-       nm = Qm(1375);
+     var cD = aD(5182),
+       mD = aD(1522),
+       kD = aD(42854),
+       TD = aD(1435);
```

#### 4. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/323.js#L15) · [Before (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/323.js#L15)

```diff
-       return `AchievementDifficulty-${mm}`
+       return `AchievementDifficulty-${DD}`
```

#### 5. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/323.js#L25) · [Before (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/323.js#L25)

```diff
-       } = (0, Xm.A)(), cm = am.g.indexOf(xm) + 1;
+       } = (0, mD.H)(), sD = cD.e.indexOf(ED) + 1;
```

#### 6. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/323.js#L27) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/323.js#L27)

```diff
-         className: `AchievementDifficultyPips ${gm(xm)}`,
+         className: `AchievementDifficultyPips ${vD(ED)}`,
```

#### 7. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/323.js#L31) · [Before (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/323.js#L31)

```diff
-           children: am.g.map(((mm, xm) => (0, nm.jsx)("span", {
+           children: cD.e.map(((DD, ED) => (0, TD.jsx)("span", {
```

#### 8. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/323.js#L36) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/323.js#L36)

```diff
-           children: (0, Om.o)(Ym, xm)
+           children: (0, kD.n)(nD, ED)
```

#### 9. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/323.js#L41) · [Before (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/323.js#L41)

```diff
-   44851: (mm, xm, Qm) => {
+   45283: (DD, ED, aD) => {
```

#### 10. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/323.js#L43) · [Before (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/323.js#L43)

```diff
-       d: () => gm
+       e: () => vD
```

#### 11. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/323.js#L45) · [Before (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/323.js#L45)

```diff
-     var am = Qm(1349),
+     var cD = aD(1399),
```

#### 12. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L47-L48` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L47-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/323.js#L47-L48) · [Before (L47-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/323.js#L47-L48)

```diff
-       Om = Qm(1469),
-       nm = Qm(1375);
+       kD = aD(1522),
+       TD = aD(1435);
```

#### 13. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/323.js#L59) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/323.js#L59)

```diff
-       } = (0, Om.A)(), cm = gm("achievements:progress", {
+       } = (0, kD.H)(), sD = vD("achievements:progress", {
```

#### 14. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/323.js#L77) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/323.js#L77)

```diff
-               width: `${Math.min(100,100*xm/Qm)}%`
+               width: `${Math.min(100,100*ED/aD)}%`
```

#### 15. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/323.js#L87) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/323.js#L87)

```diff
-   44890: (mm, xm, Qm) => {
+   45314: (DD, ED, aD) => {
```

#### 16. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/323.js#L89) · [Before (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/323.js#L89)

```diff
-       c: () => cm
+       d: () => sD
```

#### 17. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/323.js#L91) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/323.js#L91)

```diff
-     var am = Qm(1349),
+     var cD = aD(1399),
```

#### 18. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L93-L96` → after: `L93-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L93-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/323.js#L93-L96) · [Before (L93-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/323.js#L93-L96)

```diff
-       Om = Qm(1469),
-       nm = Qm(1835),
-       gm = Qm(42456),
-       Ym = Qm(1375);
+       kD = aD(1522),
+       TD = aD(1911),
+       vD = aD(42854),
+       nD = aD(1435);
```

#### 19. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/323.js#L106) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/323.js#L106)

```diff
-       } = (0, Om.A)();
+       } = (0, kD.H)();
```

#### 20. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L108-L109` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L108-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/323.js#L108-L109) · [Before (L108-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/323.js#L108-L109)

```diff
-         className: Xm()("AchievementRarityLabel", `AchievementRarity-${xm.tier}`, Qm),
-         children: [(0, Ym.jsx)(nm.d, {
+         className: mD()("AchievementRarityLabel", `AchievementRarity-${ED.tier}`, aD),
+         children: [(0, nD.jsx)(TD.e, {
```

#### 21. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/323.js#L115) · [Before (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/323.js#L115)

```diff
-   44875: (mm, xm, Qm) => {
+   45305: (DD, ED, aD) => {
```

#### 22. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L117` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/323.js#L117) · [Before (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/323.js#L117)

```diff
-       B: () => Km,
+       b: () => SD,
```

#### 23. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L121` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L121-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/323.js#L121-L122) · [Before (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/323.js#L121)

```diff
-       i: () => gm,
+       h: () => yD,
+       j: () => VD,
```

#### 24. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L123-L125` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L124-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/323.js#L124-L125) · [Before (L123-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/323.js#L123-L125)

```diff
-       n: () => um,
-       p: () => Pm,
-       r: () => Vm,
+       o: () => FD,
+       s: () => sD,
```
